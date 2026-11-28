import { test } from "node:test";
import assert from "node:assert/strict";
import { GET } from "../src/app/sitemap.xml/route";
test("sitemap lists only public game and library routes at the configured or requested origin", async () => {
  const request = new Request("http://0.0.0.0:3000/sitemap.xml", {
    headers: { host: "localhost:3000" },
  });
  const original = process.env.SITE_URL;
  try {
    for (const configured of [null, "https://party.example.test"]) {
      if (configured) process.env.SITE_URL = configured;
      else delete process.env.SITE_URL;
      const xml = await GET(request).text();
      const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
        (m) => new URL(m[1]),
      );
      assert.equal(new Set(urls.map((url) => url.href)).size, 91);
      assert.equal(
        urls.filter((url) => url.pathname.startsWith("/games/")).length,
        80,
      );
      assert.ok(
        urls.every(
          (url) =>
            url.origin === (configured || "http://localhost:3000") &&
            !url.search &&
            !url.hash,
        ),
      );
    }
  } finally {
    if (original === undefined) delete process.env.SITE_URL;
    else process.env.SITE_URL = original;
  }
});
