import { authConfig, getAccount } from "@/lib/auth-server";
import { accountJson } from "@/lib/account-http";

export const dynamic = "force-dynamic";

export async function GET() {
  const config = authConfig();
  return accountJson({
    account: await getAccount(),
    authConfigured: !!config,
    googleConfigured: config?.google ?? false,
  });
}
