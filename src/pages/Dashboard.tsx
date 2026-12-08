import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, AlertTriangle, CheckCircle, ClipboardList, Plus, ExternalLink, Play } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { DbWebsite, DbAlert } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { StatusBadge } from '../components/StatusBadge';
import { ScoreRing } from '../components/ScoreRing';
import { timeAgo } from '../lib/utils';

export function Dashboard() {
  const { user } = useAuth();
  const [websites, setWebsites] = useState<DbWebsite[]>([]);
  const [alerts, setAlerts] = useState<DbAlert[]>([]);
  const [auditCount, setAuditCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    Promise.all([
      supabase.from('websites').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
      supabase.from('alerts').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(5),
      supabase.from('audits').select('id', { count: 'exact', head: true }).eq('user_id', user.id).gte('created_at', startOfMonth.toISOString()),
    ]).then(([w, a, auditRes]) => {
      setWebsites(w.data || []);
      setAlerts(a.data || []);
      setAuditCount(auditRes.count || 0);
      setLoading(false);
    });
  }, [user]);

  const online = websites.filter(w => w.status === 'online').length;
  const issues = websites.filter(w => w.status === 'down' || w.status === 'warning').length;

  const alertIcons: Record<string, React.ReactElement> = {
    down: <AlertTriangle size={15} className="text-red-500" />,
    up: <CheckCircle size={15} className="text-green-500" />,
    ssl_expiry: <AlertTriangle size={15} className="text-amber-500" />,
    audit_complete: <ClipboardList size={15} className="text-blue-500" />,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-7 w-7 border-b-2 border-green-500" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total websites', value: websites.length, icon: Globe, color: 'bg-blue-100 text-blue-600' },
          { label: 'Sites online', value: online, icon: CheckCircle, color: 'bg-green-100 text-green-600' },
          { label: 'Sites with issues', value: issues, icon: AlertTriangle, color: 'bg-red-100 text-red-600' },
          { label: 'Audits this month', value: auditCount, icon: ClipboardList, color: 'bg-purple-100 text-purple-600' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-5">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${s.color} mb-3`}>
              <s.icon size={18} />
            </div>
            <p className="text-2xl font-bold">{s.value}</p>
            <p className="text-sm text-gray-500 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="font-semibold">Your websites</h2>
          <Link to="/dashboard/websites/new"
            className="flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition-colors">
            <Plus size={15} /> Add website
          </Link>
        </div>
        {websites.length === 0 ? (
          <div className="p-12 text-center">
            <Globe size={36} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 mb-4">No websites yet. Add one to start monitoring.</p>
            <Link to="/dashboard/websites/new"
              className="inline-flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
              <Plus size={15} /> Add your first website
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-gray-500 uppercase tracking-wide border-b border-gray-100">
                  <th className="px-5 py-3">Website</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Uptime</th>
                  <th className="px-5 py-3">Last checked</th>
                  <th className="px-5 py-3">Audit score</th>
                  <th className="px-5 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {websites.map(w => (
                  <tr key={w.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <Link to={`/dashboard/websites/${w.id}`} className="font-medium hover:text-green-600 transition-colors">{w.name}</Link>
                      <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                        <span>{w.url.replace(/^https?:\/\//, '')}</span>
                        <ExternalLink size={10} />
                      </div>
                    </td>
                    <td className="px-5 py-4"><StatusBadge status={w.status} /></td>
                    <td className="px-5 py-4 text-gray-600">{w.uptime}%</td>
                    <td className="px-5 py-4 text-gray-500">{w.last_checked_at ? timeAgo(w.last_checked_at) : 'Never'}</td>
                    <td className="px-5 py-4">
                      {w.last_audit_score ? <ScoreRing score={w.last_audit_score} size="sm" /> : <span className="text-gray-400 text-xs">Not audited</span>}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <Link to={`/dashboard/websites/${w.id}`}
                          className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 font-medium">
                          <Play size={11} /> Audit
                        </Link>
                        <Link to={`/dashboard/websites/${w.id}`}
                          className="text-xs text-gray-500 hover:text-gray-700 font-medium">
                          View
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-5 border-b border-gray-100">
          <h2 className="font-semibold">Recent alerts</h2>
        </div>
        {alerts.length === 0 ? (
          <div className="p-8 text-center text-sm text-gray-400">No alerts yet. They'll appear here when something needs attention.</div>
        ) : (
          <div className="divide-y divide-gray-50">
            {alerts.map(alert => (
              <div key={alert.id} className={`flex items-start gap-3 p-4 ${!alert.read ? 'bg-blue-50/40' : ''}`}>
                <div className="mt-0.5">{alertIcons[alert.type] || <AlertTriangle size={15} className="text-gray-400" />}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{alert.website_name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{alert.message}</p>
                </div>
                <span className="text-xs text-gray-400 flex-shrink-0">{timeAgo(alert.created_at)}</span>
                {!alert.read && <span className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1.5" />}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
