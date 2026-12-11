// Tells IndexNow search engines (Bing, Yandex, Seznam, Naver; Bing also feeds
// DuckDuckGo and ChatGPT search) that the URLs in the sitemap may have changed.
// Runs after each deploy. The key is public by design: it is served at /<key>.txt.
import fs from "node:fs";

const KEY = "1dafff843e3133e7d6e81ff16f111c23";
const HOST = "www.bentoapp.io";
const sitemap = fs.readFileSync(new URL("../dist/sitemap.xml", import.meta.url), "utf8");
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} for ${urlList.length} URLs`);
// 200/202 are success. Anything else is logged but never fails the deploy.
