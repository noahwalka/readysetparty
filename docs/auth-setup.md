# Configure accounts and After Dark access

Public games run without an account provider. Accounts use Supabase Auth for email/password and optional Google sign-in, and Supabase Postgres for account preferences and an 18+ declaration. The application needs a Next.js server with runtime environment variables. A static export cannot host these routes. No paid plan, third-party tracking, or service-role API key is needed by the application.

## Supabase project settings

1. Choose a Supabase project you own (a local Supabase CLI stack is also suitable). Apply [the account migration](../supabase/migrations/202611280001_party_accounts.sql), then [the preference concurrency migration](../supabase/migrations/202611280002_preferences_cas.sql), as the project's migration owner with the SQL Editor or your usual Supabase migration workflow. It references the managed `auth.users` and `auth.sessions` tables. Keep `party_private` out of the Data API’s exposed schemas. Enable the Data API for `public` so its named RPC functions can be called.
2. Enable the Email provider, email/password signups and **Confirm email**. Disable auto-confirmation and anonymous sign-ins in production. The application trusts the provider’s authoritative email verification, so a provider configured to auto-confirm addresses cannot provide that proof. Set a minimum password length of at least 8, configure rate limits, and configure SMTP that can deliver to your intended recipients. Supabase’s default hosted email sender has delivery restrictions.
3. Set the Auth **Site URL** to the public origin of your Next.js instance. Allow the app’s `/auth/callback` path and its return-query parameters in Auth Redirect URLs for the exact deployment origin. For local Next development, use one consistent hostname, for example `http://localhost:3000/auth/callback**`. Use the HTTPS deployment origin in production, and keep redirects scoped to your own host.
4. Copy [.env.example](../.env.example) to `.env.local` for local development. Provide `SITE_URL`, `SUPABASE_URL` and the project's **publishable** key as `SUPABASE_PUBLISHABLE_KEY`. A legacy public `anon` key works too. Do not use a secret or `service_role` key. Restart Next after changing these settings. The server also recognizes `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` for deployments already using those public bindings.
5. For optional Google sign-in, configure the Google provider’s client ID and client secret **in Supabase**, with Supabase’s Auth callback URL registered as an authorized Google redirect URI. Enable `SUPABASE_GOOGLE_ENABLED=true` on the Next.js server once the provider is ready. The app asks Google to show its account chooser, which is useful on a shared device.
6. To serve the encrypted After Dark decks, supply their matching server-side `AFTER_DARK_CONTENT_KEY` using the deployment’s secret configuration. It has no `NEXT_PUBLIC_` prefix. Keep the content key, private source directory, local development env files and any local key file out of Git.

The `{{ .ConfirmationURL }}` default signup and recovery templates work through a PKCE code exchange when the user opens email on the browser that initiated the request. The optional templates below also support opening the message on another device. Use Go template URL escaping for a nested redirect URL.

**Confirm signup** link target:

```html
<a href="{{ .SiteURL }}/auth/confirm?type=signup&amp;token_hash={{ .TokenHash }}&amp;redirect_to={{ .RedirectTo | urlquery }}">Confirm email</a>
```

**Reset password** link target:

```html
<a href="{{ .SiteURL }}/auth/confirm?type=recovery&amp;token_hash={{ .TokenHash }}&amp;redirect_to={{ .RedirectTo | urlquery }}">Reset password</a>
```

Token-hash signup links verify the address and return to sign-in. Recovery links stage a short-lived, HttpOnly recovery cookie and redirect to a clean password form. Submitting a new password consumes the provider's one-time token (or PKCE recovery code). The app does not log tokens. Configure your hosting proxy to redact authentication callback query strings from access logs. Leave the callback response’s `Referrer-Policy: no-referrer` and cache controls intact.

## Authorization and stored data

- Before serving protected cards, the server calls Supabase Auth’s `getUser()` and a Postgres RPC that checks the provider-issued session ID against the active, unrevoked session for the same user. Both checks must agree on identity and verified email. The 18+ declaration is a timestamp stored by the server after an explicit confirmation. **It is a self-declaration**, not age verification. Neither account preferences nor user-editable metadata controls access.
- Server-side Supabase sessions use HttpOnly, SameSite=Lax cookies and Secure on HTTPS. The SDK uses PKCE for browser authentication, and the app sends private/no-store responses for account routes and protected deck delivery. Local HTTP is supported on loopback only.
- The migration enables RLS on both private tables, revokes direct table and function access, and exposes only narrowly scoped functions to the `authenticated` role. They use a fixed empty search path and take the user identity from the authenticated session. An account may store favorite slugs, a recommended group-size preference, and a default **public** rating. Recent games stay local. No prompts, private answers or role assignments are stored in the account.
- Signing out marks the current app session revoked before requesting Supabase’s local-session sign-out. Other devices keep their own sessions. An unexpired access token from that signed-out session cannot grant access to protected decks or preferences. Deleting the account deletes its Supabase Auth user and cascades to its private game data. Any project backups follow the host’s retention policy.
- Auth forms can carry a known game slug through verification and login. The app accepts only a validated game return path. A query parameter is navigation context; continuing an explicit After Dark selection also requires the prior in-tab choice and a newly authorized session.

## Check a configured deployment

With a project that you control, create a new test account. Open the confirmation email and sign in. Confirm all public ratings work as a guest, R stays locked before verification and the 18+ declaration, and the account settings page saves the declaration and preferences. On another device, sign in to the same test account and check its favorites and public rating. Exercise a recovery email, set a new password, sign out, and confirm R is locked once more. If Google is enabled, repeat with its real account chooser. Delete only the test account to check deletion.

`npm test` includes an isolated PostgreSQL run of the production migration with two users, two sessions and anonymous/authenticated database roles. Those tests exercise grants, account isolation, confirmation, safe ratings, revocation and deletion. See the build-progress document for which browser checks used a local provider fixture and which live provider checks were performed.

Supabase documentation: [server-side auth](https://supabase.com/docs/guides/auth/server-side), [email templates](https://supabase.com/docs/guides/auth/auth-email-templates), [redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls), [custom SMTP](https://supabase.com/docs/guides/auth/auth-smtp), [Google provider](https://supabase.com/docs/guides/auth/social-login/auth-google), and [securing your API](https://supabase.com/docs/guides/api/securing-your-api).

### Public deployment rehearsal

A separate temporary directory containing only Git-visible project files passed `npm run typecheck` and `npm run build` without Supabase credentials, private deck sources, or the content key. The rehearsal reused the installed dependencies and started the production build on a separate port. The Name Five page returned HTTP 200, and its G, PG and PG-13 APIs each returned 100 cards from the requested tier. A guest R request returned HTTP 401 with no cards and a no-store header. A separate check called the server's protected deck reader and confirmed that it refused to decrypt when the key file and environment binding were absent. This check covers the public deployment path; see the authentication instructions above for a live provider setup.

Account preference writes compare the submitted baseline to the current row under a PostgreSQL lock. A device that loses a race receives HTTP 409 with its account’s current preferences and reapplies its queued edits. Distinct favorites and unrelated fields survive concurrent saves. Two opposing edits to the same setting use the last successful write.
