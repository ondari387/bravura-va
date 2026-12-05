// Pings IndexNow (Bing, Yandex, Seznam, Naver and others) with every URL in the sitemap
// after a production build on Vercel. Never fails the build.
import fs from "fs";
const KEY = "4bad27ad42066a1b2b269be8af3c3eff";
const HOST = "tendaji-va.co.ke";
if (process.env.VERCEL_ENV !== "production" || !(process.env.NEXT_PUBLIC_SITE_URL || "").includes(HOST)) {
  console.log("[indexnow] skipped (not a production build)");
  process.exit(0);
}
try {
  const xml = fs.readFileSync(".next/server/app/sitemap.xml.body", "utf8");
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).slice(0, 10000);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
    signal: AbortSignal.timeout(15000),
  });
  console.log(`[indexnow] submitted ${urlList.length} URLs: HTTP ${res.status}`);
} catch (e) {
  console.log("[indexnow] failed (ignored):", e?.message || e);
}
