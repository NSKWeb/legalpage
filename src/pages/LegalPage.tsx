import React, { useMemo } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Scale } from "lucide-react";
import LegalDocView from "@/components/LegalDocView";
import { DEFAULT_LEGAL_INFO, buildLegalDocs } from "@/lib/legalContent";
import { cn } from "@/lib/utils";

interface LegalPageProps {
  slug: string;
}

/** One public, readable page per policy (e.g. /legal/privacy-policy). */
const LegalPage: React.FC<LegalPageProps> = ({ slug }) => {
  const docs = useMemo(() => buildLegalDocs(DEFAULT_LEGAL_INFO), []);
  const index = Math.max(0, docs.findIndex((d) => d.slug === slug));
  const doc = docs[index];
  const prev = docs[index - 1];
  const next = docs[index + 1];

  return (
    <section className="min-h-[70vh] py-8 sm:py-10">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#generator"
          className="group mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-ink/45 transition-colors hover:text-brass dark:text-white/45 dark:hover:text-blue-400"
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
          Legal Page Generator
        </Link>

        <nav aria-label="Legal documents" className="no-print mb-6 flex flex-wrap gap-1.5">
          {docs.map((d) => (
            <Link
              key={d.slug}
              href={`/legal/${d.slug}`}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-semibold transition-all",
                d.slug === doc.slug
                  ? "border-ink bg-ink text-white dark:border-blue-400 dark:bg-blue-600 dark:text-white"
                  : "border-[#E2E8F0] bg-white/80 text-ink/60 hover:border-brass hover:text-brass dark:border-white/15 dark:bg-white/[0.07] dark:text-white/60 dark:hover:border-blue-400 dark:hover:text-blue-400"
              )}
            >
              {d.number} {d.icon} {d.title}
            </Link>
          ))}
        </nav>

        <motion.div
          key={doc.slug}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="legal-print paper-sheet p-6 sm:p-10"
        >
          <LegalDocView
            doc={doc}
            siteName={DEFAULT_LEGAL_INFO.siteName}
            websiteUrl={DEFAULT_LEGAL_INFO.websiteUrl}
            effectiveDate={DEFAULT_LEGAL_INFO.effectiveDate}
          />
        </motion.div>

        <div className="no-print mt-6 grid gap-3 sm:grid-cols-2">
          {prev ? (
            <Link
              href={`/legal/${prev.slug}`}
              className="group rounded-2xl border border-[#E2E8F0] bg-white/80 p-4 transition-all hover:border-brass hover:shadow-[0_16px_36px_-24px_rgba(176,141,47,0.7)] dark:border-white/10 dark:bg-white/[0.06] dark:hover:border-blue-400"
            >
              <span className="flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/40 dark:text-white/40">
                <ArrowLeft size={12} /> Previous
              </span>
              <span className="mt-1 block font-heading font-semibold text-ink group-hover:text-brass dark:text-white dark:group-hover:text-blue-400">
                {prev.number} · {prev.title}
              </span>
            </Link>
          ) : <span />}
          {next ? (
            <Link
              href={`/legal/${next.slug}`}
              className="group rounded-2xl border border-[#E2E8F0] bg-white/80 p-4 text-right transition-all hover:border-brass hover:shadow-[0_16px_36px_-24px_rgba(176,141,47,0.7)] dark:border-white/10 dark:bg-white/[0.06] dark:hover:border-blue-400"
            >
              <span className="flex items-center justify-end gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/40 dark:text-white/40">
                Next <ArrowRight size={12} />
              </span>
              <span className="mt-1 block font-heading font-semibold text-ink group-hover:text-brass dark:text-white dark:group-hover:text-blue-400">
                {next.number} · {next.title}
              </span>
            </Link>
          ) : (
            <Link
              href="/#generator"
              className="group rounded-2xl border border-brass bg-brass/10 p-4 text-right transition-all hover:border-blue-400 dark:border-blue-400/60 dark:bg-blue-600/15"
            >
              <span className="flex items-center justify-end gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brass dark:text-blue-400">
                <Scale size={12} /> Make your own
              </span>
              <span className="mt-1 block font-heading font-semibold text-ink dark:text-white">Open the generator</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default LegalPage;
