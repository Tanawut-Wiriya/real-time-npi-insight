CREATE TABLE public.recent_rev_approvals (
  row_no integer PRIMARY KEY,
  feedback text NOT NULL DEFAULT '',
  approved_at timestamptz NOT NULL DEFAULT now(),
  kind text NOT NULL DEFAULT 'approval'
);
GRANT SELECT ON public.recent_rev_approvals TO anon, authenticated;
GRANT ALL ON public.recent_rev_approvals TO service_role;
ALTER TABLE public.recent_rev_approvals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read recent REV approvals"
  ON public.recent_rev_approvals
  FOR SELECT
  TO anon, authenticated
  USING (true);