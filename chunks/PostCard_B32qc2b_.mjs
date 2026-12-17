import { d as createAstro, c as createComponent, m as maybeRenderHead, b as addAttribute, a as renderTemplate } from './astro/server_B2pECSEg.mjs';
import 'piccolore';
import 'clsx';
import { C as CATEGORY_META } from './consts_BqLxJa3f.mjs';

function readingTime(body) {
  const words = (body ?? "").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}
function formatDate(date) {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC"
  });
}
function postSlug(post) {
  return post.id.replace(/\.md$/, "");
}
function postUrl(post) {
  return `/blog/${postSlug(post)}/`;
}
function sortByDate(posts) {
  return [...posts].sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}
function relatedPosts(current, all, limit = 3) {
  const others = all.filter((p) => p.id !== current.id);
  const scored = others.map((p) => {
    let score = 0;
    const shared = p.data.tools.filter((t) => current.data.tools.includes(t)).length;
    score += shared * 3;
    if (p.data.category === current.data.category) score += 2;
    return { p, score };
  });
  return scored.sort((a, b) => b.score - a.score || b.p.data.pubDate.getTime() - a.p.data.pubDate.getTime()).slice(0, limit).map((s) => s.p);
}

const $$Astro = createAstro("https://g-queena.github.io");
const $$PostCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$PostCard;
  const { post } = Astro2.props;
  const meta = CATEGORY_META[post.data.category];
  const url = postUrl(post);
  const mins = readingTime(post.body);
  const initial = post.data.title.replace(/^[^A-Za-z0-9]+/, "").charAt(0).toUpperCase();
  return renderTemplate`${maybeRenderHead()}<a class="post-card"${addAttribute(url, "href")}> <div class="post-card__cover"${addAttribute(`background:${meta.cover}`, "style")}> <span class="post-card__glyph" aria-hidden="true">${initial}</span> <span class="post-card__cat">${meta.label}</span> </div> <div class="post-card__body"> <h3 class="post-card__title">${post.data.title}</h3> <p class="post-card__desc">${post.data.description}</p> <div class="post-card__meta"> <span>${formatDate(post.data.updatedDate ?? post.data.pubDate)}</span> <span class="dot"></span> <span>${mins} min read</span> </div> </div> </a>`;
}, "D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/components/PostCard.astro", void 0);

export { $$PostCard as $, readingTime as a, formatDate as f, postUrl as p, relatedPosts as r, sortByDate as s };
