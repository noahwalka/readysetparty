import { test, expect, type BrowserContext } from "@playwright/test";

// These UI tests use an in-process simulated account API. Provider and authorization
// integration tests exercise the real route handlers in the separate auth suite.
const user = {
  id: "test-person",
  email: "test@example.invalid",
  verified: true,
  adult: false,
};
async function simulatedApi(context: BrowserContext, initial = false) {
  const state = {
    account: initial ? { ...user } : (null as typeof user | null),
    prefs: { favorites: [] as string[], players: 0, rating: "G" },
    actions: [] as { action: string; body: Record<string, unknown> }[],
    config: true,
  };
  await context.route("**/api/account/*", async (route) => {
    const action = new URL(route.request().url()).pathname.split("/").at(-1)!;
    const body = route.request().postDataJSON() ?? {};
    if (route.request().method() !== "GET")
      state.actions.push({ action, body });
    const reply = (json: unknown, status = 200) =>
      route.fulfill({ json, status });
    switch (action) {
      case "session":
        return reply({
          account: state.account,
          authConfigured: state.config,
          googleConfigured: false,
        });
      case "preferences":
        if (!state.account) return reply({ error: "Sign in." }, 401);
        if (route.request().method() === "PUT") {
          if (body.ownerId !== state.account.id)
            return reply({ error: "Account changed." }, 409);
          state.prefs = {
            favorites: body.favorites,
            players: body.players,
            rating: body.rating,
          };
        }
        return reply(state.prefs);
      case "signup":
        return reply({
          account: null,
          message: "Check your inbox for a confirmation link.",
        });
      case "resend":
        return reply({ message: "Confirmation requested." });
      case "forgot":
        return reply({
          message: "Check your inbox if that email has an account.",
        });
      case "reset":
      case "login":
        state.account = { ...user };
        return reply({ account: state.account });
      case "adult":
        if (!state.account || body.confirmation !== true)
          return reply({ error: "Confirmation required." }, 403);
        state.account.adult = true;
        return reply({ account: state.account });
      case "delete":
        if (
          body.confirmation !== "DELETE" ||
          body.ownerId !== state.account?.id
        )
          return reply({ error: "Confirmation required." }, 400);
        state.prefs = { favorites: [], players: 0, rating: "G" };
        state.account = null;
        return reply({ account: null });
      case "logout":
        state.account = null;
        return reply({ account: null });
      default:
        return reply({ error: "Unexpected endpoint." }, 400);
    }
  });
  return state;
}

test("sign-up validates both passwords, explains email confirmation, and carries the chosen game through sign-in", async ({
  context,
  page,
}) => {
  const state = await simulatedApi(context);
  await page.goto("/sign-up?game=would-you-rather");
  const form = page.locator("form");
  await form.getByLabel("Email address").fill("test@example.invalid");
  await form.getByLabel("Password", { exact: true }).fill("example-only-long");
  await form.getByLabel("Confirm password").fill("example-only-oops");
  await form.getByRole("button", { name: "Create account" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toHaveText(
    "The passwords must match.",
  );
  expect(state.actions).toHaveLength(0);
  await form.getByLabel("Confirm password").fill("example-only-long");
  await form.getByRole("button", { name: "Create account" }).click();
  await expect(
    page.getByText("Check your inbox for a confirmation link."),
  ).toBeVisible();
  await page.getByRole("button", { name: "Resend confirmation email" }).click();
  await expect(page.getByText("Confirmation requested.")).toBeVisible();
  await page.getByRole("link", { name: "Back to sign in" }).click();
  await expect(page).toHaveURL(/\/sign-in\?game=would-you-rather$/);
  await page.getByLabel("Email address").fill(user.email);
  await page.getByLabel("Password", { exact: true }).fill("example-only-long");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page).toHaveURL(/\/account\?game=would-you-rather$/);
  await expect(page.getByLabel("I confirm I am 18 or older.")).toBeVisible();
  expect(
    state.actions
      .filter((a) => a.action !== "preferences")
      .every(
        (a) => a.body.returnTo === "/games/would-you-rather?intent=after-dark",
      ),
  ).toBe(true);
});

test("forgot and reset screens accept a valid request and display email-link feedback", async ({
  context,
  page,
}) => {
  const state = await simulatedApi(context);
  await page.goto("/sign-in?notice=link-expired");
  await expect(page.getByRole("main").getByRole("alert")).toContainText(
    "Request a new link",
  );
  await page.getByRole("link", { name: "Forgot password?" }).click();
  await expect(page).toHaveURL(/\/forgot-password$/);
  await page.getByLabel("Email address").fill(user.email);
  await page.getByRole("button", { name: "Send reset link" }).click();
  await expect(
    page.getByText("Check your inbox if that email has an account."),
  ).toBeVisible();
  await page.goto("/account/reset?game=truth-or-dare");
  await page.getByLabel("New password").fill("replacement-password");
  await page.getByLabel("Confirm password").fill("replacement-password");
  await page.getByRole("button", { name: "Save new password" }).click();
  await expect(page).toHaveURL(/\/games\/truth-or-dare\?intent=after-dark$/);
  expect(state.actions.map((a) => a.action)).toEqual(["forgot", "reset"]);
});

test("signed-in preferences survive a new page, age needs an explicit action, and sign-out clears both tabs", async ({
  context,
  page,
}) => {
  const state = await simulatedApi(context, true);
  await page.goto("/account");
  await page.getByLabel("Default rating").selectOption("PG-13");
  await page.getByLabel("Recommended player count").selectOption("6");
  await expect
    .poll(() => state.prefs)
    .toMatchObject({ players: 6, rating: "PG-13" });
  const confirm = page.getByRole("button", {
    name: "Confirm age",
    exact: true,
  });
  await expect(confirm).toBeDisabled();
  await page.getByRole("checkbox").check();
  await confirm.click();
  await expect(
    page.getByText("Age 18+ confirmed for this account."),
  ).toBeVisible();
  const other = await context.newPage();
  await other.goto("/games/would-you-rather");
  await expect(
    other.getByRole("button", { name: "Account menu" }),
  ).toBeVisible();
  await other
    .getByRole("button", { name: "Save Would You Rather to favorites" })
    .click();
  await expect.poll(() => state.prefs.favorites).toEqual(["would-you-rather"]);
  await other.goto("/favorites");
  await expect(other.locator("article.game-card")).toHaveCount(1);
  expect(
    await other.evaluate(() => JSON.stringify(localStorage)),
  ).not.toContain("test@example.invalid");
  expect(
    await other.evaluate(() => JSON.stringify(localStorage)),
  ).not.toContain("would-you-rather");
  await page.getByRole("button", { name: "Sign out", exact: true }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(
    other.getByRole("link", { name: "Sign in", exact: true }),
  ).toBeVisible();
  await expect(other.locator("article.game-card")).toHaveCount(0);
});

test("account deletion requires a typed confirmation for the active account", async ({
  context,
  page,
}) => {
  const state = await simulatedApi(context, true);
  await page.goto("/account");
  await page.getByRole("button", { name: "Delete my account" }).click();
  const remove = page.getByRole("button", {
    name: "Permanently delete account",
  });
  await expect(remove).toBeDisabled();
  await page.getByLabel("Deletion confirmation").fill("DELETE");
  await remove.click();
  await expect(page).toHaveURL(/\/$/);
  expect(state.actions.find((a) => a.action === "delete")?.body).toMatchObject({
    confirmation: "DELETE",
    ownerId: user.id,
  });
});

test("an installation without authentication shows an honest account state and a route back to guest games", async ({
  page,
  context,
}) => {
  const state = await simulatedApi(context);
  state.config = false;
  await page.goto("/sign-up");
  await expect(
    page.getByRole("heading", { name: "Accounts are unavailable here" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Browse games", exact: true }).click();
  await expect(page).toHaveURL(/\/games$/);
  expect(state.actions).toHaveLength(0);
});

test("unrated games never set an After Dark sign-in return", async ({
  context,
  page,
}) => {
  const state = await simulatedApi(context);
  await page.goto("/sign-in?game=count-to-20");
  await expect(
    page
      .getByRole("main")
      .getByRole("link", { name: "Game library", exact: true }),
  ).toHaveAttribute("href", "/games");
  await page.getByLabel("Email address").fill(user.email);
  await page.getByLabel("Password", { exact: true }).fill("example-only-long");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page).toHaveURL(/\/account$/);
  expect(state.actions.find((a) => a.action === "login")?.body.returnTo).toBe(
    "/account",
  );
});

test("requesting another recovery link keeps the supported game context", async ({
  context,
  page,
}) => {
  await simulatedApi(context);
  await page.goto("/account/reset?game=would-you-rather");
  await page.getByRole("link", { name: "Request a new reset link" }).click();
  await expect(page).toHaveURL(/\/forgot-password\?game=would-you-rather$/);
});
