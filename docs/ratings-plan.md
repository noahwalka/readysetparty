# Ratings and accounts implementation plan

The existing app uses Next.js App Router and six client game packs. Several engines import their banks directly. The current preference store is local to the device and the app has no identity provider.

1. Add game-by-game rating configuration, typed content envelopes and a common round-content provider. Preserve the original game engines and card schemas.
2. Integrate Supabase Auth using server-validated sessions. Store minimal profile, self-attestation and preference data with row-level access controls. Document provider configuration without provisioning a project.
3. Deliver one selected deck from a non-cacheable server route. Check identity, email confirmation and adult self-attestation before accessing protected material. Keep protected plaintext and key out of Git and browser assets.
4. Add a rating picker on the pre-game rules screen, gated return flow, account navigation and restrained homepage promotion. Keep guest access and mechanical games fast.
5. Classify existing entries, author original decks, audit per-game decisions and actual counts. Exercise the existing games, new guest flows and separate authorization cases; report limitations of provider testing.
