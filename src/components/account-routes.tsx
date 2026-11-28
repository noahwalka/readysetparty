import { games } from "@/lib/registry";
import AccountScreen, { type AccountPageMode } from "./account-screen";

type Query = Promise<Record<string, string | string[] | undefined>>;
export function accountPage(mode: AccountPageMode) {
  return async function Page({ searchParams }: { searchParams: Query }) {
    const query = await searchParams;
    const game =
      typeof query.game === "string"
        ? games.find(
            (g) => g.slug === query.game && g.availableRatings.includes("R"),
          )
        : undefined;
    return (
      <AccountScreen
        mode={mode}
        game={game ? { slug: game.slug, name: game.name } : null}
        notice={
          query.notice === "verified"
            ? "verified"
            : query.notice === "link-expired" || typeof query.error === "string"
              ? "expired"
              : null
        }
      />
    );
  };
}
