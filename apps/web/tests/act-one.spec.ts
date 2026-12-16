import { expect, test } from "@playwright/test";
import atlas from "../public/asteria/atlas.json";
import ch01 from "../public/asteria/act1/ch01.json";
import ch04 from "../public/asteria/act1/ch04.json";
import ch05 from "../public/asteria/act1/ch05.json";
import ch06 from "../public/asteria/act1/ch06.json";

test.use({ reducedMotion: "reduce" });

const cases = [...ch01, ...ch04, ...ch05, ...ch06];
test("publishes the whole first act with aligned answers and sources", () => {
  const published = atlas.units.filter((u) => u.status === "verfügbar");
  expect(published.filter((u) => u.path.startsWith("Extra"))).toHaveLength(4);
  expect(published).toHaveLength(31);
  expect(cases.map((item) => item.id)).toEqual(published.slice(3).map((u) => u.id));
  for (const item of cases) {
    expect(item.options).toHaveLength(3);
    expect(item.feedback).toHaveLength(3);
    expect(item.feedback[item.correct]).toBeTruthy();
    expect(item.sources.length).toBeGreaterThan(0);
    for (const s of item.sources) expect(new URL(s.url).protocol).toBe("https:");
    if ("values" in item.visual && item.visual.values)
      expect(item.visual.values.length).toBe(item.visual.labels.length);
  }
});

test("plays every new destination and saves a transfer, read mark and rewards", async ({ page }) => {
  test.skip(process.env.ATHENA_EMPTY_GAME_TEST !== "1", "Use isolated game data.");
  test.setTimeout(90000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#ch01-l03");
  for (const [index, c] of cases.entries()) {
    if (index) {
      await page.locator(".caseLinks").getByText("Lernatlas").click();
      const row = page.locator(`[data-status="${c.id}"]`);
      const chapter = page.locator(".district").filter({ has: row });
      if (!(await chapter.evaluate((el) => el.hasAttribute("open"))))
        await chapter.locator("summary").click();
      await page.locator(`.ready:has([data-status="${c.id}"])`).click();
    }
    await expect(page.locator(".field article .kicker").first()).toContainText(c.id);
    await expect(page.locator(".references a")).toHaveCount(c.sources.length);
    await expect(page.locator(".compareCase")).toBeDisabled();
    if (c.id === "ch05-l02") {
      await page.getByText("Anteil am Einermaximum", { exact: true }).click();
      await expect(page.locator(".instrument output")).toContainText("80 %");
    }
    if (c.id === "ch06-x01") {
      await page.locator(".instrument input").press("End");
      await expect(page.locator(".instrument output")).toContainText("außerhalb beider Bereiche");
    }
    if (c.id === "ch04-l06") {
      await expect
        .poll(() => page.locator(".report").evaluate((img) => (img as HTMLImageElement).naturalWidth))
        .toBeGreaterThan(0);
    }
    if (c.id === "ch04-l04") {
      await page.locator(".routeSteps button").first().click();
      await expect(page.locator(".folds details").first()).toHaveAttribute("open", "");
    }
    if (c.id === "ch05-l06") {
      await page.locator(".arm select").selectOption("15");
      await page.locator(".arm input[type=range]").press("End");
      await expect(page.locator(".arm output")).toContainText("15 cm");
    }
    if (c.id === "ch04-x01") await page.getByLabel("Pfeil zum mittleren Tank").click();
    if (c.id === "ch01-l08") {
      await page.locator("#reason").fill("Testfall · Was ist noch offen?");
      await page.locator(".compareCase").click();
      await page.locator(".model input").first().check();
      await page.locator("[data-mark-case]").click();
      await page.locator("#note").fill("Vergleichbarkeit");
      await page.locator(".entry button").click();
    }
    await page.locator(".verdictChoice").nth(c.correct).click();
    await expect(page.locator(".decision [role=status]")).toContainText("Richtig");
    expect(await page.evaluate(() => document.documentElement.scrollWidth), c.id).toBeLessThanOrEqual(390);
  }
  await page.locator(".exit").click();
  await expect(page.locator(".xp-badge")).toContainText("XP");
  await expect
    .poll(
      async () => (await (await page.request.get("/api/game")).json()).state["athena.asteria.quest-xp.v1"],
    )
    .toContain("ch06-x01");
  await page.goto("/lesen");
  await page.goto("/#ch01-l08");
  await expect(page.locator("#reason")).toHaveValue("Testfall · Was ist noch offen?");
  await expect(page.locator(".model input").first()).toBeChecked();
  await expect(page.locator("[data-mark-case]")).toContainText("Gelesen");
  await expect(page.locator("#note")).toHaveValue("Vergleichbarkeit");
  expect(errors).toEqual([]);
});

test("oracle keeps a partial fight and awards full and repeat XP only once", async ({ page, request }) => {
  test.skip(process.env.ATHENA_EMPTY_GAME_TEST !== "1", "Use isolated game data.");
  test.setTimeout(75000);
  const save = async () =>
    JSON.parse((await (await request.get("/api/game")).json()).state["athena.asteria.oracle.v1"] || "{}");
  await page.goto("/#orakel");
  const act = page.locator(".oracleStage");
  await act.locator(".primary").click();
  for (let n = 0; n < 3; n++) {
    await act.locator('[onclick="oracle.choose(0,1)"]').click();
    await act.locator(".primary").click();
  }
  await expect(act).toContainText("Der Nebel kehrt zurück");
  for (let run = 1; run <= 2; run++) {
    await act.locator('[onclick="oracle.start()"]').click();
    for (let i = 0; i < 8; i++) {
      await act.locator(`[onclick="oracle.choose(${i},0)"]`).click();
      if (i === 3 && run === 1) {
        await expect.poll(async () => (await save()).choice).toBe(0);
        await page.goto("/lesen");
        await page.goto("/#orakel");
        await expect(act).toContainText("Siegel gebrochen");
      }
      await act.locator(".primary").click();
    }
    await expect.poll(async () => (await save()).wins).toBe(run);
    await expect(act).toContainText(run === 1 ? "200 XP · 80 Gold" : "50 XP · Wiederholung");
  }
});
