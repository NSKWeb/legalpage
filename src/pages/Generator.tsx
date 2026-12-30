import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scale, Download, FileCode2, FileText, Printer, Check, RotateCcw, Eye, Lock, Sparkles, ChevronRight, ListChecks,
} from "lucide-react";
import LegalDocView from "@/components/LegalDocView";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  DEFAULT_LEGAL_INFO,
  COMMON_FIELDS,
  DOC_FIELDS,
  buildLegalDocs,
  legalDocToHtml,
  legalDocToText,
  downloadTextFile,
  type LegalSiteInfo,
} from "@/lib/legalContent";
import { cn } from "@/lib/utils";

const LABELS: Record<keyof LegalSiteInfo, string> = {
  siteName: "Site / brand name",
  websiteUrl: "Website URL",
  companyName: "Company / owner name",
  contactEmail: "Contact email (privacy & legal)",
  effectiveDate: "Effective date",
  jurisdiction: "Governing jurisdiction (country/state)",
  dataCategories: "Data you collect (one item per line, or separated by | )",
  dataRetention: "How long you keep data",
  mainServices: "What can users do? (one line)",
  accountRequired: "Account terms (one line)",
  minAge: "Minimum age (e.g. 13)",
  cookieCategories: "Cookie categories (separated by | )",
  refundWindow: "Refund window (e.g. 30 days)",
  refundMethod: "How refunds are paid (e.g. original payment method)",
  refundConditions: "Refund eligibility conditions (separated by | )",
  supportEmail: "Support / billing email",
  serviceDescription: "What is your site? (one line)",
  aboutText: "About your site (few sentences)",
  missionText: "Your mission (1–2 lines)",
  teamText: "About the team / founder",
  foundedYear: "Founded year (optional)",
  responseTime: "Typical response time (e.g. within 2 business days)",
  adNetworks: "Ad networks you use (e.g. Google AdSense)",
  affiliatePrograms: "Affiliate programmes (if any)",
  hasAffiliateLinks: "Do you use affiliate links? (yes / no)",
  dmcaAgentName: "DMCA agent name (optional)",
  dmcaAgentEmail: "DMCA agent email",
  accessibilityStandard: "Accessibility standard (e.g. WCAG 2.1 Level AA)",
  knownLimitations: "Known accessibility limitations",
  privacyRightsEmail: "Privacy rights request email (CCPA)",
};

const TEXTAREA_FIELDS = new Set<keyof LegalSiteInfo>([
  "dataCategories", "dataRetention", "accountRequired", "cookieCategories",
  "refundConditions", "aboutText", "missionText", "teamText", "knownLimitations",
]);

const Generator = () => {
  const { toast } = useToast();
  const [info, setInfo] = useState<LegalSiteInfo>(DEFAULT_LEGAL_INFO);
  const [step, setStep] = useState<1 | 2>(1);
  const [activeSlug, setActiveSlug] = useState("privacy-policy");
  const [generated, setGenerated] = useState(false);

  const docs = useMemo(() => buildLegalDocs(info), [info]);
  const active = docs.find((d) => d.slug === activeSlug) ?? docs[0];

  const set = (key: keyof LegalSiteInfo, value: string) =>
    setInfo((prev) => ({ ...prev, [key]: value }));

  const handleGenerate = () => {
    setGenerated(true);
    toast({ title: "Legal pages generated", description: "Preview them below — then export as HTML, PDF or text." });
    document.getElementById("legal-preview")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const exportHtml = () => {
    downloadTextFile(legalDocToHtml(active, info), `${active.slug}.html`, "text/html");
    toast({ title: "HTML downloaded", description: `${active.title} saved as ${active.slug}.html` });
  };

  const exportText = () => {
    downloadTextFile(legalDocToText(active, info), `${active.slug}.txt`);
    toast({ title: "Text downloaded", description: `${active.title} saved as ${active.slug}.txt` });
  };

  const exportAllHtml = () => {
    const combined = docs.map((d) => legalDocToHtml(d, info)).join("\n\n<!-- =============================== -->\n\n");
    downloadTextFile(combined, "all-legal-pages.html", "text/html");
    toast({ title: `All ${docs.length} pages downloaded`, description: "Saved as one combined HTML file." });
  };

  const fieldInput = (key: keyof LegalSiteInfo) => {
    const inputCls = "mt-1.5 dark:border-white/15 dark:bg-white/[0.07] dark:text-white dark:placeholder:text-white/30";
    if (key === "hasAffiliateLinks") {
      return (
        <select
          id={`legal-${key}`}
          value={info[key]}
          onChange={(e) => set(key, e.target.value)}
          className="mt-1.5 h-10 w-full rounded-md border border-input bg-background px-3 text-sm dark:border-white/15 dark:bg-white/[0.07] dark:text-white"
        >
          <option value="yes">Yes — I use affiliate links</option>
          <option value="no">No affiliate links</option>
        </select>
      );
    }
    if (TEXTAREA_FIELDS.has(key)) {
      return (
        <Textarea
          id={`legal-${key}`}
          value={info[key]}
          onChange={(e) => set(key, e.target.value)}
          rows={key === "aboutText" || key === "teamText" || key === "dataCategories" ? 4 : 2}
          className={`${inputCls} resize-none`}
        />
      );
    }
    return (
      <Input
        id={`legal-${key}`}
        type={key === "effectiveDate" ? "date" : key.includes("Email") ? "email" : "text"}
        value={info[key]}
        onChange={(e) => set(key, e.target.value)}
        className={inputCls}
      />
    );
  };

  const fieldBlock = (key: keyof LegalSiteInfo) => (
    <div key={key}>
      <Label htmlFor={`legal-${key}`} className="text-xs font-semibold text-ink/65 dark:text-white/70">{LABELS[key]}</Label>
      {fieldInput(key)}
    </div>
  );

  return (
    <section id="generator" className="scroll-mt-20 py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-brass dark:text-blue-400">
            <ListChecks size={14} /> Step {step} of 2 — {step === 1 ? "choose a legal page" : "enter the details it needs"}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-ink dark:text-white sm:text-4xl">
            Pick a page. Fill its details. Publish it.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/55 dark:text-white/55">
            Each legal page asks for different information — a Refund Policy needs refund terms,
            a DMCA page needs your copyright agent. Choose a page first, then fill only what it needs.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 ? (
            /* ---------- STEP 1: pick a legal page ---------- */
            <motion.div
              key="pick"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {docs.map((d) => {
                  const required = [...COMMON_FIELDS, ...(DOC_FIELDS[d.slug] ?? [])];
                  const selected = activeSlug === d.slug;
                  return (
                    <button
                      key={d.slug}
                      onClick={() => setActiveSlug(d.slug)}
                      aria-pressed={selected}
                      className={cn(
                        "group relative rounded-2xl border p-5 text-left transition-all",
                        selected
                          ? "border-ink bg-ink text-white shadow-[0_20px_40px_-20px_rgba(15,23,42,0.7)] dark:border-blue-600 dark:bg-blue-600"
                          : "border-[#E2E8F0] bg-white/80 text-ink hover:-translate-y-0.5 hover:border-brass hover:shadow-[0_18px_36px_-24px_rgba(37,99,235,0.6)] dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:hover:border-blue-400"
                      )}
                    >
                      <span className={cn("font-mono text-[11px] font-semibold tracking-[0.18em]", selected ? "text-white/70" : "text-brass dark:text-blue-400")}>
                        {d.number}
                      </span>
                      <span className="mt-1 flex items-center justify-between gap-2">
                        <span className="font-heading text-lg font-semibold">{d.title}</span>
                        {selected && (
                          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-ink dark:text-blue-700">
                            <Check size={12} strokeWidth={3} />
                          </span>
                        )}
                      </span>
                      <span className={cn("mt-1 block text-sm leading-relaxed", selected ? "text-white/70" : "text-ink/55 dark:text-white/55")}>
                        {d.short}
                      </span>
                      <span className={cn("mt-3 block font-mono text-[11px] uppercase tracking-[0.14em]", selected ? "text-white/60" : "text-ink/40 dark:text-white/40")}>
                        {required.length} details required
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button
                  onClick={() => setStep(2)}
                  className="btn-sheen bg-ink font-semibold text-white hover:bg-inkdeep dark:bg-blue-600 dark:text-white dark:hover:bg-blue-500"
                >
                  Continue with {active.title} <ChevronRight size={16} />
                </Button>
                <p className="text-sm text-ink/50 dark:text-white/50">
                  Selected: <span className="font-semibold text-ink dark:text-white">{active.title}</span> — you can change it later.
                </p>
              </div>
            </motion.div>
          ) : (
            /* ---------- STEP 2: required details + live preview ---------- */
            <motion.div
              key="details"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-start gap-6 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]"
            >
              {/* ------- form: only what this page needs ------- */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white/80 p-5 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.4)] dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none sm:p-6 lg:sticky lg:top-24">
                <button
                  onClick={() => setStep(1)}
                  className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brass transition-colors hover:text-ink dark:text-blue-400 dark:hover:text-white"
                >
                  ← Choose a different page
                </button>

                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brass dark:text-blue-400">
                  {active.number} · {active.title}
                </p>
                <h3 className="mt-1 font-heading text-lg font-semibold text-ink dark:text-white">
                  Details this page needs
                </h3>

                <div className="mt-4 space-y-3.5">
                  {COMMON_FIELDS.map(fieldBlock)}
                </div>

                {(DOC_FIELDS[active.slug] ?? []).length > 0 && (
                  <>
                    <div className="my-5 border-t border-dashed border-[#E2E8F0] dark:border-white/15" />
                    <div className="space-y-3.5">
                      {(DOC_FIELDS[active.slug] ?? []).map(fieldBlock)}
                    </div>
                  </>
                )}

                <div className="mt-6 flex gap-2">
                  <Button onClick={handleGenerate} className="btn-sheen flex-1 bg-ink font-semibold text-white hover:bg-inkdeep dark:bg-blue-600 dark:text-white dark:hover:bg-blue-500">
                    <Sparkles size={16} /> Generate page
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => { setInfo(DEFAULT_LEGAL_INFO); setGenerated(false); }}
                    title="Reset to defaults"
                    className="dark:border-white/20 dark:text-white"
                  >
                    <RotateCcw size={16} />
                  </Button>
                </div>
                <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-ink/40 dark:text-white/40">
                  <Lock size={12} className="mt-px shrink-0" />
                  Your details stay in this tab — nothing is uploaded anywhere. Templates are a starting
                  point, not legal advice.
                </p>
              </div>

              {/* ------- preview ------- */}
              <div id="legal-preview" className="scroll-mt-24">
                <div className="no-print mb-3 flex flex-wrap items-center gap-2">
                  <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brass dark:text-blue-400">
                    <Eye size={13} /> Preview — {active.title}
                  </span>
                  {generated && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-600">
                      <Check size={12} /> Generated
                    </span>
                  )}
                  <div className="ml-auto flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" onClick={exportHtml} className="rounded-full dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20">
                      <FileCode2 size={14} /> HTML
                    </Button>
                    <Button size="sm" variant="outline" onClick={exportText} className="rounded-full dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20">
                      <FileText size={14} /> Text
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => window.print()} className="rounded-full dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20">
                      <Printer size={14} /> PDF…
                    </Button>
                    <Button size="sm" onClick={exportAllHtml} className="btn-sheen rounded-full bg-ink font-semibold text-white hover:bg-inkdeep dark:bg-blue-600 dark:text-white dark:hover:bg-blue-500">
                      <Download size={14} /> All {docs.length} as HTML
                    </Button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.slug}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="legal-print paper-sheet p-6 sm:p-9"
                  >
                    <LegalDocView doc={active} siteName={info.siteName} websiteUrl={info.websiteUrl} effectiveDate={info.effectiveDate} />
                  </motion.div>
                </AnimatePresence>

                <p className="no-print mt-3 flex items-center gap-1.5 text-xs text-ink/40 dark:text-white/40">
                  <Scale size={13} className="text-brass dark:text-blue-400" />
                  Tip: use “PDF…” then choose “Save as PDF” in the print dialog for a clean document.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Generator;
