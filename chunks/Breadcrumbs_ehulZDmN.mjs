import { d as createAstro, c as createComponent, m as maybeRenderHead, r as renderComponent, F as Fragment, a as renderTemplate, b as addAttribute } from './astro/server_B2pECSEg.mjs';
import 'piccolore';

const $$Astro = createAstro("https://g-queena.github.io");
const $$Breadcrumbs = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Breadcrumbs;
  const { items } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<nav class="crumbs" aria-label="Breadcrumb"> ${items.map((item, i) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate`${i > 0 && renderTemplate`<span class="sep" aria-hidden="true">/</span>`}${item.href ? renderTemplate`<a${addAttribute(item.href, "href")}>${item.label}</a>` : renderTemplate`<span class="current" aria-current="page">${item.label}</span>`}` })}`)} </nav>`;
}, "D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/components/Breadcrumbs.astro", void 0);

export { $$Breadcrumbs as $ };
