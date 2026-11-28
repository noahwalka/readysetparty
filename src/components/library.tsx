"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bookmark,
  Search,
  Trash2,
  UsersRound,
  ArrowRight,
  SlidersHorizontal,
} from "lucide-react";
import { categories, categorySlug, filterGames, games } from "@/lib/registry";
import type { Category } from "@/lib/types";
import {
  usePrefs,
  preferPlayers,
  resetPrefs,
  usePreferenceError,
  retryPreferences,
} from "@/lib/local";
import { useAccount } from "@/lib/account";
import GameCard from "./game-card";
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
  const [query, setQuery] = useState(""),
    [cat, setCat] = useState<string>(initialCategory),
    [savedOnly, setSavedOnly] = useState(onlySaved),
    [confirmation, confirm] = useState(false);
  const prefs = usePrefs();
  const { account } = useAccount();
  const preferenceError = usePreferenceError();
  const router = useRouter();
  const hasFilters = Boolean(
    query ||
    cat !== initialCategory ||
    prefs.players > 0 ||
    (!onlySaved && savedOnly),
  );
  function chooseCategory(category: string) {
    if (initialCategory) {
      router.push(
        category ? "/categories/" + categorySlug(category) : "/games",
      );
    } else {
      setCat(category);
    }
  }
  const filtered = filterGames(
    afterDark ? games.filter((g) => g.availableRatings.includes("R")) : games,
    query,
    cat,
    prefs.players,
  ).filter((g) => !savedOnly || prefs.favorites.includes(g.slug));
  function clear() {
    setQuery("");
    setCat(initialCategory);
    preferPlayers(0);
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
          <p>
            {onlySaved
              ? account
                ? "Games saved to your account."
                : "Games you’ve saved on this device."
              : afterDark
                ? "Pick a game and choose R for its After Dark deck. Free for email-confirmed accounts with an 18+ self-confirmation."
                : "Find a game that fits your group."}
          </p>
        </div>
        <Surprise slugs={filtered.map((g) => g.slug)} />
      </div>
      <div className="filter-panel">
        <div className="filter-top">
          <label className="search-box">
            <Search size={18} />
            <input
              aria-label="Search games"
              type="search"
              placeholder="Search games…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <label className="player-filter">
            <UsersRound size={17} />
            <select
              aria-label="Recommended player count"
              value={prefs.players}
              onChange={(e) => preferPlayers(Number(e.target.value))}
            >
              <option value={0}>Any group size</option>
              {Array.from({ length: 40 }, (_, i) => (
                <option key={i} value={i + 1}>
                  {i + 1} {i === 0 ? "player" : "players"}
                </option>
              ))}
            </select>
          </label>
          {!onlySaved && (
            <button
              aria-pressed={savedOnly}
              className={"filter-fav " + (savedOnly ? "selected" : "")}
              onClick={() => setSavedOnly(!savedOnly)}
            >
              <Bookmark size={16} />
              Favorites
            </button>
          )}
        </div>
        <div className="filters" aria-label="Filter by category">
          {["", ...categories].map((c) => (
            <button
              key={c}
              aria-pressed={c === cat}
              onClick={() => chooseCategory(c)}
            >
              {c || "All categories"}
            </button>
          ))}
        </div>
      </div>
      <div className="result-count" role="status">
        <SlidersHorizontal size={14} />
        {filtered.length} {filtered.length === 1 ? "game" : "games"}
        {hasFilters && <button onClick={clear}>Clear filters</button>}
      </div>
      {filtered.length ? (
        <>
          <h2 className="sr-only">Matching games</h2>
          <div className="card-grid">
            {filtered.map((g) => (
              <GameCard game={g} key={g.slug} />
            ))}
          </div>
        </>
      ) : (
        <div className="empty">
          <Search size={30} />
          <h2>
            {onlySaved && !prefs.favorites.length
              ? "Your favorites start here"
              : "No matching games"}
          </h2>
          <p>
            {onlySaved && !prefs.favorites.length
              ? "Use the bookmark on any game to save it here."
              : "Try another search or clear your filters."}
          </p>
          {onlySaved && !prefs.favorites.length ? (
            <Link className="primary" href="/games">
              Browse games <ArrowRight size={16} />
            </Link>
          ) : (
            <button onClick={clear}>Clear filters</button>
          )}
        </div>
      )}
      <div className="device-settings">
        <h2>{account ? "Account preferences" : "Device preferences"}</h2>
        <p>
          {account
            ? "Favorites, group size, and public rating are saved to your account. Recently played games stay in this session."
            : "Favorites, recently played games, group size, and public rating are saved on this device."}
        </p>
        {preferenceError && (
          <div role="alert">
            <p>{preferenceError}</p>
            <button onClick={retryPreferences}>Retry sync</button>
          </div>
        )}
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
