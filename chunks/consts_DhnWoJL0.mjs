const SITE = {
  name: "SellerScout",
  tagline: "Etsy tools, decoded.",
  description: "Independent reviews, comparisons and guides to help Etsy sellers choose the right AI and SEO tools — without wasting money.",
  url: "https://g-queena.github.io",
  ogImage: "/og-default.svg",
  email: "g_queena1121@163.com",
  contactUrl: "https://github.com/G-Queena/G-Queena.github.io/issues",
  // Filled in when the corresponding accounts are verified. Leave empty to omit the tag.
  googleSiteVerification: "",
  // Google AdSense publisher ID, e.g. 'ca-pub-1234567890123456'. Leave empty to omit ads.
  adsenseClient: "ca-pub-2574871581215709"};
const NAV = [
  { href: "/tools/", label: "Tools" },
  { href: "/blog/", label: "Reviews & Guides" },
  { href: "/etsy-fee-calculator/", label: "Fee Calculator" },
  { href: "/about/", label: "About" }
];
const CATEGORY_META = {
  Roundups: {
    label: "Roundup",
    color: "#0E5A48",
    tint: "#E3F0EA",
    cover: "linear-gradient(135deg, #0E5A48 0%, #1C7C64 55%, #3FA98B 100%)"
  },
  Reviews: {
    label: "Review",
    color: "#9A5B0B",
    tint: "#FCEFD9",
    cover: "linear-gradient(135deg, #7A3E0A 0%, #C9781B 55%, #F0B457 100%)"
  },
  Comparisons: {
    label: "Comparison",
    color: "#2F3E7A",
    tint: "#E7EAF8",
    cover: "linear-gradient(135deg, #1F2A56 0%, #3B4C99 55%, #7C8BD1 100%)"
  },
  Guides: {
    label: "Guide",
    color: "#8A3A22",
    tint: "#F9E6DD",
    cover: "linear-gradient(135deg, #5E2415 0%, #A44B2C 55%, #D98E68 100%)"
  }
};

export { CATEGORY_META as C, NAV as N, SITE as S };
