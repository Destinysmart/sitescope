import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Download, FileText } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { DbAudit, DbWebsite } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { formatDate, scoreColor } from '../lib/utils';

type AuditWithSite = DbAudit & { website?: DbWebsite };

export function Reports() {
  const { user } = useAuth();
  const [reports, setReports] = useState<AuditWithSite[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase
      .from('audits')
      .select('*, website:websites(*)')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setReports((data as AuditWithSite[]) || []);
        setLoading(false);
      });
  }, [user]);

  if (loading) return <div className="flex items-center justify-center py-20"><div className="animate-spin rounded-full h-7 w-7 border-b-2 border-green-500" /></div>;

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <h1 className="text-xl font-bold">Reports</h1>
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-5 border-b border-gray-100">
          <p className="text-sm text-gray-500">All generated audit reports across your websites.</p>
        </div>
        {reports.length === 0 ? (
          <div className="p-12 text-center text-sm text-gray-400">No reports yet. Run an audit on any website first.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {reports.map(r => (
              <div key={r.id} className="flex items-center justify-between p-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <FileText size={18} className="text-gray-500" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{r.website?.name} — Audit Report</p>
                    <p className="text-xs text-gray-500">{formatDate(r.created_at)} · {r.issues.length} issues found</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-lg font-bold ${scoreColor(r.overall_score)}`}>
                    {r.overall_score}<span className="text-xs text-gray-400 font-normal">/100</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <Link to={`/dashboard/audits/${r.id}`}
                      className="text-xs text-green-600 font-medium hover:underline">
                      View
                    </Link>
                    <button onClick={() => window.print()}
                      className="flex items-center gap-1.5 text-xs text-gray-600 font-medium border border-gray-300 hover:bg-gray-50 px-3 py-1.5 rounded-lg transition-colors">
                      <Download size={12} /> PDF
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
