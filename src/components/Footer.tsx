import { Link } from "wouter";
import { ShieldCheck } from "lucide-react";
import { LogoMark } from "./Header";
import { buildLegalDocs, DEFAULT_LEGAL_INFO } from "@/lib/legalContent";

const Footer = () => {
  const docs = buildLegalDocs(DEFAULT_LEGAL_INFO);
  return (
    <footer className="site-footer bg-inkdeep text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="mb-3 flex items-center gap-2.5">
            <LogoMark size={26} />
            <span className="font-heading text-base font-semibold text-white">
              Legal<span className="text-blue-400">Page</span> Generator
            </span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-white/60">
            Free legal page templates for your website. Fill one form, export twelve polished pages
            as HTML, text or PDF. Everything stays in your browser.
          </p>
          <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-400">
            <ShieldCheck size={13} /> Private by design — no uploads
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-400">Legal pages</h4>
          <ul className="grid grid-cols-1 gap-1.5">
            {docs.map((d) => (
              <li key={d.slug}>
                <Link href={`/legal/${d.slug}`} className="group text-sm text-white/55 transition-colors hover:text-blue-400">
                  <span className="font-mono text-[11px] text-blue-400/70 group-hover:text-blue-400">{d.number}</span>{" "}
                  {d.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-400">This site</h4>
          <ul className="space-y-2">
            <li><a href="/#generator" className="text-sm text-white/55 transition-colors hover:text-blue-400">Generator</a></li>
            <li><a href="/#included" className="text-sm text-white/55 transition-colors hover:text-blue-400">What's included</a></li>
            <li><Link href="/legal/about-us" className="text-sm text-white/55 transition-colors hover:text-blue-400">About us</Link></li>
            <li><Link href="/legal/contact-us" className="text-sm text-white/55 transition-colors hover:text-blue-400">Contact</Link></li>
          </ul>
          <p className="mt-6 max-w-xs text-xs leading-relaxed text-white/35">
            Templates are a starting point, not legal advice. Review and adapt them to your
            jurisdiction before publishing.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-white/35">
        © {new Date().getFullYear()} Legal Page Generator · Sealed in your browser
      </div>
    </footer>
  );
};

export default Footer;
