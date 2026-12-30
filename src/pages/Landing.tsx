import React from "react";
import { Link } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck, FileCode2, Printer, Lock, ArrowDown, Check, Scale, ArrowRight,
} from "lucide-react";
import Generator from "./Generator";
import { buildLegalDocs, DEFAULT_LEGAL_INFO } from "@/lib/legalContent";

const Landing = () => {
  const reduceMotion = useReducedMotion();
  const docs = buildLegalDocs(DEFAULT_LEGAL_INFO);
  const sample = docs[0];

  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="relative overflow-hidden">
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[minmax(0,52%)_minmax(0,48%)] lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-brass">
              Legal documents, drafted in minutes
            </p>
            <h1 className="mt-4 font-heading text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-ink dark:text-white sm:text-6xl">
              Every legal page your site needs,{" "}
              <span className="relative inline-block whitespace-nowrap">
                in one form.
                <svg aria-hidden viewBox="0 0 220 12" className="absolute -bottom-1 left-0 w-full" preserveAspectRatio="none">
                  <path d="M3 9 C 60 3, 160 3, 217 8" fill="none" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/60 dark:text-white/60 sm:text-lg">
              Privacy Policy, Terms, Cookie Policy and nine more — <span className="font-semibold text-ink dark:text-white">drafted from your site
              details</span> and exported as HTML, text or PDF. Nothing leaves your browser.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#generator"
                className="btn-sheen inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_36px_-16px_rgba(20,35,60,0.7)] transition-all hover:-translate-y-0.5 hover:bg-inkdeep active:scale-95 dark:bg-blue-600 dark:text-white dark:hover:bg-blue-500"
              >
                <Scale size={16} className="text-blue-400 dark:text-white" /> Start generating
              </a>
              <a
                href="#included"
                className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white/70 px-6 py-3 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-brass hover:text-brass active:scale-95 dark:border-white/25 dark:bg-white/10 dark:text-white dark:hover:border-blue-400 dark:hover:text-blue-400"
              >
                What's included <ArrowDown size={15} />
              </a>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink/10 pt-5 text-xs font-medium text-ink/50 dark:border-white/10 dark:text-white/50">
              <span className="inline-flex items-center gap-1.5"><Check size={13} className="text-brass" /> {docs.length} ready-made templates</span>
              <span className="inline-flex items-center gap-1.5"><FileCode2 size={13} className="text-brass" /> HTML export</span>
              <span className="inline-flex items-center gap-1.5"><Printer size={13} className="text-brass" /> PDF via print</span>
              <span className="inline-flex items-center gap-1.5"><Lock size={13} className="text-brass" /> Nothing uploaded</span>
            </div>
          </motion.div>

          {/* stacked paper sheets — the actual product */}
          <motion.div
            className="relative mx-auto w-full max-w-md lg:max-w-none"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 28, rotate: reduceMotion ? 0 : 1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden
          >
            <div className="paper-sheet sheet-drift absolute inset-0 rotate-[3.5deg]" style={{ "--tilt": "3.5deg" } as React.CSSProperties} />
            <div className="paper-sheet sheet-drift absolute inset-0 -rotate-[2deg]" style={{ "--tilt": "-2deg", animationDelay: "-3.5s" } as React.CSSProperties} />
            <div className="paper-sheet relative p-7 sm:p-8" role="img" aria-label="Sample Privacy Policy document preview">
              <p className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-brass">
                <span>{sample.number} · YourSite</span>
                <span>Official copy</span>
              </p>
              <div className="doc-rule mt-3 pt-4">
                <h2 className="font-heading text-2xl font-semibold text-ink dark:text-white">{sample.title}</h2>
                <p className="mt-1 font-mono text-[11px] text-ink/45 dark:text-white/45">Effective today · yoursite.com</p>
              </div>
              <div className="ruled-lines mt-5 space-y-0 text-[13px] leading-6 text-ink/70 dark:text-white/70">
                <p className="font-heading text-sm font-semibold text-ink dark:text-white">1 · Information we collect</p>
                <p>We collect only what this site needs to operate — contact details you send us, and basic usage data that helps the service run smoothly…</p>
                <p className="mt-2 font-heading text-sm font-semibold text-ink dark:text-white">2 · How we use it</p>
                <p>Your information is used to provide the service, respond to enquiries, and keep the site secure. We do not sell your personal information…</p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/40 dark:text-white/40">1 of 12 pages</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-brass">
                  <ShieldCheck size={12} /> Sealed · ready to publish
                </span>
              </div>
              <div className="stamp-in pointer-events-none absolute -right-2 top-16 flex h-20 w-20 items-center justify-center rounded-full border-2 border-brass/80 text-center sm:-right-5 sm:h-24 sm:w-24">
                <div className="flex h-[68px] w-[68px] flex-col items-center justify-center rounded-full border border-brass/60 sm:h-[82px] sm:w-[82px]">
                  <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.16em] text-brass">Generated</span>
                  <Scale size={16} className="my-0.5 text-brass" />
                  <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.16em] text-brass">In browser</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---------- included docs — a docket list, not cards ---------- */}
      <section id="included" className="scroll-mt-20 py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-brass">The docket</p>
              <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-ink dark:text-white sm:text-4xl">
                {docs.length} pages, ready to file
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-ink/55 dark:text-white/55">
              Plain-language templates you can publish today and refine later. Open any entry to read the sample page.
            </p>
          </div>

          <motion.ol
            className="overflow-hidden rounded-none border-y-2 border-ink dark:border-blue-400"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: reduceMotion ? 0 : 0.05 } } }}
          >
            {docs.map((doc) => (
              <motion.li
                key={doc.slug}
                variants={{
                  hidden: { opacity: 0, y: reduceMotion ? 0 : 14 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
                }}
                className="border-b border-ink/15 last:border-b-0 dark:border-white/10"
              >
                <Link
                  href={`/legal/${doc.slug}`}
                  className="group flex items-baseline gap-4 bg-white/40 px-4 py-4 transition-colors hover:bg-white dark:bg-white/[0.04] dark:hover:bg-white/10 sm:px-6"
                >
                  <span className="font-mono text-xs font-semibold text-brass">{doc.number}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-heading text-lg font-semibold text-ink transition-colors group-hover:text-brass dark:text-white dark:group-hover:text-blue-400">
                      {doc.title}
                    </span>
                    <span className="mt-0.5 block truncate text-sm text-ink/50 dark:text-white/50">{doc.short}</span>
                  </span>
                  <ArrowRight size={16} className="shrink-0 translate-y-0.5 text-ink/30 transition-all group-hover:translate-x-1 group-hover:text-brass dark:text-white/30 dark:group-hover:text-blue-400" />
                </Link>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* ---------- generator ---------- */}
      <Generator />

      {/* ---------- how it works ---------- */}
      <section className="border-t border-ink/10 py-14 dark:border-white/10">
        <div className="mx-auto grid max-w-6xl gap-3 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            { step: "01", title: "Fill the form", text: "Site name, URL, emails and a line about what you offer. Takes about a minute." },
            { step: "02", title: "Preview & tweak", text: "Every policy updates live as you type. Switch tabs to check wording before you commit." },
            { step: "03", title: "Export & publish", text: "Download clean HTML for your site, copy as text, or print to PDF for records." },
          ].map((s) => (
            <div key={s.step} className="rounded-2xl border border-[#E2E8F0] bg-white/70 p-6 shadow-[0_16px_36px_-28px_rgba(20,35,60,0.5)] dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-brass dark:text-blue-400">{s.step}</span>
              <h3 className="mt-2 font-heading text-lg font-semibold text-ink dark:text-white">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink/60 dark:text-white/60">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Landing;
