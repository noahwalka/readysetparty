"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { CircleUserRound, ChevronDown } from "lucide-react";
import { accountAction, useAccount } from "@/lib/account";
import "./account.css";

export default function AccountNav() {
  const { account } = useAccount();
  const path = usePathname(),
    router = useRouter();
  const [open, setOpen] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const wrapper = useRef<HTMLDivElement>(null),
    toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  if (!account)
    return (
      <div className="auth-nav">
        <Link
          className="auth-login"
          aria-current={path === "/sign-in" ? "page" : undefined}
          href="/sign-in"
        >
          Sign in
        </Link>
        <Link
          className="auth-signup"
          aria-current={path === "/sign-up" ? "page" : undefined}
          href="/sign-up"
        >
          Create account
        </Link>
      </div>
    );
  return (
    <div className="auth-nav" ref={wrapper}>
      <button
        aria-label="Account menu"
        aria-expanded={open}
        aria-controls="account-menu"
        ref={toggle}
        className="auth-profile"
        onClick={() => setOpen(!open)}
      >
        <CircleUserRound size={19} />
        <span>Account</span>
        <ChevronDown size={14} />
      </button>
      {open && (
        <div id="account-menu" className="account-popover">
          <p>{account.email}</p>
          <Link href="/account" onClick={() => setOpen(false)}>
            Account settings
          </Link>
          <button
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              setError("");
              try {
                await accountAction("logout");
                setOpen(false);
                router.refresh();
              } catch (err) {
                setError(
                  err instanceof Error ? err.message : "Couldn’t sign out.",
                );
              } finally {
                setBusy(false);
              }
            }}
          >
            Sign out
          </button>
          {error && <p role="alert">{error}</p>}
        </div>
      )}
    </div>
  );
}
