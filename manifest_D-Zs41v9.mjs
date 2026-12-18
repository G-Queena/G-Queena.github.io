import '@astrojs/internal-helpers/path';
import '@astrojs/internal-helpers/remote';
import 'piccolore';
import { N as NOOP_MIDDLEWARE_HEADER, k as decodeKey } from './chunks/astro/server_B2pECSEg.mjs';
import 'clsx';
import 'es-module-lexer';
import 'html-escaper';

const NOOP_MIDDLEWARE_FN = async (_ctx, next) => {
  const response = await next();
  response.headers.set(NOOP_MIDDLEWARE_HEADER, "true");
  return response;
};

const codeToStatusMap = {
  // Implemented from IANA HTTP Status Code Registry
  // https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  PAYMENT_REQUIRED: 402,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  NOT_ACCEPTABLE: 406,
  PROXY_AUTHENTICATION_REQUIRED: 407,
  REQUEST_TIMEOUT: 408,
  CONFLICT: 409,
  GONE: 410,
  LENGTH_REQUIRED: 411,
  PRECONDITION_FAILED: 412,
  CONTENT_TOO_LARGE: 413,
  URI_TOO_LONG: 414,
  UNSUPPORTED_MEDIA_TYPE: 415,
  RANGE_NOT_SATISFIABLE: 416,
  EXPECTATION_FAILED: 417,
  MISDIRECTED_REQUEST: 421,
  UNPROCESSABLE_CONTENT: 422,
  LOCKED: 423,
  FAILED_DEPENDENCY: 424,
  TOO_EARLY: 425,
  UPGRADE_REQUIRED: 426,
  PRECONDITION_REQUIRED: 428,
  TOO_MANY_REQUESTS: 429,
  REQUEST_HEADER_FIELDS_TOO_LARGE: 431,
  UNAVAILABLE_FOR_LEGAL_REASONS: 451,
  INTERNAL_SERVER_ERROR: 500,
  NOT_IMPLEMENTED: 501,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504,
  HTTP_VERSION_NOT_SUPPORTED: 505,
  VARIANT_ALSO_NEGOTIATES: 506,
  INSUFFICIENT_STORAGE: 507,
  LOOP_DETECTED: 508,
  NETWORK_AUTHENTICATION_REQUIRED: 511
};
Object.entries(codeToStatusMap).reduce(
  // reverse the key-value pairs
  (acc, [key, value]) => ({ ...acc, [value]: key }),
  {}
);

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/","cacheDir":"file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/node_modules/.astro/","outDir":"file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/","srcDir":"file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/","publicDir":"file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/public/","buildClientDir":"file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/client/","buildServerDir":"file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/server/","adapterName":"","routes":[{"file":"file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/404.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.C85hqKjm.css"}],"routeData":{"route":"/404","isIndex":false,"type":"page","pattern":"^\\/404\\/?$","segments":[[{"content":"404","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/404.astro","pathname":"/404","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/about/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.C85hqKjm.css"}],"routeData":{"route":"/about","isIndex":false,"type":"page","pattern":"^\\/about\\/?$","segments":[[{"content":"about","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/about.astro","pathname":"/about","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/affiliate-disclosure/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.C85hqKjm.css"}],"routeData":{"route":"/affiliate-disclosure","isIndex":false,"type":"page","pattern":"^\\/affiliate-disclosure\\/?$","segments":[[{"content":"affiliate-disclosure","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/affiliate-disclosure.astro","pathname":"/affiliate-disclosure","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/blog/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.C85hqKjm.css"}],"routeData":{"route":"/blog","isIndex":true,"type":"page","pattern":"^\\/blog\\/?$","segments":[[{"content":"blog","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/blog/index.astro","pathname":"/blog","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/contact/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.C85hqKjm.css"}],"routeData":{"route":"/contact","isIndex":false,"type":"page","pattern":"^\\/contact\\/?$","segments":[[{"content":"contact","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/contact.astro","pathname":"/contact","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/etsy-fee-calculator/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.C85hqKjm.css"},{"type":"inline","content":".calc-net__value[data-astro-cid-5nm4rkfb].is-negative{color:#ffb4a0}\n"}],"routeData":{"route":"/etsy-fee-calculator","isIndex":false,"type":"page","pattern":"^\\/etsy-fee-calculator\\/?$","segments":[[{"content":"etsy-fee-calculator","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/etsy-fee-calculator.astro","pathname":"/etsy-fee-calculator","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/privacy/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.C85hqKjm.css"}],"routeData":{"route":"/privacy","isIndex":false,"type":"page","pattern":"^\\/privacy\\/?$","segments":[[{"content":"privacy","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/privacy.astro","pathname":"/privacy","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/rss.xml","links":[],"scripts":[],"styles":[],"routeData":{"route":"/rss.xml","isIndex":false,"type":"endpoint","pattern":"^\\/rss\\.xml\\/?$","segments":[[{"content":"rss.xml","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/rss.xml.js","pathname":"/rss.xml","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/terms/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.C85hqKjm.css"}],"routeData":{"route":"/terms","isIndex":false,"type":"page","pattern":"^\\/terms\\/?$","segments":[[{"content":"terms","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/terms.astro","pathname":"/terms","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/tools/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.C85hqKjm.css"}],"routeData":{"route":"/tools","isIndex":true,"type":"page","pattern":"^\\/tools\\/?$","segments":[[{"content":"tools","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/tools/index.astro","pathname":"/tools","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/index.html","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.C85hqKjm.css"}],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"site":"https://g-queena.github.io","base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["\u0000astro:content",{"propagation":"in-tree","containsHead":false}],["D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/blog/[...slug].astro",{"propagation":"in-tree","containsHead":true}],["\u0000@astro-page:src/pages/blog/[...slug]@_@astro",{"propagation":"in-tree","containsHead":false}],["D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/blog/index.astro",{"propagation":"in-tree","containsHead":true}],["\u0000@astro-page:src/pages/blog/index@_@astro",{"propagation":"in-tree","containsHead":false}],["D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/index.astro",{"propagation":"in-tree","containsHead":true}],["\u0000@astro-page:src/pages/index@_@astro",{"propagation":"in-tree","containsHead":false}],["D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/rss.xml.js",{"propagation":"in-tree","containsHead":false}],["\u0000@astro-page:src/pages/rss.xml@_@js",{"propagation":"in-tree","containsHead":false}],["D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/404.astro",{"propagation":"none","containsHead":true}],["D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/about.astro",{"propagation":"none","containsHead":true}],["D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/affiliate-disclosure.astro",{"propagation":"none","containsHead":true}],["D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/contact.astro",{"propagation":"none","containsHead":true}],["D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/etsy-fee-calculator.astro",{"propagation":"none","containsHead":true}],["D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/privacy.astro",{"propagation":"none","containsHead":true}],["D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/terms.astro",{"propagation":"none","containsHead":true}],["D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/tools/index.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000@astro-page:src/pages/404@_@astro":"pages/404.astro.mjs","\u0000@astro-page:src/pages/about@_@astro":"pages/about.astro.mjs","\u0000@astro-page:src/pages/affiliate-disclosure@_@astro":"pages/affiliate-disclosure.astro.mjs","\u0000@astro-page:src/pages/blog/[...slug]@_@astro":"pages/blog/_---slug_.astro.mjs","\u0000@astro-page:src/pages/blog/index@_@astro":"pages/blog.astro.mjs","\u0000@astro-page:src/pages/contact@_@astro":"pages/contact.astro.mjs","\u0000@astro-page:src/pages/etsy-fee-calculator@_@astro":"pages/etsy-fee-calculator.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astro-page:src/pages/privacy@_@astro":"pages/privacy.astro.mjs","\u0000@astro-page:src/pages/rss.xml@_@js":"pages/rss.xml.astro.mjs","\u0000@astro-page:src/pages/terms@_@astro":"pages/terms.astro.mjs","\u0000@astro-page:src/pages/tools/index@_@astro":"pages/tools.astro.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000noop-middleware":"_noop-middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astrojs-manifest":"manifest_D-Zs41v9.mjs","D:\\work Buddy\\spaces\\2026_12_16_21-04-55\\seller-scout\\.astro\\content-assets.mjs":"chunks/content-assets_DleWbedO.mjs","D:\\work Buddy\\spaces\\2026_12_16_21-04-55\\seller-scout\\.astro\\content-modules.mjs":"chunks/content-modules_Dz-S_Wwv.mjs","\u0000astro:data-layer-content":"chunks/_astro_data-layer-content_BLDU9fJt.mjs","D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/node_modules/astro/dist/assets/services/sharp.js":"chunks/sharp_UkQylKbl.mjs","D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/etsy-fee-calculator.astro?astro&type=script&index=0&lang.ts":"_astro/etsy-fee-calculator.astro_astro_type_script_index_0_lang.CRH3vEHA.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["D:/work Buddy/spaces/2026_12_16_21-04-55/seller-scout/src/pages/etsy-fee-calculator.astro?astro&type=script&index=0&lang.ts","const o=t=>document.getElementById(t),$=new Intl.NumberFormat(\"en-US\",{style:\"currency\",currency:\"USD\"}),p=t=>$.format(t),c=t=>t>0?`−${p(t)}`:\"$0.00\",l=t=>{const e=o(t);if(!e)return 0;const n=parseFloat(e.value);return Number.isFinite(n)&&n>0?n:0},i=(t,e)=>{const n=o(t);n&&(n.textContent=e)};function u(){const t=l(\"price\"),e=l(\"shipping-charged\"),n=l(\"shipping-cost\"),r=l(\"item-cost\"),f=l(\"ads-spend\"),m=parseFloat(o(\"offsite-rate\")?.value??\"0\")||0,d=o(\"include-listing\")?.checked??!0,s=t+e,v=s*.065,y=s>0?s*.03+.25:0,E=d?.2:0,L=s>0?Math.min(s*m,100):0,C=v+y+E+L+f,x=r+n,a=s-C-x,F=s>0?a/s*100:0;i(\"line-revenue\",p(s)),i(\"line-transaction\",c(v)),i(\"line-payment\",c(y)),i(\"line-listing\",c(E)),i(\"line-offsite\",c(L)),i(\"line-ads\",c(f)),i(\"line-total-fees\",c(C)),i(\"line-item-cost\",c(r)),i(\"line-shipping-cost\",c(n)),i(\"line-net\",p(a));const h=o(\"net-profit\");h&&(h.textContent=p(a),h.classList.toggle(\"is-negative\",a<0));const g=o(\"net-sub\");g&&(s<=0?g.innerHTML=\"Enter a sale price to see your profit.\":a<0?g.innerHTML=`<strong>Loss</strong> on this order · margin ${F.toFixed(1)}%`:g.innerHTML=`<strong>${F.toFixed(1)}% margin</strong> on ${p(s)} in sales`)}function b(t){const e=t.dataset,n=(f,m)=>{const d=o(f);d&&(d.value=m)};n(\"price\",e.price??\"0\"),n(\"item-cost\",e.item??\"0\"),n(\"shipping-charged\",e.shipCharged??\"0\"),n(\"shipping-cost\",e.shipCost??\"0\"),n(\"ads-spend\",\"0\");const r=o(\"offsite-rate\");r&&(r.value=\"0\"),u()}document.querySelectorAll(\".calc-preset\").forEach(t=>{t.addEventListener(\"click\",()=>b(t))});[\"price\",\"shipping-charged\",\"shipping-cost\",\"item-cost\",\"ads-spend\",\"offsite-rate\",\"include-listing\"].forEach(t=>{const e=o(t);e&&(e.addEventListener(\"input\",u),e.addEventListener(\"change\",u))});u();"]],"assets":["/file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/404.html","/file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/about/index.html","/file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/affiliate-disclosure/index.html","/file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/blog/index.html","/file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/contact/index.html","/file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/etsy-fee-calculator/index.html","/file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/privacy/index.html","/file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/rss.xml","/file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/terms/index.html","/file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/tools/index.html","/file:///D:/work%20Buddy/spaces/2026_12_16_21-04-55/seller-scout/dist/index.html"],"buildFormat":"directory","checkOrigin":false,"allowedDomains":[],"actionBodySizeLimit":1048576,"serverIslandNameMap":[],"key":"9deTRqwx1AksCcIAOKCI4S03uZAKxb7FFkklmKTaha8="});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = null;

export { manifest };
