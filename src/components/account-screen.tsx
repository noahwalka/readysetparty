"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, LogOut, UserRound } from "lucide-react";
import { useSavedGames } from "./saved-games";
import "./account.css";

export type AccountMode = "account" | "login" | "signup" | "forgot" | "reset";
type FormMode = Exclude<AccountMode, "account">;
type AccountNotice = "expired" | "verified" | null;
type FormAction = FormMode | "resend" | "google";
type ActionResult = {
  account?: { id: string } | null;
  message?: string;
  error?: string;
  redirectTo?: string;
};

const headings: Record<AccountMode, string> = {
  account: "Account",
  login: "Log in",
  signup: "Sign up",
  forgot: "Reset password",
  reset: "Choose a new password",
};

const submitLabels: Record<FormMode, string> = {
  login: "Log in",
  signup: "Sign up",
  forgot: "Send reset link",
  reset: "Save new password",
};

async function sendAccountAction(
  action: FormAction | "logout",
  fields: { email?: string; password?: string; ownerId?: string } = {},
) {
  const response = await fetch(`/api/account/${action}`, {
    method: "POST",
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...fields, returnTo: "/account" }),
  });
  const result = (await response.json().catch(() => null)) as ActionResult | null;
  if (!response.ok || !result) {
    throw new Error(
      result?.error || "Couldn’t complete that request. Try again.",
    );
  }
  return result;
}

function requestError(cause: unknown) {
  if (cause instanceof TypeError) {
    return "Couldn’t reach the account service. Check your connection and try again.";
  }
  return cause instanceof Error
    ? cause.message
    : "Couldn’t complete that request. Try again.";
}

function AccountActions() {
  return (
    <div className="actions">
      <Link className="primary" href="/sign-in">
        Log in
      </Link>
      <Link className="secondary" href="/sign-up">
        Sign up
      </Link>
    </div>
  );
}

export default function AccountScreen({
  mode,
  notice,
}: {
  mode: AccountMode;
  notice: AccountNotice;
}) {
  const {
    account,
    accountError,
    accountLoading,
    accountEnabled,
    googleConfigured,
    refreshAccount,
  } = useSavedGames();
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState("");

  async function signOut() {
    if (!account || signingOut) return;
    setSigningOut(true);
    setSignOutError("");
    try {
      await sendAccountAction("logout", { ownerId: account.id });
    } catch (cause) {
      setSignOutError(requestError(cause));
    } finally {
      // The server can clear this browser's session even when revocation fails.
      await refreshAccount().catch(() => {
        setSignOutError(
          (current) => current || "Couldn’t verify sign-out. Try again.",
        );
      });
      setSigningOut(false);
    }
  }

  return (
    <section className="wrap account-page" aria-labelledby="account-heading">
      <Link href="/games" className="back">
        <ArrowLeft size={16} aria-hidden="true" /> Game Library
      </Link>
      <h1 id="account-heading">{headings[mode]}</h1>
      {notice === "verified" && (
        <p className="account-notice" role="status">
          Email confirmed. Log in to continue.
        </p>
      )}
      {notice === "expired" && (
        <p className="account-warning" role="alert">
          This link expired or could not be opened. Log in or request a new link.
        </p>
      )}
      {signOutError && (
        <p className="account-warning" role="alert">
          {signOutError}
        </p>
      )}
      {!accountEnabled ? (
        <div className="account-box">
          <h2>Account sign-in is unavailable here</h2>
          <p>Your favorites and play history stay in this browser.</p>
          <Link className="primary" href="/games">
            Browse games
          </Link>
        </div>
      ) : mode !== "account" ? (
        <AccountForm
          key={mode}
          mode={mode}
          google={googleConfigured}
          refreshAccount={refreshAccount}
        />
      ) : accountLoading ? (
        <p role="status">Checking your account…</p>
      ) : accountError ? (
        <div className="account-box">
          <p role="alert">{accountError}</p>
          <button type="button" onClick={() => void refreshAccount()}>
            Try again
          </button>
        </div>
      ) : account ? (
        <AccountProfile
          account={account}
          signingOut={signingOut}
          signOut={signOut}
        />
      ) : (
        <div className="account-box">
          <p>
            Guest favorites and history stay in this browser. Log in to save
            them across devices.
          </p>
          <AccountActions />
        </div>
      )}
    </section>
  );
}

function AccountProfile({
  account,
  signingOut,
  signOut,
}: {
  account: { email: string; displayName: string };
  signingOut: boolean;
  signOut: () => Promise<void>;
}) {
  return (
    <div className="account-box">
      <div className="account-profile">
        <span className="account-symbol" aria-hidden="true">
          <UserRound size={24} />
        </span>
        <div>
          <h2>{account.displayName || account.email}</h2>
          {account.displayName && account.displayName !== account.email && (
            <p>{account.email}</p>
          )}
        </div>
      </div>
      <div className="actions">
        <button type="button" onClick={signOut} disabled={signingOut}>
          <LogOut size={16} aria-hidden="true" />{" "}
          {signingOut ? "Signing out…" : "Sign out"}
        </button>
      </div>
    </div>
  );
}

function AccountForm({
  mode,
  google,
  refreshAccount,
}: {
  mode: FormMode;
  google: boolean;
  refreshAccount: () => Promise<void>;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const newPassword = mode === "signup" || mode === "reset";
  const emailSubmitted =
    Boolean(message) && (mode === "signup" || mode === "forgot");

  async function request(action: FormAction) {
    if (busy) return;
    if (action === mode && newPassword && password !== confirmation) {
      setError("The passwords must match.");
      return;
    }

    setBusy(true);
    setError("");
    const canChangeSession =
      action === "login" || action === "signup" || action === "reset";
    try {
      const result = await sendAccountAction(action, {
        ...(action !== "reset" &&
          action !== "google" && { email: email.trim() }),
        ...(action === mode && mode !== "forgot" && { password }),
      });
      if (action === "google") {
        if (!result.redirectTo || !/^https?:\/\//i.test(result.redirectTo)) {
          throw new Error("Google sign-in is unavailable.");
        }
        window.location.assign(result.redirectTo);
        return;
      }
      if (action === "login" || action === "reset" || result.account) {
        setPassword("");
        setConfirmation("");
        await refreshAccount();
        router.replace(
          action === "reset" && !result.account ? "/sign-in" : "/account",
        );
        return;
      }
      setPassword("");
      setConfirmation("");
      setMessage(result.message || "Check your inbox for a link.");
    } catch (cause) {
      setError(requestError(cause));
      if (canChangeSession) await refreshAccount().catch(() => undefined);
    } finally {
      setBusy(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void request(mode);
  }

  return (
    <div className="account-box">
      {mode === "signup" && !emailSubmitted && (
        <p>Save your favorites and play history across devices.</p>
      )}
      {mode === "forgot" && !emailSubmitted && (
        <p>Enter your account email to request a password reset link.</p>
      )}
      {message && (
        <p className="account-notice" role="status">
          {message}
        </p>
      )}
      {error && (
        <p className="account-warning" role="alert">
          {error}
        </p>
      )}
      {!emailSubmitted && (
        <form className="account-form" onSubmit={submit}>
          {mode !== "reset" && (
            <label>
              Email address
              <input
                type="email"
                autoComplete="email"
                maxLength={254}
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
          )}
          {mode !== "forgot" && (
            <label>
              {mode === "reset" ? "New password" : "Password"}
              <input
                type="password"
                autoComplete={newPassword ? "new-password" : "current-password"}
                minLength={newPassword ? 8 : undefined}
                maxLength={256}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              {newPassword && <small>Use at least 8 characters.</small>}
            </label>
          )}
          {newPassword && (
            <label>
              Confirm password
              <input
                type="password"
                autoComplete="new-password"
                maxLength={256}
                required
                value={confirmation}
                onChange={(event) => setConfirmation(event.target.value)}
              />
            </label>
          )}
          <button className="primary" type="submit" disabled={busy}>
            {busy ? "Please wait…" : submitLabels[mode]}
          </button>
        </form>
      )}
      {mode === "signup" && emailSubmitted && (
        <button type="button" disabled={busy} onClick={() => void request("resend")}>
          Resend confirmation email
        </button>
      )}
      {google && !emailSubmitted && (mode === "login" || mode === "signup") && (
        <button type="button" disabled={busy} onClick={() => void request("google")}>
          Continue with Google
        </button>
      )}
      <div className="account-links">
        <Link href={mode === "login" ? "/sign-up" : "/sign-in"}>
          {mode === "login" ? "Sign up" : "Back to log in"}
        </Link>
        {mode === "login" && <Link href="/forgot-password">Forgot password?</Link>}
        {mode === "reset" && <Link href="/forgot-password">Request a new reset link</Link>}
      </div>
    </div>
  );
}
