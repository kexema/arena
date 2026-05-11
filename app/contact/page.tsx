import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description: "Contact AtlasPlan Labs for support, product questions, privacy requests, and partnership inquiries."
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="container-premium grid gap-10 py-20 lg:grid-cols-[.9fr_1.1fr]">
        <section>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-700">Contact</p>
          <h1 className="mt-4 font-[var(--font-manrope)] text-5xl font-extrabold tracking-[-0.05em]">A real support path for a real product.</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Questions about AtlasPlan, privacy, or responsible planning workflows? Send a note and our team will respond during business hours.
          </p>
          <div className="mt-8 space-y-3 text-slate-600">
            <p><strong>Email:</strong> <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p><strong>Support:</strong> <a className="underline" href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a></p>
            <p><strong>Address:</strong> {site.address}</p>
            <p><strong>Response target:</strong> within one business day.</p>
          </div>
        </section>
        <form className="glass rounded-[2rem] p-7" aria-label="Contact form">
          <div className="grid gap-5">
            <label className="grid gap-2 text-sm font-semibold">Name<input className="focus-ring rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Your name" /></label>
            <label className="grid gap-2 text-sm font-semibold">Work email<input type="email" className="focus-ring rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="you@company.com" /></label>
            <label className="grid gap-2 text-sm font-semibold">Topic<select className="focus-ring rounded-2xl border border-slate-200 bg-white px-4 py-3"><option>Product demo</option><option>Support</option><option>Privacy request</option><option>Partnership</option></select></label>
            <label className="grid gap-2 text-sm font-semibold">Message<textarea className="focus-ring min-h-36 rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="How can we help?" /></label>
            <button type="button" className="focus-ring rounded-full bg-slate-950 px-6 py-4 text-sm font-extrabold text-white transition hover:bg-blue-700">Send message</button>
            <p className="text-xs leading-5 text-slate-500">Demo form for static preview. In production, connect this form to a secure backend and include spam protection.</p>
          </div>
        </form>
      </main>
      <Footer />
    </>
  );
}
