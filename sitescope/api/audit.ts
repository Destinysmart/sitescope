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
    const psiUrl = `${PSI_BASE}?url=${encodeURIComponent(url)}&strategy=mobile&category=performance&category=accessibility&category=best-practices&category=seo${apiKey ? `&key=${apiKey}` : ''}`;

    const [psiRes, pageRes] = await Promise.allSettled([
      fetch(psiUrl, { signal: AbortSignal.timeout(25000) }),
      fetch(url, {
        method: 'GET',
        headers: { 'User-Agent': 'Mozilla/5.0 SiteScope/1.0 Audit Bot' },
        signal: AbortSignal.timeout(10000),
      }),
    ]);

    let psiData: Record<string, unknown> | null = null;
    let pageHtml = '';
    let responseHeaders: Record<string, string> = {};

    if (psiRes.status === 'fulfilled' && psiRes.value.ok) {
      psiData = await psiRes.value.json() as Record<string, unknown>;
    }

    if (pageRes.status === 'fulfilled' && pageRes.value.ok) {
      pageHtml = await pageRes.value.text();
      pageRes.value.headers.forEach((value, key) => {
        responseHeaders[key.toLowerCase()] = value;
      });
    }

    const categories = (psiData?.lighthouseResult as Record<string, unknown>)?.categories as Record<string, { score: number }> || {};
    const audits = (psiData?.lighthouseResult as Record<string, unknown>)?.audits as Record<string, { score: number; title: string; description: string }> || {};

    const performance = Math.round((categories.performance?.score ?? 0.5) * 100);
    const accessibility = Math.round((categories.accessibility?.score ?? 0.5) * 100);
    const seoLh = Math.round((categories.seo?.score ?? 0.5) * 100);
    const bestPractices = Math.round((categories['best-practices']?.score ?? 0.5) * 100);

    const securityResult = checkSecurityHeaders(responseHeaders, url);
    const onPageResult = analyzeOnPageSeo(pageHtml, url);

    const security = securityResult.score;
    const onpage_seo = onPageResult.score;
    const technical_seo = Math.round(seoLh * 0.6 + bestPractices * 0.4);
    const overall_score = Math.round(
      performance * 0.30 +
      accessibility * 0.15 +
      technical_seo * 0.20 +
      onpage_seo * 0.15 +
      security * 0.20
    );

    const issues: AuditIssue[] = [
      ...extractPsiIssues(audits, url),
      ...securityResult.issues,
      ...onPageResult.issues,
    ].sort((a, b) => {
      const order = { critical: 0, medium: 1, low: 2 };
      return order[a.severity] - order[b.severity];
    }).slice(0, 20);

    return res.status(200).json({
      overall_score,
      technical_seo,
      onpage_seo,
      performance,
      accessibility,
      security,
      issues,
      source: psiData ? 'pagespeed' : 'fallback',
    });
  } catch (err) {
    console.error('Audit error:', err);
    return res.status(500).json({ error: 'Audit failed', details: String(err) });
  }
}

function checkSecurityHeaders(headers: Record<string, string>, url: string): { score: number; issues: AuditIssue[] } {
  const issues: AuditIssue[] = [];
  let score = 100;
  const isHttps = url.startsWith('https://');

  if (!isHttps) {
    score -= 30;
    issues.push({ severity: 'critical', title: 'Site Not Using HTTPS', description: 'The site is served over HTTP, not HTTPS. All data is sent in plain text.', affected_url: url, fix: 'Install an SSL certificate and redirect all HTTP traffic to HTTPS.' });
  }
  if (isHttps && !headers['strict-transport-security']) {
    score -= 20;
    issues.push({ severity: 'critical', title: 'Missing HSTS Header', description: 'HTTP Strict Transport Security (HSTS) is not set. Browsers may allow insecure connections.', affected_url: url, fix: 'Add: Strict-Transport-Security: max-age=31536000; includeSubDomains; preload' });
  }
  if (!headers['x-content-type-options']) {
    score -= 10;
    issues.push({ severity: 'medium', title: 'Missing X-Content-Type-Options', description: 'Browsers can MIME-sniff responses, which may enable XSS attacks.', affected_url: url, fix: 'Add header: X-Content-Type-Options: nosniff' });
  }
  if (!headers['x-frame-options'] && !(headers['content-security-policy'] || '').includes('frame-ancestors')) {
    score -= 15;
    issues.push({ severity: 'medium', title: 'Clickjacking Vulnerability', description: 'No X-Frame-Options or CSP frame-ancestors directive. The site can be embedded in iframes.', affected_url: url, fix: 'Add header: X-Frame-Options: SAMEORIGIN' });
  }
  if (!headers['content-security-policy']) {
    score -= 15;
    issues.push({ severity: 'medium', title: 'No Content Security Policy', description: 'Missing CSP header increases risk of XSS and data injection attacks.', affected_url: url, fix: 'Add a Content-Security-Policy header. Start with: default-src \'self\'' });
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

function analyzeOnPageSeo(html: string, url: string): { score: number; issues: AuditIssue[] } {
  const issues: AuditIssue[] = [];
  let score = 100;
  if (!html) return { score: 50, issues: [{ severity: 'medium', title: 'Page Could Not Be Fetched', description: 'SiteScope could not download the page HTML for analysis.', affected_url: url, fix: 'Ensure the page is publicly accessible and not blocking crawlers.' }] };

  const titleMatch = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  const title = titleMatch?.[1]?.trim() || '';
  const descMatch = html.match(/meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) || html.match(/meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
  const desc = descMatch?.[1]?.trim() || '';

  if (!title) {
    score -= 25;
    issues.push({ severity: 'critical', title: 'Missing Page Title', description: 'The page has no <title> tag. This is critical for SEO and CTR.', affected_url: url, fix: 'Add a unique, descriptive <title> tag (50–60 characters).' });
  } else if (title.length > 70) {
    score -= 10;
    issues.push({ severity: 'medium', title: 'Title Tag Too Long', description: `Title is ${title.length} chars. Google truncates titles over ~60 chars.`, affected_url: url, fix: 'Shorten the title to 50–60 characters.' });
  } else if (title.length < 20) {
    score -= 8;
    issues.push({ severity: 'low', title: 'Title Tag Too Short', description: `Title is only ${title.length} chars. Use more descriptive language.`, affected_url: url, fix: 'Expand the title to 50–60 characters with target keywords.' });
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
  }

  const h1Matches = html.match(/<h1[^>]*>/gi);
  if (h1Matches && h1Matches.length > 1) {
    score -= 8;
    issues.push({ severity: 'low', title: 'Multiple H1 Tags', description: `Found ${h1Matches.length} H1 tags. Each page should have exactly one.`, affected_url: url, fix: 'Keep only one H1 per page. Use H2–H6 for subheadings.' });
  }

  if (!/rel=["']canonical["']/i.test(html)) {
    score -= 10;
    issues.push({ severity: 'low', title: 'Missing Canonical Tag', description: 'No canonical URL set. Duplicate content issues may hurt rankings.', affected_url: url, fix: 'Add <link rel="canonical" href="' + url + '"> to the <head>.' });
  }

  if (!/name=["']viewport["']/i.test(html)) {
    score -= 15;
    issues.push({ severity: 'critical', title: 'Missing Viewport Meta Tag', description: 'No viewport tag found. The page will not render correctly on mobile.', affected_url: url, fix: 'Add: <meta name="viewport" content="width=device-width, initial-scale=1">' });
  }

  if (!/property=["']og:title["']/i.test(html)) {
    score -= 8;
    issues.push({ severity: 'low', title: 'Missing Open Graph Tags', description: 'No og:title found. Social media shares will show generic previews.', affected_url: url, fix: 'Add og:title, og:description, and og:image meta tags.' });
  }

  const imgTags = html.match(/<img[^>]+>/gi) || [];
  const imgsWithoutAlt = imgTags.filter(tag => !/alt=["'][^"']*["']/i.test(tag) || /alt=["']\s*["']/i.test(tag));
  if (imgsWithoutAlt.length > 0) {
    score -= Math.min(15, imgsWithoutAlt.length * 3);
    issues.push({ severity: 'medium', title: `${imgsWithoutAlt.length} Image(s) Missing Alt Text`, description: `${imgsWithoutAlt.length} image(s) have empty or missing alt attributes, hurting accessibility and image SEO.`, affected_url: url, fix: 'Add descriptive alt text to all images.' });
  }

  if (!/\/sitemap\.xml/i.test(html) && !/sitemap/i.test(html)) {
    score -= 5;
    issues.push({ severity: 'low', title: 'No Sitemap Reference Found', description: 'No sitemap link found on the page. Sitemaps help search engines crawl your site.', affected_url: url + '/sitemap.xml', fix: 'Create an XML sitemap and submit it to Google Search Console.' });
  }

  return { score: Math.max(0, score), issues };
}

function extractPsiIssues(audits: Record<string, { score: number; title: string; description: string }>, url: string): AuditIssue[] {
  const known: Record<string, { severity: 'critical' | 'medium' | 'low'; fix: string }> = {
    'render-blocking-resources': { severity: 'medium', fix: 'Add defer or async to non-critical scripts. Inline critical CSS.' },
    'unused-javascript': { severity: 'medium', fix: 'Remove or defer unused JavaScript bundles.' },
    'unused-css-rules': { severity: 'low', fix: 'Use PurgeCSS or similar tools to remove unused styles.' },
    'uses-optimized-images': { severity: 'medium', fix: 'Convert images to WebP and compress them.' },
    'uses-text-compression': { severity: 'medium', fix: 'Enable gzip or Brotli on your server.' },
    'uses-long-cache-ttl': { severity: 'low', fix: 'Set Cache-Control headers with max-age ≥ 31536000 for static assets.' },
    'dom-size': { severity: 'low', fix: 'Reduce DOM to under 1,500 elements by removing unnecessary nodes.' },
    'uses-http2': { severity: 'medium', fix: 'Upgrade your server or CDN to support HTTP/2.' },
    'largest-contentful-paint': { severity: 'critical', fix: 'Optimize your largest image or text block. Use a CDN and preload key resources.' },
    'cumulative-layout-shift': { severity: 'medium', fix: 'Set explicit width and height on images and embeds to prevent layout shift.' },
    'total-blocking-time': { severity: 'medium', fix: 'Break up long JavaScript tasks into smaller chunks.' },
    'server-response-time': { severity: 'critical', fix: 'Reduce server response time (TTFB) to under 600ms. Use caching or a faster host.' },
    'uses-rel-preconnect': { severity: 'low', fix: 'Add <link rel="preconnect"> for critical third-party origins.' },
    'efficient-animated-content': { severity: 'low', fix: 'Replace GIF animations with video (MP4/WebM) for smaller file sizes.' },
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
