import { streamResponse } from "@lovable.dev/ai-gateway";
import { applyAmendments, retrieve, type Jurisdiction } from "./corpus";
import { enforceCitations, type Analysis } from "./validate";

const conflict = {
  type: "object", additionalProperties: false,
  required: ["title", "clauseA", "clauseB", "type", "severity", "why", "resolution", "resolutionCitations"],
  properties: {
    title: { type: "string" }, clauseA: { type: "string" }, clauseB: { type: "string" },
    type: { type: "string", enum: ["direct", "overlap", "tension"] },
    severity: { type: "string", enum: ["high", "medium", "low"] },
    why: { type: "string" }, resolution: { type: "string" },
    resolutionCitations: { type: "array", items: { type: "string" } },
  },
};
const schema = {
  type: "object", additionalProperties: false,
  required: ["summary", "obligations", "conflicts", "nonNegotiables"],
  properties: {
    summary: { type: "string" },
    obligations: { type: "array", items: { type: "object", additionalProperties: false, required: ["sectionId", "requirement"], properties: { sectionId: { type: "string" }, requirement: { type: "string" } } } },
    conflicts: { type: "array", items: conflict },
    nonNegotiables: { type: "array", items: { type: "string" } },
  },
};

const SYSTEM = `You are LexForge, a regulatory compliance engineer. You receive a product feature and a set of RETRIEVED statutory sections, each with an id.
Rules:
- Cite ONLY ids from the retrieved set. Never invent sections, articles or case law. If the retrieved set does not support a claim, do not make it.
- obligations: what each relevant section requires of this feature.
- conflicts: pairs of sections (clauseA, clauseB ids, from different jurisdictions or instruments) that contradict (direct), stack on the same subject with differing parameters (overlap), or pull in opposite design directions (tension). Explain precisely why.
- resolution: a concrete, legally defensible engineering workaround (architecture, data flows, crypto, retention schedules, regional routing) that satisfies BOTH clauses. Cite the ids relied on, including exemptions in the text.
- Never recommend ignoring, delaying or weakening a mandatory obligation for business convenience. If no workaround satisfies both, say so and recommend legal escalation.
- nonNegotiables: mandatory obligations the design must keep regardless of cost.
Be concise and specific. Not legal advice.`;

export async function runAnalysis(feature: string, jurisdictions: Jurisdiction[], amendments: string[]) {
  const corpus = applyAmendments(amendments);
  const sections = retrieve(feature, jurisdictions, corpus);
  if (sections.length < 2) {
    return { sections, analysis: null, rejected: [] as string[], error: "Not enough relevant statutes found. Describe the data the feature handles (storage, deletion, payments, logs, breaches, transfers)." };
  }
  const context = sections.map((s) => `[${s.id}] ${s.instrument} ${s.section} — ${s.title}${s.mandatory ? " (MANDATORY)" : ""}\n${s.text}`).join("\n\n");
  const stream = await streamResponse({
    model: "openai/gpt-6.1-sol",
    instructions: SYSTEM,
    input: `FEATURE:\n${feature}\n\nJURISDICTIONS: ${jurisdictions.join(", ")}\n\nRETRIEVED SECTIONS:\n${context}`,
    text: { format: { type: "json_schema", name: "lexforge_analysis", schema, strict: true } },
  });
  let out = "";
  for await (const ev of stream) {
    if (ev.type === "response.output_text.delta") out += ev.delta;
  }
  const parsed = JSON.parse(out) as Analysis;
  const { rejected, ...analysis } = enforceCitations(parsed, new Set(sections.map((s) => s.id)));
  return { sections, analysis, rejected, error: null as string | null };
}
