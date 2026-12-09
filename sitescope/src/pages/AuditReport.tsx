import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Download, AlertTriangle, AlertCircle, Info } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { DbAudit, DbWebsite, AuditIssue, PsiBreakdown } from '../lib/supabase';
import { ScoreRing } from '../components/ScoreRing';
import { formatDate, scoreColor, scoreBg } from '../lib/utils';

export function AuditReport() {
  const { id } = useParams();
  const [audit, setAudit] = useState<DbAudit | null>(null);
  const [website, setWebsite] = useState<DbWebsite | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    supabase.from('audits').select('*').eq('id', id).single().then(async ({ data: auditData }) => {
      if (!auditData) { setLoading(false); return; }
      setAudit(auditData);
      const { data: siteData } = await supabase.from('websites').select('*').eq('id', auditData.website_id).single();
      setWebsite(siteData);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className="flex items-center justify-center py-20"><div className="animate-spin rounded-full h-7 w-7 border-b-2 border-green-500" /></div>;
  if (!audit || !website) return <div className="text-center py-20 text-gray-500">Report not found.</div>;

  const categories = [
    { label: 'Technical SEO', score: audit.technical_seo, weight: '30%' },
    { label: 'On-page SEO', score: audit.onpage_seo, weight: '25%' },
    { label: 'Performance', score: audit.performance, weight: '20%' },
    { label: 'Accessibility', score: audit.accessibility, weight: '15%' },
    { label: 'Security', score: audit.security, weight: '10%' },
  ];

  const critical = audit.issues.filter((i: AuditIssue) => i.severity === 'critical');
  const medium = audit.issues.filter((i: AuditIssue) => i.severity === 'medium');
  const low = audit.issues.filter((i: AuditIssue) => i.severity === 'low');

  const severityConfig = {
    critical: { icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50 border-red-200', label: 'Critical' },
    medium: { icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200', label: 'Medium' },
    low: { icon: Info, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200', label: 'Low' },
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <Link to={`/dashboard/websites/${website.id}`} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-4">
          <ArrowLeft size={15} /> Back to {website.name}
        </Link>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold">Audit Report</h1>
            <p className="text-gray-500 text-sm mt-0.5">{website.url} · {formatDate(audit.created_at)}</p>
          </div>
          <button className="flex items-center gap-2 border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium px-4 py-2 rounded-lg transition-colors text-sm"
            onClick={() => window.print()}>
            <Download size={15} /> Download PDF
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-8 flex flex-col md:flex-row items-center gap-8">
        <ScoreRing score={audit.overall_score} size="lg" />
        <div className="flex-1">
          <h2 className="text-xl font-bold mb-1">
            {audit.overall_score >= 75 ? '✅ Good overall health' : audit.overall_score >= 50 ? '⚠️ Needs attention' : '🔴 Critical issues found'}
          </h2>
          <p className="text-gray-500 text-sm mb-4">
            {audit.issues.length} issues found.{' '}
            {critical.length > 0 && `${critical.length} critical issues need immediate attention.`}
          </p>
          <div className="flex gap-3 flex-wrap">
            {critical.length > 0 && <span className="bg-red-100 text-red-700 text-xs font-medium px-2.5 py-1 rounded-full">{critical.length} Critical</span>}
            {medium.length > 0 && <span className="bg-amber-100 text-amber-700 text-xs font-medium px-2.5 py-1 rounded-full">{medium.length} Medium</span>}
            {low.length > 0 && <span className="bg-blue-100 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full">{low.length} Low</span>}
          </div>
        </div>
      </div>

      {audit.breakdown && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold mb-5">Mobile vs Desktop (PageSpeed Insights)</h2>
          <div className="grid grid-cols-2 gap-6">
            {(['mobile', 'desktop'] as const).map(device => {
              const bd = audit.breakdown![device] as PsiBreakdown;
              return (
                <div key={device}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-sm font-semibold capitalize">{device}</span>
                  </div>
                  <div className="space-y-2.5">
                    {([
                      ['Performance',     bd.performance],
                      ['Accessibility',   bd.accessibility],
                      ['SEO',             bd.seo],
                      ['Best Practices',  bd.best_practices],
                    ] as [string, number | null][]).map(([label, score]) => (
                      <div key={label}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-gray-600">{label}</span>
                          <span className={`font-bold ${score !== null ? scoreColor(score) : 'text-gray-400'}`}>
                            {score !== null ? score : '—'}
                          </span>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          {score !== null && (
                            <div className={`h-full rounded-full ${scoreBg(score)}`} style={{ width: `${score}%` }} />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="font-semibold mb-5">Scores by category</h2>
        <div className="space-y-4">
          {categories.map(cat => (
            <div key={cat.label}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium">{cat.label}</span>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400">Weight: {cat.weight}</span>
                  <span className={`text-sm font-bold ${scoreColor(cat.score)}`}>{cat.score}/100</span>
                </div>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${scoreBg(cat.score)}`} style={{ width: `${cat.score}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        <h2 className="font-semibold text-lg">Issues found ({audit.issues.length})</h2>
        {([
          { severity: 'critical' as const, issues: critical },
          { severity: 'medium' as const, issues: medium },
          { severity: 'low' as const, issues: low },
        ] as Array<{ severity: 'critical' | 'medium' | 'low'; issues: AuditIssue[] }>).map(({ severity, issues }) => issues.length > 0 && (
          <div key={severity}>
            <h3 className={`text-sm font-semibold ${severityConfig[severity].color} mb-3 uppercase tracking-wide`}>
              {severityConfig[severity].label} ({issues.length})
            </h3>
            <div className="space-y-3">
              {issues.map((issue, idx) => {
                const { icon: Icon, bg, color } = severityConfig[issue.severity];
                return (
                  <div key={idx} className={`rounded-xl border p-5 ${bg}`}>
                    <div className="flex items-start gap-3">
                      <Icon size={18} className={`${color} mt-0.5 flex-shrink-0`} />
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm">{issue.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{issue.description}</p>
                        <div className="mt-2 text-xs text-gray-500">
                          <span className="font-medium">Affected:</span>{' '}
                          <code className="bg-white/70 px-1 py-0.5 rounded">{issue.affected_url}</code>
                        </div>
                        <div className="mt-3 bg-white/70 rounded-lg p-3">
                          <p className="text-xs font-semibold text-gray-700 mb-1">How to fix</p>
                          <p className="text-xs text-gray-600">{issue.fix}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
