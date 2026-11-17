// Notify Bing (and other IndexNow engines) of every URL in the sitemap.
// Run after a deploy is live:  node scripts/indexnow.mjs
const KEY = "76857e6c6ff0ba849a5ac50a991441bb";
const HOST = "vishwawindows.com";
const sitemap = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs, status ${res.status}`);
