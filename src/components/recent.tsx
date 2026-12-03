"use client";
import Link from "next/link";
import { games } from "@/lib/registry";
import { usePrefs } from "@/lib/local";
import { useSavedGames } from "./saved-games";
export default function Recent() {
  const { recent } = usePrefs();
  const { account, history, loading } = useSavedGames();
  const legacy = account ? [] : recent;
  const slugs = [...new Set([...history.map(({ slug }) => slug), ...legacy])];
  const list = slugs.flatMap((s) => games.find((g) => g.slug === s) ?? []).slice(0, 8);
  return (
    !loading &&
    list.length > 0 && (
      <section className="section-block">
        <h2>Recently played</h2>
        <div className="category-grid">
          {list.map((g) => (
            <Link href={"/games/" + g.slug} key={g.slug}>
              {g.name}
            </Link>
          ))}
        </div>
      </section>
    )
  );
}
