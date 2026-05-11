import Link from "next/link";
import { site } from "@/lib/site";

const columns = [
  { title: "Product", links: [{ label: "Features", href: "/#features" }, { label: "How it works", href: "/#how-it-works" }, { label: "Security", href: "/#trust" }] },
  { title: "Company", links: [{ label: "About", href: "/about" }, { label: "Contact", href: "/contact" }, { label: "Status", href: "/#stats" }] },
  { title: "Legal", links: [{ label: "Privacy Policy", href: "/privacy" }, { label: "Terms of Service", href: "/terms" }, { label: "Cookie Preferences", href: "/#cookies" }] }
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/70 py-14">
      <div className="container-premium grid gap-10 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <div className="font-[var(--font-manrope)] text-2xl font-extrabold tracking-tight">{site.name}</div>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-600">Planning software for clearer financial decisions. AtlasPlan provides educational projections and workflow tools; it does not provide investment, tax, or legal advice.</p>
          <p className="mt-5 text-sm text-slate-500">{site.address}</p>
          <p className="mt-2 text-sm text-slate-500">Email: <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">{column.title}</h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {column.links.map((link) => <li key={link.href}><Link className="transition hover:text-blue-700" href={link.href}>{link.label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="container-premium mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 AtlasPlan Labs. All rights reserved.</p>
        <p>Transparent planning. No promises of returns. No hidden urgency.</p>
      </div>
    </footer>
  );
}
