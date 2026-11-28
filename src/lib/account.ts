"use client";

import { useEffect, useSyncExternalStore } from "react";

import type { Account } from "./auth-policy";
export type { Account } from "./auth-policy";
type Session = {
  account: Account | null;
  loading: boolean;
  authConfigured: boolean;
  googleConfigured: boolean;
  error: string;
};

const initial: Session = {
  account: null,
  loading: true,
  authConfigured: false,
  googleConfigured: false,
  error: "",
};
let state: Session = initial;
let generation = 0;
let pending: Promise<Session> | undefined;
let watchers = 0;
let channel: BroadcastChannel | undefined;
const signalKey = "ready-set-party:session-event";
const listeners = new Set<() => void>();

function publish(next: Session) {
  const previous = state.account;
  state = next;
  for (const fn of listeners) fn();
  if (
    previous?.id !== next.account?.id ||
    previous?.verified !== next.account?.verified ||
    previous?.adult !== next.account?.adult
  )
    window.dispatchEvent(new Event("party-account-identity"));
}
export const accountSnapshot = () => state;
function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function invalidate() {
  generation++;
  pending = undefined;
  publish({ ...state, account: null, loading: true, error: "" });
}
function receiveSignal() {
  invalidate();
  void refreshAccount();
}
function notifyOtherTabs() {
  if (channel) channel.postMessage("changed");
  else
    try {
      localStorage.setItem(signalKey, crypto.randomUUID());
    } catch {
      /* Restricted storage */
    }
}

export function refreshAccount(): Promise<Session> {
  if (pending) return pending;
  const version = generation;
  pending = (async () => {
    try {
      const res = await fetch("/api/account/session", {
        cache: "no-store",
        credentials: "same-origin",
      });
      if (!res.ok) throw new Error();
      const json = await res.json();
      if (version === generation)
        publish({
          account: json.account ?? null,
          loading: false,
          authConfigured: json.authConfigured === true,
          googleConfigured: json.googleConfigured === true,
          error: "",
        });
    } catch {
      if (version === generation)
        publish({
          ...state,
          account: null,
          loading: false,
          error: "Couldn’t check your account. Try again.",
        });
    } finally {
      if (version === generation) pending = undefined;
    }
    return state;
  })();
  return pending;
}

function observe() {
  if (++watchers === 1) {
    try {
      channel = new BroadcastChannel("ready-set-party:account");
      channel.onmessage = receiveSignal;
    } catch {
      /* Use storage events when BroadcastChannel is unavailable. */
    }
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", onForeground);
    window.addEventListener("focus", onForeground);
    document.addEventListener("visibilitychange", onForeground);
    void refreshAccount();
  }
  return () => {
    if (--watchers) return;
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("pageshow", onForeground);
    window.removeEventListener("focus", onForeground);
    document.removeEventListener("visibilitychange", onForeground);
    channel?.close();
    channel = undefined;
  };
}
function onForeground() {
  if (!document.hidden) void refreshAccount();
}
function onStorage(e: StorageEvent) {
  if (e.key === signalKey) receiveSignal();
}
export function useAccount() {
  const session = useSyncExternalStore(
    subscribe,
    accountSnapshot,
    () => initial,
  );
  useEffect(observe, []);
  return { ...session, refresh: refreshAccount };
}

type Action =
  | "signup"
  | "login"
  | "forgot"
  | "reset"
  | "resend"
  | "adult"
  | "delete"
  | "logout"
  | "google";
export async function accountAction(
  action: Action,
  fields: Record<string, unknown> = {},
) {
  let res: Response;
  try {
    res = await fetch("/api/account/" + action, {
      method: "POST",
      credentials: "same-origin",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
    });
  } catch {
    await refreshAccount();
    throw new Error("Couldn’t reach the account service. Please try again.");
  }
  const data = (await res.json().catch(() => ({}))) as {
    error?: string;
    message?: string;
    redirectTo?: string;
    account?: Account | null;
  };
  if (!res.ok) {
    if (action === "logout" || action === "delete") await refreshAccount();
    throw new Error(
      data.error || "The request could not be completed. Please try again.",
    );
  }
  if (
    ["signup", "login", "reset", "adult", "delete", "logout"].includes(action)
  ) {
    if (action === "logout" || action === "delete" || action === "login")
      invalidate();
    else {
      generation++;
      pending = undefined;
    }
    notifyOtherTabs();
    await refreshAccount();
  }
  return data;
}
