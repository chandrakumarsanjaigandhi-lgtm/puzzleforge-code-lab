// Citation guard: drops any claim citing a section that was not retrieved.
export type Conflict = {
  title: string;
  clauseA: string;
  clauseB: string;
  type: "direct" | "overlap" | "tension";
  severity: "high" | "medium" | "low";
  why: string;
  resolution: string;
  resolutionCitations: string[];
};
export type Obligation = { sectionId: string; requirement: string };
export type Analysis = { summary: string; obligations: Obligation[]; conflicts: Conflict[]; nonNegotiables: string[] };

export function enforceCitations(a: Analysis, allowed: Set<string>) {
  const rejected: string[] = [];
  const obligations = a.obligations.filter((o) => {
    if (allowed.has(o.sectionId)) return true;
    rejected.push(o.sectionId);
    return false;
  });
  const conflicts = a.conflicts
    .filter((c) => {
      const ok = allowed.has(c.clauseA) && allowed.has(c.clauseB) && c.clauseA !== c.clauseB;
      if (!ok) rejected.push(`${c.clauseA}×${c.clauseB}`);
      return ok;
    })
    .map((c) => ({ ...c, resolutionCitations: c.resolutionCitations.filter((id) => allowed.has(id)) }));
  return { ...a, obligations, conflicts, rejected };
}
