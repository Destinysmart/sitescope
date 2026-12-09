export type WebsiteStatus = 'online' | 'down' | 'warning';

export interface Website {
  id: string;
  name: string;
  url: string;
  status: WebsiteStatus;
  uptime: number;
  lastChecked: string;
  lastAuditScore: number | null;
  responseTime: number;
  createdAt: string;
}

export interface Issue {
  id: string;
  severity: 'critical' | 'medium' | 'low';
  title: string;
  description: string;
  affectedUrl: string;
  fix: string;
}

export interface Audit {
  id: string;
  websiteId: string;
  overallScore: number;
  technicalSeo: number;
  onpageSeo: number;
  performance: number;
  accessibility: number;
  security: number;
  issues: Issue[];
  createdAt: string;
  status: 'completed' | 'running' | 'failed';
}

export interface Alert {
  id: string;
  websiteId: string;
  websiteName: string;
  type: 'down' | 'up' | 'ssl_expiry' | 'audit_complete';
  message: string;
  read: boolean;
  createdAt: string;
}

export const MOCK_WEBSITES: Website[] = [
  {
    id: 'w1',
    name: 'Acme Corp',
    url: 'https://acme.com',
    status: 'online',
    uptime: 99.8,
    lastChecked: new Date(Date.now() - 3 * 60000).toISOString(),
    lastAuditScore: 82,
    responseTime: 320,
    createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
  },
  {
    id: 'w2',
    name: 'TechStartup',
    url: 'https://techstartup.io',
    status: 'warning',
    uptime: 97.2,
    lastChecked: new Date(Date.now() - 5 * 60000).toISOString(),
    lastAuditScore: 67,
    responseTime: 890,
    createdAt: new Date(Date.now() - 14 * 86400000).toISOString(),
  },
  {
    id: 'w3',
    name: 'Local Bakery',
    url: 'https://localbakery.ng',
    status: 'down',
    uptime: 94.1,
    lastChecked: new Date(Date.now() - 8 * 60000).toISOString(),
    lastAuditScore: 45,
    responseTime: 0,
    createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
  },
];

const ISSUES_W1: Issue[] = [
  { id: 'i1', severity: 'medium', title: 'Missing meta descriptions', description: '8 pages are missing meta descriptions, reducing click-through rates from search results.', affectedUrl: 'https://acme.com/about', fix: 'Add a unique meta description of 150–160 characters to each page.' },
  { id: 'i2', severity: 'low', title: 'Images missing alt text', description: '12 images have no alt attribute, hurting accessibility and image SEO.', affectedUrl: 'https://acme.com/products', fix: 'Add descriptive alt text to every content image.' },
  { id: 'i3', severity: 'medium', title: 'Slow page load on mobile', description: 'Mobile performance score is 61. Large images are not being compressed.', affectedUrl: 'https://acme.com', fix: 'Convert images to WebP format and add lazy loading.' },
];

const ISSUES_W2: Issue[] = [
  { id: 'i4', severity: 'critical', title: 'Broken internal links', description: '3 internal links return 404 errors, harming crawlability and user experience.', affectedUrl: 'https://techstartup.io/blog', fix: 'Update or remove the broken links on the blog index page.' },
  { id: 'i5', severity: 'critical', title: 'Missing H1 tag', description: 'The homepage has no H1 heading. Search engines use H1 to understand the page topic.', affectedUrl: 'https://techstartup.io', fix: 'Add a single, descriptive H1 tag to the homepage.' },
  { id: 'i6', severity: 'medium', title: 'Duplicate page titles', description: '5 pages share the same title tag, confusing search engines.', affectedUrl: 'https://techstartup.io/features', fix: 'Write a unique title for every page.' },
  { id: 'i7', severity: 'low', title: 'No sitemap found', description: 'No XML sitemap was detected. This slows down search engine discovery.', affectedUrl: 'https://techstartup.io/sitemap.xml', fix: 'Generate and submit an XML sitemap to Google Search Console.' },
];

const ISSUES_W3: Issue[] = [
  { id: 'i8', severity: 'critical', title: 'SSL certificate expired', description: 'The SSL certificate expired 3 days ago. Visitors see a security warning.', affectedUrl: 'https://localbakery.ng', fix: 'Renew your SSL certificate immediately through your hosting provider.' },
  { id: 'i9', severity: 'critical', title: 'Site returning 503 error', description: 'The website is currently returning a server error to all visitors.', affectedUrl: 'https://localbakery.ng', fix: 'Contact your hosting provider. The server may be overloaded or misconfigured.' },
  { id: 'i10', severity: 'critical', title: 'No HTTPS redirect', description: 'HTTP requests are not automatically redirected to HTTPS.', affectedUrl: 'http://localbakery.ng', fix: 'Add a 301 redirect from HTTP to HTTPS in your server or .htaccess configuration.' },
];

export const MOCK_AUDITS: Audit[] = [
  {
    id: 'a1', websiteId: 'w1', overallScore: 82,
    technicalSeo: 76, onpageSeo: 84, performance: 92, accessibility: 89, security: 95,
    issues: ISSUES_W1, createdAt: new Date(Date.now() - 2 * 86400000).toISOString(), status: 'completed',
  },
  {
    id: 'a2', websiteId: 'w2', overallScore: 67,
    technicalSeo: 54, onpageSeo: 61, performance: 72, accessibility: 78, security: 88,
    issues: ISSUES_W2, createdAt: new Date(Date.now() - 1 * 86400000).toISOString(), status: 'completed',
  },
  {
    id: 'a3', websiteId: 'w3', overallScore: 45,
    technicalSeo: 22, onpageSeo: 48, performance: 35, accessibility: 60, security: 15,
    issues: ISSUES_W3, createdAt: new Date(Date.now() - 86400000 / 2).toISOString(), status: 'completed',
  },
];

export const MOCK_ALERTS: Alert[] = [
  { id: 'al1', websiteId: 'w3', websiteName: 'Local Bakery', type: 'down', message: 'localbakery.ng went down — server returned 503', read: false, createdAt: new Date(Date.now() - 2 * 3600000).toISOString() },
  { id: 'al2', websiteId: 'w3', websiteName: 'Local Bakery', type: 'ssl_expiry', message: 'SSL certificate expired 3 days ago', read: false, createdAt: new Date(Date.now() - 3 * 86400000).toISOString() },
  { id: 'al3', websiteId: 'w2', websiteName: 'TechStartup', type: 'audit_complete', message: 'Audit complete — score 67/100, 4 issues found', read: true, createdAt: new Date(Date.now() - 1 * 86400000).toISOString() },
  { id: 'al4', websiteId: 'w1', websiteName: 'Acme Corp', type: 'audit_complete', message: 'Audit complete — score 82/100', read: true, createdAt: new Date(Date.now() - 2 * 86400000).toISOString() },
];

export function generateUptimeData(days = 30) {
  return Array.from({ length: days }, (_, i) => ({
    day: `Day ${i + 1}`,
    uptime: 95 + Math.random() * 5,
    responseTime: 200 + Math.random() * 400,
  }));
}

export function runMockAudit(url: string): Omit<Audit, 'id' | 'websiteId' | 'createdAt'> {
  const base = 50 + Math.floor(Math.random() * 40);
  return {
    overallScore: base,
    technicalSeo: base - 5 + Math.floor(Math.random() * 15),
    onpageSeo: base - 3 + Math.floor(Math.random() * 15),
    performance: base + Math.floor(Math.random() * 20),
    accessibility: base + 5 + Math.floor(Math.random() * 15),
    security: base + 10 + Math.floor(Math.random() * 10),
    status: 'completed',
    issues: [
      { id: 'ni1', severity: 'medium', title: 'Missing meta descriptions', description: 'Several pages lack meta descriptions.', affectedUrl: url, fix: 'Add a unique meta description to each page.' },
      { id: 'ni2', severity: 'low', title: 'Images missing alt text', description: 'Some images have no alt attribute.', affectedUrl: url + '/images', fix: 'Add descriptive alt text to all images.' },
      { id: 'ni3', severity: 'low', title: 'No sitemap detected', description: 'No XML sitemap was found.', affectedUrl: url + '/sitemap.xml', fix: 'Generate and submit an XML sitemap.' },
    ],
  };
}
