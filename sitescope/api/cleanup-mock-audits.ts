import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.VITE_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } }
);

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  const { data, error } = await supabaseAdmin
    .from('audits')
    .delete()
    .like('issues::text', '%/gallery%')
    .select('id');

  if (error) return res.status(500).json({ error: error.message });

  return res.status(200).json({
    deleted: data?.length ?? 0,
    message: `Deleted ${data?.length ?? 0} mock audit(s) with fake /gallery URLs`,
  });
}
