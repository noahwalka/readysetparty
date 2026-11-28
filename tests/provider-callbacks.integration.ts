import { expect, test, type APIRequestContext } from "@playwright/test";

const origin = "http://127.0.0.1:3278";
const provider = "http://127.0.0.1:3279";
const returnTo = "/games/charades?intent=after-dark";
const action = (
  api: APIRequestContext,
  name: string,
  data: Record<string, unknown> = {},
) => api.post("/api/account/" + name, { data, headers: { Origin: origin } });

test("Google option initiates real PKCE and the mocked provider callback returns to the selected game", async ({
  request,
}) => {
  const session = await request.get("/api/account/session");
  expect((await session.json()).googleConfigured).toBe(true);
  const start = await action(request, "google", { returnTo });
  expect(start.status()).toBe(200);
  const { redirectTo } = await start.json();
  const authorize = new URL(redirectTo);
  expect(authorize.origin).toBe(provider);
  expect(authorize.searchParams.get("provider")).toBe("google");
  expect(
    authorize.searchParams.get("code_challenge_method")?.toUpperCase(),
  ).toBe("S256");
  expect(authorize.searchParams.get("code_challenge")).toHaveLength(43);
  const step = await request.get(redirectTo, { maxRedirects: 0 });
  expect(step.status()).toBe(303);
  const callback = await request.get(step.headers().location, {
    maxRedirects: 0,
  });
  expect(callback.status()).toBe(303);
  expect(callback.headers().location).toBe(returnTo);
  const identity = (await (await request.get("/api/account/session")).json())
    .account;
  expect(identity.email).toBe("oauth@example.test");
  expect(identity.verified).toBe(true);
  expect(identity.adult).toBe(false);
});

test("default reset email exchanges its original PKCE recovery challenge on password submission", async ({
  request,
}) => {
  const email = "pkce-recovery@example.test";
  expect((await action(request, "forgot", { email, returnTo })).status()).toBe(
    200,
  );
  const letter = await request.get(
    provider + "/mailbox?template=default&email=" + encodeURIComponent(email),
  );
  expect(letter.status()).toBe(200);
  const { link } = await letter.json();
  const open = await request.get(link, { maxRedirects: 0 });
  expect(open.status()).toBe(303);
  expect(open.headers().location).toBe("/account/reset?game=charades");
  const updated = await action(request, "reset", {
    password: "Different-fixture-PKCE-only!",
    returnTo,
  });
  expect(updated.status()).toBe(200);
  expect((await updated.json()).account.email).toBe(email);
  expect(
    (
      await action(request, "reset", {
        password: "Different-fixture-PKCE-only!",
      })
    ).status(),
  ).toBe(400);
});

test("default signup email verifies via PKCE and stale revisits retain only the valid return game", async ({
  request,
}) => {
  const email = "pkce-signup-" + crypto.randomUUID() + "@example.test";
  const signup = await action(request, "signup", {
    email,
    password: "Fixture-signup-passphrase!",
    returnTo,
  });
  expect(signup.status()).toBe(200);
  expect((await signup.json()).account).toBeNull();
  const mail = await request.get(
    provider + "/mailbox?template=default&email=" + encodeURIComponent(email),
  );
  const { link } = await mail.json();
  const verified = await request.get(link, { maxRedirects: 0 });
  expect(verified.headers().location).toBe(returnTo);
  expect(
    (await (await request.get("/api/account/session")).json()).account,
  ).toMatchObject({ email, verified: true, adult: false });
  const oldLink = await request.get(link, { maxRedirects: 0 });
  expect(oldLink.headers().location).toBe(
    "/sign-in?notice=link-expired&game=charades",
  );
});

test("opening a token-hash confirmation on another device verifies the sender and leaves the viewer's current account intact", async ({
  request,
  playwright,
}) => {
  const email = "cross-device-" + crypto.randomUUID() + "@example.test";
  const password = "Cross-device-fixture-only!";
  const signup = await action(request, "signup", { email, password, returnTo });
  expect(signup.status()).toBe(200);
  const mail = await request.get(
    provider + "/mailbox?email=" + encodeURIComponent(email),
  );
  const { link } = await mail.json();
  const second = await playwright.request.newContext({ baseURL: origin });
  try {
    expect(
      (
        await action(second, "login", {
          email: "oauth@example.test",
          password: "Fixture-only-passphrase!",
        })
      ).status(),
    ).toBe(200);
    const verify = await second.get(link, { maxRedirects: 0 });
    expect(verify.headers().location).toBe(
      "/sign-in?notice=verified&game=charades",
    );
    expect(
      (await (await second.get("/api/account/session")).json()).account.email,
    ).toBe("oauth@example.test");
    const stale = await second.get(link, { maxRedirects: 0 });
    expect(stale.headers().location).toBe(
      "/sign-in?notice=link-expired&game=charades",
    );
    expect(
      (await (await request.get("/api/account/session")).json()).account,
    ).toBeNull();
    const login = await action(request, "login", { email, password, returnTo });
    expect((await login.json()).account).toMatchObject({
      email,
      verified: true,
      adult: false,
    });
  } finally {
    await second.dispose();
  }
});

test("a default email link opened without the originating PKCE verifier returns to sign-in in context", async ({
  request,
  playwright,
}) => {
  const email = "cross-device-pkce-" + crypto.randomUUID() + "@example.test";
  expect(
    (
      await action(request, "signup", {
        email,
        password: "Different-browser-fixture!",
        returnTo,
      })
    ).status(),
  ).toBe(200);
  const mail = await request.get(
    provider + "/mailbox?template=default&email=" + encodeURIComponent(email),
  );
  const { link } = await mail.json();
  const second = await playwright.request.newContext({ baseURL: origin });
  try {
    const clicked = await second.get(link, { maxRedirects: 0 });
    expect(clicked.headers().location).toBe(
      "/sign-in?notice=link-expired&game=charades",
    );
    expect(
      (await (await second.get("/api/account/session")).json()).account,
    ).toBeNull();
  } finally {
    await second.dispose();
  }
});
