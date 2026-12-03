"use client";
import { useState } from "react";
import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { searchGames } from "@/lib/game-search";
import { categories, categorySlug, games } from "@/lib/registry";
import type { Category } from "@/lib/types";
import { resetPrefs } from "@/lib/local";
import {
  GameSearchControls,
  GameSearchResults,
  useGameSearch,
} from "./game-search";
import { useSavedGames } from "./saved-games";
import Surprise from "./surprise";
export default function Library({
  initialCategory = "",
  onlySaved = false,
  afterDark = false,
}: {
  initialCategory?: Category | "";
  onlySaved?: boolean;
  afterDark?: boolean;
}) {
  const [savedOnly, setSavedOnly] = useState(onlySaved);
  const [confirmation, confirm] = useState(false);
  const { account, accountEnabled, favorites, loading } = useSavedGames();
  const search = useGameSearch(initialCategory);
  const { filters } = search;
  const hasFilters = Boolean(
    filters.text ||
      filters.category !== initialCategory ||
      filters.players ||
      filters.rating ||
      (!onlySaved && savedOnly),
  );
  const availableGames = games.filter(
    (game) =>
      (!afterDark || game.availableRatings.includes("R")) &&
      (!savedOnly || favorites.includes(game.slug)),
  );
  const loadingFavorites = savedOnly && loading;
  const filtered = loadingFavorites ? [] : searchGames(availableGames, filters);
  function clear() {
    search.clearAll();
    setSavedOnly(onlySaved);
  }
  return (
    <div className="wrap library-page">
      <div className="crumb">
        <Link href="/">Home</Link> /{" "}
        {onlySaved ? "Favorites" : afterDark ? "After Dark" : "Game library"}
      </div>
      <div className="library-title">
        <div>
          <div className="overline">
            <span />{" "}
            {onlySaved
              ? "YOUR COLLECTION"
              : afterDark
                ? "ADULT GAME DECKS · 18+"
                : "80 IN-PERSON GAMES"}
          </div>
          <h1>
            {onlySaved
              ? "Favorites"
              : afterDark
                ? "After Dark"
                : initialCategory || "Game library"}
            <span className="heading-dot">.</span>
          </h1>
          {onlySaved ? (
            <p>
              {account
                ? "These favorites are saved to your account."
                : "Guest favorites stay in this browser."}{" "}
              {!account && accountEnabled && (
                <Link href="/sign-in" className="more-link">
                  Log in to save across devices
                </Link>
              )}
            </p>
          ) : (
            <p>
              {afterDark
                ? "Pick a game, then choose R to play its After Dark deck."
                : "Find a game that fits your group."}
            </p>
          )}
        </div>
        <Surprise slugs={filtered.map((g) => g.slug)} />
      </div>
      <GameSearchControls search={search}>
        {!onlySaved && (
          <button
            type="button"
            aria-pressed={savedOnly}
            className={"filter-fav" + (savedOnly ? " selected" : "")}
            onClick={() => setSavedOnly(!savedOnly)}
          >
            <Heart size={16} aria-hidden="true" />
            Favorites
          </button>
        )}
      </GameSearchControls>
      <GameSearchResults
        results={filtered}
        clearFilters={hasFilters ? clear : undefined}
        emptyFavorites={onlySaved && availableGames.length === 0}
        loading={loadingFavorites}
        unsupportedCategory={search.unsupportedCategory}
      />
      <div className="device-settings">
        <h2>Device preferences</h2>
        <p>
          This browser remembers guest favorites and history, your group size,
          and your last G, PG, or PG-13 selection.
        </p>
        {confirmation ? (
          <div className="actions">
            <button
              onClick={() => {
                resetPrefs();
                confirm(false);
              }}
            >
              Confirm reset
            </button>
            <button onClick={() => confirm(false)}>Cancel</button>
          </div>
        ) : (
          <button onClick={() => confirm(true)}>
            <Trash2 size={15} />
            Reset saved data
          </button>
        )}
      </div>
      {!onlySaved && (
        <div className="category-index">
          {categories.map((c) => (
            <Link key={c} href={"/categories/" + categorySlug(c)}>
              {c}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
