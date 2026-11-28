import { categories, categorySlug, games } from "@/lib/registry";
export function GET(req: Request) {
  const origin = new URL(process.env.SITE_URL || req.url);
  // Next's internal request URL can use the bind address for a self-hosted server.
  if (!process.env.SITE_URL)
    origin.host = req.headers.get("host") || origin.host;
  const base = origin.origin;
  const paths = [
    "/",
    "/games",
    "/after-dark",
    ...categories.map((c) => "/categories/" + categorySlug(c)),
    ...games.map((g) => "/games/" + g.slug),
  ];
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      paths.map((p) => "<url><loc>" + base + p + "</loc></url>").join("") +
      "</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
}
