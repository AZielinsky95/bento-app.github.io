// Runs after `vite build` and the SSR build (see package.json "build").
// Renders every page in src/seo.ts to static HTML so crawlers get real content,
// gives each page its own title, description and canonical URL, and writes sitemap.xml.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");

const { render, appStoreCampaignUrl, pages, SITE_URL } = await import(pathToFileURL(ssrEntry).href);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const escapeAttr = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const escapeText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** Replaces the content="" of the one <meta> whose attribute `key` equals `name`. */
function setMeta(html, key, name, value) {
  const re = new RegExp(`(<meta\\s+${key}="${name}"\\s+content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`index.html has no <meta ${key}="${name}">`);
  return html.replace(re, `$1${escapeAttr(value)}$2`);
}

function replaceOnce(html, search, replacement) {
  if (!html.includes(search)) throw new Error(`index.html has no ${search}`);
  return html.replace(search, () => replacement);
}

const absoluteUrl = (p) => `${SITE_URL}${p}`;

for (const page of pages) {
  const url = absoluteUrl(page.path);
  let html = template;

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeText(page.title)}</title>`);
  html = setMeta(html, "name", "description", page.description);
  html = setMeta(html, "property", "og:title", page.title);
  html = setMeta(html, "property", "og:description", page.description);
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "property", "og:type", page.ogType ?? "website");
  html = setMeta(html, "name", "twitter:title", page.title);
  html = setMeta(html, "name", "twitter:description", page.description);

  const head = [
    page.indexable
      ? `<link rel="canonical" href="${escapeAttr(url)}" />`
      : `<meta name="robots" content="noindex" />`,
    ...(page.jsonLd ?? []).map(
      (data) =>
        `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`
    ),
  ].join("\n    ");
  if (page.path !== "/") {
    // The hero image preload only helps the homepage.
    html = html.replace(/\s*<!-- Hero image[^]*?\/>\n/, "\n");
  }
  html = replaceOnce(html, "</head>", `    ${head}\n  </head>`);
  html = replaceOnce(html, `<div id="root"></div>`, `<div id="root">${render(page.path)}</div>`);

  const out = path.join(dist, page.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`prerendered ${page.path} -> dist/${page.file}`);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .filter((p) => p.indexable)
  .map(
    (p) =>
      `  <url><loc>${absoluteUrl(p.path)}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ""}</url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
console.log("wrote dist/sitemap.xml");

// Static share links stay out of the sitemap. Only these fixed destinations
// are allowed, so incoming query strings cannot override the campaign.
const campaignCodes = ["a1", "a2"];
const shareChannels = {
  "": "dm",
  reddit: "reddit",
  rd: "reddit",
  ig: "instagram",
  tiktok: "tiktok",
  tt: "tiktok",
  fb: "facebook",
  x: "x",
  yt: "youtube",
};

for (const code of campaignCodes) {
  for (const [slug, channel] of Object.entries(shareChannels)) {
    writeShareLink(path.join(dist, code, slug), `${code}-${channel}`);
  }
}

function writeShareLink(directory, campaign) {
  const target = escapeAttr(appStoreCampaignUrl(campaign));
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, "index.html"), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Get Bento on the App Store</title>
  <meta property="og:title" content="Bento • Budget &amp; Money Tracker">
  <meta property="og:description" content="Track your spending and manage your budget on iPhone.">
  <meta property="og:image" content="${SITE_URL}/images/xpreview.jpg">
  <meta http-equiv="refresh" content="0;url=${target}">
</head>
<body>
  <a href="${target}">Get Bento on the App Store</a>
</body>
</html>
`);
}
