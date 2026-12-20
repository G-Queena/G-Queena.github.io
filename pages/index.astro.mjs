import { c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead, b as addAttribute } from '../chunks/astro/server_B2pECSEg.mjs';
import 'piccolore';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_CVnEsUwF.mjs';
import { S as SITE } from '../chunks/consts_DhnWoJL0.mjs';
import { g as getCollection } from '../chunks/_astro_content_BK77o0_p.mjs';
import { a as getToolsByScore } from '../chunks/tools_CtxBUBrX.mjs';
import { $ as $$ToolCard } from '../chunks/ToolCard_CfuG13ym.mjs';
import { s as sortByDate, p as postUrl, $ as $$PostCard } from '../chunks/PostCard_C9rUkdD6.mjs';
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const posts = sortByDate(await getCollection("blog", ({ data }) => !data.draft));
  const pillar = posts.find((p) => p.id === "best-ai-tools-for-etsy-sellers") ?? posts[0];
  const startHere = [
    pillar,
    posts.find((p) => p.id === "everbee-vs-erank-vs-alura"),
    posts.find((p) => p.id === "how-to-write-etsy-listings")
  ].filter(Boolean);
  const latest = posts.filter((p) => !startHere.some((s) => s?.id === p.id)).slice(0, 3);
  const tools = getToolsByScore();
  const heroMain = tools[0];
  const heroRest = tools.slice(1, 3);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE.name,
      url: SITE.url,
      description: SITE.description,
      inLanguage: "en"
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/favicon.svg`,
      description: SITE.description
    }
  ];
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": SITE.name, "description": SITE.description, "jsonLd": jsonLd }, { "default": async ($$result2) => renderTemplate`  ${maybeRenderHead()}<section class="hero"> <div class="container"> <div class="hero-grid"> <div> <span class="eyebrow">Independent Etsy seller tool reviews</span> <h1 class="hero-title">Find the Etsy tools <em>worth paying for.</em></h1> <p class="hero-lead">
SellerScout reviews AI and SEO software for Etsy sellers — real pricing, honest
            trade-offs, and a clear pick for every stage of your shop. No hype, no wasted
            subscriptions.
</p> <div class="hero-actions"> <a class="btn btn--primary btn--lg"${addAttribute(pillar ? postUrl(pillar) : "/blog/", "href")}>
Best AI tools for Etsy sellers
<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"> <path d="M3 8h9M8.5 4.5L12 8l-3.5 3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path> </svg> </a> <a class="btn btn--secondary btn--lg" href="/etsy-fee-calculator/">Calculate your Etsy fees</a> </div> <ul class="hero-meta"> <li> <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"></path></svg>
Updated December 2026
</li> <li> <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"></path></svg>
Prices checked on vendor sites
</li> <li> <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"></path></svg>
Affiliate-supported, editorially independent
</li> </ul> </div> <div class="hero-visual"> <div class="pick-card pick-card--main"> <span class="pick-card__ribbon">Editor’s pick</span> <div class="pick-card__top"> <div class="monogram"${addAttribute(`background:${heroMain.color}`, "style")} aria-hidden="true">${heroMain.name.charAt(0)}</div> <div> <div class="pick-card__name">${heroMain.name}</div> <div class="pick-card__cat">${heroMain.category}</div> </div> <span class="score-badge"${addAttribute(`Editorial score ${heroMain.score} out of 10`, "aria-label")}> ${heroMain.score.toFixed(1)}<small>/10</small> </span> </div> <p class="pick-card__tagline">${heroMain.tagline}</p> <div class="pick-card__stats"> <div class="pick-card__stat"><strong>Hobby</strong><span>Free plan</span></div> <div class="pick-card__stat"><strong>$24.99/mo</strong><span>Growth, billed yearly</span></div> <div class="pick-card__stat"><strong>100/mo</strong><span>AI actions</span></div> </div> <div class="pick-card__foot"> <span class="pick-card__price">Free – $69/mo</span> <a class="btn btn--primary btn--sm"${addAttribute(heroMain.reviewSlug ? `/blog/${heroMain.reviewSlug}/` : "/tools/", "href")}>
Read the review
</a> </div> </div> <div class="hero-stack"> ${heroRest.map((tool) => renderTemplate`<a class="hero-stack__item"${addAttribute(tool.reviewSlug ? `/blog/${tool.reviewSlug}/` : "/tools/", "href")}> <div class="monogram monogram--sm"${addAttribute(`background:${tool.color}`, "style")} aria-hidden="true">${tool.name.charAt(0)}</div> <div> <div class="hero-stack__name">${tool.name}</div> <div class="hero-stack__sub">${tool.bestFor}</div> </div> <span class="score-badge">${tool.score.toFixed(1)}</span> </a>`)} </div> </div> </div> <!-- TRUST STRIP --> <div class="trust-strip"> <div class="trust-item"> <div class="trust-item__icon" aria-hidden="true"> <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M4 10.5l4 4 8-9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg> </div> <div> <strong>Official pricing only</strong> <span>Every price is checked on the vendor’s own pricing page.</span> </div> </div> <div class="trust-item"> <div class="trust-item__icon" aria-hidden="true"> <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M10 2.5l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 7.8l5-.7L10 2.5z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"></path></svg> </div> <div> <strong>Scored on what matters</strong> <span>Value, feature depth and fit for real Etsy workflows.</span> </div> </div> <div class="trust-item"> <div class="trust-item__icon" aria-hidden="true"> <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7.2" stroke="currentColor" stroke-width="1.7"></circle><path d="M10 6v4.3l2.8 1.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"></path></svg> </div> <div> <strong>Updated monthly</strong> <span>Prices and features re-checked — last pass December 2026.</span> </div> </div> <div class="trust-item"> <div class="trust-item__icon" aria-hidden="true"> <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M10 2.8l6 2.4v4.6c0 3.6-2.4 6.2-6 7.4-3.6-1.2-6-3.8-6-7.4V5.2l6-2.4z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"></path><path d="M7.2 10.2l2 2 3.6-4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"></path></svg> </div> <div> <strong>Transparent monetisation</strong> <span>Affiliate links are disclosed and never change a score.</span> </div> </div> </div> </div> </section>  <section class="section"> <div class="container"> <div class="section-head"> <div> <span class="eyebrow">Start here</span> <h2 class="section-head__title">The three reads that save you the most money</h2> <p class="section-head__sub">New to Etsy tooling? Read these first, then pick a plan with confidence.</p> </div> <a class="section-head__link" href="/blog/">All articles →</a> </div> <div class="post-grid"> ${startHere.map((post) => post && renderTemplate`${renderComponent($$result2, "PostCard", $$PostCard, { "post": post })}`)} </div> </div> </section>  <section class="section section--tight"> <div class="container"> <div class="section-head"> <div> <span class="eyebrow">The shortlist</span> <h2 class="section-head__title">Top Etsy tools for 2026, scored</h2> <p class="section-head__sub">Four tools we would actually pay for — each with a free entry point or a free-to-join model.</p> </div> <a class="section-head__link" href="/tools/">Compare all tools →</a> </div> <div class="tool-grid"> ${tools.map((tool) => renderTemplate`${renderComponent($$result2, "ToolCard", $$ToolCard, { "tool": tool })}`)} </div> </div> </section>  <section class="section section--tight"> <div class="container"> <div class="band"> <div> <span class="eyebrow" style="color:#f6c169">Free tool</span> <h2 class="band__title">What do you actually keep from a $35 Etsy sale?</h2> <p class="band__text">
Listing fees, transaction fees, payment processing and offsite ads add up faster than most
            sellers expect. Run your real numbers in ten seconds — no signup required.
</p> <div class="band__actions"> <a class="btn btn--amber btn--lg" href="/etsy-fee-calculator/">Open the fee calculator</a> <a class="btn btn--ghost-light btn--lg" href="/blog/etsy-seo-checklist/">Get the SEO checklist</a> </div> </div> <div class="band__preview" aria-hidden="true"> <div class="band__row"><span>Sale price</span><strong>$35.00</strong></div> <div class="band__row"><span>Transaction fee (6.5%)</span><strong>−$2.28</strong></div> <div class="band__row"><span>Payment processing (3% + $0.25)</span><strong>−$1.30</strong></div> <div class="band__row"><span>Listing fee</span><strong>−$0.20</strong></div> <div class="band__net"><span>Before product cost</span><strong>$31.23</strong></div> <div class="band__note">US seller, no offsite ads. Example only — run your own numbers.</div> </div> </div> </div> </section>  <section class="section"> <div class="container"> <div class="section-head"> <div> <span class="eyebrow">Fresh off the desk</span> <h2 class="section-head__title">Latest reviews &amp; guides</h2> </div> <a class="section-head__link" href="/blog/">Browse everything →</a> </div> <div class="post-grid"> ${latest.map((post) => renderTemplate`${renderComponent($$result2, "PostCard", $$PostCard, { "post": post })}`)} </div> </div> </section> ` })}`;
}, "D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/index.astro", void 0);

const $$file = "D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
