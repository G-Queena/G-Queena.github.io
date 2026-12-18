import { c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead, b as addAttribute } from '../chunks/astro/server_B2pECSEg.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_uXbGtq1y.mjs';
import { $ as $$Breadcrumbs } from '../chunks/Breadcrumbs_ehulZDmN.mjs';
import { S as SITE } from '../chunks/consts_DhnWoJL0.mjs';
export { renderers } from '../renderers.mjs';

const $$Privacy = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Privacy Policy", "description": "How SellerScout handles data: what we collect (very little), cookies, third-party links, advertising and your choices.", "canonical": "/privacy/" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container"> ${renderComponent($$result2, "Breadcrumbs", $$Breadcrumbs, { "items": [{ label: "Home", href: "/" }, { label: "Privacy Policy" }] })} <header class="page-head"> <span class="eyebrow">Legal</span> <h1 class="page-title">Privacy policy</h1> <p class="page-lead">What we collect, what we don’t, and how third parties fit in.</p> </header> <section class="page-body"> <div class="prose"> <p><strong>Effective date: December 16, 2026</strong></p> <h2>Who we are</h2> <p>
SellerScout (“we”, “us”) is an independent review website at <a${addAttribute(SITE.url, "href")}>${SITE.url}</a>.
          You can reach us by email at <a${addAttribute(`mailto:${SITE.email}`, "href")}>${SITE.email}</a> or through our
<a href="/contact/">contact page</a>.
</p> <h2>What we collect</h2> <p>
SellerScout is a static website. We do not offer user accounts, we do not run a newsletter
          form, and we do not ask you to submit personal information to read our content.
</p> <ul> <li><strong>Hosting logs:</strong> our site is hosted on GitHub Pages. Like almost all web hosts, GitHub may process technical data such as IP address, browser type and requested pages for security and operational purposes. We do not have access to, or build profiles from, that data.</li> <li><strong>Contact requests:</strong> if you contact us through our public issue tracker, the information you post there is public and processed by GitHub under its own privacy policy.</li> </ul> <h2>Cookies and tracking</h2> <p>
We do not set our own analytics or advertising cookies at launch. If we add privacy-friendly
          analytics or advertising in the future, we will update this policy first and describe what is
          used.
</p> <h2>Affiliate links</h2> <p>
Some outbound links are affiliate links. When you click one, the vendor or its affiliate
          platform may set a cookie so that a later signup can be attributed to us. This happens on the
          vendor’s site and is governed by the vendor’s privacy policy. We only receive aggregate
          commission reports and never your personal or payment details. See our
<a href="/affiliate-disclosure/">affiliate disclosure</a> for details.
</p> <h2>Third-party websites</h2> <p>
Our articles link to vendor websites and other resources. We are not responsible for the
          content, pricing or privacy practices of those sites. Please review their policies before
          sharing personal information.
</p> <h2>Your rights</h2> <p>
Depending on where you live (for example, under the GDPR or CCPA), you may have rights to
          access, correct or delete personal data held about you. Because we do not maintain user
          accounts or collect personal data directly, we usually hold no personal data about readers.
          If you believe we do, contact us and we will help.
</p> <h2>Children</h2> <p>SellerScout is intended for a business audience and is not directed to children under 16.</p> <h2>Changes to this policy</h2> <p>
We may update this policy as the site evolves. When we do, we will change the effective date
          above. Material changes will be noted on this page.
</p> </div> </section> </div> ` })}`;
}, "D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/privacy.astro", void 0);

const $$file = "D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/privacy.astro";
const $$url = "/privacy";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Privacy,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
