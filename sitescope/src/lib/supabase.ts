import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type WebsiteStatus = 'online' | 'down' | 'warning' | 'pending';

export interface DbWebsite {
  id: string;
  user_id: string;
  name: string;
  url: string;
  status: WebsiteStatus;
  uptime: number;
  response_ms: number;
  last_audit_score: number | null;
  last_checked_at: string | null;
  monitoring_interval: number;
  alert_email: string | null;
  created_at: string;
  updated_at: string;
}

export interface AuditIssue {
  severity: 'critical' | 'medium' | 'low';
  title: string;
  description: string;
  affected_url: string;
  fix: string;
}

export interface PsiBreakdown {
  performance: number | null;
  accessibility: number | null;
  seo: number | null;
  best_practices: number | null;
}

export interface DbAudit {
  id: string;
  website_id: string;
  user_id: string;
  overall_score: number;
  technical_seo: number;
  onpage_seo: number;
  performance: number;
  accessibility: number;
  security: number;
  issues: AuditIssue[];
  breakdown?: { mobile: PsiBreakdown; desktop: PsiBreakdown } | null;
  created_at: string;
}

export interface DbAlert {
  id: string;
  user_id: string;
  website_id: string | null;
  website_name: string | null;
  type: 'down' | 'up' | 'ssl_expiry' | 'audit_complete';
  message: string;
  read: boolean;
  created_at: string;
}

export interface DbProfile {
  id: string;
  full_name: string | null;
  plan: string;
  created_at: string;
}
