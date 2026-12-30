import React from "react";
import type { LegalDoc } from "@/lib/legalContent";
import { Scale } from "lucide-react";

interface LegalDocViewProps {
  doc: LegalDoc;
  siteName: string;
  websiteUrl: string;
  effectiveDate: string;
}

/** Renders one legal document (shared by the generator preview and the public pages). */
const LegalDocView: React.FC<LegalDocViewProps> = ({ doc, siteName, websiteUrl, effectiveDate }) => {
  const date = new Date(effectiveDate || Date.now()).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <article className="legal-doc">
      <header className="doc-rule mb-9 pb-6 pt-1">
        <p className="mb-2 flex items-center justify-between font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brass dark:text-blue-400">
          <span>
            {doc.number} · {siteName}
          </span>
          <span className="hidden sm:inline">Official copy</span>
        </p>
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-ink dark:text-white sm:text-4xl">
          {doc.title}
        </h1>
        <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-ink/45 dark:text-white/45">
          <span>Effective {date}</span>
          <span aria-hidden className="text-brass dark:text-blue-400">·</span>
          <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="text-brass underline-offset-2 hover:underline dark:text-blue-400">
            {websiteUrl}
          </a>
        </p>
      </header>

      {doc.sections.map((sec, idx) => (
        <section key={sec.heading} className="mb-8">
          <h2 className="mb-3 flex items-baseline gap-3 font-heading text-xl font-semibold text-ink dark:text-white">
            <span className="font-mono text-xs font-semibold text-brass dark:text-blue-400">
              {String(idx + 1).padStart(2, "0")}
            </span>
            {sec.heading}
          </h2>
          {sec.paragraphs.map((p, i) => (
            <p key={i} className="mb-3 text-[15px] leading-[1.85] text-ink/75 dark:text-white/75">
              {p}
            </p>
          ))}
          {sec.bullets && (
            <ul className="mb-3 space-y-2 pl-1 text-[15px] leading-[1.8] text-ink/75 dark:text-white/75">
              {sec.bullets.map((b, i) => (
                <li key={i} className="flex gap-2.5">
                  <span aria-hidden className="mt-[11px] h-1.5 w-1.5 shrink-0 rotate-45 bg-brass" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <footer className="legal-doc-footer mt-12 border-t border-[#E2E8F0] pt-5 dark:border-[#1E293B]">
        <p className="flex flex-wrap items-center justify-between gap-2 text-xs leading-relaxed text-ink/40 dark:text-white/40">
          <span className="inline-flex items-center gap-1.5">
            <Scale size={12} className="text-brass dark:text-blue-400" />
            Generated with the Legal Page Generator
          </span>
          <span className="font-mono uppercase tracking-widest">Not legal advice — please review</span>
        </p>
      </footer>
    </article>
  );
};

export default LegalDocView;
