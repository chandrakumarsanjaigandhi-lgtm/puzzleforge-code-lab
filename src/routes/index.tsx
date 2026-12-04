import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { analyzeFeature } from "../lib/analyze.functions";
import { AMENDMENTS, CORPUS, JURISDICTIONS, type Jurisdiction } from "../lib/corpus";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LexForge — Cross-Jurisdictional Regulatory Conflict Resolver" },
      { name: "description", content: "Check a product feature against EU, Indian and US law. Get a cited conflict matrix and engineering workarounds." },
      { property: "og:title", content: "LexForge — Regulatory Conflict Resolver" },
      { property: "og:description", content: "Cited conflict matrix and engineering workarounds across EU, India and US law." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EXAMPLES = [
  "A UPI-linked payments wallet for users in India, the EU and the US. Transaction records and audit logs are replicated to a central AWS us-east-1 cluster for analytics. Users can delete their account at any time and expect all data to be erased.",
  "A telehealth app storing patient chat transcripts and prescriptions in a global cloud database. We must notify users of any breach, keep records for audits, and honour deletion requests from EU and California users.",
];

type Result = Awaited<ReturnType<typeof analyzeFeature>>;
const sectionById = (id: string) => CORPUS.find((s) => s.id === id);

function Index() {
  const [feature, setFeature] = useState(EXAMPLES[0] ?? "");
  const [juris, setJuris] = useState<Jurisdiction[]>(["EU", "IN", "US"]);
  const [amendments, setAmendments] = useState<string[]>([]);
  const [previous, setPrevious] = useState<Result | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const analyze = useServerFn(analyzeFeature);
  const m = useMutation({
    mutationFn: analyze,
    onSuccess: (r) => { setPrevious(result); setResult(r); },
  });

  const run = (am = amendments) => m.mutate({ data: { feature, jurisdictions: juris, amendments: am } });
  const toggleAmendment = (id: string) => {
    const next = amendments.includes(id) ? amendments.filter((x) => x !== id) : [...amendments, id];
    setAmendments(next);
    if (result?.analysis) run(next); // re-evaluate the current spec automatically
  };

  const canRun = feature.trim().length >= 20 && juris.length >= 2 && !m.isPending;

  return (
    <div className="min-h-screen">
      <header className="border-b-2 border-primary">
        <div className="mx-auto flex max-w-7xl items-end justify-between gap-4 px-6 py-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">Regulatory conflict engineering</p>
            <h1 className="font-serif text-5xl font-extrabold tracking-tight">LexForge</h1>
          </div>
          <p className="hidden max-w-sm text-right text-sm text-muted-foreground md:block">
            Law → Conflict → Engineering. Every claim maps to a retrieved statutory section. Unsupported citations are struck out automatically.
          </p>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-8 px-6 py-8 lg:grid-cols-[380px_minmax(0,1fr)]">
        <aside className="space-y-6">
          <section className="border border-border bg-card p-5">
            <h2 className="font-serif text-xl font-semibold">1. Product specification</h2>
            <label htmlFor="feature" className="mt-3 block font-mono text-xs uppercase text-muted-foreground">Describe the feature & its data flows</label>
            <textarea id="feature" value={feature} onChange={(e) => setFeature(e.target.value)} rows={8}
              className="mt-1 w-full resize-y border border-input bg-background p-3 text-sm outline-hidden focus:ring-2 focus:ring-ring" />
            <div className="mt-2 flex flex-wrap gap-2">
              {EXAMPLES.map((ex, i) => (
                <button key={i} type="button" onClick={() => setFeature(ex)} className="border border-border px-2 py-1 font-mono text-xs hover:bg-secondary">Example {i + 1}</button>
              ))}
            </div>
            <fieldset className="mt-5">
              <legend className="font-mono text-xs uppercase text-muted-foreground">Jurisdictions (pick 2+)</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {JURISDICTIONS.map((j) => {
                  const on = juris.includes(j.code);
                  return (
                    <button key={j.code} type="button" aria-pressed={on}
                      onClick={() => setJuris(on ? juris.filter((x) => x !== j.code) : [...juris, j.code])}
                      className={`border px-3 py-1.5 text-sm ${on ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-secondary"}`}>
                      {j.name}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <button type="button" disabled={!canRun} onClick={() => run()}
              className="mt-5 w-full bg-accent px-4 py-3 font-semibold text-accent-foreground disabled:opacity-50">
              {m.isPending ? "Analysing statutes…" : "Resolve conflicts"}
            </button>
          </section>

          <section className="border border-border bg-card p-5">
            <h2 className="font-serif text-xl font-semibold">2. Regulatory change monitor</h2>
            <p className="mt-1 text-sm text-muted-foreground">Apply an amendment and the current specification is re-evaluated automatically.</p>
            <ul className="mt-3 space-y-2">
              {AMENDMENTS.map((a) => {
                const on = amendments.includes(a.id);
                return (
                  <li key={a.id}>
                    <label className="flex cursor-pointer gap-3 border border-border p-3 hover:bg-secondary">
                      <input type="checkbox" checked={on} onChange={() => toggleAmendment(a.id)} disabled={m.isPending} className="mt-1 accent-[var(--accent)]" />
                      <span className="min-w-0">
                        <span className="block font-mono text-xs text-muted-foreground">{a.date} · {a.sectionId}</span>
                        <span className="block text-sm">{a.summary}</span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>
        </aside>

        <section aria-live="polite" className="min-w-0 space-y-8">
          {m.isPending && <div className="border border-dashed border-border p-10 text-center font-mono text-sm text-muted-foreground">Retrieving statutes and testing clause pairs… this can take up to a minute.</div>}
          {!m.isPending && !result && <Empty />}
          {!m.isPending && m.isError && <p className="border border-destructive p-4 text-destructive">Something went wrong. Please try again.</p>}
          {!m.isPending && result && <Report result={result} previous={previous} />}
        </section>
      </main>
      <footer className="mx-auto max-w-7xl px-6 pb-10 text-xs text-muted-foreground">Statute texts are summarised excerpts for engineering analysis. Not legal advice — confirm with counsel.</footer>
    </div>
  );
}

function Empty() {
  return (
    <div className="border border-border bg-card p-10">
      <h2 className="font-serif text-3xl font-semibold">Where do your obligations collide?</h2>
      <p className="mt-3 max-w-xl text-muted-foreground">Describe a feature, choose the markets you ship in, and LexForge returns the obligations, a conflict matrix of clashing clauses, and engineering workarounds that satisfy both sides — never by dropping a mandatory right.</p>
      <p className="mt-6 font-mono text-xs text-muted-foreground">{CORPUS.length} statutory sections indexed across GDPR, DPDP Act, RBI, CERT-In, CCPA, HIPAA, SEC 17a-4, CLOUD Act, COPPA.</p>
    </div>
  );
}

const sevClass = { high: "bg-destructive text-destructive-foreground", medium: "bg-warning text-foreground", low: "bg-ok text-accent-foreground" };

function Cite({ id }: { id: string }) {
  const s = sectionById(id);
  return (
    <span title={s?.text} className="inline-block border border-primary/40 bg-secondary px-1.5 font-mono text-[11px]">
      {s ? `${s.jurisdiction} · ${s.instrument.split(" (")[0]} ${s.section}` : id}
    </span>
  );
}

function Report({ result, previous }: { result: Result; previous: Result | null }) {
  if (result.error || !result.analysis) return <p className="border border-destructive p-4">{result.error}</p>;
  const a = result.analysis;
  const ids = result.sections.map((s) => s.id);
  const prevKeys = new Set(previous?.analysis?.conflicts.map((c) => [c.clauseA, c.clauseB].sort().join("|")) ?? []);
  const pairOf = (x: string, y: string) => a.conflicts.find((c) => (c.clauseA === x && c.clauseB === y) || (c.clauseA === y && c.clauseB === x));
  const involved = ids.filter((id) => a.conflicts.some((c) => c.clauseA === id || c.clauseB === id));

  return (
    <>
      <div className="border-l-4 border-accent bg-card p-5">
        <p className="font-mono text-xs uppercase text-accent">Verdict</p>
        <p className="mt-1 font-serif text-lg">{a.summary}</p>
        <p className="mt-3 font-mono text-xs text-muted-foreground">
          {result.sections.length} sections retrieved · {a.conflicts.length} conflicts · {result.rejected.length} unsupported citations removed
        </p>
      </div>

      {involved.length > 1 && (
        <div>
          <h2 className="font-serif text-2xl font-semibold">Conflict matrix</h2>
          <div className="mt-3 overflow-x-auto border border-border bg-card">
            <table className="text-xs">
              <thead>
                <tr><th className="p-2" />{involved.map((id) => <th key={id} className="p-2 align-bottom font-mono font-normal [writing-mode:vertical-rl] rotate-180">{id}</th>)}</tr>
              </thead>
              <tbody>
                {involved.map((r) => (
                  <tr key={r}>
                    <th className="whitespace-nowrap p-2 text-left font-mono font-normal">{r}</th>
                    {involved.map((c) => {
                      const hit = r !== c ? pairOf(r, c) : undefined;
                      return <td key={c} className="border border-border p-0 text-center">
                        {hit ? <span title={hit.title} className={`block h-8 w-8 leading-8 ${sevClass[hit.severity]}`}>{hit.type[0]?.toUpperCase()}</span> : <span className="block h-8 w-8" />}
                      </td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 font-mono text-[11px] text-muted-foreground">D = direct contradiction · O = overlap · T = design tension · colour = severity</p>
        </div>
      )}

      <div>
        <h2 className="font-serif text-2xl font-semibold">Conflicts & engineering resolutions</h2>
        {a.conflicts.length === 0 && <p className="mt-3 text-muted-foreground">No conflicts supported by the retrieved statutes.</p>}
        <ol className="mt-3 space-y-4">
          {a.conflicts.map((c, i) => {
            const isNew = previous?.analysis && !prevKeys.has([c.clauseA, c.clauseB].sort().join("|"));
            return (
              <li key={i} className="border border-border bg-card">
                <div className="flex flex-wrap items-center gap-2 border-b border-border p-4">
                  <span className={`px-2 py-0.5 font-mono text-[11px] uppercase ${sevClass[c.severity]}`}>{c.severity}</span>
                  <span className="font-mono text-[11px] uppercase text-muted-foreground">{c.type}</span>
                  {isNew && <span className="bg-accent px-2 py-0.5 font-mono text-[11px] text-accent-foreground">NEW AFTER AMENDMENT</span>}
                  <h3 className="w-full font-serif text-lg font-semibold">{c.title}</h3>
                </div>
                <div className="grid gap-px bg-border md:grid-cols-2">
                  {[c.clauseA, c.clauseB].map((id) => {
                    const s = result.sections.find((x) => x.id === id);
                    return <div key={id} className="bg-card p-4"><Cite id={id} /><p className="mt-2 text-sm italic text-muted-foreground">“{s?.text}”</p></div>;
                  })}
                </div>
                <div className="space-y-3 p-4 text-sm">
                  <p><span className="font-semibold">Why they collide: </span>{c.why}</p>
                  <div className="border-l-2 border-ok bg-secondary p-3">
                    <p className="font-mono text-xs uppercase text-ok">Engineering workaround</p>
                    <p className="mt-1">{c.resolution}</p>
                    {c.resolutionCitations.length > 0 && <div className="mt-2 flex flex-wrap gap-1">{c.resolutionCitations.map((id) => <Cite key={id} id={id} />)}</div>}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div>
          <h2 className="font-serif text-2xl font-semibold">Obligations</h2>
          <ul className="mt-3 space-y-2">
            {a.obligations.map((o, i) => <li key={i} className="border border-border bg-card p-3 text-sm"><Cite id={o.sectionId} /><p className="mt-1">{o.requirement}</p></li>)}
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-2xl font-semibold">Non-negotiables</h2>
          <ul className="mt-3 space-y-2">
            {a.nonNegotiables.map((n, i) => <li key={i} className="border-l-4 border-destructive bg-card p-3 text-sm">{n}</li>)}
          </ul>
          {result.rejected.length > 0 && (
            <div className="mt-4 border border-dashed border-destructive p-3 text-xs">
              <p className="font-mono uppercase text-destructive">Struck citations (not in retrieved evidence)</p>
              <p className="mt-1 font-mono line-through">{result.rejected.join(", ")}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
