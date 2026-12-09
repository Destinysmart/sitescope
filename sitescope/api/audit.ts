import type { VercelRequest, VercelResponse } from '@vercel/node';

const PSI_BASE = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed';

interface AuditIssue {
  severity: 'critical' | 'medium' | 'low';
  title: string;
  description: string;
  affected_url: string;
  fix: string;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { url } = req.body as { url?: string };
  if (!url) return res.status(400).json({ error: 'URL is required' });

  const apiKey = process.env.GOOGLE_PSI_API_KEY || '';

  try {
    const baseUrl = new URL(url).origin;
    const categories_url = `&category=performance&category=accessibility&category=best-practices&category=seo${apiKey ? `&key=${apiKey}` : ''}`;
    const psiMobileUrl  = `${PSI_BASE}?url=${encodeURIComponent(url)}&strategy=mobile${categories_url}`;
    const psiDesktopUrl = `${PSI_BASE}?url=${encodeURIComponent(url)}&strategy=desktop${categories_url}`;

    // Run mobile PSI, desktop PSI, page fetch, sitemap check — all in parallel
    const [mobileRes, desktopRes, pageRes, sitemapRes] = await Promise.allSettled([
      fetch(psiMobileUrl,  { signal: AbortSignal.timeout(28000) }),
      fetch(psiDesktopUrl, { signal: AbortSignal.timeout(28000) }),
      fetchWithRetry(url, 2),
      fetch(`${baseUrl}/sitemap.xml`, { method: 'HEAD', signal: AbortSignal.timeout(8000) }),
    ]);

    // --- PSI data ---
    type PsiCategories = Record<string, { score: number }>;
    type PsiAudits = Record<string, { score: number; title: string; description: string }>;

    const parsePsi = async (r: PromiseSettledResult<Response>) => {
      if (r.status !== 'fulfilled' || !r.value.ok) return null;
      return r.value.json() as Promise<Record<string, unknown>>;
    };

    const [mobileData, desktopData] = await Promise.all([parsePsi(mobileRes), parsePsi(desktopRes)]);

    const mCats   = ((mobileData?.lighthouseResult  as Record<string, unknown>)?.categories  as PsiCategories) || {};
    const dCats   = ((desktopData?.lighthouseResult as Record<string, unknown>)?.categories  as PsiCategories) || {};
    const lhAudits = ((mobileData?.lighthouseResult  as Record<string, unknown>)?.audits     as PsiAudits)     || {};

    const psiAvailable = !!(mobileData || desktopData);

    const avg = (m: number | null, d: number | null) =>
      m !== null && d !== null ? Math.round((m + d) / 2) : (m ?? d);

    const mPerf  = mobileData  ? Math.round((mCats.performance?.score        ?? 0) * 100) : null;
    const dPerf  = desktopData ? Math.round((dCats.performance?.score        ?? 0) * 100) : null;
    const mA11y  = mobileData  ? Math.round((mCats.accessibility?.score      ?? 0) * 100) : null;
    const dA11y  = desktopData ? Math.round((dCats.accessibility?.score      ?? 0) * 100) : null;
    const mSeo   = mobileData  ? Math.round((mCats.seo?.score                ?? 0) * 100) : null;
    const dSeo   = desktopData ? Math.round((dCats.seo?.score                ?? 0) * 100) : null;
    const mBP    = mobileData  ? Math.round((mCats['best-practices']?.score  ?? 0) * 100) : null;
    const dBP    = desktopData ? Math.round((dCats['best-practices']?.score  ?? 0) * 100) : null;

    // Averaged scores (mobile is weighted slightly more for overall since most traffic is mobile)
    const performance   = mPerf !== null && dPerf !== null ? Math.round(mPerf * 0.6 + dPerf * 0.4) : (mPerf ?? dPerf);
    const accessibility = avg(mA11y, dA11y);
    const seoLh         = avg(mSeo, dSeo);
    const bestPractices = avg(mBP, dBP);

    // --- Page fetch data ---
    let pageHtml = '';
    let responseHeaders: Record<string, string> = {};
    let pageFetched = false;

    if (pageRes.status === 'fulfilled' && pageRes.value !== null) {
      pageHtml = pageRes.value.html;
      responseHeaders = pageRes.value.headers;
      pageFetched = true;
    }

    const hasSitemap = sitemapRes.status === 'fulfilled' &&
      sitemapRes.value.ok && sitemapRes.value.status < 400;

    // --- Score each dimension ---
    const securityResult = pageFetched
      ? checkSecurityHeaders(responseHeaders, url)
      : { score: bestPractices ?? 50, issues: [] as AuditIssue[] };

    const onPageResult = pageFetched
      ? analyzeOnPageSeo(pageHtml, url, hasSitemap)
      : { score: seoLh ?? 50, issues: [] as AuditIssue[] };

    const security    = securityResult.score;
    const onpage_seo  = onPageResult.score;
    const technical_seo = seoLh !== null && bestPractices !== null
      ? Math.round(seoLh * 0.6 + bestPractices * 0.4)
      : onpage_seo;

    const perf = performance ?? 50;
    const a11y = accessibility ?? 50;

    const overall_score = Math.round(
      perf          * 0.30 +
      a11y          * 0.15 +
      technical_seo * 0.20 +
      onpage_seo    * 0.15 +
      security      * 0.20
    );

    const issues: AuditIssue[] = [
      ...extractPsiIssues(lhAudits, url),
      ...securityResult.issues,
      ...onPageResult.issues,
    ].sort((a, b) => ({ critical: 0, medium: 1, low: 2 }[a.severity] - { critical: 0, medium: 1, low: 2 }[b.severity]))
      .slice(0, 20);

    return res.status(200).json({
      overall_score,
      technical_seo,
      onpage_seo,
      performance: perf,
      accessibility: a11y,
      security,
      issues,
      breakdown: {
        mobile:  { performance: mPerf, accessibility: mA11y, seo: mSeo, best_practices: mBP },
        desktop: { performance: dPerf, accessibility: dA11y, seo: dSeo, best_practices: dBP },
      },
      meta: { psi: psiAvailable, page_fetched: pageFetched },
    });

  } catch (err) {
    console.error('Audit error:', err);
    return res.status(500).json({ error: 'Audit failed', details: String(err) });
  }
}

// Fetch with retry — returns null on all failures (never throws)
async function fetchWithRetry(url: string, attempts: number): Promise<{ html: string; headers: Record<string, string> } | null> {
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, {
        method: 'GET',
        headers: { 'User-Agent': 'Mozilla/5.0 SiteScope/1.0 Audit Bot' },
        signal: AbortSignal.timeout(12000),
        redirect: 'follow',
      });
      if (!res.ok) return null;
      const html = await res.text();
      const headers: Record<string, string> = {};
      res.headers.forEach((v, k) => { headers[k.toLowerCase()] = v; });
      return { html, headers };
    } catch {
      if (i === attempts - 1) return null;
      await new Promise(r => setTimeout(r, 800)); // small backoff before retry
    }
  }
  return null;
}

function checkSecurityHeaders(headers: Record<string, string>, url: string): { score: number; issues: AuditIssue[] } {
  const issues: AuditIssue[] = [];
  let score = 100;
  const isHttps = url.startsWith('https://');

  if (!isHttps) {
    score -= 30;
    issues.push({ severity: 'critical', title: 'Site Not Using HTTPS', description: 'The site is served over HTTP. All data is transmitted in plain text.', affected_url: url, fix: 'Install an SSL certificate and redirect all HTTP traffic to HTTPS.' });
  }
  if (isHttps && !headers['strict-transport-security']) {
    score -= 20;
    issues.push({ severity: 'critical', title: 'Missing HSTS Header', description: 'HTTP Strict Transport Security (HSTS) is not set. Browsers may allow insecure connections.', affected_url: url, fix: 'Add: Strict-Transport-Security: max-age=31536000; includeSubDomains; preload' });
  }
  if (!headers['x-content-type-options']) {
    score -= 10;
    issues.push({ severity: 'medium', title: 'Missing X-Content-Type-Options', description: 'Browsers may MIME-sniff responses, increasing XSS risk.', affected_url: url, fix: 'Add header: X-Content-Type-Options: nosniff' });
  }
  if (!headers['x-frame-options'] && !(headers['content-security-policy'] || '').includes('frame-ancestors')) {
    score -= 15;
    issues.push({ severity: 'medium', title: 'Clickjacking Vulnerability', description: 'No X-Frame-Options or CSP frame-ancestors. The page can be embedded in malicious iframes.', affected_url: url, fix: 'Add header: X-Frame-Options: SAMEORIGIN' });
  }
  if (!headers['content-security-policy']) {
    score -= 15;
    issues.push({ severity: 'medium', title: 'No Content Security Policy', description: 'Missing CSP header increases risk of XSS and data injection.', affected_url: url, fix: "Add a Content-Security-Policy header. Start with: default-src 'self'" });
  }
  if (!headers['referrer-policy']) {
    score -= 10;
    issues.push({ severity: 'low', title: 'Missing Referrer-Policy', description: 'Sensitive URL parameters may leak to third-party sites via the Referer header.', affected_url: url, fix: 'Add header: Referrer-Policy: strict-origin-when-cross-origin' });
  }
  if (!headers['permissions-policy'] && !headers['feature-policy']) {
    score -= 5;
    issues.push({ severity: 'low', title: 'Missing Permissions-Policy', description: 'Browser features (camera, microphone, geolocation) are not explicitly restricted.', affected_url: url, fix: 'Add header: Permissions-Policy: camera=(), microphone=(), geolocation=()' });
  }

  return { score: Math.max(0, score), issues };
}

function analyzeOnPageSeo(html: string, url: string, hasSitemap = false): { score: number; issues: AuditIssue[] } {
  const issues: AuditIssue[] = [];
  let score = 100;
  if (!html) return { score: 50, issues: [] };

  const titleMatch = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  const title = titleMatch?.[1]?.trim() || '';
  const descMatch = html.match(/meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i)
                 || html.match(/meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
  const desc = descMatch?.[1]?.trim() || '';

  if (!title) {
    score -= 25;
    issues.push({ severity: 'critical', title: 'Missing Page Title', description: 'The page has no <title> tag. Critical for SEO and click-through rate.', affected_url: url, fix: 'Add a unique, descriptive <title> tag (50–60 characters).' });
  } else if (title.length > 70) {
    score -= 10;
    issues.push({ severity: 'medium', title: 'Title Tag Too Long', description: `Title is ${title.length} chars. Google truncates at ~60.`, affected_url: url, fix: 'Shorten the title to 50–60 characters.' });
  } else if (title.length < 20) {
    score -= 8;
    issues.push({ severity: 'low', title: 'Title Tag Too Short', description: `Title is only ${title.length} chars. Add more descriptive language.`, affected_url: url, fix: 'Expand the title to 50–60 characters with target keywords.' });
  }

  if (!desc) {
    score -= 20;
    issues.push({ severity: 'critical', title: 'Missing Meta Description', description: 'No meta description found. Google will auto-generate one, often poorly.', affected_url: url, fix: 'Add a compelling meta description of 150–160 characters.' });
  } else if (desc.length > 165) {
    score -= 8;
    issues.push({ severity: 'low', title: 'Meta Description Too Long', description: `Meta description is ${desc.length} chars. Google truncates at ~160.`, affected_url: url, fix: 'Shorten the meta description to 150–160 characters.' });
  }

  if (!/<h1[^>]*>[^<]+<\/h1>/i.test(html)) {
    score -= 15;
    issues.push({ severity: 'medium', title: 'Missing H1 Heading', description: 'No H1 tag found. H1 is the most important on-page SEO signal.', affected_url: url, fix: 'Add exactly one H1 tag containing your primary keyword.' });
  } else {
    const h1Count = (html.match(/<h1[^>]*>/gi) || []).length;
    if (h1Count > 1) {
      score -= 8;
      issues.push({ severity: 'low', title: 'Multiple H1 Tags', description: `Found ${h1Count} H1 tags. Each page should have exactly one.`, affected_url: url, fix: 'Keep only one H1 per page. Use H2–H6 for subheadings.' });
    }
  }

  if (!/rel=["']canonical["']/i.test(html)) {
    score -= 10;
    issues.push({ severity: 'low', title: 'Missing Canonical Tag', description: 'No canonical URL set. Duplicate content issues may hurt rankings.', affected_url: url, fix: `Add <link rel="canonical" href="${url}"> to the <head>.` });
  }

  if (!/name=["']viewport["']/i.test(html)) {
    score -= 15;
    issues.push({ severity: 'critical', title: 'Missing Viewport Meta Tag', description: 'No viewport tag. The page will not render correctly on mobile.', affected_url: url, fix: 'Add: <meta name="viewport" content="width=device-width, initial-scale=1">' });
  }

  if (!/property=["']og:title["']/i.test(html)) {
    score -= 8;
    issues.push({ severity: 'low', title: 'Missing Open Graph Tags', description: 'No og:title found. Social media shares will show generic previews.', affected_url: url, fix: 'Add og:title, og:description, and og:image meta tags.' });
  }

  const imgTags = html.match(/<img[^>]+>/gi) || [];
  const withoutAlt = imgTags.filter(tag => !/alt=["'][^"']+["']/i.test(tag));
  if (withoutAlt.length > 0) {
    score -= Math.min(15, withoutAlt.length * 3);
    issues.push({ severity: 'medium', title: `${withoutAlt.length} Image(s) Missing Alt Text`, description: `${withoutAlt.length} image(s) have empty or missing alt attributes, hurting accessibility and image SEO.`, affected_url: url, fix: 'Add descriptive alt text to all images.' });
  }

  if (!hasSitemap) {
    score -= 5;
    const baseUrl = (() => { try { return new URL(url).origin; } catch { return url; } })();
    issues.push({ severity: 'low', title: 'No Sitemap Found', description: `No XML sitemap found at ${baseUrl}/sitemap.xml (returned 404 or unreachable).`, affected_url: `${baseUrl}/sitemap.xml`, fix: 'Create an XML sitemap and submit it to Google Search Console.' });
  }

  return { score: Math.max(0, score), issues };
}

function extractPsiIssues(audits: Record<string, { score: number; title: string; description: string }>, url: string): AuditIssue[] {
  const known: Record<string, { severity: 'critical' | 'medium' | 'low'; fix: string }> = {
    'render-blocking-resources': { severity: 'medium', fix: 'Add defer or async to non-critical scripts. Inline critical CSS.' },
    'unused-javascript':         { severity: 'medium', fix: 'Remove or defer unused JavaScript bundles.' },
    'unused-css-rules':          { severity: 'low',    fix: 'Use PurgeCSS or similar tools to remove unused styles.' },
    'uses-optimized-images':     { severity: 'medium', fix: 'Convert images to WebP and compress them.' },
    'uses-text-compression':     { severity: 'medium', fix: 'Enable gzip or Brotli compression on your server.' },
    'uses-long-cache-ttl':       { severity: 'low',    fix: 'Set Cache-Control headers with max-age ≥ 31536000 for static assets.' },
    'dom-size':                  { severity: 'low',    fix: 'Reduce DOM to under 1,500 elements.' },
    'uses-http2':                { severity: 'medium', fix: 'Upgrade your server or CDN to support HTTP/2.' },
    'largest-contentful-paint':  { severity: 'critical', fix: 'Optimize your largest image or text block. Use a CDN and preload key resources.' },
    'cumulative-layout-shift':   { severity: 'medium', fix: 'Set explicit width and height on images and embeds to prevent layout shift.' },
    'total-blocking-time':       { severity: 'medium', fix: 'Break up long JavaScript tasks into smaller chunks.' },
    'server-response-time':      { severity: 'critical', fix: 'Reduce server response time (TTFB) to under 600ms. Use caching or a faster host.' },
    'uses-rel-preconnect':       { severity: 'low',    fix: 'Add <link rel="preconnect"> for critical third-party origins.' },
    'efficient-animated-content':{ severity: 'low',    fix: 'Replace GIF animations with video (MP4/WebM) for smaller file sizes.' },
  };

  return Object.entries(known)
    .filter(([key]) => {
      const a = audits[key];
      return a && a.score !== null && a.score !== undefined && a.score < 0.9;
    })
    .map(([key, meta]) => ({
      severity: meta.severity,
      title: audits[key].title || key,
      description: audits[key].description || '',
      affected_url: url,
      fix: meta.fix,
    }));
}
