import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, ExternalLink, ArrowLeft, AlertCircle, Globe } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { DbWebsite } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { StatusBadge } from '../components/StatusBadge';
import { ScoreRing } from '../components/ScoreRing';
import { timeAgo } from '../lib/utils';

export function Websites() {
  const { user } = useAuth();
  const [websites, setWebsites] = useState<DbWebsite[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase.from('websites').select('*').eq('user_id', user.id).order('created_at', { ascending: false })
      .then(({ data }) => { setWebsites(data || []); setLoading(false); });
  }, [user]);

  if (loading) {
    return <div className="flex items-center justify-center py-20"><div className="animate-spin rounded-full h-7 w-7 border-b-2 border-green-500" /></div>;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Websites</h1>
        <Link to="/dashboard/websites/new"
          className="flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-3 py-2 rounded-lg transition-colors">
          <Plus size={15} /> Add website
        </Link>
      </div>

      {websites.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-16 text-center">
          <Globe size={40} className="text-gray-300 mx-auto mb-4" />
          <h2 className="font-semibold text-lg mb-1">No websites yet</h2>
          <p className="text-gray-500 text-sm mb-5">Add your first website to start monitoring it.</p>
          <Link to="/dashboard/websites/new"
            className="inline-flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            <Plus size={15} /> Add website
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {websites.map(w => (
            <Link key={w.id} to={`/dashboard/websites/${w.id}`}
              className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-sm transition-shadow flex items-center justify-between">
              <div className="flex items-center gap-5">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 font-bold text-sm">
                  {w.name[0].toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{w.name}</span>
                    <StatusBadge status={w.status} />
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                    <span>{w.url.replace(/^https?:\/\//, '')}</span><ExternalLink size={10} />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-8 text-sm">
                <div className="text-center">
                  <p className="text-xs text-gray-500">Uptime</p>
                  <p className="font-semibold mt-0.5">{w.uptime}%</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-500">Last checked</p>
                  <p className="font-semibold mt-0.5">{w.last_checked_at ? timeAgo(w.last_checked_at) : 'Never'}</p>
                </div>
                {w.last_audit_score ? (
                  <ScoreRing score={w.last_audit_score} size="sm" label="Score" />
                ) : (
                  <div className="text-center">
                    <p className="text-xs text-gray-400">Not audited</p>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function AddWebsite() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [interval, setInterval] = useState('15');
  const [alertEmail, setAlertEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setError(null);
    setLoading(true);
    const normalizedUrl = url.startsWith('http') ? url : `https://${url}`;
    const { error } = await supabase.from('websites').insert({
      user_id: user.id,
      name,
      url: normalizedUrl,
      status: 'pending',
      uptime: 100,
      response_ms: 0,
      monitoring_interval: parseInt(interval),
      alert_email: alertEmail || null,
    });
    setLoading(false);
    if (error) { setError(error.message); return; }
    navigate('/dashboard/websites');
  };

  return (
    <div className="max-w-lg mx-auto">
      <Link to="/dashboard/websites" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft size={15} /> Back to websites
      </Link>
      <div className="bg-white rounded-xl border border-gray-200 p-7">
        <h1 className="text-xl font-bold mb-1">Add a website</h1>
        <p className="text-sm text-gray-500 mb-6">We'll start monitoring it immediately after you add it.</p>
        {error && (
          <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 rounded-lg px-3 py-2.5 mb-4 text-sm">
            <AlertCircle size={15} className="mt-0.5 flex-shrink-0" />{error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Website name</label>
            <input value={name} onChange={e => setName(e.target.value)} required
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="e.g. Acme Corp, Client Blog" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Website URL</label>
            <input value={url} onChange={e => setUrl(e.target.value)} required
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="https://example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Monitoring interval</label>
            <select value={interval} onChange={e => setInterval(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white">
              <option value="5">Every 5 minutes</option>
              <option value="15">Every 15 minutes</option>
              <option value="30">Every 30 minutes</option>
              <option value="60">Every hour</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Alert email <span className="text-gray-400 font-normal">(optional)</span></label>
            <input type="email" value={alertEmail} onChange={e => setAlertEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="you@example.com" />
            <p className="text-xs text-gray-400 mt-1">We'll email you when this site goes down or has issues.</p>
          </div>
          <button type="submit" disabled={!name || !url || loading}
            className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium py-2.5 rounded-lg transition-colors">
            {loading ? 'Adding…' : 'Add website & start monitoring'}
          </button>
        </form>
      </div>
    </div>
  );
}
