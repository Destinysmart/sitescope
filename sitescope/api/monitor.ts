import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.VITE_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } }
);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Allow GET (cron) and POST (manual trigger)
  if (req.method !== 'GET' && req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Protect with CRON_SECRET if set
  const secret = process.env.CRON_SECRET;
  if (secret) {
    const auth = req.headers.authorization;
    if (auth !== `Bearer ${secret}`) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
  }

  const { data: websites, error } = await supabaseAdmin
    .from('websites')
    .select('id, user_id, name, url, status')
    .order('created_at');

  if (error) return res.status(500).json({ error: error.message });
  if (!websites?.length) return res.status(200).json({ checked: 0, message: 'No websites to check' });

  const results = await Promise.allSettled(
    websites.map(website => checkWebsite(website))
  );

  const checked = results.filter(r => r.status === 'fulfilled').length;
  return res.status(200).json({ checked, total: websites.length, timestamp: new Date().toISOString() });
}

async function checkWebsite(website: { id: string; user_id: string; name: string; url: string; status: string }) {
  const start = Date.now();
  let is_up = false;
  let status_code: number | null = null;
  let response_ms = 0;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    const response = await fetch(website.url, {
      method: 'HEAD',
      signal: controller.signal,
      headers: { 'User-Agent': 'SiteScope/1.0 UptimeBot (+https://sitescope-destinysmart.vercel.app)' },
      redirect: 'follow',
    });
    clearTimeout(timer);
    response_ms = Date.now() - start;
    status_code = response.status;
    is_up = response.status < 400;
  } catch {
    response_ms = Date.now() - start;
    is_up = false;
  }

  const new_status = is_up
    ? (response_ms > 3000 ? 'warning' : 'online')
    : 'down';

  // Insert check record
  await supabaseAdmin.from('website_checks').insert({
    website_id: website.id,
    user_id: website.user_id,
    is_up,
    status_code,
    response_ms,
  });

  // Uptime: % of successful checks in last 30 days
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const { data: checks } = await supabaseAdmin
    .from('website_checks')
    .select('is_up')
    .eq('website_id', website.id)
    .gte('checked_at', since);

  const total = checks?.length || 1;
  const up = checks?.filter(c => c.is_up).length || 0;
  const uptime = Math.round((up / total) * 1000) / 10;

  await supabaseAdmin.from('websites').update({
    status: new_status,
    response_ms,
    uptime,
    last_checked_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }).eq('id', website.id);

  // Alert on status change
  const status_changed = website.status !== new_status &&
    (new_status === 'down' || (new_status === 'online' && website.status === 'down'));

  if (status_changed) {
    await supabaseAdmin.from('alerts').insert({
      user_id: website.user_id,
      website_id: website.id,
      website_name: website.name,
      type: new_status === 'down' ? 'down' : 'up',
      message: new_status === 'down'
        ? `${website.name} is DOWN — not responding (${response_ms}ms timeout)`
        : `${website.name} is back ONLINE — responding in ${response_ms}ms`,
    });
  }

  return { id: website.id, status: new_status, response_ms, uptime };
}
