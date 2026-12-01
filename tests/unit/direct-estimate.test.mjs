import test from "node:test";
import assert from "node:assert/strict";
import { extract } from "../lib/page-source.mjs";

// D4: the browser only checks the server's figures for consistency; it never computes a discount.
const { parseDirectEstimate, parseQuoteResponse } = extract(["nightsSpan", "QUOTE_DECISIONS", "UNCONFIRMED", "isMoney", "fmtMoney", "parseQuoteResponse", "toCents", "parseDirectEstimate"]);
const quote = { currency: "MXN", total: 10080 };
const ok = { estimate: true, status: "estimated", currency: "MXN", standardTotal: 10080, eligibleAccommodation: 10080, discount: 1008, estimatedTotal: 9072, policyVersion: "direct-v1", rateBps: 1000, note: "n" };

test("a consistent server estimate is accepted as-is", () => {
  const d = parseDirectEstimate(ok, quote);
  assert.deepEqual(d, { status: "estimated", currency: "MXN", standardTotal: 10080, discount: 1008, estimatedTotal: 9072, policyVersion: "direct-v1", rateBps: 1000 });
});
test("estimate_unavailable keeps the standard quote with a reason", () => {
  assert.deepEqual(parseDirectEstimate({ estimate: true, status: "estimate_unavailable", reason: "TAX_POLICY_UNRESOLVED", currency: "MXN", note: "n" }, quote), { status: "estimate_unavailable", reason: "TAX_POLICY_UNRESOLVED" });
  assert.equal(parseDirectEstimate({ estimate: true, status: "estimate_unavailable", reason: "X", currency: "USD" }, quote), null);
});
test("missing, malformed or inconsistent objects are ignored (standard price only)", () => {
  const bad = [undefined, null, [1], { ...ok, estimate: false }, { ...ok, status: "approved" }, { ...ok, currency: "USD" }, { ...ok, estimatedTotal: "9072" }, { ...ok, estimatedTotal: 9000 },
    { ...ok, standardTotal: 10081, estimatedTotal: 9073 }, { ...ok, eligibleAccommodation: 100 }, { ...ok, discount: -1008, estimatedTotal: 11088 }, { ...ok, rateBps: 99999 }, { ...ok, rateBps: "1000" },
    { ...ok, policyVersion: "" }, { ...ok, discount: 0, estimatedTotal: 10080 }];
  for (const b of bad) assert.equal(parseDirectEstimate(b, quote), null, JSON.stringify(b));
});
test("the quote parser attaches direct only on quoted results", () => {
  const q = { ok: true, available: true, decision: "quoted", listingId: 603566, from: "2026-11-01", to: "2026-11-08", nights: 7, guests: 2, currency: "MXN", total: 10080, nightlyAverage: 1440, breakdown: [{ type: "accommodation", label: "Accommodation", total: 11200 }, { type: "discount", label: "Weekly discount", total: -1120 }], checkedAt: "x", direct: ok };
  const req = { id: 603566, from: "2026-11-01", to: "2026-11-08", guests: 2 };
  assert.equal(parseQuoteResponse(q, req).direct.estimatedTotal, 9072);
  assert.equal(parseQuoteResponse({ ...q, direct: { ...ok, currency: "USD" } }, req).direct, null);
  const unav = parseQuoteResponse({ ...q, available: false, decision: "unavailable", reasons: [{ code: "NIGHT_UNAVAILABLE", message: "x" }] }, req);
  assert.equal(unav.state, "unavailable"); assert.equal("direct" in unav, false);
});

// V2 (2026-11-30): the saving is measured against the listing-channel price the server names.
const quoteV2 = { currency: "USD", total: 550 };
const okV2 = { estimate: true, status: "estimated", currency: "USD", standardTotal: 650, eligibleAccommodation: 600, discount: 90, estimatedTotal: 560,
  policyVersion: "direct-v2", rateBps: 1500, note: "n", referenceChannel: "airbnb", markupBps: 2000, fees: 50 };

test("V2: a channel-referenced estimate is accepted and carries what the page shows", () => {
  assert.deepEqual(parseDirectEstimate(okV2, quoteV2), { status: "estimated", currency: "USD", standardTotal: 650, discount: 90, estimatedTotal: 560,
    policyVersion: "direct-v2", rateBps: 1500, reference: "airbnb", fees: 50, feesInDiscount: 0, accommodation: 600, directAccommodation: 510, stayOnly: 600 });
});

test("V2: figures that do not describe this quote, or an unknown channel, show the standard price only", () => {
  for (const bad of [
    { ...okV2, referenceChannel: "vrbo" }, { ...okV2, markupBps: 0 }, { ...okV2, markupBps: "2000" }, { ...okV2, fees: undefined },
    { ...okV2, fees: 40 },                                              // fees must equal standard - accommodation
    { ...okV2, standardTotal: 660, eligibleAccommodation: 610, estimatedTotal: 570 },   // markup does not match 20% of this quote
    { ...okV2, estimatedTotal: 561 }, { ...okV2, discount: 0, estimatedTotal: 650 }
  ]) assert.equal(parseDirectEstimate(bad, quoteV2), null);
  assert.equal(parseDirectEstimate(okV2, { currency: "USD", total: 560 }), null);
});

// V3: the discount covers the cleaning fee too, so one channel total and one direct total differ by exactly the rate.
const quoteV3 = { currency: "USD", total: 555 };
const okV3 = { ...okV2, standardTotal: 655, eligibleAccommodation: 655, discount: 98.25, estimatedTotal: 556.75, fees: 0, feesInDiscount: 55 };

test("V3: a fee-inclusive estimate is accepted; the markup is checked against the nights alone", () => {
  assert.deepEqual(parseDirectEstimate(okV3, quoteV3), { status: "estimated", currency: "USD", standardTotal: 655, discount: 98.25, estimatedTotal: 556.75,
    policyVersion: "direct-v2", rateBps: 1500, reference: "airbnb", fees: 0, feesInDiscount: 55, accommodation: 655, directAccommodation: 556.75, stayOnly: 600 });
  for (const bad of [{ ...okV3, feesInDiscount: 50 }, { ...okV3, feesInDiscount: "55" }, { ...okV3, feesInDiscount: 700 }])
    assert.equal(parseDirectEstimate(bad, quoteV3), null);
});
