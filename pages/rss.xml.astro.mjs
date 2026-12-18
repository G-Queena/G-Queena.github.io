import rss from '@astrojs/rss';
import { g as getCollection } from '../chunks/_astro_content_Au8uUTUP.mjs';
import { S as SITE } from '../chunks/consts_DhnWoJL0.mjs';
export { renderers } from '../renderers.mjs';

async function GET(context) {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return rss({
    title: `${SITE.name} — Reviews & Guides`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/blog/${post.id.replace(/\.md$/, '')}/`,
    })),
    customData: '<language>en-us</language>',
  });
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
