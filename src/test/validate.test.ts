import { describe, expect, it } from "vitest";
import { enforceCitations } from "../lib/validate";
import { retrieve, CORPUS, applyAmendments } from "../lib/corpus";

describe("citation guard", () => {
  it("drops conflicts citing sections that were not retrieved", () => {
    const r = enforceCitations(
      { summary: "", nonNegotiables: [], obligations: [{ sectionId: "FAKE-1", requirement: "x" }, { sectionId: "EU-GDPR-17", requirement: "y" }],
        conflicts: [{ title: "t", clauseA: "EU-GDPR-17", clauseB: "MADE-UP", type: "direct", severity: "high", why: "", resolution: "", resolutionCitations: [] }] },
      new Set(["EU-GDPR-17", "US-SEC-17A4"]),
    );
    expect(r.conflicts).toHaveLength(0);
    expect(r.obligations.map((o) => o.sectionId)).toEqual(["EU-GDPR-17"]);
    expect(r.rejected).toContain("FAKE-1");
  });
});

describe("retrieval", () => {
  it("only returns sections from selected jurisdictions", () => {
    const res = retrieve("store payment data and delete accounts", ["IN"], CORPUS);
    expect(res.length).toBeGreaterThan(0);
    expect(res.every((s) => s.jurisdiction === "IN")).toBe(true);
  });
  it("applies amendment text", () => {
    const c = applyAmendments(["AM-EU-GDPR-33-48H"]);
    expect(c.find((s) => s.id === "EU-GDPR-33")?.text).toContain("48 hours");
  });
});
