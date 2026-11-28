"use client";

import Link from "next/link";
import { saveIntent } from "@/lib/after-dark-intent";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  UserRound,
} from "lucide-react";
import { accountAction, accountSnapshot, useAccount } from "@/lib/account";
import {
  preferRating,
  preferPlayers,
  usePrefs,
  usePreferenceError,
  retryPreferences,
  type SafeRating,
} from "@/lib/local";
import "./account.css";

export type AccountPageMode =
  | "login"
  | "signup"
  | "forgot"
  | "reset"
  | "settings";
type GameLink = { slug: string; name: string } | null;
const headings: Record<AccountPageMode, string> = {
  login: "Welcome back.",
  signup: "Create an account.",
  forgot: "Forgot your password?",
  reset: "Choose a new password.",
  settings: "Account settings",
};
const descriptions: Record<AccountPageMode, string> = {
  login: "Sign in to your party game collection.",
  signup: "Save your favorites and game preferences across devices.",
  forgot: "Enter your account email to request a password reset link.",
  reset: "Choose a password for your account.",
  settings:
    "Manage your sign-in details, game preferences, and After Dark access.",
};

export default function AccountScreen({
  mode,
  game,
  notice,
}: {
  mode: AccountPageMode;
  game: GameLink;
  notice: "expired" | "verified" | null;
}) {
  const session = useAccount();
  const suffix = game ? "?game=" + encodeURIComponent(game.slug) : "";
  const returnTo = game
    ? "/games/" + game.slug + "?intent=after-dark"
    : "/account";
  return (
    <section className="wrap account-page">
      <Link href={game ? "/games/" + game.slug : "/games"} className="back">
        <ArrowLeft size={16} />
        {game ? "Back to " + game.name : "Game library"}
      </Link>
      <div className="account-title">
        <span className="account-symbol">
          <UserRound size={24} />
        </span>
        <h1>{headings[mode]}</h1>
        <p>{descriptions[mode]}</p>
      </div>
      {notice === "verified" && (
        <p className="account-notice" role="status">
          Email confirmation completed. Sign in to continue.
        </p>
      )}
      {notice === "expired" && (
        <p className="account-warning" role="alert">
          That sign-in link could not be completed. Request a new link or sign
          in again.
        </p>
      )}
      {session.loading ? (
        <p role="status">Checking your account…</p>
      ) : session.error ? (
        <div className="account-box">
          <p role="alert">{session.error}</p>
          <button onClick={() => void session.refresh()}>Try again</button>
        </div>
      ) : !session.authConfigured ? (
        <div className="account-box">
          <h2>Accounts are unavailable here</h2>
          <p>
            This installation needs an authentication service before accounts
            can be used. You can play the public games as a guest.
          </p>
          <Link className="primary" href="/games">
            Browse games <ArrowRight size={16} />
          </Link>
        </div>
      ) : mode === "settings" ? (
        session.account ? (
          <Settings game={game} suffix={suffix} returnTo={returnTo} />
        ) : (
          <div className="account-box">
            <p>Sign in to view your settings.</p>
            <Link className="primary" href={"/sign-in" + suffix}>
              Sign in
            </Link>{" "}
            <Link href={"/sign-up" + suffix}>Create account</Link>
          </div>
        )
      ) : (
        <AuthForm
          key={mode}
          mode={mode}
          suffix={suffix}
          returnTo={returnTo}
          google={session.googleConfigured}
        />
      )}
    </section>
  );
}

type FormMode = Exclude<AccountPageMode, "settings">;
function AuthForm({
  mode,
  suffix,
  returnTo,
  google,
}: {
  mode: FormMode;
  suffix: string;
  returnTo: string;
  google: boolean;
}) {
  const router = useRouter();
  const [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false),
    [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState(""),
    [error, setError] = useState("");
  const newPassword = mode === "signup" || mode === "reset";
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setError("");
    setMessage("");
    if (newPassword && password !== confirm) {
      setError("The passwords must match.");
      return;
    }
    setBusy(true);
    try {
      const result = await accountAction(mode, {
        ...(mode !== "reset" ? { email: email.trim() } : {}),
        ...(mode !== "forgot" ? { password } : {}),
        returnTo,
      });
      setPassword("");
      setConfirm("");
      if (mode === "login" || (mode === "signup" && result.account?.verified))
        router.replace(
          suffix && !result.account?.adult ? "/account" + suffix : returnTo,
        );
      else if (mode === "reset")
        router.replace(
          accountSnapshot().account ? returnTo : "/sign-in" + suffix,
        );
      else {
        setSubmitted(true);
        setMessage(
          result.message ||
            (mode === "forgot"
              ? "If the address matches an account, a reset link has been sent."
              : "Check your email for a confirmation link before signing in."),
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }
  async function oauth() {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const { redirectTo } = await accountAction("google", { returnTo });
      if (!redirectTo) throw new Error("Google sign-in is unavailable.");
      window.location.assign(redirectTo);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Google sign-in is unavailable.",
      );
      setBusy(false);
    }
  }
  return (
    <div className="account-box">
      {message && (
        <p className="account-notice" role="status">
          <CheckCircle2 size={19} />
          {message}
        </p>
      )}
      {error && (
        <p className="account-warning" role="alert">
          {error}
        </p>
      )}
      {!submitted && (
        <form onSubmit={submit} className="account-form">
          {mode !== "reset" && (
            <label>
              Email address
              <input
                type="email"
                required
                autoComplete="email"
                maxLength={254}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          )}
          {mode !== "forgot" && (
            <label>
              {mode === "reset" ? "New password" : "Password"}
              <input
                type="password"
                required
                autoComplete={newPassword ? "new-password" : "current-password"}
                minLength={newPassword ? 8 : 1}
                maxLength={128}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
          )}
          {newPassword && (
            <label>
              Confirm password
              <input
                type="password"
                required
                autoComplete="new-password"
                maxLength={128}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
              />
              <small>Use at least 8 characters.</small>
            </label>
          )}
          {mode === "login" && (
            <Link className="account-inline" href={"/forgot-password" + suffix}>
              Forgot password?
            </Link>
          )}
          <button className="primary" type="submit" disabled={busy}>
            {busy
              ? "Please wait…"
              : {
                  login: "Sign in",
                  signup: "Create account",
                  forgot: "Send reset link",
                  reset: "Save new password",
                }[mode]}{" "}
            <ArrowRight size={16} />
          </button>
        </form>
      )}
      {submitted && mode === "signup" && (
        <button
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            setError("");
            try {
              const r = await accountAction("resend", { email, returnTo });
              setMessage(
                r.message || "Check your email for a new confirmation link.",
              );
            } catch (err) {
              setError(
                err instanceof Error ? err.message : "Please try again.",
              );
            } finally {
              setBusy(false);
            }
          }}
        >
          Resend confirmation email
        </button>
      )}
      {google && !submitted && (mode === "login" || mode === "signup") && (
        <button disabled={busy} className="google-auth" onClick={oauth}>
          Continue with Google
        </button>
      )}
      {mode === "reset" && (
        <Link className="account-inline" href={"/forgot-password" + suffix}>
          Request a new reset link
        </Link>
      )}
      <p className="account-other">
        {mode === "login" ? "New here? " : ""}
        <Link href={(mode === "login" ? "/sign-up" : "/sign-in") + suffix}>
          {mode === "login" ? "Create an account" : "Back to sign in"}
        </Link>
      </p>
    </div>
  );
}

function Settings({
  game,
  suffix,
  returnTo,
}: {
  game: GameLink;
  suffix: string;
  returnTo: string;
}) {
  const { account } = useAccount();
  const prefs = usePrefs(),
    syncError = usePreferenceError();
  const router = useRouter();
  const [checked, setChecked] = useState(false),
    [deleting, setDeleting] = useState(false),
    [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false),
    [notice, setNotice] = useState(""),
    [error, setError] = useState("");
  async function run(
    action: "adult" | "delete" | "resend" | "logout" | "forgot",
  ) {
    if (!account || busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const result = await accountAction(action, {
        email: account.email,
        returnTo,
        ownerId: account.id,
        ...(action === "delete"
          ? { confirmation }
          : action === "adult"
            ? { confirmation: checked }
            : {}),
      });
      if (action === "adult" && game && result.account?.adult) {
        saveIntent(game.slug);
        router.replace(returnTo);
        return;
      }
      if (action === "logout" || action === "delete") {
        router.replace("/");
        return;
      }
      setNotice(
        result.message ||
          {
            adult: "Adult confirmation saved.",
            resend: "Check your inbox for a verification link.",
            forgot: "Check your inbox for a reset link.",
          }[action],
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }
  if (!account) return <Link href={"/sign-in" + suffix}>Sign in</Link>;
  return (
    <div className="account-settings">
      {notice && (
        <p role="status" className="account-notice">
          {notice}
        </p>
      )}
      {error && (
        <p role="alert" className="account-warning">
          {error}
        </p>
      )}
      <section className="account-box">
        <h2>Your account</h2>
        <p className="account-email">
          <Mail size={17} />
          {account.email}
        </p>
        <p>
          {account.verified ? "Email verified" : "Email verification pending"}
        </p>
        <div className="actions">
          {!account.verified && (
            <button disabled={busy} onClick={() => void run("resend")}>
              Resend verification
            </button>
          )}
          <button onClick={() => void run("forgot")} disabled={busy}>
            Send password reset link
          </button>
          <button onClick={() => void run("logout")} disabled={busy}>
            Sign out
          </button>
        </div>
      </section>
      <section className="account-box">
        <h2>Game preferences</h2>
        <label>
          Default rating
          <select
            value={prefs.rating}
            onChange={(e) => preferRating(e.target.value as SafeRating)}
          >
            {(["G", "PG", "PG-13"] as const).map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
        <label>
          Recommended player count
          <select
            value={prefs.players}
            onChange={(e) => preferPlayers(Number(e.target.value))}
          >
            <option value={0}>Any group size</option>
            {Array.from({ length: 40 }, (_, i) => (
              <option key={i} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>
        </label>
        {syncError && (
          <div role="alert">
            <p>{syncError}</p>
            <button onClick={retryPreferences}>Retry sync</button>
          </div>
        )}
        <Link className="account-inline" href="/favorites">
          View favorites
        </Link>
      </section>
      <section className="account-box">
        <h2>After Dark access</h2>
        {account.adult ? (
          <p>Age 18+ confirmed for this account.</p>
        ) : (
          <>
            <p>
              After Dark contains prompts for adults aged 18 and over. Confirm
              your age to enable the option on this account.
            </p>
            <label className="account-check">
              <input
                type="checkbox"
                checked={checked}
                onChange={(e) => setChecked(e.target.checked)}
              />
              I confirm I am 18 or older.
            </label>
            <button
              disabled={!checked || busy || !account.verified}
              onClick={() => void run("adult")}
            >
              {game ? "Confirm age and choose After Dark" : "Confirm age"}
            </button>
            {!account.verified && (
              <p>Verify your email before confirming your age.</p>
            )}
          </>
        )}
        {game && (
          <Link className="primary" href={returnTo}>
            Return to {game.name}
          </Link>
        )}
      </section>
      <section className="account-box">
        <h2>Delete account</h2>
        {deleting ? (
          <>
            <p>
              Deleting your account permanently removes its saved favorites,
              settings, and sign-in. Type DELETE to confirm.
            </p>
            <label>
              Deletion confirmation
              <input
                autoComplete="off"
                value={confirmation}
                onChange={(e) => setConfirmation(e.target.value)}
              />
            </label>
            <div className="actions">
              <button
                disabled={confirmation !== "DELETE" || busy}
                onClick={() => void run("delete")}
              >
                Permanently delete account
              </button>
              <button
                disabled={busy}
                onClick={() => {
                  setDeleting(false);
                  setConfirmation("");
                }}
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <button disabled={busy} onClick={() => setDeleting(true)}>
            Delete my account
          </button>
        )}
      </section>
    </div>
  );
}
