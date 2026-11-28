import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { games } from "@/lib/registry";
import GameSession from "@/components/game-session";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => games.map((g) => ({ slug: g.slug }));
async function find({ params }: Props) {
  const { slug } = await params;
  return games.find((g) => g.slug === slug) ?? notFound();
}
export async function generateMetadata(p: Props) {
  const g = await find(p);
  return { title: g.name, description: g.description };
}
export default async function Page(p: Props) {
  const game = await find(p);
  return (
    <div className="wrap play-page">
      <Link className="back" href="/games">
        <ChevronLeft size={16} />
        Back to game library
      </Link>
      <GameSession key={game.slug} game={game} />
    </div>
  );
}
