import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { site } from "@/lib/site";

export const metadata = {
  title: "Terms of Service",
  description: "AtlasPlan terms, acceptable use, disclaimers, and service boundaries."
};

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main className="container-premium py-20">
        <article className="prose max-w-4xl prose-slate">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-700">Terms</p>
          <h1>Terms of Service</h1>
          <p><strong>Effective date:</strong> May 11, 2026</p>
          <p>These terms govern access to AtlasPlan websites and software previews. By using the service, you agree to use it responsibly and lawfully.</p>
          <h2>Educational software only</h2>
          <p>AtlasPlan is not a financial advisor, broker, tax advisor, or law firm. Outputs are educational estimates based on user assumptions and do not constitute investment, legal, or tax advice.</p>
          <h2>No guarantees</h2>
          <p>We do not guarantee returns, savings, approval outcomes, uptime without interruption, or that projections will match real-world results.</p>
          <h2>Acceptable use</h2>
          <p>You may not misuse the service, attempt unauthorized access, upload unlawful content, interfere with platform security, or present AtlasPlan outputs as professional advice.</p>
          <h2>Accounts and data</h2>
          <p>Users are responsible for the accuracy of information they provide and for maintaining appropriate backups of important records.</p>
          <h2>Contact</h2>
          <p>Questions about these terms can be sent to {site.email}. Mailing address: {site.address}.</p>
        </article>
      </main>
      <Footer />
    </>
  );
}
