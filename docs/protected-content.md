# Preparing and hosting the After Dark decks

The public decks use versioned TypeScript sources and JSON editorial changes. The versioned adult asset is an encrypted archive in `src/server/decks/after-dark.json`. It contains a separate AES-256-GCM record per game. Slugs authenticate their corresponding records as associated data, and every record gets a fresh random nonce. The archive includes nonsecret counts used by the inventory.

For the prepared workspace, the matching 32-byte key is in the ignored owner-only file `.party-secrets/after-dark.key`. Back it up to an owner-controlled secret manager. On another machine, securely transfer that existing value to the **server runtime secret** `AFTER_DARK_CONTENT_KEY`. Never use a `NEXT_PUBLIC_` variable. A newly generated key cannot open an existing archive. Avoid putting the key into a command line, shell history, browser, log, public artifact or commit. The fallback file is for a workspace you control. A clean Git clone requires a separately supplied key to play R. The public games need neither a content key nor Supabase.

The editable After Dark sources are under the ignored `private-decks/` directory. The complete editorial backup includes the ten source packs and `private-decks/editions.json`, which records per-game replacements, retirements and additions after variants are constructed. Back them up privately with access limited to content editors. Those files and the key are not needed for a production build. For editorial work, restore the private source directory, update the relevant pack and run:

```sh
npm run content:seal
npm run validate
npm run build
npm run validate:public
```

If you have the matching private base packs and server key but lost the editing file, run `npm run content:seal -- --restore-editions` before further edits. It recovers the slot changes from the encrypted Git archive, verifies the restored card order and fields, and writes a new owner-only file. It refuses to overwrite an existing editing file.

The sealing command checks coverage, card IDs and an authenticated-encryption round trip. It uses the supplied server key, then the workspace key if present; the first editorial run generates an owner-only key if needed. Publish only the encrypted archive. Rotate keys by re-sealing the complete private sources with a new key and updating the host's server secret together with the archive. Store both the previous archive and matching key until rollout is complete.

For play, the route `GET /api/decks/:slug?rating=R` checks a fresh server identity, confirmed email and adult self-attestation before decrypting the requested game. Its responses use private, no-store caching. Guest requests, unavailable auth or a missing key never fall back to adult data. The client discards protected play when identity changes, and private prompts/roles from a round never enter the account preferences. As with any content delivered to a viewer, an eligible viewer can retain what they have already received. Signing out ends future access and removes the in-app round. It cannot erase a copy already saved by that viewer.
