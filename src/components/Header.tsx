import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Scale, Menu, X, Sun, Moon } from "lucide-react";

const navItems = [
  { label: "Generator", href: "/#generator" },
  { label: "What's included", href: "/#included" },
  { label: "Privacy Policy", href: "/legal/privacy-policy" },
  { label: "Terms", href: "/legal/terms-of-service" },
];

export const LogoMark = ({ size = 30 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="32" height="32" rx="7" fill="#0F172A" />
    <path d="M16 6v3M9 9h14M11 9v9a5 5 0 0010 0V9" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <path d="M8 25h16" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const Header = () => {
  const [open, setOpen] = useState(false);
  // Initial state comes from the inline init script in index.html,
  // which already applied the correct class before first paint.
  const [dark, setDark] = useState<boolean>(
    () => typeof document !== "undefined" && document.documentElement.classList.contains("dark")
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("legal-theme", dark ? "dark" : "light"); } catch { /* private mode */ }
  }, [dark]);

  const themeToggle = (
    <button
      onClick={() => setDark((d) => !d)}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white/60 text-ink transition-all hover:-translate-y-px hover:border-brass hover:text-brass active:scale-95 dark:border-white/15 dark:bg-white/10 dark:text-blue-400 dark:hover:border-blue-400"
    >
      {dark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );

  return (
    <header className="site-header sticky top-0 z-50 border-b border-[#E2E8F0] bg-[#f8fafc]/90 backdrop-blur-xl dark:border-white/10 dark:bg-inkdeep/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
            <LogoMark />
          </span>
          <span className="font-heading text-lg font-semibold tracking-tight text-ink dark:text-white">
            Legal<span className="text-brass dark:text-blue-400">Page</span> Generator
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-ink/60 transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-brass after:transition-all hover:text-ink hover:after:w-full dark:text-white/60 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/#generator"
            className="btn-sheen inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white shadow-sm ring-1 ring-white/10 transition-all hover:-translate-y-px hover:bg-inkdeep active:scale-95 dark:bg-blue-600 dark:text-white dark:hover:bg-blue-500"
          >
            <Scale size={15} className="text-blue-400 dark:text-white" /> Generate now
          </a>
        </nav>

        <div className="ml-3 flex items-center gap-2 md:ml-7">
          {themeToggle}
        <button
            className="p-2 text-ink/60 hover:text-ink dark:text-white/70 dark:hover:text-white md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#E2E8F0] bg-[#f8fafc] px-4 py-3 dark:border-white/10 dark:bg-inkdeep md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink/70 transition-colors hover:bg-brass/10 hover:text-ink dark:text-white/70 dark:hover:bg-white/10 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
