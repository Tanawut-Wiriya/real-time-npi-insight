DROP POLICY IF EXISTS "Anyone can read recent REV approvals" ON public.recent_rev_approvals;
REVOKE SELECT ON TABLE public.recent_rev_approvals FROM anon, authenticated;