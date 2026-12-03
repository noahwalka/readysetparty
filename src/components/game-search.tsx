"use client";

import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Search,
  SlidersHorizontal,
  UsersRound,
  X,
} from "lucide-react";
import {
  hasUnsupportedCardCategory,
  parseGameSearch,
  searchGames,
  type GameSearchFilters,
} from "@/lib/game-search";
import { preferPlayers, usePrefs } from "@/lib/local";
import { isRating, ratings } from "@/lib/ratings";
import { categories, games, type RegisteredGame } from "@/lib/registry";
import type { Category } from "@/lib/types";
import GameCard from "./game-card";

const playerOptions = Array.from({ length: 40 }, (_, index) => index + 1);

export function useGameSearch(initialCategory: Category | "" = "") {
  const [criteria, setCriteria] = useState<Omit<GameSearchFilters, "players">>({
    text: "",
    category: initialCategory,
    rating: "",
  });
  const [largeGroup, setLargeGroup] = useState(0);
  const { players } = usePrefs();
  const inputRef = useRef<HTMLInputElement>(null);
  const filters = { ...criteria, players: largeGroup || players };

  function changeCriteria(change: Partial<typeof criteria>) {
    setCriteria((current) => ({ ...current, ...change }));
  }

  function choosePlayers(count: number) {
    setLargeGroup(count > playerOptions.length ? count : 0);
    if (count <= playerOptions.length) preferPlayers(count);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { players: requestedPlayers, ...search } = parseGameSearch(
      criteria.text,
    );
    changeCriteria(search);
    if (requestedPlayers !== undefined) choosePlayers(requestedPlayers);
  }

  function clearText() {
    changeCriteria({ text: "" });
    inputRef.current?.focus();
  }

  function clearAll() {
    setCriteria({ text: "", category: initialCategory, rating: "" });
    choosePlayers(0);
    inputRef.current?.focus();
  }

  return {
    filters,
    hasFilters: Boolean(
      filters.text.trim() || filters.category || filters.players || filters.rating,
    ),
    unsupportedCategory: hasUnsupportedCardCategory(filters.text),
    inputRef,
    changeCriteria,
    choosePlayers,
    submit,
    clearText,
    clearAll,
  };
}

export function GameSearchControls({
  search,
  children,
}: {
  search: ReturnType<typeof useGameSearch>;
  children?: ReactNode;
}) {
  const hintId = useId();
  const { filters, inputRef, changeCriteria, choosePlayers } = search;
  const applied = [
    {
      label: "Remove player count filter",
      text: filters.players ? `Players: ${filters.players}` : "",
      remove: () => choosePlayers(0),
    },
    {
      label: "Remove category filter",
      text: filters.category,
      remove: () => changeCriteria({ category: "" }),
    },
    {
      label: "Remove rating filter",
      text: filters.rating ? `Rating: ${filters.rating}` : "",
      remove: () => changeCriteria({ rating: "" }),
    },
  ].filter((filter) => filter.text);

  return (
    <div className="filter-panel game-search-panel">
      <form
        role="search"
        aria-label="Game search"
        className="game-search-form"
        onSubmit={search.submit}
      >
        <div className="search-box">
          <Search size={18} aria-hidden="true" />
          <input
            ref={inputRef}
            aria-label="Search games"
            aria-describedby={hintId}
            type="search"
            placeholder="Search games"
            value={filters.text}
            onChange={(event) => changeCriteria({ text: event.target.value })}
          />
          {filters.text && (
            <button
              type="button"
              className="search-clear"
              aria-label="Clear search"
              onClick={search.clearText}
            >
              <X size={17} aria-hidden="true" />
            </button>
          )}
        </div>
        <button className="primary" type="submit">
          Search
        </button>
      </form>
      <p className="game-search-hint" id={hintId}>
        Try “word games for 5 players”
      </p>
      {applied.length > 0 && (
        <ul className="search-applied" aria-label="Applied filters">
          {applied.map(({ label, text, remove }) => (
            <li key={label}>
              <button
                className="chip selected"
                type="button"
                aria-label={`${label}, ${text}`}
                onClick={() => {
                  remove();
                  inputRef.current?.focus();
                }}
              >
                {text} <X size={14} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="filter-top">
        <label className="player-filter">
          <UsersRound size={17} aria-hidden="true" />
          <select
            aria-label="Recommended player count"
            value={filters.players}
            onChange={(event) => choosePlayers(Number(event.target.value))}
          >
            <option value={0}>Any group size</option>
            {playerOptions.map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? "player" : "players"}
              </option>
            ))}
            {filters.players > playerOptions.length && (
              <option value={filters.players}>{filters.players} players</option>
            )}
          </select>
        </label>
        <label className="player-filter search-rating">
          <select
            aria-label="Content rating"
            value={filters.rating}
            onChange={(event) => {
              const value = event.target.value;
              changeCriteria({ rating: isRating(value) ? value : "" });
            }}
          >
            <option value="">Any rating</option>
            {ratings.map((rating) => (
              <option key={rating} value={rating}>
                {rating === "R" ? "R (18+)" : rating}
              </option>
            ))}
          </select>
        </label>
        {children}
      </div>
      <div className="filters" role="group" aria-label="Filter by category">
        <button
          type="button"
          aria-pressed={!filters.category}
          onClick={() => changeCriteria({ category: "" })}
        >
          All categories
        </button>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filters.category === category}
            onClick={() => changeCriteria({ category })}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}

export function GameSearchResults({
  results,
  clearFilters,
  emptyFavorites = false,
  unsupportedCategory = false,
  loading = false,
}: {
  results: readonly RegisteredGame[];
  clearFilters?: () => void;
  emptyFavorites?: boolean;
  unsupportedCategory?: boolean;
  loading?: boolean;
}) {
  if (loading) {
    return <p className="result-count" role="status">Loading saved games…</p>;
  }

  return (
    <>
      <div className="result-count">
        <SlidersHorizontal size={14} aria-hidden="true" />
        <span role="status">
          {results.length} {results.length === 1 ? "game" : "games"}
        </span>
        {clearFilters && (
          <button type="button" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div>
      {results.length > 0 ? (
        <>
          <h2 className="sr-only">Matching games</h2>
          <div className="card-grid">
            {results.map((game) => (
              <GameCard game={game} key={game.slug} />
            ))}
          </div>
        </>
      ) : (
        <div className="empty">
          <Search size={30} aria-hidden="true" />
          <h2>
            {emptyFavorites ? "Your favorites live here" : "No matching games"}
          </h2>
          <p>
            {emptyFavorites
              ? "Tap the heart on any game to save it for next time."
              : unsupportedCategory
                ? "The catalog has no category called ‘Card games’. Try a category listed above."
                : "No games match those filters. Try changing the player count or removing a filter."}
          </p>
          {emptyFavorites ? (
            <Link className="primary" href="/games">
              Browse games <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : (
            clearFilters && (
              <button type="button" onClick={clearFilters}>
                Clear filters
              </button>
            )
          )}
        </div>
      )}
    </>
  );
}

export function HomeGameSearch({ children }: { children: ReactNode }) {
  const search = useGameSearch();

  return (
    <>
      <GameSearchControls search={search} />
      {search.hasFilters ? (
        <section className="home-search-results" aria-label="Search results">
          <GameSearchResults
            results={searchGames(games, search.filters)}
            clearFilters={search.clearAll}
            unsupportedCategory={search.unsupportedCategory}
          />
        </section>
      ) : (
        children
      )}
    </>
  );
}
