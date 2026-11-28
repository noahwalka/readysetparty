import { serveDeck } from "@/server/serve-deck";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const ratings = new URL(request.url).searchParams.getAll("rating");
  return serveDeck(slug, ratings.length === 1 ? ratings[0] : null);
}
