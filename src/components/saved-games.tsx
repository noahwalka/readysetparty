"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { X } from "lucide-react";
import {
  claimGuestLibrary,
  clearGuestHistory,
  finishGuestMerge,
  recordGuestPlay,
  saveGuestFavorite,
  usePrefs,
} from "@/lib/local";
import { cleanSavedLibrary, type SavedLibrary } from "@/lib/play-history";
import "./saved-games.css";

type Account = { id: string; email: string; displayName: string };
type Session = { account: Account | null; googleConfigured: boolean };
type LibraryChange =
  | { action: "favorite"; slug: string; saved: boolean }
  | { action: "play"; slug: string; lastPlayedAt: string }
  | { action: "clear-history" };
type PendingChange = { change: LibraryChange };
type AccountScope = {
  owner: string;
  abort: AbortController;
  queue: Promise<unknown>;
  loaded: boolean;
};
type SavedGames = SavedLibrary & {
  account: Account | null;
  accountEnabled: boolean;
  accountLoading: boolean;
  accountError: string;
  googleConfigured: boolean;
  loading: boolean;
  refreshAccount: () => Promise<void>;
  toggleFavorite: (slug: string) => void;
  recordPlay: (slug: string) => void;
  clearHistory: () => Promise<boolean>;
};

const SavedGamesContext = createContext<SavedGames | null>(null);
const empty: SavedLibrary = { favorites: [], history: [] };
const accountSignal = "ready-set-party:account-changed";
const libraryPath = "/api/account/library";
const sessionError = "Couldn’t check your account. You can still use this browser’s saves.";

function announceAccountChange(channel: BroadcastChannel | null) {
  try {
    if (channel) channel.postMessage(null);
    else localStorage.setItem(accountSignal, crypto.randomUUID());
  } catch {
    // Other tabs can recheck the session when they regain focus.
  }
}

async function requestLibrary(
  scope: AccountScope,
  change?: LibraryChange | {
    action: "merge";
    mergeId: string;
    library: SavedLibrary;
  },
) {
  const response = await fetch(libraryPath, {
    cache: "no-store",
    signal: scope.abort.signal,
    ...(change && {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...change, owner: scope.owner }),
    }),
  });
  if ([401, 409].includes(response.status)) return null;
  if (!response.ok) throw Error("Saved games request failed.");
  const result = await response.json();
  if (
    result.owner !== scope.owner ||
    !Array.isArray(result.library?.favorites) ||
    !Array.isArray(result.library?.history)
  ) {
    throw Error("Saved games response did not match the account.");
  }
  return cleanSavedLibrary(result.library);
}

function apply(library: SavedLibrary, { change }: PendingChange): SavedLibrary {
  if (change.action === "clear-history") return { ...library, history: [] };
  if (change.action === "favorite") {
    const favorites = library.favorites.filter((slug) => slug !== change.slug);
    if (change.saved) favorites.push(change.slug);
    return { ...library, favorites };
  }
  return cleanSavedLibrary({
    ...library,
    history: [...library.history, { slug: change.slug, lastPlayedAt: change.lastPlayedAt }],
  });
}

export function SavedGamesProvider({
  enabled,
  children,
}: {
  enabled: boolean;
  children: ReactNode;
}) {
  const guest = usePrefs();
  const [session, setSession] = useState<Session>({ account: null, googleConfigured: false });
  const [accountLoading, setAccountLoading] = useState(enabled);
  const [accountError, setAccountError] = useState("");
  const [loadingLibrary, setLoadingLibrary] = useState(false);
  const [serverLibrary, setServerLibrary] = useState(empty);
  const [pending, setPending] = useState<PendingChange[]>([]);
  const [notice, setNotice] = useState("");
  const scope = useRef<AccountScope | null>(null);
  const lookup = useRef<AbortController | null>(null);
  const broadcast = useRef<BroadcastChannel | null>(null);

  const resetLibrary = useCallback(() => {
    scope.current?.abort.abort();
    scope.current = null;
    setServerLibrary(empty);
    setPending([]);
    setLoadingLibrary(false);
    setNotice("");
  }, []);

  const loadAccount = useCallback(async (firstVisit = false) => {
    if (!enabled) return;
    lookup.current?.abort();
    const request = new AbortController();
    lookup.current = request;
    let data: Session;
    try {
      const response = await fetch("/api/account/session", {
        cache: "no-store",
        signal: request.signal,
      });
      if (!response.ok) throw Error("Account session request failed.");
      data = await response.json();
      if (!data || !Object.hasOwn(data, "account")) throw Error("Invalid account response.");
    } catch {
      if (request.signal.aborted) return;
      resetLibrary();
      setSession({ account: null, googleConfigured: false });
      setAccountError(sessionError);
      setAccountLoading(false);
      return;
    }
    if (request.signal.aborted) return;
    const owner = data.account?.id;
    setAccountError("");
    setAccountLoading(false);
    setSession(data);
    if (!owner) {
      resetLibrary();
      return;
    }
    // Email and OAuth callbacks can establish a session before the app mounts.
    if (firstVisit) announceAccountChange(broadcast.current);
    if (scope.current?.owner === owner) return;

    resetLibrary();
    const current = { owner, abort: new AbortController(), queue: Promise.resolve(), loaded: false };
    scope.current = current;
    setLoadingLibrary(true);

    async function loadLibrary() {
      const saves = await requestLibrary(current);
      if (!saves) throw Error("Account changed during loading.");
      if (scope.current !== current) return;
      setServerLibrary(saves);
      current.loaded = true;

      async function importGuestSaves() {
        while (scope.current === current) {
          const claim = claimGuestLibrary(current.owner);
          if (claim.status === "empty") return;
          if (claim.status !== "ready") {
            setNotice("Guest saves couldn’t be transferred. They’re still in this browser.");
            return;
          }
          const merged = await requestLibrary(current, {
            action: "merge",
            mergeId: claim.mergeId,
            library: claim.library,
          });
          if (!merged) throw Error("Account changed during transfer.");
          if (scope.current !== current) return;
          setServerLibrary(merged);
          if (!finishGuestMerge(current.owner, claim.mergeId)) {
            setNotice("Your account has the guest saves. This browser couldn’t clear its guest copy.");
            return;
          }
        }
      }

      if (navigator.locks) {
        await navigator.locks.request(accountSignal, importGuestSaves);
      } else {
        await importGuestSaves();
      }
    }

    current.queue = loadLibrary().catch(() => {
      if (scope.current !== current) return;
      setNotice(current.loaded
        ? "Couldn’t transfer guest saves. Sign in again to retry."
        : "Couldn’t load your account’s saved games. Try signing in again.");
    }).finally(() => {
      if (scope.current === current) setLoadingLibrary(false);
    });
  }, [enabled, resetLibrary]);

  const reloadAccount = useCallback(() => {
    if (!enabled) return Promise.resolve();
    resetLibrary();
    setSession({ account: null, googleConfigured: false });
    setAccountLoading(true);
    setAccountError("");
    return loadAccount();
  }, [enabled, loadAccount, resetLibrary]);

  useEffect(() => {
    if (!enabled) return;
    let channel: BroadcastChannel | null = null;
    try {
      channel = new BroadcastChannel(accountSignal);
    } catch {
      // Storage events and focus checks also work in older browsers.
    }
    broadcast.current = channel;
    let mounted = true;
    queueMicrotask(() => {
      if (mounted) void loadAccount(true);
    });
    function recheckAccount() {
      // Hide account data during verification without discarding same-owner saves in progress.
      setAccountLoading(true);
      void loadAccount();
    }
    const onStorage = (event: StorageEvent) => {
      if (event.key === accountSignal) recheckAccount();
    };
    channel?.addEventListener("message", recheckAccount);
    window.addEventListener("focus", recheckAccount);
    window.addEventListener("storage", onStorage);
    return () => {
      mounted = false;
      channel?.close();
      broadcast.current = null;
      window.removeEventListener("focus", recheckAccount);
      window.removeEventListener("storage", onStorage);
      lookup.current?.abort();
      scope.current?.abort.abort();
      scope.current = null;
    };
  }, [enabled, loadAccount]);

  async function refreshAccount() {
    const result = reloadAccount();
    if (enabled) announceAccountChange(broadcast.current);
    return result;
  }

  function saveAccount(current: AccountScope, change: LibraryChange) {
    const operation = { change };
    setPending((operations) => [...operations, operation]);
    const saved = current.queue.then(async () => {
      if (scope.current !== current) return false;
      try {
        const result = await requestLibrary(current, change);
        if (scope.current !== current) return false;
        if (!result) {
          void reloadAccount();
          return false;
        }
        setServerLibrary(result);
        return true;
      } catch {
        if (scope.current === current) {
          setNotice("Couldn’t save that change to your account. Please try again.");
        }
        return false;
      } finally {
        if (scope.current === current) {
          setPending((operations) => operations.filter((other) => other !== operation));
        }
      }
    });
    current.queue = saved;
    return saved;
  }

  const library = session.account ? pending.reduce(apply, serverLibrary) : guest;

  function toggleFavorite(slug: string) {
    const saved = !library.favorites.includes(slug);
    if (scope.current) {
      void saveAccount(scope.current, { action: "favorite", slug, saved });
    } else if (!saveGuestFavorite(slug, saved)) {
      setNotice("Favorites changed for this tab only. Your browser blocked saved data.");
    }
  }

  function recordPlay(slug: string) {
    const lastPlayedAt = new Date().toISOString();
    if (scope.current) {
      void saveAccount(scope.current, { action: "play", slug, lastPlayedAt });
    } else if (!recordGuestPlay(slug, lastPlayedAt)) {
      setNotice("History is available for this tab only. Your browser blocked saved data.");
    }
  }

  async function clearHistory() {
    if (scope.current) return saveAccount(scope.current, { action: "clear-history" });
    if (!clearGuestHistory()) {
      setNotice("History cleared for this tab only. Your browser blocked saved data.");
    }
    return true;
  }

  return (
    <SavedGamesContext.Provider value={{
      favorites: accountLoading ? [] : library.favorites,
      history: accountLoading ? [] : library.history,
      account: accountLoading ? null : session.account,
      accountEnabled: enabled,
      accountLoading,
      accountError,
      googleConfigured: session.googleConfigured,
      loading: accountLoading || loadingLibrary,
      refreshAccount,
      toggleFavorite,
      recordPlay,
      clearHistory,
    }}>
      {children}
      {notice && (
        <div className="saved-games-notice">
          <p role="status">{notice}</p>
          <button type="button" aria-label="Dismiss saved games message" onClick={() => setNotice("")}>
            <X size={17} aria-hidden="true" />
          </button>
        </div>
      )}
    </SavedGamesContext.Provider>
  );
}

export function useSavedGames() {
  const value = useContext(SavedGamesContext);
  if (!value) throw Error("SavedGamesProvider is required.");
  return value;
}
