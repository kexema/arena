import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";

export const metadata = {
  title: "About",
  description: "Learn about AtlasPlan Labs and our responsible approach to financial planning software."
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="container-premium py-20">
        <section className="max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-700">About AtlasPlan</p>
          <h1 className="mt-4 font-[var(--font-manrope)] text-5xl font-extrabold tracking-[-0.05em]">
            We build planning tools for decisions that deserve context.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            AtlasPlan Labs is a software studio focused on transparent financial planning workflows. The platform helps users organize goals,
            assumptions, scenarios, and reports while keeping a clear boundary between educational planning software and regulated financial advice.
          </p>
        </section>
        <section className="mt-14 grid gap-5 md:grid-cols-3">
          {["No misleading claims", "Privacy-first workflows", "Professional review ready"].map((item) => (
            <article key={item} className="glass rounded-3xl p-7">
              <h2 className="text-xl font-extrabold">{item}</h2>
              <p className="mt-3 leading-7 text-slate-600">
                Our product language is deliberately measured, documented, and designed to support informed conversations with qualified professionals.
              </p>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
