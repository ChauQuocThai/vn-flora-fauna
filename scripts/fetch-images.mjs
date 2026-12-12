// Fetches one freely-licensed lead image per species from Wikipedia/Wikimedia Commons
// and stores URL + license + author in src/data/images.json. Run: node scripts/fetch-images.mjs
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const files = readdirSync("src/data").filter((f) => /^species.*\.ts$/.test(f));
const src = files.map((f) => readFileSync(`src/data/${f}`, "utf8")).join("\n");
const slugs = [...src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const sci = [...src.matchAll(/scientificName:\s*"([^"]+)"/g)].map((m) => m[1]);
const UA = { "User-Agent": "vn-flora-fauna/0.1 (educational project)" };
const strip = (h = "") => h.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

const api = async (host, params) => {
  const u = `https://${host}/w/api.php?format=json&origin=*&` + new URLSearchParams(params);
  for (let n = 0; n < 5; n++) {
    await new Promise((res) => setTimeout(res, 1500 * (n + 1)));
    const r = await fetch(u, { headers: UA });
    const text = await r.text();
    try { return JSON.parse(text); } catch { /* rate limited, retry */ }
  }
  throw new Error("rate limited");
};

const out = existsSync("src/data/images.json")
  ? JSON.parse(readFileSync("src/data/images.json", "utf8"))
  : {};
for (let i = 0; i < slugs.length; i++) {
  if (out[slugs[i]]) continue;
  const name = sci[i];
  try {
    const j = await api("en.wikipedia.org", {
      action: "query", titles: name, redirects: "1",
      prop: "pageimages", piprop: "thumbnail|name", pithumbsize: "800",
    });
    const page = Object.values(j.query.pages)[0];
    if (!page.thumbnail || !page.pageimage) { console.log("no image:", name); continue; }
    const file = "File:" + page.pageimage;
    const m = await api("commons.wikimedia.org", {
      action: "query", titles: file, prop: "imageinfo", iiprop: "extmetadata|url",
    });
    const info = Object.values(m.query.pages)[0].imageinfo?.[0];
    const md = info?.extmetadata ?? {};
    const license = md.LicenseShortName?.value ?? "";
    if (!/^(CC|Public domain|PD)/i.test(license)) { console.log("skip license:", name, license); continue; }
    out[slugs[i]] = {
      url: page.thumbnail.source,
      author: strip(md.Artist?.value) || "Unknown",
      license,
      page: info.descriptionurl,
    };
    console.log("ok:", name, license);
  } catch (e) {
    console.log("fail:", name, e.message);
  }
}
writeFileSync("src/data/images.json", JSON.stringify(out, null, 2));
console.log(Object.keys(out).length + "/" + slugs.length);
