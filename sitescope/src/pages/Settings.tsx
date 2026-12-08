import { useState } from 'react';
import { Check, CreditCard, Bell, User, Trash2 } from 'lucide-react';

export function Settings() {
  const [saved, setSaved] = useState(false);
  const [alerts, setAlerts] = useState({ down: true, up: true, ssl: true, audit: false });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const plans = [
    { name: 'Free', price: '$0/mo', sites: '1 website', current: true },
    { name: 'Pro', price: '$19/mo', sites: '10 websites', current: false },
    { name: 'Agency', price: '$49/mo', sites: 'Unlimited websites', current: false },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-xl font-bold">Settings</h1>

      {/* Profile */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-5">
          <User size={16} className="text-gray-600" />
          <h2 className="font-semibold">Profile</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Full name</label>
            <input defaultValue="Destiny" className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
            <input defaultValue="destiny@example.com" disabled className="w-full border border-gray-200 bg-gray-50 rounded-lg px-3 py-2.5 text-sm text-gray-500 cursor-not-allowed" />
            <p className="text-xs text-gray-400 mt-1">Email cannot be changed here.</p>
          </div>
          <button onClick={handleSave}
            className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-medium px-5 py-2 rounded-lg transition-colors text-sm">
            {saved ? <><Check size={14} /> Saved!</> : 'Save changes'}
          </button>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-5">
          <Bell size={16} className="text-gray-600" />
          <h2 className="font-semibold">Notifications</h2>
        </div>
        <div className="space-y-3">
          {[
            { key: 'down' as const, label: 'Website goes down', desc: 'Get alerted immediately when a site goes offline.' },
            { key: 'up' as const, label: 'Website comes back online', desc: 'Know when a site recovers.' },
            { key: 'ssl' as const, label: 'SSL certificate expiring', desc: 'Alert 30 days before expiry.' },
            { key: 'audit' as const, label: 'Audit completed', desc: 'Get notified when a scheduled audit finishes.' },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-start justify-between p-3 rounded-lg hover:bg-gray-50">
              <div>
                <p className="text-sm font-medium">{label}</p>
                <p className="text-xs text-gray-500">{desc}</p>
              </div>
              <button onClick={() => setAlerts(a => ({ ...a, [key]: !a[key] }))}
                className={`relative w-10 h-5 rounded-full transition-colors flex-shrink-0 mt-0.5 ${alerts[key] ? 'bg-green-500' : 'bg-gray-300'}`}>
                <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${alerts[key] ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Plan & Billing */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-5">
          <CreditCard size={16} className="text-gray-600" />
          <h2 className="font-semibold">Plan & Billing</h2>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {plans.map(p => (
            <div key={p.name} className={`rounded-xl border-2 p-4 text-center ${p.current ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}>
              {p.current && <span className="text-xs font-semibold text-green-600 block mb-1">CURRENT PLAN</span>}
              <p className="font-bold">{p.name}</p>
              <p className="text-sm text-gray-600">{p.price}</p>
              <p className="text-xs text-gray-500 mt-1">{p.sites}</p>
              {!p.current && (
                <button className="mt-3 w-full bg-green-500 hover:bg-green-600 text-white text-xs font-medium py-1.5 rounded-lg transition-colors">
                  Upgrade
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Danger zone */}
      <div className="bg-white rounded-xl border border-red-200 p-6">
        <div className="flex items-center gap-2 mb-5">
          <Trash2 size={16} className="text-red-500" />
          <h2 className="font-semibold text-red-600">Danger zone</h2>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Delete account</p>
            <p className="text-xs text-gray-500">Permanently delete your account and all data. This cannot be undone.</p>
          </div>
          <button className="bg-red-50 hover:bg-red-100 text-red-600 text-sm font-medium px-4 py-2 rounded-lg border border-red-200 transition-colors">
            Delete account
          </button>
        </div>
      </div>
    </div>
  );
}
