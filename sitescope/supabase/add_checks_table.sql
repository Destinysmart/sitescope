-- Run this in Supabase SQL Editor → New query

CREATE TABLE IF NOT EXISTS website_checks (
  id          uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  website_id  uuid REFERENCES websites(id) ON DELETE CASCADE NOT NULL,
  user_id     uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  is_up       boolean NOT NULL,
  status_code integer,
  response_ms integer,
  checked_at  timestamptz DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS website_checks_website_id_checked_at
  ON website_checks (website_id, checked_at DESC);

ALTER TABLE website_checks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own checks"
  ON website_checks FOR SELECT
  USING (auth.uid() = user_id);

-- Service role (used by /api/monitor) bypasses RLS automatically.
-- No insert policy needed for the frontend; monitor inserts via service role.
