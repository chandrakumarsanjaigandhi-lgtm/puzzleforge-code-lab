// Curated statutory corpus. Every citation LexForge shows must resolve to an id here.
export type Jurisdiction = "EU" | "IN" | "US";
export type Section = {
  id: string;
  jurisdiction: Jurisdiction;
  instrument: string;
  section: string;
  title: string;
  text: string;
  tags: string[];
  mandatory: boolean;
};

export const JURISDICTIONS: { code: Jurisdiction; name: string }[] = [
  { code: "EU", name: "European Union" },
  { code: "IN", name: "India" },
  { code: "US", name: "United States" },
];

export const CORPUS: Section[] = [
  { id: "EU-GDPR-5", jurisdiction: "EU", instrument: "GDPR (Reg. 2016/679)", section: "Art. 5(1)(c),(e)", title: "Data minimisation & storage limitation", text: "Personal data shall be adequate, relevant and limited to what is necessary, and kept in a form which permits identification for no longer than is necessary for the purposes of processing.", tags: ["retention", "minimisation", "logging", "storage", "analytics"], mandatory: true },
  { id: "EU-GDPR-6", jurisdiction: "EU", instrument: "GDPR (Reg. 2016/679)", section: "Art. 6(1)", title: "Lawfulness of processing", text: "Processing is lawful only if at least one basis applies: consent, contract, legal obligation, vital interests, public task, or legitimate interests.", tags: ["consent", "processing", "analytics", "marketing", "tracking"], mandatory: true },
  { id: "EU-GDPR-17", jurisdiction: "EU", instrument: "GDPR (Reg. 2016/679)", section: "Art. 17(1),(3)(b)", title: "Right to erasure", text: "The data subject has the right to obtain erasure of personal data without undue delay. This does not apply to the extent processing is necessary for compliance with a legal obligation under Union or Member State law.", tags: ["erasure", "deletion", "retention", "account"], mandatory: true },
  { id: "EU-GDPR-25", jurisdiction: "EU", instrument: "GDPR (Reg. 2016/679)", section: "Art. 25", title: "Data protection by design and by default", text: "The controller shall implement appropriate technical and organisational measures, such as pseudonymisation, designed to implement data-protection principles effectively.", tags: ["design", "encryption", "pseudonymisation", "architecture"], mandatory: true },
  { id: "EU-GDPR-32", jurisdiction: "EU", instrument: "GDPR (Reg. 2016/679)", section: "Art. 32", title: "Security of processing", text: "Implement measures appropriate to the risk including pseudonymisation and encryption, confidentiality, integrity and resilience of systems.", tags: ["security", "encryption", "logging", "breach"], mandatory: true },
  { id: "EU-GDPR-33", jurisdiction: "EU", instrument: "GDPR (Reg. 2016/679)", section: "Art. 33(1)", title: "Breach notification to authority", text: "In the case of a personal data breach, the controller shall without undue delay and, where feasible, not later than 72 hours after becoming aware of it, notify the supervisory authority, unless the breach is unlikely to result in a risk.", tags: ["breach", "incident", "notification", "security"], mandatory: true },
  { id: "EU-GDPR-44", jurisdiction: "EU", instrument: "GDPR (Reg. 2016/679)", section: "Art. 44–46", title: "Transfers to third countries", text: "Transfers of personal data to a third country may take place only under an adequacy decision or appropriate safeguards such as standard contractual clauses, with enforceable rights and effective remedies.", tags: ["transfer", "cross-border", "localisation", "cloud", "storage"], mandatory: true },
  { id: "EU-GDPR-48", jurisdiction: "EU", instrument: "GDPR (Reg. 2016/679)", section: "Art. 48", title: "Transfers not authorised by Union law", text: "A judgment of a third-country court or decision of an authority requiring transfer or disclosure of personal data is enforceable only if based on an international agreement such as a mutual legal assistance treaty.", tags: ["government access", "disclosure", "transfer", "cloud"], mandatory: true },
  { id: "IN-DPDP-6", jurisdiction: "IN", instrument: "DPDP Act 2023", section: "s. 6", title: "Consent", text: "Consent given by the Data Principal shall be free, specific, informed, unconditional and unambiguous with a clear affirmative action, limited to personal data necessary for the specified purpose.", tags: ["consent", "processing", "marketing", "analytics", "tracking"], mandatory: true },
  { id: "IN-DPDP-8-6", jurisdiction: "IN", instrument: "DPDP Act 2023", section: "s. 8(6)", title: "Breach intimation", text: "In the event of a personal data breach, the Data Fiduciary shall give the Board and each affected Data Principal intimation of such breach, in such form and manner as may be prescribed.", tags: ["breach", "incident", "notification"], mandatory: true },
  { id: "IN-DPDP-8-7", jurisdiction: "IN", instrument: "DPDP Act 2023", section: "s. 8(7)", title: "Erasure on purpose completion", text: "A Data Fiduciary shall erase personal data upon withdrawal of consent or as soon as the specified purpose is no longer served, unless retention is necessary for compliance with any law for the time being in force.", tags: ["erasure", "deletion", "retention"], mandatory: true },
  { id: "IN-DPDP-12", jurisdiction: "IN", instrument: "DPDP Act 2023", section: "s. 12(3)", title: "Right to erasure", text: "A Data Principal may request erasure; the Data Fiduciary shall erase the data unless retention is necessary for the specified purpose or for compliance with any law.", tags: ["erasure", "deletion", "account"], mandatory: true },
  { id: "IN-DPDP-16", jurisdiction: "IN", instrument: "DPDP Act 2023", section: "s. 16", title: "Transfer outside India", text: "The Central Government may by notification restrict transfer of personal data to such country or territory outside India as may be notified. Any law providing a higher degree of protection or restriction on transfer prevails.", tags: ["transfer", "cross-border", "localisation", "cloud"], mandatory: true },
  { id: "IN-RBI-LOC", jurisdiction: "IN", instrument: "RBI Circular DPSS.CO.OD 2785/2018", section: "Para 2(i)", title: "Storage of payment system data", text: "All system providers shall ensure that the entire data relating to payment systems operated by them is stored in a system only in India. Data processed abroad must be deleted from foreign systems and brought back within one business day or 24 hours.", tags: ["localisation", "payments", "storage", "cross-border", "transfer", "cloud"], mandatory: true },
  { id: "IN-CERTIN-4", jurisdiction: "IN", instrument: "CERT-In Directions 20(3)/2022", section: "Direction (ii)", title: "6-hour incident reporting", text: "Service providers and body corporates shall mandatorily report specified cyber incidents to CERT-In within 6 hours of noticing such incidents.", tags: ["breach", "incident", "notification", "security"], mandatory: true },
  { id: "IN-CERTIN-LOGS", jurisdiction: "IN", instrument: "CERT-In Directions 20(3)/2022", section: "Direction (iv)", title: "Log retention within India", text: "All service providers shall maintain logs of all their ICT systems securely for a rolling period of 180 days, maintained within Indian jurisdiction.", tags: ["logging", "retention", "localisation", "storage"], mandatory: true },
  { id: "US-CCPA-105", jurisdiction: "US", instrument: "Cal. Civ. Code (CCPA/CPRA)", section: "§ 1798.105", title: "Right to delete", text: "A consumer has the right to request deletion of personal information collected. A business need not comply where it is necessary to comply with a legal obligation or for security and integrity purposes.", tags: ["erasure", "deletion", "account", "retention"], mandatory: true },
  { id: "US-CCPA-120", jurisdiction: "US", instrument: "Cal. Civ. Code (CCPA/CPRA)", section: "§ 1798.120", title: "Right to opt out of sale/sharing", text: "A consumer has the right to direct a business that sells or shares personal information to third parties not to sell or share it.", tags: ["marketing", "tracking", "analytics", "sharing", "consent"], mandatory: true },
  { id: "US-CCPA-82", jurisdiction: "US", instrument: "Cal. Civ. Code", section: "§ 1798.82", title: "State breach notification", text: "A business shall disclose a breach of unencrypted personal information to affected California residents in the most expedient time possible and without unreasonable delay.", tags: ["breach", "notification", "incident", "encryption"], mandatory: true },
  { id: "US-HIPAA-404", jurisdiction: "US", instrument: "HIPAA (45 CFR)", section: "§ 164.404", title: "Breach notice to individuals", text: "A covered entity shall notify individuals of a breach of unsecured protected health information without unreasonable delay and no later than 60 calendar days after discovery.", tags: ["breach", "health", "notification"], mandatory: true },
  { id: "US-HIPAA-316", jurisdiction: "US", instrument: "HIPAA (45 CFR)", section: "§ 164.316(b)(2)", title: "Documentation retention", text: "Retain required documentation for 6 years from the date of its creation or the date when it last was in effect, whichever is later.", tags: ["retention", "health", "logging"], mandatory: true },
  { id: "US-SEC-17A4", jurisdiction: "US", instrument: "SEC Rule 17a-4 (17 CFR 240)", section: "§ 240.17a-4(b),(f)", title: "Broker-dealer record retention", text: "Broker-dealers shall preserve specified records for not less than three to six years in a non-rewriteable, non-erasable format or a system that maintains a complete audit trail.", tags: ["retention", "payments", "financial", "logging", "deletion"], mandatory: true },
  { id: "US-CLOUD-2713", jurisdiction: "US", instrument: "CLOUD Act (18 U.S.C.)", section: "§ 2713", title: "Disclosure regardless of location", text: "A provider of electronic communication or remote computing service shall disclose data in its possession, custody or control pursuant to lawful process, regardless of whether such data is located within or outside the United States.", tags: ["government access", "disclosure", "cloud", "storage", "transfer"], mandatory: true },
  { id: "US-COPPA-312-10", jurisdiction: "US", instrument: "COPPA Rule (16 CFR 312)", section: "§ 312.10", title: "Children's data retention", text: "An operator shall retain personal information collected online from a child only as long as reasonably necessary to fulfil the purpose for which it was collected, then delete it securely.", tags: ["children", "retention", "deletion"], mandatory: true },
];

export type Amendment = {
  id: string;
  date: string;
  sectionId: string;
  summary: string;
  newText: string;
};

// Regulatory change feed. Applying one replaces the section text and triggers re-evaluation.
export const AMENDMENTS: Amendment[] = [
  { id: "AM-IN-DPDP-RULES", date: "2025-11-14", sectionId: "IN-DPDP-8-6", summary: "DPDP Rules 2025 prescribe breach timeline", newText: "On becoming aware of a personal data breach, the Data Fiduciary shall without delay intimate each affected Data Principal, and within 72 hours furnish the Board a detailed report on the nature, extent, mitigation and remedial measures (DPDP Rules 2025, r. 7)." },
  { id: "AM-IN-DPDP-16-NOTIFY", date: "2026-03-02", sectionId: "IN-DPDP-16", summary: "Hypothetical notification restricting transfers of financial personal data", newText: "Personal data relating to financial accounts of Data Principals shall not be transferred to any country or territory outside India except to territories notified as permitted. (Illustrative scenario for re-evaluation testing.)" },
  { id: "AM-EU-GDPR-33-48H", date: "2026-06-10", sectionId: "EU-GDPR-33", summary: "Illustrative: authority notification shortened to 48 hours", newText: "In the case of a personal data breach, the controller shall notify the supervisory authority without undue delay and not later than 48 hours after becoming aware of it. (Illustrative scenario for re-evaluation testing.)" },
];

export function applyAmendments(ids: string[]): Section[] {
  const active = AMENDMENTS.filter((a) => ids.includes(a.id));
  return CORPUS.map((s) => {
    const a = active.find((x) => x.sectionId === s.id);
    return a ? { ...s, text: a.newText, title: `${s.title} (amended ${a.date})` } : s;
  });
}

const STOP = new Set(["the", "a", "and", "of", "to", "in", "for", "with", "on", "is", "be", "will", "we", "our", "all", "that", "it", "as", "by", "or", "an", "user", "users"]);

const SYNONYMS: Record<string, string[]> = {
  delete: ["erasure", "deletion"], erase: ["erasure", "deletion"], forget: ["erasure"],
  store: ["storage", "localisation"], host: ["storage", "cloud"], server: ["storage", "cloud"], aws: ["cloud", "transfer"], region: ["localisation", "transfer"],
  log: ["logging", "retention"], logs: ["logging", "retention"], audit: ["logging", "retention"],
  payment: ["payments", "financial"], upi: ["payments"], card: ["payments"], wallet: ["payments"], transaction: ["payments", "financial"], trading: ["financial"],
  breach: ["breach", "incident"], hack: ["breach"], leak: ["breach"],
  ads: ["marketing", "tracking"], advertising: ["marketing"], personalization: ["analytics"], recommend: ["analytics"],
  health: ["health"], medical: ["health"], patient: ["health"], kid: ["children"], child: ["children"], minor: ["children"],
  global: ["transfer", "cross-border"], replicate: ["transfer", "cross-border"], backup: ["retention", "storage"],
};

// Lexical retrieval: scores sections by tag and text overlap with the feature description.
export function retrieve(feature: string, jurisdictions: Jurisdiction[], corpus: Section[], k = 14) {
  const words = feature.toLowerCase().match(/[a-z0-9-]+/g) ?? [];
  const terms = new Set<string>();
  for (const w of words) {
    if (STOP.has(w)) continue;
    terms.add(w);
    for (const s of SYNONYMS[w] ?? []) terms.add(s);
  }
  return corpus
    .filter((s) => jurisdictions.includes(s.jurisdiction))
    .map((s) => {
      let score = 0;
      for (const t of terms) {
        if (s.tags.includes(t)) score += 3;
        else if (s.text.toLowerCase().includes(t) || s.title.toLowerCase().includes(t)) score += 1;
      }
      return { s, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map((x) => x.s);
}
