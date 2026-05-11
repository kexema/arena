import Link from "next/link";
import { ShieldCheck } from "lucide-react";

const navItems = [
  { label: "Product", href: "/#features" },
  { label: "Security", href: "/#trust" },
  { label: "FAQ", href: "/#faq" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" }
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/72 backdrop-blur-xl">
      <nav className="container-premium flex h-20 items-center justify-between" aria-label="Main navigation">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-full" aria-label="AtlasPlan home">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-950 text-white shadow-lg shadow-blue-500/20">
            <ShieldCheck size={21} aria-hidden="true" />
          </span>
          <span className="font-[var(--font-manrope)] text-xl font-extrabold tracking-tight">AtlasPlan</span>
        </Link>
        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="focus-ring rounded-full text-sm font-medium text-slate-600 transition hover:text-slate-950">
              {item.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Link href="/contact" className="focus-ring hidden rounded-full px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:inline-flex">
            Talk to us
          </Link>
          <Link href="/#demo" className="focus-ring rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white shadow-xl shadow-slate-950/15 transition hover:-translate-y-0.5 hover:bg-blue-700">
            View platform
          </Link>
        </div>
      </nav>
    </header>
  );
}
