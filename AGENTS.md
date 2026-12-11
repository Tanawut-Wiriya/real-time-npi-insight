# Project rules
- Keep Wait Approval-only column and editing changes behind its explicit modal flag so other project popups remain unchanged.
- Google Sheet writes use a POST server function forwarding only No, the two allowed feedback fields, and a transient user-entered token to the fixed deployed Apps Script endpoint; Apps Script verifies WRITE_TOKEN, and read-back confirms persistence before reporting success.
- Keep write validation in a shared schema and credential entry in a dedicated dialog; never store, log, or return passcodes, and never retry uncertain writes automatically.
- When a Wait Approval row leaves W.Customer, the server records it in recent_approvals after a confirmed Sheet write so all viewers keep seeing it in the popup for 7 days; the KPI count stays W.Customer-only.
- Map the validated dashboard source to a fixed Apps Script tab name on the server, and keep source-specific recent-approval storage separate so overlapping row numbers cannot cross-update records.
- Require the dashboard source explicitly in every Wait Approval editing modal and validated server-function input; never default an edit to NPI, because chart entry points must preserve REV.
- Keep `recent_rev_approvals` accessible only through trusted server operations; direct client reads are unnecessary because recent-history reads and writes already run server-side.
