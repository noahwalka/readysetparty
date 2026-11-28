import { expect, test, type Page } from "@playwright/test";
import { publicPacks } from "../src/content/ratings/catalog";
import { games } from "../src/lib/registry";

type RatedCard = { id: string; text: string; rating: string; gameId: string };

async function startTier(page:Page,slug:string, tier:"PG"|"PG-13", setup=false){
  await page.goto("/games/"+slug);
  await page.locator("button[data-rating='"+tier+"']").click();
  const responsePromise=page.waitForResponse(response => {
    const url = new URL(response.url());
    return url.pathname === "/api/decks/"+slug && url.searchParams.get("rating")===tier;
  });
  await page.getByRole("button",{name:"Start game",exact:true}).click();
  const response=await responsePromise;
  expect(response.status()).toBe(200);
  const {cards}=await response.json() as {cards:RatedCard[]};
  const game = games.find((entry) => entry.slug === slug);
  if (!game) throw new Error("Unregistered test game: " + slug);
  const published = publicPacks[game.pack][slug][tier];
  expect(cards).toHaveLength(published.length);
  expect(new Map(cards.map(card => [card.id, card.text]))).toEqual(
    new Map(published.map(card => [card.id, card.text])),
  );
  expect(new Set(cards.map(card => card.text)).size).toBeGreaterThanOrEqual(2);
  expect(cards.every(card => card.gameId===slug && card.rating===tier)).toBe(true);
  if(setup) await page.getByRole("button",{name:"Start playing",exact:true}).click();
  return cards;
}

for(const slug of ["name-five","categories"]){
  test(slug+" serves and advances cards from the selected word-game rating",async({page})=>{
    const cards=await startTier(page,slug,"PG-13",slug==="categories");
    const words=new Set(cards.map(card=>card.text));
    const first=await page.locator(".live-game .prompt").innerText();
    expect(words.has(first)).toBe(true);
    await page.getByRole("button",{name:slug==="categories"?"Skip category":"Skip card",exact:true}).click();
    const second=await page.locator(".live-game .prompt").innerText();
    expect(words.has(second)).toBe(true);
    expect(first).not.toBe(second);
  });
}

test("two truths changes its private cue without clearing statements or exposing it to voters",async({page})=>{
  const cards=await startTier(page,"two-truths-and-a-lie","PG",true);
  const btn=(name:string)=>page.getByRole("button",{name,exact:true});
  const cue=page.locator("p").filter({has:page.getByText("Optional writing cue:",{exact:true})});
  await expect(cue).toHaveCount(0);
  await btn("Reveal").click();
  const lookup = new Set(cards.map(c=>"Optional writing cue: "+c.text));
  const first=await cue.innerText();
  expect(lookup.has(first)).toBe(true);
  const data=["I made a paper lantern","I won a cheese race","I keep a sketchbook"];
  for(let i=0;i<3;i++) await page.getByRole("textbox").nth(i).fill(data[i]);
  await page.getByRole("radio").nth(1).check();
  await btn("Try another cue").click();
  const second=await cue.innerText();
  expect(lookup.has(second)).toBe(true); expect(second).not.toBe(first);
  await expect(page.getByRole("textbox").first()).toHaveValue(data[0]);
  await expect(page.getByRole("radio").nth(1)).toBeChecked();
  await btn("Hide and pass").click();
  await expect(cue).toHaveCount(0);
  await btn("Reveal").click();
  await expect(page.getByRole("listitem")).toHaveText(data);
  await expect(cue).toHaveCount(0);
});

test("missions and anonymous writing both draw from the selected private deck",async({page})=>{
  for(const slug of ["secret-missions","who-wrote-it"]){
    const cards=await startTier(page,slug,"PG-13",true);
    const panel=page.locator(".private-game .play-panel");
    await panel.getByRole("button",{name:"Reveal",exact:true}).click();
    const first=await panel.getByRole("heading").innerText();
    const texts=new Set(cards.map(c=>c.text));
    expect(texts.has(first)).toBe(true);
    if(slug==="secret-missions"){
      await panel.getByRole("button",{name:"Draw another mission"}).click();
      const second=await panel.getByRole("heading").innerText();
      expect(texts.has(second)).toBe(true);
      expect(second).not.toBe(first);
    }else{
      await panel.getByRole("textbox").fill("A folded paper map");
    }
    await panel.getByRole("button",{name:"Hide and pass"}).click();
    await expect(panel.getByText(first,{exact:true})).toHaveCount(0);
    await expect(panel.getByText("A folded paper map",{exact:true})).toHaveCount(0);
  }
});

test("using the last private writing cue keeps the current player's draft",async({page})=>{
  // Shorten a real public response to exercise the deck boundary without 99 UI transitions.
  await page.route("**/api/decks/two-truths-and-a-lie?rating=G",async route=>{
    const response=await route.fetch();
    if(response.status()!==200)throw new Error("Public writing deck unavailable");
    const payload=await response.json();
    expect(payload.cards.length).toBeGreaterThan(2);
    await route.fulfill({response,json:{...payload,cards:payload.cards.slice(0,2)}});
  });
  await page.goto("/games/two-truths-and-a-lie");
  const btn=(name:string)=>page.getByRole("button",{name,exact:true});
  await btn("Start game").click();
  await btn("Start playing").click();
  await btn("Reveal").click();
  const panel=page.locator(".private-game .play-panel");
  await panel.getByRole("textbox").first().fill("I remember the library cat");
  await btn("Try another cue").click();
  await expect(panel.getByText("Final cue in this deck. You can also use your own topic.")).toBeVisible();
  await expect(btn("Try another cue")).toHaveCount(0);
  await expect(panel.getByRole("textbox").first()).toHaveValue("I remember the library cat");
});
