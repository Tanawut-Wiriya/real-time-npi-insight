/// <reference types="bun" />
import { afterEach, expect, mock, test } from "bun:test";
import { fetchRevData } from "../src/lib/npi.server";

const originalFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = originalFetch; });

test("maps REVrawData returned by the shared Apps Script feed", async () => {
  globalThis.fetch = mock(async () => new Response(JSON.stringify({
    REVrawData: [{
      no: 8,
      product: "REV item",
      country: "US",
      article: "A-8",
      description: "Sample",
      quantity: 3,
      year: 2026,
      yearMonth: "2026-03",
      status: "In progress",
      delivery: "",
      customerFeedback: "W.Customer",
      estimateShipment: "",
      shipment: "",
      startedDate: "",
      requestedDate: "",
      productionPlan: "",
      Revenue: 1200,
      remark: "",
      "Remark customer feedback": "Check details",
    }],
  }), { headers: { "content-type": "application/json" } })) as typeof fetch;

  const rows = await fetchRevData();
  expect(rows).toHaveLength(1);
  expect(rows[0]?.No).toBe(8);
  expect(rows[0]?.Revenue).toBe(1200);
  expect(rows[0]?.CustomerFeedback).toBe("W.Customer");
  expect(rows[0]?.FeedbackRemark).toBe("Check details");
});