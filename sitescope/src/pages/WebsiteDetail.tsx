import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, RefreshCw, Settings, ExternalLink, Trash2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { DbWebsite, DbAudit } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { StatusBadge } from '../components/StatusBadge';
import { ScoreRing } from '../components/ScoreRing';
import { formatDate, scoreColor } from '../lib/utils';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

interface WebsiteCheck {
  response_ms: number;
  is_up: boolean;
  checked_at: string;
}

export function WebsiteDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<'overview' | 'audits' | 'reports' | 'settings'>('overview');
  const [website, setWebsite] = useState<DbWebsite | null>(null);
  const [audits, setAudits] = useState<DbAudit[]>([]);
  const [checks, setChecks] = useState<WebsiteCheck[]>([]);
  const [isAuditing, setIsAuditing] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!user || !id) return;
    Promise.all([
      supabase.from('websites').select('*').eq('id', id).eq('user_id', user.id).single(),
      supabase.from('audits').select('*').eq('website_id', id).order('created_at', { ascending: false }),
      supabase.from('website_checks').select('response_ms, is_up, checked_at')
        .eq('website_id', id)
        .order('checked_at', { ascending: false })
        .limit(288), // last 24h at 5-min intervals
    ]).then(([w, a, c]) => {
      setWebsite(w.data);
      setAudits(a.data || []);
      setChecks((c.data || []).reverse());
      setLoading(false);
    });
  }, [id, user]);

  const handleAudit = async () => {
    if (!website || !user) return;
    setIsAuditing(true);

    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: website.url }),
      });

      if (!res.ok) throw new Error(`Audit API returned ${res.status}`);
      const scores = await res.json() as {
        overall_score: number; technical_seo: number; onpage_seo: number;
        performance: number; accessibility: number; security: number;
        issues: { severity: 'critical'|'medium'|'low'; title: string; description: string; affected_url: string; fix: string }[];
        breakdown?: { mobile: Record<string, number|null>; desktop: Record<string, number|null> };
      };

      const auditData = {
        website_id: website.id,
        user_id: user.id,
        overall_score: scores.overall_score,
        technical_seo: scores.technical_seo,
        onpage_seo: scores.onpage_seo,
        performance: scores.performance,
        accessibility: scores.accessibility,
        security: scores.security,
        issues: scores.issues,
        breakdown: scores.breakdown ?? null,
      };

      const { data: newAudit } = await supabase.from('audits').insert(auditData).select().single();
      if (newAudit) {
        setAudits(prev => [newAudit, ...prev]);
        await supabase.from('websites').update({
          last_audit_score: scores.overall_score,
          last_checked_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }).eq('id', website.id);
        await supabase.from('alerts').insert({
          user_id: user.id,
          website_id: website.id,
          website_name: website.name,
          type: 'audit_complete',
          message: `Audit complete — score ${scores.overall_score}/100, ${scores.issues.length} issues found`,
        });
        setWebsite(prev => prev ? { ...prev, last_audit_score: scores.overall_score } : prev);
      }
      setTab('audits');
    } catch (err) {
      console.error('Audit failed:', err);
      alert('Audit failed. Please try again.');
    } finally {
      setIsAuditing(false);
    }
  };

  const handleCheckNow = async () => {
    if (!website) return;
    setIsChecking(true);
    try {
      await fetch('/api/monitor', { method: 'POST' });
      // Reload website + checks after check
      const [w, c] = await Promise.all([
        supabase.from('websites').select('*').eq('id', website.id).single(),
        supabase.from('website_checks').select('response_ms, is_up, checked_at')
          .eq('website_id', website.id)
          .order('checked_at', { ascending: false })
          .limit(288),
      ]);
      if (w.data) setWebsite(w.data);
      setChecks((c.data || []).reverse());
    } finally {
      setIsChecking(false);
    }
  };

  const handleDelete = async () => {
    if (!website || !confirm(`Delete "${website.name}"? This cannot be undone.`)) return;
    setDeleting(true);
    await supabase.from('websites').delete().eq('id', website.id);
    navigate('/dashboard/websites');
  };

  const chartData = checks.map(c => ({
    time: new Date(c.checked_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    responseTime: c.is_up ? c.response_ms : null,
    down: c.is_up ? null : 1,
  }));

  const avgResponse = checks.length
    ? Math.round(checks.filter(c => c.is_up).reduce((s, c) => s + c.response_ms, 0) / (checks.filter(c => c.is_up).length || 1))
    : 0;

  const tabs = ['overview', 'audits', 'reports', 'settings'] as const;

  if (loading) {
    return <div className="flex items-center justify-center py-20"><div className="animate-spin rounded-full h-7 w-7 border-b-2 border-green-500" /></div>;
  }
  if (!website) return <div className="text-center py-20 text-gray-500">Website not found.</div>;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <Link to="/dashboard/websites" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-4">
          <ArrowLeft size={15} /> Back to websites
        </Link>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold">{website.name}</h1>
              <StatusBadge status={website.status} />
            </div>
            <div className="flex items-center gap-1.5 text-sm text-gray-500 mt-1">
              <span>{website.url}</span>
              <ExternalLink size={12} />
            </div>
          </div>
          <button onClick={handleAudit} disabled={isAuditing}
            className="flex items-center gap-2 bg-green-500 hover:bg-green-600 disabled:opacity-60 text-white font-medium px-4 py-2 rounded-lg transition-colors text-sm">
            {isAuditing ? <><RefreshCw size={14} className="animate-spin" /> Running audit…</> : <><Play size={14} /> Run audit</>}
          </button>
          <button onClick={handleCheckNow} disabled={isChecking}
            className="flex items-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 disabled:opacity-60 text-gray-700 font-medium px-4 py-2 rounded-lg transition-colors text-sm">
            <RefreshCw size={14} className={isChecking ? 'animate-spin' : ''} />
            {isChecking ? 'Checking…' : 'Check now'}
          </button>
        </div>
      </div>

      <div className="flex gap-1 bg-gray-100 p-1 rounded-lg w-fit">
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium capitalize transition-colors ${tab === t ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
            {t}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="space-y-5">
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Uptime (30 days)', value: `${website.uptime}%` },
              { label: 'Avg response time', value: avgResponse > 0 ? `${avgResponse}ms` : website.response_ms > 0 ? `${website.response_ms}ms` : 'N/A' },
              { label: 'Last checked', value: website.last_checked_at ? new Date(website.last_checked_at).toLocaleString() : 'Never — click Check now' },
            ].map(s => (
              <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-5">
                <p className="text-xs text-gray-500 mb-1">{s.label}</p>
                <p className="text-xl font-bold">{s.value}</p>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-sm">Response time — last 24 hours</h3>
              {checks.length === 0 && (
                <span className="text-xs text-gray-400">No data yet — click "Check now" to run the first check</span>
              )}
            </div>
            {checks.length > 0 ? (
              <ResponsiveContainer width="100%" height={160}>
                <LineChart data={chartData}>
                  <XAxis dataKey="time" tick={{ fontSize: 10 }} axisLine={false} tickLine={false}
                    interval={Math.floor(chartData.length / 6)} />
                  <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} unit="ms" />
                  <Tooltip
                    contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #E5E7EB' }}
                    formatter={(value) => [`${value}ms`, 'Response time']}
                  />
                  <ReferenceLine y={2000} stroke="#F59E0B" strokeDasharray="4 2" label={{ value: 'Slow', fontSize: 10, fill: '#F59E0B' }} />
                  <Line type="monotone" dataKey="responseTime" stroke="#22C55E" strokeWidth={2} dot={false} connectNulls={false} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-40 flex items-center justify-center bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-400">No checks yet</p>
              </div>
            )}
          </div>

          {checks.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-sm mb-3">Recent checks</h3>
              <div className="space-y-1.5">
                {checks.slice(-20).reverse().map((c, i) => (
                  <div key={i} className="flex items-center gap-3 text-xs">
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${c.is_up ? 'bg-green-400' : 'bg-red-400'}`} />
                    <span className="text-gray-500 w-20 flex-shrink-0">{new Date(c.checked_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    <span className={c.is_up ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
                      {c.is_up ? `${c.response_ms}ms` : 'DOWN'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'audits' && (
        <div className="space-y-4">
          {audits.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <p className="text-gray-500 mb-4">No audits yet. Run your first audit to see results.</p>
              <button onClick={handleAudit} className="bg-green-500 hover:bg-green-600 text-white font-medium px-5 py-2 rounded-lg transition-colors text-sm">
                Run first audit
              </button>
            </div>
          ) : audits.map(audit => (
            <div key={audit.id} className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <ScoreRing score={audit.overall_score} size="md" label="Overall" />
                  <div className="grid grid-cols-5 gap-4">
                    {[
                      ['Technical SEO', audit.technical_seo],
                      ['On-page SEO', audit.onpage_seo],
                      ['Performance', audit.performance],
                      ['Accessibility', audit.accessibility],
                      ['Security', audit.security],
                    ].map(([label, score]) => (
                      <div key={label as string} className="text-center">
                        <p className={`text-lg font-bold ${scoreColor(score as number)}`}>{score}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{label as string}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">{formatDate(audit.created_at)}</p>
                  <p className="text-xs text-gray-400">{audit.issues.length} issues</p>
                  <Link to={`/dashboard/audits/${audit.id}`}
                    className="text-xs text-green-600 font-medium hover:underline mt-1 inline-block">
                    Full report →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'reports' && (
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-semibold">Generated reports</h3>
          </div>
          {audits.length === 0 ? (
            <div className="p-10 text-center text-gray-500 text-sm">No reports yet. Run an audit first.</div>
          ) : (
            <div className="divide-y divide-gray-100">
              {audits.map(a => (
                <div key={a.id} className="flex items-center justify-between p-4">
                  <div>
                    <p className="text-sm font-medium">{website.name} — Audit Report</p>
                    <p className="text-xs text-gray-500">{formatDate(a.created_at)} · Score: {a.overall_score}/100</p>
                  </div>
                  <Link to={`/dashboard/audits/${a.id}`}
                    className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-3 py-1.5 rounded-lg transition-colors">
                    View report
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'settings' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5 max-w-lg">
          <h3 className="font-semibold flex items-center gap-2"><Settings size={16} /> Website settings</h3>
          {[
            { label: 'Website name', value: website.name },
            { label: 'URL', value: website.url },
            { label: 'Monitoring interval', value: `${website.monitoring_interval} minutes` },
            { label: 'Alert email', value: website.alert_email || '' },
          ].map(f => (
            <div key={f.label}>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{f.label}</label>
              <input defaultValue={f.value}
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
          ))}
          <div className="flex justify-between pt-2">
            <button className="bg-green-500 hover:bg-green-600 text-white font-medium px-5 py-2 rounded-lg text-sm transition-colors">
              Save changes
            </button>
            <button onClick={handleDelete} disabled={deleting}
              className="flex items-center gap-1.5 text-red-500 hover:text-red-700 text-sm font-medium disabled:opacity-50">
              <Trash2 size={14} />{deleting ? 'Deleting…' : 'Delete website'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
