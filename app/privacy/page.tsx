import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { site } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: "AtlasPlan privacy practices, data rights, cookies, and contact details."
};

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main className="container-premium py-20">
        <article className="prose max-w-4xl prose-slate">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-700">Privacy Policy</p>
          <h1>Privacy Policy</h1>
          <p><strong>Effective date:</strong> May 11, 2026</p>
          <p>AtlasPlan Labs collects only the information needed to operate the website, respond to requests, and provide planning software. We do not sell personal data.</p>
          <h2>Information we collect</h2>
          <p>We may collect contact details submitted through forms, account information provided by users, product usage events, device metadata, and planning data users choose to enter or import.</p>
          <h2>How we use information</h2>
          <p>We use information to provide the service, improve reliability, answer support requests, secure accounts, comply with legal obligations, and measure aggregate product interest.</p>
          <h2>Cookies</h2>
          <p>Essential cookies support site and product functionality. Optional analytics cookies are used only in aggregate and may be declined through the cookie notice.</p>
          <h2>Data rights</h2>
          <p>Depending on your location, you may request access, correction, export, deletion, or restriction of your personal information. Contact {site.supportEmail} for privacy requests.</p>
          <h2>Security</h2>
          <p>We use administrative, technical, and organizational safeguards, including encryption in transit and access controls. No online service can be guaranteed completely secure.</p>
          <h2>Contact</h2>
          <p>Privacy questions can be sent to {site.email}. Mailing address: {site.address}.</p>
        </article>
      </main>
      <Footer />
    </>
  );
}
