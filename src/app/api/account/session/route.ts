import { authConfig, getAccount } from "@/lib/auth-server";
import { accountJson, unavailable } from "@/lib/account-http";

export const dynamic = "force-dynamic";

export async function GET() {
  const config = authConfig();
  try {
    return accountJson({
      account: config ? await getAccount() : null,
      authConfigured: !!config,
      googleConfigured: config?.google ?? false,
    });
  } catch {
    return unavailable();
  }
}
