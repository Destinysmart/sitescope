import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, Users, Briefcase, CheckCircle, ArrowRight, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export function Onboarding() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [step, setStep] = useState(0);
  const [url, setUrl] = useState('');
  const [siteName, setSiteName] = useState('');
  const [role, setRole] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const roles = [
    { id: 'own', icon: Globe, label: 'Manage my own site', desc: "I want to monitor and improve my own website." },
    { id: 'clients', icon: Briefcase, label: 'Manage client websites', desc: "I'm a freelancer or agency managing sites for others." },
    { id: 'both', icon: Users, label: 'Both', desc: "I manage my own site and client websites." },
  ];

  const handleAddWebsite = async () => {
    if (!user) return;
    setSaving(true);
    setError(null);
    const normalizedUrl = url.startsWith('http') ? url : `https://${url}`;
    const { error } = await supabase.from('websites').insert({
      user_id: user.id,
      name: siteName,
      url: normalizedUrl,
      status: 'pending',
      uptime: 100,
      response_ms: 0,
      monitoring_interval: 15,
    });
    setSaving(false);
    if (error) { setError(error.message); return; }
    setStep(1);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="flex gap-2 mb-8">
          {[0, 1, 2].map(i => (
            <div key={i} className={cn('h-1.5 flex-1 rounded-full transition-colors', i <= step ? 'bg-green-500' : 'bg-gray-200')} />
          ))}
        </div>

        {step === 0 && (
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
            <Globe size={32} className="text-green-500 mb-4" />
            <h2 className="text-2xl font-bold mb-1">Add your first website</h2>
            <p className="text-gray-500 text-sm mb-6">We'll start monitoring it right away.</p>
            {error && (
              <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 rounded-lg px-3 py-2.5 mb-4 text-sm">
                <AlertCircle size={15} className="mt-0.5 flex-shrink-0" />{error}
              </div>
            )}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Website name</label>
                <input value={siteName} onChange={e => setSiteName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="e.g. Acme Corp, My Portfolio" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Website URL</label>
                <input value={url} onChange={e => setUrl(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="https://example.com" />
              </div>
            </div>
            <button onClick={handleAddWebsite} disabled={!url || !siteName || saving}
              className="mt-6 w-full bg-green-500 hover:bg-green-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
              {saving ? 'Adding…' : <><span>Continue</span><ArrowRight size={16} /></>}
            </button>
          </div>
        )}

        {step === 1 && (
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
            <Briefcase size={32} className="text-green-500 mb-4" />
            <h2 className="text-2xl font-bold mb-1">How will you use SiteScope?</h2>
            <p className="text-gray-500 text-sm mb-6">We'll personalise your experience accordingly.</p>
            <div className="space-y-3">
              {roles.map(r => (
                <button key={r.id} onClick={() => setRole(r.id)}
                  className={cn('w-full flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-colors',
                    role === r.id ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-gray-300')}>
                  <r.icon size={20} className={cn('mt-0.5 flex-shrink-0', role === r.id ? 'text-green-600' : 'text-gray-400')} />
                  <div>
                    <p className="font-medium text-sm">{r.label}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{r.desc}</p>
                  </div>
                </button>
              ))}
            </div>
            <button onClick={() => setStep(2)} disabled={!role}
              className="mt-6 w-full bg-green-500 hover:bg-green-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
              <span>Continue</span><ArrowRight size={16} />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle size={36} className="text-green-500" />
            </div>
            <h2 className="text-2xl font-bold mb-2">You're all set!</h2>
            <p className="text-gray-500 text-sm mb-2">
              <strong>{siteName}</strong> has been added and monitoring has started.
            </p>
            <p className="text-gray-400 text-xs mb-8">You'll get an alert if your site goes down.</p>
            <button onClick={() => navigate('/dashboard')}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-lg transition-colors text-base">
              Go to dashboard →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
