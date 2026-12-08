import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export type RecentApproval = { row_no: number; feedback: string; approved_at: string; kind: string };

export const getRecentApprovals = createServerFn({ method: "GET" })
  .inputValidator(z.enum(["npi", "rev"]))
  .handler(async ({ data: source }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
    const query = source === "rev"
      ? await supabaseAdmin.from("recent_rev_approvals").select("row_no, feedback, approved_at, kind").gte("approved_at", since)
      : await supabaseAdmin.from("recent_approvals").select("row_no, feedback, approved_at, kind").gte("approved_at", since);
    if (query.error) return [] as RecentApproval[];
    return (query.data ?? []) as RecentApproval[];
  });
