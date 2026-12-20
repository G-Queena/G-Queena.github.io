import { d as createAstro, c as createComponent, m as maybeRenderHead, b as addAttribute, a as renderTemplate, r as renderComponent, F as Fragment, u as unescapeHTML, i as renderHead, j as renderSlot } from './astro/server_B2pECSEg.mjs';
import 'piccolore';
/* empty css                         */
import { N as NAV, S as SITE } from './consts_DhnWoJL0.mjs';
import 'clsx';

const $$Astro$2 = createAstro("https://g-queena.github.io");
const $$Logo = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Logo;
  const { class: className = "brand-mark" } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<svg${addAttribute(className, "class")} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SellerScout logo"> <rect width="40" height="40" rx="11" fill="#0E5A48"></rect> <path d="M20 6.5L23.4 16.6L33.5 20L23.4 23.4L20 33.5L16.6 23.4L6.5 20L16.6 16.6L20 6.5Z" fill="#F3C169"></path> <circle cx="20" cy="20" r="3.6" fill="#0E5A48"></circle> <circle cx="20" cy="20" r="1.4" fill="#F3C169"></circle> </svg>`;
}, "D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/components/Logo.astro", void 0);

const $$Astro$1 = createAstro("https://g-queena.github.io");
const $$Header = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Header;
  const path = Astro2.url.pathname;
  const isActive = (href) => href === "/" ? path === "/" : path === href || path.startsWith(href);
  return renderTemplate`${maybeRenderHead()}<header class="site-header"> <div class="container header-inner"> <a class="brand" href="/"${addAttribute(`${SITE.name} home`, "aria-label")}> ${renderComponent($$result, "Logo", $$Logo, { "class": "brand-mark" })} <span class="brand-name">Seller<span>Scout</span></span> </a> <nav class="nav" aria-label="Main navigation"> ${NAV.map((item, i) => renderTemplate`<a${addAttribute(["nav-link", { "nav-link--optional": i === 3 }], "class:list")}${addAttribute(item.href, "href")}${addAttribute(isActive(item.href) ? "page" : void 0, "aria-current")}> ${item.label} </a>`)} </nav> <a class="btn btn--primary btn--sm header-cta" href="/blog/best-ai-tools-for-etsy-sellers/">
Best AI tools
<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"> <path d="M3 8h9M8.5 4.5L12 8l-3.5 3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path> </svg> </a> </div> </header>`;
}, "D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/components/Header.astro", void 0);

const $$Footer = createComponent(($$result, $$props, $$slots) => {
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  return renderTemplate`${maybeRenderHead()}<footer class="site-footer"> <div class="container"> <div class="footer-grid"> <div class="footer-brand"> <a class="brand" href="/"> ${renderComponent($$result, "Logo", $$Logo, { "class": "brand-mark" })} <span class="brand-name">Seller<span>Scout</span></span> </a> <p>
Independent reviews, comparisons and guides that help Etsy sellers pick the right AI
          and SEO tools — without wasting money on software they don't need.
</p> </div> <div class="footer-col"> <h4>Explore</h4> <ul> <li><a href="/tools/">Tool directory</a></li> <li><a href="/blog/">Reviews &amp; guides</a></li> <li><a href="/etsy-fee-calculator/">Etsy fee calculator</a></li> <li><a href="/about/">About SellerScout</a></li> </ul> </div> <div class="footer-col"> <h4>Popular</h4> <ul> <li><a href="/blog/best-ai-tools-for-etsy-sellers/">Best AI tools for Etsy sellers</a></li> <li><a href="/blog/everbee-vs-erank-vs-alura/">EverBee vs eRank vs Alura</a></li> <li><a href="/blog/everbee-review/">EverBee review</a></li> <li><a href="/blog/erank-review/">eRank review</a></li> </ul> </div> <div class="footer-col"> <h4>Legal</h4> <ul> <li><a href="/affiliate-disclosure/">Affiliate disclosure</a></li> <li><a href="/privacy/">Privacy policy</a></li> <li><a href="/terms/">Terms of use</a></li> <li><a href="/contact/">Contact</a></li> </ul> </div> </div> <div class="footer-disclosure"> <strong>Affiliate disclosure:</strong> Some links on SellerScout are affiliate links. If you sign
      up for a paid tool through one of them, we may earn a commission at no extra cost to you. This
      never affects our editorial scores or recommendations. SellerScout is independent and is not
      affiliated with Etsy, Inc. or any tool vendor. Etsy is a trademark of Etsy, Inc.
</div> <div class="footer-bottom"> <span>© ${year} ${SITE.name}. All rights reserved.</span> <span>Made for Etsy sellers · Prices and features checked December 2026</span> </div> </div> </footer>`;
}, "D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/components/Footer.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a, _b;
const $$Astro = createAstro("https://g-queena.github.io");
const $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$BaseLayout;
  const {
    title,
    description,
    canonical,
    ogType = "website",
    image = SITE.ogImage,
    noindex = false,
    publishedTime,
    modifiedTime,
    jsonLd
  } = Astro2.props;
  const fullTitle = title === SITE.name ? `${SITE.name} \u2014 ${SITE.tagline}` : `${title} | ${SITE.name}`;
  const canonicalURL = new URL(canonical ?? Astro2.url.pathname, SITE.url).href;
  const ogImageURL = new URL(image, SITE.url).href;
  const jsonLdBlocks = jsonLd ? Array.isArray(jsonLd) ? jsonLd : [jsonLd] : [];
  return renderTemplate`<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${fullTitle}</title><meta name="description"${addAttribute(description, "content")}><link rel="canonical"${addAttribute(canonicalURL, "href")}><meta name="robots"${addAttribute(noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large, max-snippet:-1", "content")}><meta name="theme-color" content="#0e5a48"><meta name="generator"${addAttribute(Astro2.generator, "content")}><link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="alternate" type="application/rss+xml"${addAttribute(`${SITE.name} \u2014 Reviews & Guides`, "title")} href="/rss.xml"><!-- Open Graph --><meta property="og:site_name"${addAttribute(SITE.name, "content")}><meta property="og:locale" content="en_US"><meta property="og:type"${addAttribute(ogType, "content")}><meta property="og:title"${addAttribute(fullTitle, "content")}><meta property="og:description"${addAttribute(description, "content")}><meta property="og:url"${addAttribute(canonicalURL, "content")}><meta property="og:image"${addAttribute(ogImageURL, "content")}>${publishedTime && renderTemplate`<meta property="article:published_time"${addAttribute(publishedTime.toISOString(), "content")}>`}${modifiedTime && renderTemplate`<meta property="article:modified_time"${addAttribute(modifiedTime.toISOString(), "content")}>`}<!-- Twitter --><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"${addAttribute(fullTitle, "content")}><meta name="twitter:description"${addAttribute(description, "content")}><meta name="twitter:image"${addAttribute(ogImageURL, "content")}>${SITE.googleSiteVerification}${renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate(_a || (_a = __template(['<meta name="google-adsense-account"', "><script async", ' crossorigin="anonymous"><\/script>'])), addAttribute(SITE.adsenseClient, "content"), addAttribute(`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE.adsenseClient}`, "src")) })}`}${jsonLdBlocks.map((block) => renderTemplate(_b || (_b = __template(['<script type="application/ld+json">', "<\/script>"])), unescapeHTML(JSON.stringify(block))))}${renderHead()}</head> <body> ${renderComponent($$result, "Header", $$Header, {})} <main id="main"> ${renderSlot($$result, $$slots["default"])} </main> ${renderComponent($$result, "Footer", $$Footer, {})} </body></html>`;
}, "D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/layouts/BaseLayout.astro", void 0);

export { $$BaseLayout as $ };
