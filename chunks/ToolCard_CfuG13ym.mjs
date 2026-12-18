import { d as createAstro, c as createComponent, m as maybeRenderHead, b as addAttribute, a as renderTemplate } from './astro/server_B2pECSEg.mjs';
import 'piccolore';
import 'clsx';
import { t as toolLink, o as outboundRel } from './tools_CtxBUBrX.mjs';

const $$Astro = createAstro("https://g-queena.github.io");
const $$ToolCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ToolCard;
  const { tool } = Astro2.props;
  const link = toolLink(tool.slug);
  const rel = outboundRel(tool.slug);
  return renderTemplate`${maybeRenderHead()}<article class="tool-card"> <div class="tool-card__head"> <div class="monogram"${addAttribute(`background:${tool.color}`, "style")} aria-hidden="true">${tool.name.charAt(0)}</div> <div> <h3 class="tool-card__title">${tool.name}</h3> <div class="tool-card__cat">${tool.category}</div> </div> <span class="score-badge"${addAttribute(`Editorial score ${tool.score} out of 10`, "aria-label")}> ${tool.score.toFixed(1)}<small>/10</small> </span> </div> <p class="tool-card__tagline">${tool.tagline}</p> <p class="tool-card__best"><strong>Best for:</strong> ${tool.bestFor}</p> <dl class="tool-card__facts"> ${tool.keyFacts.map((fact) => renderTemplate`<div class="tool-card__fact"> <dt>${fact.label}</dt> <dd>${fact.value}</dd> </div>`)} </dl> <div class="tool-card__actions"> ${tool.reviewSlug && renderTemplate`<a class="btn btn--primary btn--sm"${addAttribute(`/blog/${tool.reviewSlug}/`, "href")}>Read review</a>`} <a class="btn btn--secondary btn--sm"${addAttribute(link, "href")}${addAttribute(rel, "rel")} target="_blank">
Visit ${tool.name} <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"> <path d="M3 9L9 3M9 3H4.5M9 3V7.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path> </svg> </a> <span class="tool-card__price">${tool.priceFrom}</span> </div> </article>`;
}, "D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/components/ToolCard.astro", void 0);

export { $$ToolCard as $ };
