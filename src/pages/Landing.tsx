import { Link } from 'react-router-dom';
import { Radar, CheckCircle, TrendingUp, FileText, Globe, Bell, Shield } from 'lucide-react';

const features = [
  { icon: Bell, title: '24/7 Uptime Monitoring', desc: 'Get instant alerts when any website goes down. Never let a client find the problem before you do.' },
  { icon: TrendingUp, title: 'SEO & Performance Audits', desc: 'Deep audits covering technical SEO, on-page health, Core Web Vitals and security in one scan.' },
  { icon: FileText, title: 'Professional Client Reports', desc: 'Generate branded PDF reports you can send directly to clients. Look professional, save hours.' },
  { icon: Globe, title: 'Multi-site Dashboard', desc: 'All your client websites in one place. See health scores, uptime and issues at a glance.' },
];

const plans = [
  { name: 'Free', price: '$0', period: '/month', sites: '1 website', features: ['Manual audits only', 'Basic monitoring', 'Standard reports', '7-day history'], cta: 'Get started free', highlight: false },
  { name: 'Pro', price: '$19', period: '/month', sites: '10 websites', features: ['Uptime monitoring', 'Full SEO audits', 'Professional PDF reports', 'Unlimited history', 'Email alerts'], cta: 'Start Pro trial', highlight: true },
  { name: 'Agency', price: '$49', period: '/month', sites: 'Unlimited websites', features: ['Everything in Pro', 'Branded white-label reports', 'Client workspaces', 'Team access', 'Priority support'], cta: 'Start Agency trial', highlight: false },
];

const testimonials = [
  { name: 'Sarah O.', role: 'Freelance Web Developer', text: 'I manage 20 client sites. SiteScope saves me at least 5 hours a week on manual checks and report writing.' },
  { name: 'Marcus T.', role: 'Digital Agency Owner', text: 'The client reports are brilliant. Clients actually understand their website health now, which makes upselling maintenance easy.' },
  { name: 'Amaka E.', role: 'Business Owner', text: 'My developer recommended SiteScope. I finally understand what\'s wrong with my website and what to fix first.' },
];

export function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 sticky top-0 bg-white z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <Radar size={18} className="text-white" />
            </div>
            <span className="font-bold text-lg">SiteScope</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm text-gray-600 hover:text-gray-900">Sign in</Link>
            <Link to="/signup" className="bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
              Get started free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-800 text-white py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-400 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
            Monitor. Audit. Report.
          </div>
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Manage all your client websites<br />
            <span className="text-green-400">in one place.</span>
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Get instant alerts when sites go down, run deep SEO audits, and generate professional client reports — all from one dashboard.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/signup" className="bg-green-500 hover:bg-green-400 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-lg">
              Start for free — no credit card needed
            </Link>
          </div>
          <p className="text-slate-500 text-sm mt-4">Free forever · No credit card · Set up in 2 minutes</p>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4">Managing client websites is a mess.</h2>
          <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">You're checking sites manually, writing reports from scratch, and finding out about problems when clients email you.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Missed downtime', desc: 'Clients discover their site is down before you do — damaging trust and your reputation.' },
              { title: 'Manual audit reports', desc: 'Hours spent writing SEO reports that could be generated in seconds.' },
              { title: 'No clear priorities', desc: 'Generic SEO tools give you 100 issues with no guidance on what actually matters.' },
            ].map(p => (
              <div key={p.title} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-red-500 text-lg">×</span>
                </div>
                <h3 className="font-semibold mb-2">{p.title}</h3>
                <p className="text-sm text-gray-500">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4">Everything you need, nothing you don't.</h2>
          <p className="text-gray-500 text-center mb-12">Built specifically for freelancers and agencies who manage multiple websites.</p>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4">
                <div className="w-11 h-11 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon size={22} className="text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{title}</h3>
                  <p className="text-gray-500 text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4">Simple, honest pricing.</h2>
          <p className="text-gray-500 text-center mb-12">Start free. Upgrade when you need more. Cancel anytime.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map(plan => (
              <div key={plan.name} className={`rounded-2xl p-7 border ${plan.highlight ? 'bg-slate-900 border-slate-700 text-white ring-2 ring-green-500' : 'bg-white border-gray-200'}`}>
                {plan.highlight && <div className="text-xs font-semibold text-green-400 mb-3">MOST POPULAR</div>}
                <div className="mb-6">
                  <p className={`text-sm font-medium mb-1 ${plan.highlight ? 'text-slate-400' : 'text-gray-500'}`}>{plan.name}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className={`text-sm ${plan.highlight ? 'text-slate-400' : 'text-gray-500'}`}>{plan.period}</span>
                  </div>
                  <p className={`text-sm mt-1 ${plan.highlight ? 'text-slate-300' : 'text-gray-600'}`}>{plan.sites}</p>
                </div>
                <ul className="space-y-2.5 mb-7">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle size={15} className="text-green-500 flex-shrink-0" />
                      <span className={plan.highlight ? 'text-slate-300' : 'text-gray-600'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/signup"
                  className={`block text-center py-2.5 rounded-xl font-medium text-sm transition-colors ${plan.highlight ? 'bg-green-500 hover:bg-green-400 text-white' : 'bg-gray-900 hover:bg-gray-800 text-white'}`}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Trusted by website professionals.</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.name} className="bg-white rounded-xl p-6 border border-gray-200">
                <p className="text-gray-700 text-sm mb-5 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <Shield size={40} className="text-green-400 mx-auto mb-5" />
          <h2 className="text-3xl font-bold mb-4">Start monitoring your websites today.</h2>
          <p className="text-slate-400 mb-8">Join freelancers and agencies who use SiteScope to deliver better work for their clients.</p>
          <Link to="/signup" className="inline-block bg-green-500 hover:bg-green-400 text-white font-semibold px-10 py-4 rounded-xl transition-colors text-lg">
            Get started — it's free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-green-500 rounded flex items-center justify-center">
              <Radar size={13} className="text-white" />
            </div>
            <span className="font-semibold text-sm">SiteScope</span>
          </div>
          <p className="text-sm text-gray-500">© 2026 SiteScope. Website health and monitoring for professionals.</p>
        </div>
      </footer>
    </div>
  );
}
