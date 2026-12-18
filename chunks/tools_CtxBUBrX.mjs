const AFFILIATE_LINKS = {
  // Friends of EverBee (Rewardful) — 30% recurring for 12 months, approved 2026-12-17
  everbee: "https://www.everbee.io/?via=queena-gan",
  // eRank Affiliate Program (FirstPromoter) — 30% for 12 months, approved 2026-12-17
  erank: "https://erank.com?fpr=queena-ea426a",
  // Printful Affiliate Program — 10% of product price, approved 2026-12-17
  printful: "https://www.printful.com/a/16078415:99d6216cfc5684ae89430891a6158cd8"
  // printify: pending PartnerStack email confirmation — add the tracking link once approved
};
const TOOLS = [
  {
    slug: "everbee",
    name: "EverBee",
    category: "Etsy SEO & Research",
    tagline: "Sales-data product research and unlimited keyword research, with AI actions built in.",
    bestFor: "Sellers who want to see what is actually selling and why",
    priceFrom: "Free – $99/mo",
    freePlan: true,
    score: 9.2,
    verdict: "The strongest pick for data-driven product and keyword research. Growth unlocks unlimited keywords, conversion data and 100 AI actions a month.",
    pros: [
      "Sales, revenue and conversion-rate data on individual listings",
      "Unlimited keyword research with Keyword Score on Growth and Business",
      "AI Actions: 100/mo on Growth, unlimited on Business",
      "Tag Analyzer, trends and MCP/API access on paid plans"
    ],
    cons: [
      "Hobby free plan is very limited (10 keywords, no sales data)",
      "Most useful features require Growth: $39/mo monthly or $24.99/mo billed yearly",
      "No free trial is offered (confirmed on EverBee’s pricing page, Dec 2026)"
    ],
    url: "https://everbee.io",
    reviewSlug: "everbee-review",
    featured: true,
    color: "#0E5A48",
    keyFacts: [
      { label: "Hobby (free)", value: "10 keywords, views/reviews/favorites only" },
      { label: "Growth", value: "$39/mo, or $24.99/mo billed yearly ($299/yr)" },
      { label: "Business", value: "$99/mo, or $69/mo billed yearly ($828/yr)" }
    ]
  },
  {
    slug: "erank",
    name: "eRank",
    category: "Etsy SEO & Research",
    tagline: "The most widely used Etsy SEO toolkit, with a free plan that is genuinely usable.",
    bestFor: "Beginners and budget-conscious sellers who want solid data for under $10/mo",
    priceFrom: "Free – $29.99/mo",
    freePlan: true,
    score: 8.8,
    verdict: "The best value entry point into Etsy SEO. Pro at $9.99/mo covers most growing shops, though daily lookup caps apply on every tier.",
    pros: [
      "Free plan with no time limit: 5 keyword lookups/day and 5 audits/day",
      "Cheapest paid entry: Basic is $5.99/mo, Pro is $9.99/mo",
      "Keyword tool, competitor tracking, listing audits and AI Listing Helper",
      "Trusted by 2M+ sellers, according to eRank"
    ],
    cons: [
      "Daily lookup caps on every plan (500/day even on Expert)",
      "Dense interface takes some getting used to",
      "Advanced multi-shop features cost $29.99/mo (Expert)"
    ],
    url: "https://erank.com",
    reviewSlug: "erank-review",
    featured: true,
    color: "#2F3E7A",
    keyFacts: [
      { label: "Free", value: "5 keyword lookups/day, 1 shop, 50 listings" },
      { label: "Basic / Pro", value: "$5.99/mo or $9.99/mo" },
      { label: "Expert", value: "$29.99/mo or $269.99/yr" }
    ]
  },
  {
    slug: "alura",
    name: "Alura",
    category: "All-in-One Platform",
    tagline: "Keyword research, AI listing optimization, A/B tests, Pinterest and email marketing in one place.",
    bestFor: "Growing shops that want AI optimization and marketing tools in a single dashboard",
    priceFrom: "Free – $29.99/mo (annual billing)",
    freePlan: true,
    score: 8.6,
    verdict: "The broadest feature set of the three. AI listing optimization is available even on Free, but the marketing automation that makes it special starts at Growth.",
    pros: [
      "AI listing optimization included on every plan, including Free",
      "A/B testing, Pinterest marketing and email marketing from Growth",
      "Etsy Ads optimization and shop analytics suite on Growth and above",
      "1,000 starter AI credits on Free; 2,000–8,000 credits/mo on paid plans"
    ],
    cons: [
      "Headline prices require annual billing — monthly billing costs more",
      "Pinterest, email and Etsy Ads tools are locked behind Growth",
      "Daily search limits on Free (5/day) and Basic (50/day)"
    ],
    url: "https://www.alura.io",
    reviewSlug: "alura-review",
    featured: true,
    color: "#8A3A22",
    keyFacts: [
      { label: "Free", value: "5 searches/day, ~20 AI listing optimizations" },
      { label: "Basic / Growth", value: "from $7.99/mo or $14.99/mo (annual billing)" },
      { label: "Professional", value: "from $29.99/mo (annual billing)" }
    ]
  },
  {
    slug: "printify",
    name: "Printify",
    category: "Print on Demand",
    tagline: "Print-on-demand fulfillment that connects directly to your Etsy shop — no inventory required.",
    bestFor: "Etsy sellers adding print-on-demand products such as shirts, mugs and wall art",
    priceFrom: "Free to join",
    freePlan: true,
    score: 8.4,
    verdict: "A low-risk way to test POD products on Etsy: free to join, you only pay when an order comes in, and your catalog syncs with your shop.",
    pros: [
      "Free to join — you pay for the product and shipping only when you sell",
      "Direct Etsy integration with automatic order routing",
      "Large catalog of products and print providers",
      "Premium subscription is optional, not required to start"
    ],
    cons: [
      "Product costs vary by provider, so margins need checking per item",
      "Print quality and shipping times vary between providers",
      "Premium subscription costs extra (check current pricing)"
    ],
    url: "https://printify.com",
    color: "#1F4E79",
    keyFacts: [
      { label: "Cost to join", value: "Free" },
      { label: "You pay", value: "Product + shipping when an order is placed" },
      { label: "Premium", value: "Optional paid plan — see Printify for current price" }
    ]
  },
  {
    slug: "printful",
    name: "Printful",
    category: "Print on Demand",
    tagline: "Print-on-demand fulfillment with in-house production and direct Etsy integration — no inventory required.",
    bestFor: "Etsy sellers who want reliable print quality and a simple POD workflow",
    priceFrom: "Free to join",
    freePlan: true,
    score: 8.5,
    verdict: "A solid, low-risk POD option for Etsy sellers: free to join, you only pay when an order comes in, and orders can sync from your shop automatically.",
    pros: [
      "Free to join — no monthly fee, you pay for the product and shipping when you sell",
      "Direct Etsy integration with automatic order routing",
      "In-house production and fulfillment across a large catalog of products",
      "Design tools and mockup generator included"
    ],
    cons: [
      "Product costs are generally higher than some competitor marketplaces",
      "Shipping times and prices vary by product and destination",
      "Some premium products and features cost extra"
    ],
    url: "https://www.printful.com",
    reviewSlug: "printful-review",
    color: "#D95B2B",
    keyFacts: [
      { label: "Cost to join", value: "Free" },
      { label: "You pay", value: "Product + shipping when an order is placed" },
      { label: "Etsy integration", value: "Direct integration with automatic order routing" }
    ]
  }
];
function getTool(slug) {
  return TOOLS.find((t) => t.slug === slug);
}
function toolLink(slug) {
  const tool = getTool(slug);
  if (!tool) return "#";
  return AFFILIATE_LINKS[slug] ?? tool.url;
}
function isAffiliate(slug) {
  return Boolean(AFFILIATE_LINKS[slug]);
}
function outboundRel(slug) {
  return isAffiliate(slug) ? "sponsored nofollow noopener" : "noopener";
}
function getToolsByScore() {
  return [...TOOLS].sort((a, b) => b.score - a.score);
}

export { getToolsByScore as a, getTool as g, outboundRel as o, toolLink as t };
