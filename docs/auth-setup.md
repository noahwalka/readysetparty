# Optional accounts and saved games

Favorites and history work in the guest’s browser by default. Enable Supabase to let users sign in and keep these saves with their own account across devices. Game setup and rating selection continue to work for guests.

## Configure an account provider

1. Use the project's Supabase instance or a local Supabase stack. Apply [the account schema](../supabase/migrations/202611280001_party_accounts.sql), [the preference concurrency migration](../supabase/migrations/202611280002_preferences_cas.sql), and [the saved-game migration](../supabase/migrations/202612030001_game_library.sql) in order. An existing project that already has the first two migrations needs only the last one. Keep `party_private` outside the schemas exposed by Supabase’s Data API. The endpoint calls RPC functions from the exposed `public` schema.
2. Enable the Email provider and email confirmation in Supabase Auth. Use a minimum password length of eight characters. Configure SMTP and email rate limits for the people who will sign up or reset passwords. The default email sender has delivery restrictions.
3. Set the Supabase Auth Site URL to the exact HTTPS origin of the deployed Next.js app. Allow its `/auth/callback` URL with its return parameters. For a local setup, use one consistent loopback origin, such as `http://localhost:3000`, and allow `http://localhost:3000/auth/callback**`.
4. Set `SITE_URL`, `SUPABASE_URL`, and `SUPABASE_PUBLISHABLE_KEY` for the Next.js build and server runtime. Use the project’s publishable key or legacy `anon` key. The server also accepts existing `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` bindings. Keep credentials in deployment configuration or an ignored local environment file. Rebuild and restart after changing the account bindings. The account routes need a Next.js server.
5. To offer optional Google sign-in, configure the Google provider in Supabase, register the Supabase Auth callback URL with Google, and set `SUPABASE_GOOGLE_ENABLED=true` on the Next.js server.

The default Supabase email links use PKCE. Open those links in the browser that requested them. You can also use Supabase’s token hash templates for links that work on a different device.

```html
<a href="{{ .SiteURL }}/auth/confirm?type=signup&amp;token_hash={{ .TokenHash }}">Confirm email</a>
<a href="{{ .SiteURL }}/auth/confirm?type=recovery&amp;token_hash={{ .TokenHash }}">Reset password</a>
```

Redact authentication callback query strings in any hosting access logs. The app's callback responses use `Referrer-Policy: no-referrer` and `Cache-Control: private, no-store`.

## Ownership and stored data

The server verifies the Supabase user and checks the active session in Postgres. Each saved-game RPC derives the owner from `auth.uid()` and the active session. The tables have row-level security and withhold direct access from application roles. Writes for one account lock that account's profile row. A guest import unions favorites and keeps the most recent timestamp per game. An owner-scoped receipt makes each import apply once. A retry returns the account’s current saves, including edits made after the original import. The receipt contains only the owner and import ID. An import clears the browser's transferred data after a successful response for the same account.

The migration preserves existing account favorites. History stores a game slug and a UTC last-played timestamp. It caps each account at 80 entries and displays the most recent games first. Clearing history removes only that account's history. Existing browser-only recent games without timestamps remain available as recent links, and timestamped history begins with subsequent plays.

## Verify a configured installation

The local browser suite exercises account saving and guest imports against a loopback Auth fixture. It needs no Supabase project or credentials. Build with the fixture settings first, then run its dedicated Playwright configuration.

```sh
SITE_URL=http://127.0.0.1:3278 SUPABASE_URL=http://127.0.0.1:3279 \
  SUPABASE_PUBLISHABLE_KEY=sb_publishable_loopback_test_only npm run build
npm run test:e2e:account
```

Use a test account you control. Verify email confirmation, sign in with pre-existing guest saves, and check those saves from a second browser. Play the same game again and confirm its history timestamp advances. Clear history and check that the favorites remain. Sign out, then sign in using a different test account on the same device and check that the first account's saves are private. Run password recovery using the email provider you configured.

This workspace has no Supabase project bindings. Live email, Google sign-in, and applying migrations to the deployed project require the owner’s configuration.
