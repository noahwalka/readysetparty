import AccountScreen, { type AccountMode } from "./account-screen";

type Query = Promise<Record<string, string | string[] | undefined>>;

export function accountPage(mode: AccountMode) {
  return async function Page({ searchParams }: { searchParams: Query }) {
    const { notice } = await searchParams;
    return (
      <AccountScreen
        mode={mode}
        notice={notice === "verified" ? "verified" : notice === "link-expired" ? "expired" : null}
      />
    );
  };
}
