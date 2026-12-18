import { c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_B2pECSEg.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_uXbGtq1y.mjs';
import { $ as $$Breadcrumbs } from '../chunks/Breadcrumbs_ehulZDmN.mjs';
import { $ as $$ToolCard } from '../chunks/ToolCard_CfuG13ym.mjs';
import { S as SITE } from '../chunks/consts_DhnWoJL0.mjs';
import { a as getToolsByScore } from '../chunks/tools_CtxBUBrX.mjs';
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  const tools = getToolsByScore();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Etsy seller tools reviewed by SellerScout",
      itemListElement: tools.map((tool, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: tool.name,
        url: tool.reviewSlug ? `${SITE.url}/blog/${tool.reviewSlug}/` : tool.url
      }))
    }
  ];
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Etsy Seller Tools: The 2026 Shortlist", "description": "Every Etsy seller tool we have reviewed, scored and compared \u2014 pricing, best-fit use cases and honest verdicts for EverBee, eRank, Alura and Printify.", "canonical": "/tools/", "jsonLd": jsonLd }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container"> ${renderComponent($$result2, "Breadcrumbs", $$Breadcrumbs, { "items": [{ label: "Home", href: "/" }, { label: "Tools" }] })} <header class="page-head"> <span class="eyebrow">Tool directory</span> <h1 class="page-title">The Etsy tools we would actually pay for</h1> <p class="page-lead">
Four tools, each checked against the vendor’s own pricing page in December 2026. Every one of
        them has a free entry point or a free-to-join model, so you can test before you commit.
</p> </header> <section class="section--tight" aria-label="Reviewed tools"> <div class="tool-grid"> ${tools.map((tool) => renderTemplate`${renderComponent($$result2, "ToolCard", $$ToolCard, { "tool": tool })}`)} </div> </section> <section class="page-body"> <div class="prose"> <h2>How we score tools</h2> <p>
Every score is an editorial rating out of 10, built from four things: <strong>value for
          money</strong> (what you get at each price point), <strong>feature depth</strong> (how well
          the tool covers the job it claims to do), <strong>fit for real Etsy workflows</strong> (can
          you act on the data in a few clicks?) and <strong>pricing transparency</strong> (no hidden
          annual-only pricing, no surprise limits).
</p> <p>
We do not accept payment for scores, rankings or “featured” placement. When an affiliate
          link is active, we disclose it clearly and it never changes a recommendation.
</p> <h2>Which one should you pick?</h2> <ul> <li><strong>If you want the best data for product research:</strong> start with <a href="/blog/everbee-review/">EverBee</a> — sales, revenue and conversion data plus unlimited keyword research on Growth.</li> <li><strong>If you are on a tight budget:</strong> start with <a href="/blog/erank-review/">eRank</a> — its free plan is genuinely usable, and Pro is $9.99/mo.</li> <li><strong>If you want AI optimization and marketing in one dashboard:</strong> look at <a href="/blog/alura-review/">Alura</a> — AI listing optimization, A/B tests, Pinterest and email marketing.</li> <li><strong>If you want to add print-on-demand products:</strong> <a href="/blog/best-ai-tools-for-etsy-sellers/#printify-the-print-on-demand-piece">Printify</a> is free to join and only costs money when you sell.</li> </ul> <div class="callout callout--disclosure"> <svg class="callout__icon" viewBox="0 0 22 22" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="9" stroke="#9A5B0B" stroke-width="1.8"></circle><path d="M11 10v5M11 7.2v.2" stroke="#9A5B0B" stroke-width="2" stroke-linecap="round"></path></svg> <div> <p> <strong>Affiliate disclosure:</strong> some links on this page are affiliate links. If you
              sign up for a paid plan through one of them, SellerScout may earn a commission at no extra
              cost to you. Prices are in USD and were verified on vendor pricing pages in December 2026 —
              always confirm the current price before subscribing. <a href="/affiliate-disclosure/">Read the full disclosure</a>.
</p> </div> </div> </div> </section> </div> ` })}`;
}, "D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/tools/index.astro", void 0);

const $$file = "D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/tools/index.astro";
const $$url = "/tools";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
