import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { DbAudit, DbWebsite } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { ScoreRing } from '../components/ScoreRing';
import { formatDate, scoreColor } from '../lib/utils';

type AuditWithSite = DbAudit & { website?: DbWebsite };

export function Audits() {
  const { user } = useAuth();
  const [audits, setAudits] = useState<AuditWithSite[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase
      .from('audits')
      .select('*, website:websites(*)')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setAudits((data as AuditWithSite[]) || []);
        setLoading(false);
      });
  }, [user]);

  if (loading) return <div className="flex items-center justify-center py-20"><div className="animate-spin rounded-full h-7 w-7 border-b-2 border-green-500" /></div>;

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <h1 className="text-xl font-bold">Audits</h1>
      {audits.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-16 text-center">
          <ClipboardList size={40} className="text-gray-300 mx-auto mb-4" />
          <h2 className="font-semibold text-lg mb-1">No audits yet</h2>
          <p className="text-gray-500 text-sm">Go to any website and click "Run audit" to get started.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="p-5 border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wide font-medium grid grid-cols-6 gap-4">
            <span className="col-span-2">Website</span>
            <span>Score</span>
            <span>Issues</span>
            <span>Date</span>
            <span>Action</span>
          </div>
          <div className="divide-y divide-gray-50">
            {audits.map(audit => (
              <div key={audit.id} className="grid grid-cols-6 gap-4 items-center p-5">
                <div className="col-span-2">
                  <p className="font-medium text-sm">{audit.website?.name}</p>
                  <p className="text-xs text-gray-400">{audit.website?.url?.replace(/^https?:\/\//, '')}</p>
                </div>
                <div className="flex items-center gap-3">
                  <ScoreRing score={audit.overall_score} size="sm" />
                  <span className={`text-sm font-semibold ${scoreColor(audit.overall_score)}`}>{audit.overall_score}/100</span>
                </div>
                <div>
                  <span className="text-sm font-medium">{audit.issues.length}</span>
                  <span className="text-xs text-gray-500 ml-1">issues</span>
                </div>
                <span className="text-sm text-gray-500">{formatDate(audit.created_at)}</span>
                <Link to={`/dashboard/audits/${audit.id}`}
                  className="text-sm text-green-600 font-medium hover:underline">
                  View report
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
