// Rebuild public/llms-full.txt from the rendered pages, so it matches the site.
// Start the dev server, then run:  node scripts/llms-full.mjs http://localhost:8080
import { readFile, writeFile } from "node:fs/promises";

const base = process.argv[2] ?? "https://vishwawindows.com";
const site = "https://vishwawindows.com";
const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (m) => m[1].replace(site, "") || "/",
);

const decode = (s) =>
  s
    .replace(/<[^>]+>/g, "")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

const out = [
  "# Vishwakarma Windows: page answers and FAQs",
  "",
  "> Window repair and installation workshop at IIT Market, Powai, Mumbai 400076. Phone and WhatsApp: +91 90045 15924.",
  "",
];

for (const path of paths) {
  const res = await fetch(base + path);
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  const html = await res.text();
  const answer = html.match(/id="quick-answer"[^>]*>\s*<h2[^>]*>(.*?)<\/h2>\s*<p[^>]*>(.*?)<\/p>/s);
  if (!answer) continue;
  out.push(`## ${decode(answer[1])}`, "", `Source: ${site}${path}`, "", decode(answer[2]), "");
  for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    const data = JSON.parse(m[1]);
    if (data["@type"] !== "FAQPage") continue;
    for (const f of data.mainEntity) out.push(`### ${f.name}`, "", f.acceptedAnswer.text, "");
  }
}

await writeFile(new URL("../public/llms-full.txt", import.meta.url), out.join("\n"));
console.log(`llms-full.txt: ${paths.length} pages read`);
