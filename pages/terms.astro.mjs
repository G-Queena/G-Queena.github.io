import { c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_B2pECSEg.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_SADdKFEo.mjs';
import { $ as $$Breadcrumbs } from '../chunks/Breadcrumbs_ehulZDmN.mjs';
export { renderers } from '../renderers.mjs';

const $$Terms = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Terms of Use", "description": "Terms of use for SellerScout: informational content, no warranties, third-party links, affiliate relationships and intellectual property.", "canonical": "/terms/" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container"> ${renderComponent($$result2, "Breadcrumbs", $$Breadcrumbs, { "items": [{ label: "Home", href: "/" }, { label: "Terms of Use" }] })} <header class="page-head"> <span class="eyebrow">Legal</span> <h1 class="page-title">Terms of use</h1> <p class="page-lead">The rules for using SellerScout. Short version: use it, but verify prices before you buy.</p> </header> <section class="page-body"> <div class="prose"> <p><strong>Effective date: December 16, 2026</strong></p> <h2>Informational content only</h2> <p>
SellerScout publishes research-based reviews, comparisons, guides and calculators for Etsy
          sellers. Content is provided for general information only and is not business, legal,
          accounting or financial advice. You are responsible for your own business decisions.
</p> <h2>Prices and features change</h2> <p>
We check vendor pricing pages when we write and update articles, but vendors change prices,
          plans and features frequently. Always confirm the current price and terms on the vendor’s
          website before subscribing. Calculator results are estimates based on the rates described on
          the tool page and may not reflect your exact situation or country.
</p> <h2>No warranties</h2> <p>
The site is provided “as is” and “as available”. To the fullest extent permitted by law, we
          disclaim all warranties, express or implied, including accuracy, fitness for a particular
          purpose and uninterrupted availability. We are not liable for any loss arising from use of
          the site or reliance on its content.
</p> <h2>Third-party links and affiliate links</h2> <p>
We link to third-party websites, some of which are affiliate links. We may earn a commission
          when you sign up through them, at no extra cost to you. We do not control and are not
          responsible for third-party sites, their content or their practices. See our
<a href="/affiliate-disclosure/">affiliate disclosure</a>.
</p> <h2>Intellectual property</h2> <p>
Unless otherwise stated, the text, design, logo and original graphics on SellerScout belong
          to SellerScout. You may quote short excerpts with attribution and a link to the original
          article. You may not republish full articles without written permission.
</p> <h2>Trademarks</h2> <p>
Etsy is a trademark of Etsy, Inc. EverBee, eRank, Alura, Printify and other product names
          are trademarks of their respective owners. SellerScout is independent and is not affiliated
          with, endorsed by or sponsored by any of them.
</p> <h2>Changes</h2> <p>
We may update these terms from time to time. Continued use of the site after changes means
          you accept the updated terms.
</p> </div> </section> </div> ` })}`;
}, "D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/terms.astro", void 0);

const $$file = "D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/terms.astro";
const $$url = "/terms";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Terms,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
