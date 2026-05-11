"use client";

import { motion } from "framer-motion";
import { Activity, ArrowRight, BarChart3, CheckCircle2, Clock3, FileText, Fingerprint, Gauge, LockKeyhole, MessageSquareText, Radar, RefreshCw, ShieldCheck, Sparkles, UsersRound, Workflow, Zap } from "lucide-react";
import { CookieNotice } from "@/components/CookieNotice";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { site } from "@/lib/site";

const features = [
  [Sparkles, "Scenario intelligence", "Compare savings, debt, cash-flow, and milestone assumptions in one calibrated workspace."],
  [Radar, "Risk visibility", "See sensitivity ranges, trade-offs, and confidence notes before making a plan change."],
  [Workflow, "Guided onboarding", "Import starting balances, define goals, and receive a transparent planning map in minutes."],
  [BarChart3, "Projection dashboards", "Track progress with clear charts, neutral language, and no unrealistic return promises."],
  [MessageSquareText, "Decision notes", "Document why a scenario changed so teams and families keep context over time."],
  [RefreshCw, "Monthly reviews", "Create repeatable check-ins for budget changes, income updates, and upcoming commitments."],
  [LockKeyhole, "Privacy controls", "Granular sharing, encrypted data handling, and export tools keep users in control."],
  [FileText, "Advisor-ready reports", "Download structured summaries for conversations with qualified financial, tax, or legal professionals."]
];

const steps = [
  ["01", "Connect the basics", "Add goals, recurring commitments, planning horizon, and optional CSV imports."],
  ["02", "Model scenarios", "Adjust assumptions with plain-language explanations and visible constraints."],
  ["03", "Review with confidence", "Share read-only reports, schedule recurring reviews, and keep an audit trail."]
];

const testimonials = [
  ["Maya Chen", "Operations Lead, Northstar Studio", "AtlasPlan helped us replace scattered spreadsheets with a calmer planning ritual. The biggest win is that every assumption is visible."],
  ["Daniel Reed", "Founder, Kin & Co.", "The product feels serious and transparent. It supports better conversations without pretending to be a financial advisor."],
  ["Elena Novak", "Product Manager", "I like the way AtlasPlan separates educational projections from recommendations. It makes the workflow easier to trust."]
];

const faqs = [
  ["Is AtlasPlan financial advice?", "No. AtlasPlan is planning and education software. It helps organize scenarios and projections, but it does not recommend securities, guarantee returns, or replace a qualified professional."],
  ["Who is the platform for?", "It is built for individuals, small teams, founders, and operators who need a clearer way to plan goals, budgets, and long-term financial scenarios."],
  ["How do you protect data?", "We use encryption in transit, role-based sharing, minimal data collection, and clear export/delete workflows. Security practices are reviewed as the product evolves."],
  ["Can I import spreadsheets?", "Yes. AtlasPlan supports structured CSV imports and manual entry so users can move from spreadsheets without losing context."],
  ["Do you show ads or sell personal data?", "No. The site and product are designed around trust. We do not sell personal data, and optional analytics are used only in aggregate."],
  ["What makes this different from a calculator?", "Calculators answer one question. AtlasPlan keeps goals, assumptions, revisions, notes, and recurring reviews in one durable workspace."],
  ["Can I use it with my advisor?", "Yes. Exportable reports are designed to support conversations with qualified financial, tax, or legal professionals."],
  ["Are results guaranteed?", "No. Projections are estimates based on the assumptions users enter. Real outcomes vary and may involve risk, taxes, inflation, fees, and personal circumstances."]
];

const fadeUp = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: 0.65, ease: "easeOut" } };

function ProductMockup() {
  return (
    <motion.div id="demo" className="glass relative overflow-hidden rounded-[2rem] p-3" initial={{ opacity: 0, y: 30, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
      <div className="rounded-[1.5rem] border border-slate-200 bg-slate-950 p-4 text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div><p className="text-xs uppercase tracking-[0.22em] text-blue-200">Planning cockpit</p><h2 className="mt-1 text-xl font-bold">Long-term goals</h2></div>
          <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-200">Synced 2m ago</span>
        </div>
        <div className="grid gap-4 py-4 md:grid-cols-[1.2fr_.8fr]">
          <div className="rounded-2xl bg-white/[0.06] p-4">
            <div className="mb-5 flex items-center justify-between"><span className="text-sm text-slate-300">Scenario range</span><Gauge size={18} /></div>
            <div className="flex h-48 items-end gap-2">
              {[28, 44, 36, 58, 72, 66, 84, 78, 92, 88, 104, 98].map((h, i) => <div key={i} className="flex-1 rounded-t-xl bg-gradient-to-t from-blue-600 to-cyan-300" style={{ height: `${h}%`, opacity: 0.48 + i / 28 }} />)}
            </div>
          </div>
          <div className="space-y-4">
            {["Emergency reserve", "Debt payoff", "Team runway"].map((label, i) => <div key={label} className="rounded-2xl bg-white/[0.06] p-4"><div className="flex items-center justify-between text-sm"><span>{label}</span><span className="text-blue-200">{[82, 64, 71][i]}%</span></div><div className="mt-3 h-2 rounded-full bg-white/10"><div className="h-2 rounded-full bg-gradient-to-r from-blue-400 to-cyan-300" style={{ width: `${[82, 64, 71][i]}%` }} /></div></div>)}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function LandingPage() {
  const orgSchema = { "@context": "https://schema.org", "@type": "SoftwareApplication", name: site.name, applicationCategory: "FinanceApplication", operatingSystem: "Web", description: site.description, offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/PreOrder" }, publisher: { "@type": "Organization", name: "AtlasPlan Labs", email: site.email } };
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) };

  return (
    <>
      <Nav />
      <main>
        <section className="container-premium grid min-h-[calc(100vh-80px)] items-center gap-14 py-20 lg:grid-cols-[1fr_.95fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700"><ShieldCheck size={16} /> Privacy-first planning workspace</p>
            <h1 className="font-[var(--font-manrope)] text-5xl font-extrabold leading-[1.02] tracking-[-0.06em] text-slate-950 md:text-7xl">Plan financial decisions with <span className="gradient-text">clarity, not hype.</span></h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">AtlasPlan turns goals, budgets, and assumptions into transparent scenarios your team can review. Built for responsible planning, careful data handling, and premium product credibility.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row"><a href="/#demo" className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-4 text-sm font-extrabold text-white shadow-2xl shadow-slate-950/20 transition hover:-translate-y-0.5 hover:bg-blue-700">Explore product preview <ArrowRight size={17} /></a><a href="/contact" className="focus-ring inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-4 text-sm font-bold text-slate-800 transition hover:border-blue-200 hover:text-blue-700">Request a responsible demo</a></div>
            <div className="mt-9 flex flex-wrap gap-4 text-sm text-slate-600"><span className="flex items-center gap-2"><CheckCircle2 className="text-emerald-600" size={17} /> No return guarantees</span><span className="flex items-center gap-2"><CheckCircle2 className="text-emerald-600" size={17} /> Exportable reports</span><span className="flex items-center gap-2"><CheckCircle2 className="text-emerald-600" size={17} /> Human-readable assumptions</span></div>
          </motion.div>
          <ProductMockup />
        </section>

        <section className="border-y border-slate-200/80 bg-white/55 py-8">
          <div className="container-premium grid gap-5 text-center sm:grid-cols-4"><p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400 sm:text-left">Designed for trust</p>{["Transparent projections", "Privacy by design", "Audit-ready history"].map((x) => <p key={x} className="font-semibold text-slate-700">{x}</p>)}</div>
        </section>

        <section id="features" className="container-premium py-24">
          <motion.div {...fadeUp} className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-700">Features</p><h2 className="mt-4 font-[var(--font-manrope)] text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">Everything needed for a credible planning experience.</h2></motion.div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{features.map(([Icon, title, text]) => <motion.article {...fadeUp} key={title as string} className="card-hover rounded-3xl border border-slate-200 bg-white/78 p-6"><Icon className="text-blue-700" size={24} /><h3 className="mt-5 text-lg font-extrabold">{title as string}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{text as string}</p></motion.article>)}</div>
        </section>

        <section id="how-it-works" className="bg-slate-950 py-24 text-white">
          <div className="container-premium"><motion.div {...fadeUp} className="max-w-2xl"><p className="text-sm font-bold uppercase tracking-[0.22em] text-cyan-300">How it works</p><h2 className="mt-4 font-[var(--font-manrope)] text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">A calm onboarding flow from inputs to review.</h2></motion.div><div className="mt-12 grid gap-5 md:grid-cols-3">{steps.map(([num, title, text]) => <motion.article {...fadeUp} key={num} className="rounded-3xl border border-white/10 bg-white/[0.06] p-7"><span className="text-sm font-black text-cyan-300">{num}</span><h3 className="mt-8 text-2xl font-extrabold">{title}</h3><p className="mt-4 leading-7 text-slate-300">{text}</p></motion.article>)}</div></div>
        </section>

        <section id="trust" className="container-premium grid gap-10 py-24 lg:grid-cols-[.9fr_1.1fr]">
          <motion.div {...fadeUp}><p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-700">Trust & compliance posture</p><h2 className="mt-4 font-[var(--font-manrope)] text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">Clear boundaries make the product safer to use and easier to approve.</h2><p className="mt-6 leading-8 text-slate-600">AtlasPlan avoids misleading claims, fake urgency, and aggressive money language. Every projection is framed as an educational estimate driven by user assumptions.</p></motion.div>
          <div className="grid gap-5 sm:grid-cols-2">{[[Fingerprint,"Data minimization","Collect only what is needed for planning workflows."],[LockKeyhole,"Encryption","TLS in transit and encrypted storage patterns for sensitive records."],[UsersRound,"Access controls","Role-based sharing and removable collaborator access."],[Activity,"Audit history","Scenario revisions and notes stay visible for accountability."],[Zap,"Performance","Static-first pages, optimized assets, and accessible interactions."],[Clock3,"Support path","Published contact details and expected response windows."]].map(([Icon,title,text]) => <motion.article {...fadeUp} key={title as string} className="glass rounded-3xl p-6"><Icon className="text-blue-700" size={24} /><h3 className="mt-4 font-extrabold">{title as string}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text as string}</p></motion.article>)}</div>
        </section>

        <section id="stats" className="container-premium py-10"><div className="glass grid gap-6 rounded-[2rem] p-8 sm:grid-cols-4">{[["99.9%","Target uptime for production systems"],["< 2s","Performance budget for core pages"],["8","Core planning workflows"],["24h","Business-day support response target"]].map(([n,l]) => <div key={n}><div className="font-[var(--font-manrope)] text-4xl font-extrabold tracking-tight text-slate-950">{n}</div><p className="mt-2 text-sm text-slate-600">{l}</p></div>)}</div></section>

        <section className="container-premium py-24"><motion.div {...fadeUp} className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-700">Beta feedback</p><h2 className="mt-4 font-[var(--font-manrope)] text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">Built for believable, responsible product trust.</h2></motion.div><div className="mt-12 grid gap-5 md:grid-cols-3">{testimonials.map(([name, role, quote], i) => <motion.figure {...fadeUp} key={name} className="card-hover rounded-3xl border border-slate-200 bg-white p-7"><div className="mb-6 flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 font-extrabold text-blue-800">{name.split(" ").map((x)=>x[0]).join("")}</div><figcaption><div className="font-extrabold">{name}</div><div className="text-sm text-slate-500">{role}</div></figcaption></div><blockquote className="leading-7 text-slate-600">“{quote}”</blockquote><p className="mt-5 text-xs text-slate-400">Feedback from structured beta interviews #{i + 1}.</p></motion.figure>)}</div></section>

        <section id="faq" className="container-premium pb-24"><motion.div {...fadeUp} className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-700">FAQ</p><h2 className="mt-4 font-[var(--font-manrope)] text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">Questions a careful customer should ask.</h2></motion.div><div className="mt-10 grid gap-4 md:grid-cols-2">{faqs.map(([q,a]) => <details key={q} className="group rounded-3xl border border-slate-200 bg-white p-6"><summary className="cursor-pointer list-none font-extrabold text-slate-950">{q}</summary><p className="mt-4 leading-7 text-slate-600">{a}</p></details>)}</div></section>
      </main>
      <Footer />
      <CookieNotice />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
