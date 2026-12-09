import { DATA_URL, fetchNpiData, fetchRevData } from "./npi.server";
import { validateFeedbackUpdate } from "./feedback.schema";

type SaveResult = { ok: true } | { ok: false; message: string };

// The deployed Apps Script verifies token against WRITE_TOKEN before any write.
// Never log, persist, or return the user-entered credential.
export async function saveFeedback(input: unknown): Promise<SaveResult> {
  const data = validateFeedbackUpdate(input);
  try {
    const targetTab = data.source === "rev" ? "REV Raw Data" : "Raw Data";
    const fetchRows = data.source === "rev" ? fetchRevData : fetchNpiData;
    const before = await fetchRows();
    if (before.filter((row) => row.No === data.no).length !== 1) {
      return { ok: false, message: `Could not find exactly one matching row number in ${targetTab}. Refresh the data.` };
    }
    const response = await fetch(DATA_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        no: data.no,
        sheet: data.source === "rev" ? "REV Raw Data" : "Raw Data",
        token: data.token,
        updates: data.updates,
      }),
      redirect: "follow",
      signal: AbortSignal.timeout(30_000),
    });
    if (!response.ok || !response.headers.get("content-type")?.includes("application/json")) {
      return { ok: false, message: "Could not verify the save. Check the data and Apps Script doPost deployment, then refresh." };
    }
    const result: unknown = await response.json();
    if (!result || typeof result !== "object" || Array.isArray(result)) {
      return { ok: false, message: "Google Apps Script returned an invalid response. Refresh the data." };
    }
    const payload = result as Record<string, unknown>;
    if (payload.error === "unauthorized") {
      return { ok: false, message: "Invalid confirmation code, or WRITE_TOKEN is not configured in Google Apps Script." };
    }
    if (payload.ok !== true || payload.error) {
      return { ok: false, message: `Save failed. Check the doPost handler, the ${targetTab} tab, and the column headers in Google Sheets.` };
    }
    const after = await fetchRows();
    const saved = after.find((row) => row.No === data.no);
    const expectedFeedback = data.updates["Customer feedback"].replace(/^[:\s]+/, "").trim();
    const expectedRemark = data.updates["Remark customer feedback"].trim();
    if (!saved || saved.CustomerFeedback !== expectedFeedback || saved.FeedbackRemark !== expectedRemark) {
      return { ok: false, message: "Google Apps Script acknowledged the update, but the read-back does not match. Refresh and verify the Sheet before trying again." };
    }
    return { ok: true };
  } catch {
    return { ok: false, message: "Could not verify the save. Refresh and check the data before trying again." };
  }
}