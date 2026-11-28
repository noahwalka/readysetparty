"use client";
import Link from "next/link";
import { games } from "@/lib/registry";
import { usePrefs } from "@/lib/local";
export default function Recent() {
  const { recent } = usePrefs();
  const list = recent.flatMap((s) => games.find((g) => g.slug === s) ?? []);
  return (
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
