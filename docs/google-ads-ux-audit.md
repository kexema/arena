# Google Ads, UX, and Trust Audit

## Source reviewed
- The supplied gist is an MHTML capture of a Slovak finance-themed WordPress-style page at `omnistretches.site` with the title `Vyvazene Bohatstvo | Inteligentne peniaze zacinaju tu`.
- The page focuses on compound interest and wealth-building education, then pushes users toward a contact flow.

## Key risks in the original page
1. **Money-forward positioning:** Hero copy such as "money working for you" and wealth-building language can look like financial lead generation if it is not balanced by product clarity.
2. **Generic trust proof:** Company logos such as "GlobalTrust" and "TechCorp" appear generic and unverifiable, which can reduce trust and create policy risk.
3. **Thin product definition:** The original page explains financial concepts, but does not clearly define a real SaaS product, workflows, security model, or user value beyond contacting the site.
4. **Suspicious implementation signals:** Randomized CSS class names, a hidden WordPress path, and MHTML-exported assets make the experience feel assembled rather than operated by a real company.
5. **Overbroad metrics:** Numbers such as 500+ clients and 98% satisfaction are presented without context or substantiation.
6. **Compliance friction:** The page includes a large disclaimer banner, but lacks a polished privacy policy, terms, transparent business details, and a normal data-rights path.
7. **SEO gaps:** Headings, schema, FAQ content, and semantic product descriptions are insufficient for a credible SaaS information architecture.

## Redesign strategy
- Reposition the idea from a wealth/compound-interest landing page into **AtlasPlan**, a privacy-first financial planning workspace.
- Remove aggressive money language, guarantees, countdowns, fake urgency, and unverifiable company logo claims.
- Add full product structure: hero, product preview, features, onboarding flow, trust/security, metrics, beta feedback, FAQ, footer, privacy, terms, about, contact, and cookie notice.
- Use careful legal boundaries: educational planning software only; no investment, tax, or legal advice; no guaranteed outcomes.
- Build with Next.js, React, Tailwind CSS, Framer Motion, semantic HTML, JSON-LD schema, reusable components, responsive layouts, and accessible focus states.
