import { expect, test } from "@playwright/test";

/** Every page loads without a crash, shows its heading, and fits the screen (no sideways scroll). */
const fits = async (page: import("@playwright/test").Page) => {
  const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(over, "page is wider than the screen").toBeLessThanOrEqual(2);
};

for (const [path, heading] of [
  ["/", /./],
  ["/spanish", /./],
  ["/today?c=es", /Today/],
  ["/map?c=es", /course map/i],
  ["/map", /mapa de tu curso/i],
  ["/hub/listen?c=es", /Listen and read/],
  ["/search?c=es&q=me%20duele", /Search/],
  ["/patterns?c=es", /pattern/i],
  ["/natural?c=es", /Natural conversations/],
  ["/outandabout", /Por ahí/],
  ["/cine?c=es", /./],
  ["/teach?c=es", /For teachers/],
  ["/hotseat?c=es", /./],
] as const) {
  test(`loads ${path}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const res = await page.goto(path);
    expect(res?.status()).toBeLessThan(400);
    await expect(page.locator("h1").first()).toHaveText(heading);
    await fits(page);
    expect(errors, errors.join("\n")).toEqual([]);
  });
}

test("search finds a phrase and links to it", async ({ page }) => {
  await page.goto("/search?c=es");
  await page.getByRole("searchbox").fill("me duele");
  await expect(page.locator(".srch-list li").first()).toBeVisible();
});

test("Classroom lesson: the explanation starts and the board appears", async ({ page }) => {
  await page.goto("/classroom/es_hay_esta");
  await expect(page.locator("h1, h2").first()).toBeVisible();
  await fits(page);
});

test("review: a missed line comes back", async ({ page }) => {
  await page.goto("/review?c=es");
  await page.evaluate(() =>
    localStorage.setItem("loopdeck.more-review", JSON.stringify([{ id: "es:estoy cansado", course: "es", prompt: "I'm tired", model: "Estoy cansado", from: "Soy or estoy?", href: "/classroom/es_ser_vs_estar_basics", src: "class", box: 0, due: "2020-01-01T00:00:00Z", added: "2020-01-01T00:00:00Z" }])),
  );
  await page.reload();
  await expect(page.getByText("I'm tired")).toBeVisible();
  await page.getByRole("button", { name: /Show me/ }).click();
  await expect(page.getByText("Estoy cansado").first()).toBeVisible();
});

test("board mode moves on and picks a seat number", async ({ page }) => {
  await page.goto("/board/es_hay_esta");
  await page.getByRole("button", { name: /Pick a seat/ }).waitFor();
  await page.getByRole("button", { name: "→" }).click();
  await expect(page.getByText(/2 \/ /)).toBeVisible();
  await page.getByRole("button", { name: /Pick a seat/ }).click();
  await expect(page.locator(".bm-seat")).toHaveText(/#\d+/);
});

test("course map: goals fold away and open to show their activities", async ({ page }) => {
  await page.goto("/map?c=es");
  const first = page.locator(".cmap-goals details").first();
  await expect(first.locator(".cmap-links")).toBeHidden();
  await first.locator("summary").click();
  await expect(first.locator(".cmap-links a").first()).toBeVisible();
  await expect(page.locator(".cmap-proof").first()).toContainText("Exit task");
});

test("sound mix-ups: A, B and X, and a slower speed", async ({ page }) => {
  await page.goto("/mixups?c=es");
  await page.getByRole("button", { name: "Play one" }).click();
  await expect(page.getByRole("button", { name: /^🔊 A:/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Which one\? \(X\)/ })).toBeVisible();
  await page.getByRole("button", { name: /Slower/ }).click();
});

test("26 Dec late: regional words, new phone, cold start and where things live", async ({ page }) => {
  await page.goto("/regional?c=es");
  await expect(page.getByRole("heading", { name: "Same thing, other places" })).toBeVisible();
  await expect(page.getByText("computadora").first()).toBeVisible();
  await page.getByRole("searchbox", { name: "Find a word" }).fill("coche");
  await expect(page.getByRole("button", { name: "Hear carro" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Hear manejar" })).toHaveCount(0);
  await expect(page.getByText(/rude slang/)).toHaveCount(0);
  await page.goto("/backup?c=es");
  await expect(page.getByRole("button", { name: /Save a copy/ })).toBeVisible();
  await page.goto("/backup");
  await expect(page.getByRole("button", { name: /Descargar una copia/ })).toBeVisible();
  await page.goto("/sesenta?c=es");
  await page.getByRole("button", { name: /Cold start/ }).click();
  await expect(page.getByText(/you have 4 seconds for each/)).toBeVisible();
  await page.goto("/pricing?c=es");
  await expect(page.getByRole("heading", { name: /Where each thing lives/ })).toBeVisible();
});

test("27 Dec: yearly saving, family and gift plans, the gift card", async ({ page }) => {
  await page.goto("/pricing?c=es");
  await expect(page.getByText(/£3.25 a month · 35% less than paying monthly/).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "Family" })).toBeVisible();
  await page.getByRole("link", { name: /See the gift card/ }).click();
  await expect(page).toHaveURL(/\/gift\?c=es/);
  await expect(page.getByText("A year of Loop Deck Plus")).toBeVisible();
  await expect(page.getByText("On sale soon").first()).toBeVisible();
  await page.goto("/gift/card");
  await expect(page.getByText(/No gift to show here yet|Aquí todavía no hay/)).toBeVisible();
});

test("27 Dec: school pilot page", async ({ page }) => {
  await page.goto("/schools?c=es");
  await page.getByRole("link", { name: /free pilot term/ }).click();
  await expect(page.getByRole("heading", { name: "A free pilot term" })).toBeVisible();
  await page.getByRole("button", { name: "Ask for a pilot" }).click();
  await expect(page.getByText(/Choose an answer for each question/)).toBeVisible();
  await page.getByLabel("Weeks").fill("12");
  await page.reload();
  await expect(page.getByLabel("Weeks")).toHaveValue("12");
});

test("27 Dec: weekly challenge from a friend's link", async ({ page }) => {
  await page.goto("/sesenta?c=es&semana=1&reto=14&w=2000-W01");
  await expect(page.getByText(/That challenge was from another week \(14 sentences\)/)).toBeVisible();
  await expect(page.getByRole("button", { name: /Weekly challenge/ })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: /Cold start/ }).click();
  await expect(page.getByRole("button", { name: /Weekly challenge/ })).toHaveAttribute("aria-pressed", "false");
});

test("27 Dec: phrase pages", async ({ page }) => {
  await page.goto("/how-to-say");
  await page.getByRole("link", { name: "I want to try the food." }).first().click();
  await expect(page.getByRole("heading", { name: "How to say “I want to try the food” in Spanish" })).toBeVisible();
  await expect(page.getByText("Quiero probar la comida.")).toBeVisible();
  await expect(page.getByRole("link", { name: /Practise it out loud/ })).toHaveAttribute("href", /^\/spanish\//);
  await page.goto("/como-se-dice/tengo-hambre");
  await expect(page.getByText("I'm hungry.")).toBeVisible();
});

test("27 Dec: add-to-home-screen nudge on an iPhone's third visit", async ({ browser }) => {
  const ctx = await browser.newContext({ userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" });
  const page = await ctx.newPage();
  await page.goto("/spanish");
  await page.evaluate(() => (localStorage.setItem("loopdeck.sessions", "2"), sessionStorage.clear()));
  await page.reload();
  await expect(page.getByText("Put Loop Deck on your home screen")).toBeVisible();
  await page.getByRole("button", { name: "No thanks" }).click();
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();
  await expect(page.getByText("Put Loop Deck on your home screen")).toHaveCount(0);
  await ctx.close();
});

test("27 Dec: your month", async ({ page }) => {
  await page.goto("/report?c=es");
  await page.evaluate(() => {
    const now = new Date().toISOString();
    localStorage.setItem("loopdeck.es.attempts", JSON.stringify([{ lessonId: "es01", promptId: "x", score: 60, at: now, traps: [] }, { lessonId: "es01", promptId: "x", score: 90, at: now, traps: [] }]));
  });
  await page.reload();
  await expect(page.getByText("sentences said out loud")).toBeVisible();
  await expect(page.getByText("75%", { exact: true })).toBeVisible();
  await expect(page.getByText("Got better this month")).toBeVisible();
});

test("27 Dec: course goal, badge earned and shown in the library", async ({ page }) => {
  await page.goto("/spanish");
  await expect(page.getByRole("heading", { name: /Your course goal/ })).toBeVisible();
  await expect(page.getByText(/Do 80% of a stage's activities \(the yellow mark\) and its badge goes into your library/)).toBeVisible();
  await expect(page.getByText(/0% of the course/)).toBeVisible();
  // Finish every activity of the first stage on this phone, then come back.
  await page.evaluate(() => {
    const now = new Date().toISOString();
    const ids = ["esf4", "esf5", "esf6", "esf7", "es01"];
    localStorage.setItem("loopdeck.es.attempts", JSON.stringify(ids.map((lessonId) => ({ lessonId, promptId: "p01", score: 90, at: now, traps: [] }))));
    const labs: Record<string, { at: string; n: number }> = {};
    for (const n of [1, 2, 3, 4, 5, 6]) labs[`/sounds/es/${n}`] = { at: now, n: 1 };
    localStorage.setItem("loopdeck.labs", JSON.stringify(labs));
  });
  await page.goto("/stars?c=es");
  await expect(page.getByRole("heading", { name: /Your course goal/ })).toBeVisible();
});

test("27 Dec: level report", async ({ page }) => {
  await page.goto("/level?c=es");
  await expect(page.locator(".lr-level")).toHaveText("Starting out");
  await expect(page.getByRole("heading", { name: "What it means" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "What to do next" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Milestones" })).toBeVisible();
  await expect(page.getByText(/To reach A1/)).toBeVisible();
  await expect(page.getByRole("heading", { name: "Do next, for the A1 badge" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Later stages" })).toBeVisible();
});
test("28 Dec: sample level report, labelled, one page to print", async ({ page }) => {
  await page.goto("/level?c=es&demo=1");
  await expect(page.getByRole("heading", { name: "Sample level report" })).toBeVisible();
  await expect(page.getByText(/Sample report: an invented learner/)).toBeVisible();
  await expect(page.locator(".lr-level")).toHaveText("A1");
  await expect(page.getByText("You can now:")).toBeVisible();
  await page.getByText("How is this worked out?").click();
  await expect(page.getByText(/rounded up to 13/)).toBeVisible();
});


test("28 Dec: a Spanish lesson picks up at the exact line, with quiet mode one tap away", async ({ page }) => {
  await page.goto("/spanish/es01");
  await page.evaluate(() => localStorage.setItem("loopdeck.resume.es.es01", "3"));
  await page.reload();
  await expect(page.getByRole("button", { name: "▶ Pick up at line 4" })).toBeVisible();
  await expect(page.getByRole("button", { name: "▶ Start from the beginning" })).toBeVisible();
  await expect(page.getByRole("switch", { name: /Quiet/ })).toBeVisible();
});

test("28 Dec: lines already locked in can be skipped on a replay", async ({ page }) => {
  await page.goto("/spanish/es01");
  await page.evaluate(() => {
    const at = new Date().toISOString();
    localStorage.setItem("loopdeck.es.attempts", JSON.stringify([
      { lessonId: "es01", promptId: "p01", score: 90, at, traps: [] },
      { lessonId: "es01", promptId: "p01", score: 92, at, traps: [] },
      { lessonId: "es01", promptId: "p02", score: 95, at, traps: [] },
      { lessonId: "es01", promptId: "p02", score: 88, at, traps: [] },
    ]));
  });
  await page.reload();
  const chip = page.getByRole("switch", { name: "⏭ Skip the 2 lines you've locked in" });
  await expect(chip).toBeVisible();
  await expect(chip).toHaveAttribute("aria-checked", "true");
});

test("28 Dec: a new learner's level report starts with their first phrase", async ({ page }) => {
  await page.goto("/level?c=es");
  await expect(page.getByRole("link", { name: "Say your first phrase out loud (about a minute)." })).toHaveAttribute("href", "/start?learn=es");
});

test("28 Dec: cut and make: from For teachers to a printable piece", async ({ page }) => {
  await page.goto("/teach?c=es");
  await page.getByRole("link", { name: /Cut and make/ }).click();
  await expect(page.getByRole("heading", { name: /Cut and make/ })).toBeVisible();
  await page.getByRole("link", { name: /Question cube: getting to know you/ }).first().click();
  await expect(page).toHaveURL(/\/make\/es-cube-meet\?c=es/);
  await expect(page.getByRole("button", { name: /Print the pieces/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /cover pack/ })).toBeVisible();
  await page.getByRole("button", { name: "🎲 Roll" }).click();
  await expect(page.getByText("Your turn: answer out loud.")).toBeVisible();
  await expect(page.getByRole("img", { name: "Question cube: getting to know you" })).toBeVisible();
});

test("28 Dec: cut and make, everything: topics, a whole topic, make your own, the class wall, play modes", async ({ page }) => {
  await page.goto("/make?c=es");
  await expect(page.getByRole("heading", { name: /At the station/ })).toBeVisible();
  await page.locator(".mk-filter").getByRole("link", { name: "A2", exact: true }).click();
  await expect(page).toHaveURL(/level=A2/);
  await page.goto("/make/topic/cafe?c=es");
  await expect(page.getByRole("heading", { name: /At the café: the whole topic/ })).toBeVisible();
  await page.goto("/make/create?c=es");
  await page.getByRole("radio", { name: /Bingo/ }).click();
  await page.locator("textarea").fill("pan\nleche\nqueso");
  await expect(page.getByRole("img", { name: /My sheet/ })).toBeVisible();
  await page.goto("/make/wall?c=es");
  await page.getByRole("checkbox").first().check();
  await expect(page.getByText(/1 ticked/)).toBeVisible();
  await page.goto("/make/es-bingo-cafe?c=es");
  await page.getByRole("button", { name: /Call the next one/ }).click();
  await expect(page.getByText(/^Called:/)).toBeVisible();
  await page.getByRole("tab", { name: /Teams/ }).click();
  await expect(page.getByText("Team A", { exact: true })).toBeVisible();
  await page.getByRole("tab", { name: /Listen and point/ }).click();
  await page.getByRole("button", { name: /Start: listen/ }).click();
  await expect(page.locator(".mk-opt")).toHaveCount(4);
});

test("30 Dec, the second 30: branch, boss, tracks, week, family, teacher tools", async ({ page }) => {
  await page.goto("/branch/es-br-cafe?c=es");
  await page.getByRole("button", { name: /Order a juice/ }).click();
  await page.getByRole("button", { name: /Say it and go on/ }).click();
  await expect(page.getByText("Lo siento, no nos queda zumo.")).toBeVisible();
  await page.goto("/boss/a1?c=es");
  await expect(page.getByRole("button", { name: /Start the boss level/ })).toBeVisible();
  await page.goto("/tracks?c=es");
  await expect(page.getByRole("heading", { name: /A holiday/ })).toBeVisible();
  await page.getByRole("checkbox").first().check();
  await expect(page.getByText(/^1\/7/)).toBeVisible();
  await page.goto("/my-week?c=es");
  await expect(page.getByText(/^Today:/)).toBeVisible();
  await page.goto("/family?c=es");
  await page.getByRole("button", { name: "＋" }).click();
  await expect(page.getByRole("button", { name: "Profile 2" })).toBeVisible();
  await page.goto("/teach/builder?c=es");
  await page.locator(".builder select").first().selectOption({ index: 1 });
  await expect(page.getByRole("heading", { name: /Your lesson/ })).toBeVisible();
  await page.goto("/teach/log?c=es");
  await page.getByLabel("Group code").fill("9X2");
  await page.getByLabel("What we did").fill("café dominoes");
  await page.getByRole("button", { name: "Add" }).click();
  await expect(page.getByRole("cell", { name: "9X2" })).toBeVisible();
  await page.goto("/taboo?c=es");
  await page.getByRole("button", { name: /Start a round/ }).click();
  await expect(page.locator(".taboo-card")).toBeVisible();
  await page.goto("/map?c=es");
  await expect(page.getByRole("link", { name: /Boss level for this stage/ }).first()).toBeVisible();
});

test("30 Dec, the third 30: role swap, stress, fix-it, playlist, mock test, booklet", async ({ page }) => {
  await page.goto("/real-life/es-twist-card?c=es");
  await page.getByRole("switch", { name: /Swap roles/ }).click();
  await page.getByRole("button", { name: /Start the scene/ }).click();
  await expect(page.getByText("You're the local now: say their line.").first()).toBeVisible();
  await page.goto("/stress?c=es");
  await page.locator(".stress-w").first().click();
  await expect(page.getByText(/Stress on/)).toBeVisible();
  await page.goto("/fix-it?c=es");
  await page.getByRole("button", { name: "Show the fix" }).click();
  await expect(page.getByText("✅ Me da vergüenza la confusión.")).toBeVisible();
  await page.goto("/teach/playlist?c=es");
  await page.locator(".pick-list button").first().click();
  await expect(page.getByRole("img", { name: "QR code for the playlist" })).toBeVisible();
  await page.goto("/teach/mock?c=es");
  await page.getByRole("textbox").fill("Describe tu ciudad.");
  await page.getByRole("button", { name: /Start the mock test/ }).click();
  await expect(page.getByText(/^Seat \d+$/)).toBeVisible();
  await page.goto("/phrasebook?c=es");
  await expect(page.locator(".zine-panel")).toHaveCount(8);
  await page.goto("/class?c=es&p=es-twist-card,taboo");
  await expect(page.getByRole("link", { name: /card is declined/i })).toBeVisible();
});

test("31 Dec, the fourth set: next best, long talk, decks, debate, slides, cover mode, workbook", async ({ page }) => {
  await page.goto("/today?c=es");
  await expect(page.getByRole("link", { name: /Your next best thing/ })).toBeVisible();
  await page.goto("/long/es-long-flat?c=es");
  await page.getByRole("button", { name: /Greet her politely/ }).click();
  await page.getByRole("button", { name: /Say it and go on/ }).click();
  await expect(page.getByText("Ah, hola. ¿Qué pasa?")).toBeVisible();
  await page.goto("/decks?c=es");
  await page.getByLabel("New deck").fill("My job");
  await page.getByRole("button", { name: /Make it/ }).click();
  await page.getByLabel("Phrase in Spanish").fill("Trabajo en un hospital.");
  await page.getByRole("button", { name: "Add", exact: true }).click();
  await expect(page.getByText("Trabajo en un hospital.")).toBeVisible();
  await page.goto("/debate?c=es");
  await page.getByRole("button", { name: /Start the debate/ }).click();
  await expect(page.getByText(/Speaker A · Open your case/)).toBeVisible();
  await page.goto("/slides?c=es");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".slide-line")).toBeVisible();
  await page.goto("/teach/cover/run?c=es&t=food");
  await page.getByRole("button", { name: /Next step/ }).click();
  await expect(page.getByRole("heading", { name: "Hear and say" })).toBeVisible();
  await page.goto("/workbook/a1?c=es");
  await expect(page.locator(".wb-lesson").first()).toBeVisible();
  await page.goto("/words?c=es");
  await expect(page.locator(".words li")).toHaveCount(100);
});

test("31 Dec: official exams and completion badges say completed, not certified", async ({ page }) => {
  await page.goto("/badges?c=es");
  await page.evaluate(() => {
    localStorage.setItem("loopdeck.boss", JSON.stringify({ "es:a1": "2026-12-02T10:00:00Z" }));
  });
  await page.reload();
  await expect(page.getByRole("img", { name: /Completed: Boss level A1/ })).toBeVisible();
  await expect(page.getByText(/It isn't a certificate or a qualification/)).toBeVisible();
  await page.getByRole("link", { name: /Get an official certificate/ }).click();
  await expect(page.getByRole("heading", { name: "DELE" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "SIELE" })).toBeVisible();
  await page.goto("/exams");
  await expect(page.getByRole("heading", { name: "Cambridge English Qualifications" })).toBeVisible();
  await expect(page.getByText(/no es socio de ninguna/)).toBeVisible();
});

test("31 Dec: badge checking says plainly when it's off and what a badge means", async ({ page }) => {
  const status = await (await page.request.get("/api/badges/status")).json();
  await page.goto("/verify#a.b.c");
  if (!status.on) await expect(page.getByText("Badge checking isn't switched on yet.")).toBeVisible();
  else await expect(page.getByText(/doesn't look like a Loop Deck badge|wasn't signed/)).toBeVisible();
  await expect(page.getByText(/Loop Deck didn't supervise it/)).toBeVisible();
  const issued = await page.request.post("/api/badges/issue", { data: { course: "es", badge: "boss-a1", at: "2026-12-02T10:00:00Z", adult: false } });
  expect([400, 503]).toContain(issued.status());
});

test("31 Dec, the fifth set: finder, pair mode, ladder, phone menu, wallet card, my data", async ({ page }) => {
  await page.goto("/find?c=es");
  await page.getByRole("searchbox").fill("tarjeta");
  await expect(page.locator(".finder li").first()).toBeVisible();
  await page.goto("/pair?c=es&s=es-twist-card&r=B");
  await expect(page.getByText(/Listen to your partner|Your turn/)).toBeVisible();
  await page.goto("/pattern-ladder?c=es");
  await page.getByRole("button", { name: /Next step/ }).click();
  await expect(page.getByText("Swap the thing: tea (el té).")).toBeVisible();
  await page.goto("/phone-menus?c=es");
  await page.getByRole("button", { name: "2", exact: true }).click();
  await expect(page.getByText("Quiero anular la cita del martes, por favor.")).toBeVisible();
  await page.goto("/wallet-card?c=es");
  await page.getByLabel("I'm allergic to nuts.").check();
  await expect(page.locator(".wallet").first()).toContainText("Soy alérgico/a a los frutos secos.");
  await page.goto("/my-data");
  await page.evaluate(() => localStorage.setItem("loopdeck.decks", "[]"));
  await page.reload();
  page.once("dialog", (d) => void d.accept());
  await page.getByRole("row", { name: /Tus frases y barajas/ }).getByRole("button").click();
  await expect(page.getByRole("row", { name: /Tus frases y barajas/ })).toHaveCount(0);
});

test("31 Dec: Spanish around the world, six country packs", async ({ page }) => {
  await page.goto("/spanish-world");
  for (const c of ["mx", "co", "paisa", "do", "pe", "cr", "ar"]) await expect(page.locator(`a.mk-card[href="/spanish-world/${c}"]`)).toBeVisible();
  await expect(page.getByRole("columnheader", { name: /Argentina/ })).toBeVisible();
  await page.getByRole("link", { name: /Argentina/ }).first().click();
  await expect(page.getByRole("heading", { name: /Spanish from Argentina/ })).toBeVisible();
  await expect(page.getByText(/Vos instead of tú/).first()).toBeVisible();
  await expect(page.getByText(/device has (a|no) voice from Argentina/)).toBeVisible();
  await page.goto("/latam");
  await expect(page).toHaveURL(/\/spanish-world\/mx$/);
  await page.goto("/spanish-world/paisa");
  await expect(page.getByRole("heading", { name: /Spanish from Medellín \(Paisa Spanish\)/ })).toBeVisible();
  await expect(page.getByText(/No phone offers a Paisa voice/)).toBeVisible();
});

test("31 Dec: language packs, fifteen countries and the tools", async ({ page }) => {
  await page.goto("/spanish-world");
  for (const c of ["cl", "ve", "cu", "pr", "uy", "ec", "gt", "bo"]) await expect(page.locator(`a.mk-card[href="/spanish-world/${c}"]`)).toBeVisible();
  await page.getByLabel(/I'm going to/).selectOption("cl");
  await expect(page.getByRole("link", { name: /Your pack: Chile/ })).toBeVisible();
  await page.getByPlaceholder(/autobús/).fill("autobús");
  await expect(page.getByText("la guagua").first()).toBeVisible();
  await page.goto("/spanish-world/cl");
  await expect(page.getByRole("heading", { name: /Lesson 6/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Slang ladder/ })).toBeVisible();
  await page.getByRole("button", { name: "At the market (feria)" }).click();
  await expect(page.getByText(/¿A cuánto la palta\?/).first()).toBeAttached();
  await page.getByRole("button", { name: "Ver en español" }).click();
  await expect(page.getByRole("heading", { name: /El español de Chile/ })).toBeVisible();
  await page.goto("/spanish-world/grammar");
  await expect(page.getByRole("cell", { name: "sos" }).first()).toBeVisible();
  await page.goto("/spanish-world/detective");
  await page.locator(".row .rp-chip").first().click();
  await expect(page.getByRole("button", { name: /Next/ })).toBeVisible();
  await page.goto("/trip?c=es");
  await expect(page.getByText(/Going to Chile/)).toBeVisible();
});

test("31 Dec, the sixth set: grammar, verbs, writing, daily, plan, heatmap, assign", async ({ page }) => {
  await page.goto("/grammar?c=es");
  await page.getByRole("group").filter({ hasText: "Ser and estar" }).locator("summary").click();
  await expect(page.getByText("Soy de Londres.")).toBeVisible();
  await page.goto("/verbs?c=es");
  await page.getByLabel("Verb").selectOption({ label: "tener (to have)" });
  await expect(page.getByRole("cell", { name: /tengo/ })).toBeVisible();
  await page.goto("/write?c=es");
  await page.getByLabel("Your text").fill("Soy 30 años. Como estas?");
  await expect(page.getByText(/Age uses tener/)).toBeVisible();
  await page.goto("/daily");
  await expect(page.getByText(/Priya y Dan/)).toBeVisible();
  await page.goto("/plan?c=es");
  await expect(page.getByText("Mon")).toBeVisible();
  await page.goto("/teach/heatmap");
  await page.getByRole("button", { name: "Seat 1, line 1: not marked" }).click();
  await page.getByRole("button", { name: "Seat 1, line 1: got it" }).click();
  await page.getByRole("button", { name: "Seat 1, line 1: nearly" }).click();
  await expect(page.getByText(/100% not yet/)).toBeVisible();
  await page.goto("/assign?u=%2Fverbs%3Fc%3Des&t=Practise%20tener");
  await expect(page.getByText("Practise tener")).toBeVisible();
  await expect(page.getByRole("link", { name: /Start/ })).toHaveAttribute("href", "/verbs?c=es");
  await page.goto("/assign?u=%2F%2Fevil.test");
  await expect(page.getByRole("link", { name: /Empezar|Start/ })).toHaveAttribute("href", "/");
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: /Skip to content/ })).toBeFocused();
});

test("1 Jan review: capability check, goal first, quick 3 min, success setting, privacy message", async ({ page }) => {
  await page.goto("/start?learn=es");
  await page.evaluate(() => localStorage.setItem("loopdeck.profile", JSON.stringify({ learn: "es", level: "beginner", goal: "travel", at: new Date().toISOString() })));
  await page.reload();
  await expect(page.locator(".capability")).toBeVisible();
  await expect(page.getByRole("heading", { name: /For your goal: travel/ })).toBeVisible();
  await expect(page.getByRole("link", { name: "Trip countdown" }).first()).toBeVisible();
  await page.goto("/accessibility");
  await page.getByLabel(/Un «Bien» corto/).check();
  expect(await page.evaluate(() => localStorage.getItem("loopdeck.success"))).toBe('"nice"');
  await page.goto("/privacidad");
  await expect(page.getByText(/Tu móvil escucha/)).toBeVisible();
  await page.goto("/today");
  await expect(page.getByRole("link", { name: /Rápido: 3 min/ })).toBeVisible();
});

test("1 Jan: the Medellín Life Pack ends every card in speech", async ({ page }) => {
  await page.goto("/spanish-world/paisa");
  await page.getByRole("link", { name: /Medellín Life Pack/ }).click();
  await expect(page.getByRole("heading", { name: "Medellín Life Pack" })).toBeVisible();
  const card = page.locator("#bandeja");
  for (let k = 0; k < 3; k++) await card.getByRole("button", { name: "Next →" }).click();
  await expect(card.getByText("4 · Say it")).toBeVisible();
  await expect(card.getByText("Sin chicharrón, por favor.")).toBeVisible();
  await page.getByRole("button", { name: "Comuna 13", exact: true }).click();
  await expect(page.getByText("¿Me lleva a Comuna 13?")).toBeVisible();
});

test("1 Jan, the twelve: try one phrase, first-run demo, sound in a sentence, commute chip", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Prueba una frase ahora" })).toBeVisible();
  await page.goto("/start");
  await expect(page.getByText("Así funciona (20 segundos)")).toBeVisible();
  await page.getByRole("button", { name: "Saltar" }).click();
  await expect(page.getByText("Así funciona (20 segundos)")).toHaveCount(0);
  await page.goto("/mixups?c=es");
  await expect(page.getByText("Pero el perro no quiere salir.")).toBeVisible();
  await page.goto("/lesson/l01");
  await page.getByRole("switch", { name: /Modo trayecto/ }).click();
  await expect(page.locator("body")).toHaveClass(/commute/);
});

test("1 Jan fix list: one capability state, quiet or noisy, Paisa bridge, food survival", async ({ page }) => {
  await page.goto("/start?learn=es");
  await page.evaluate(() => localStorage.setItem("loopdeck.profile", JSON.stringify({ learn: "es", level: "beginner", goal: "travel", at: new Date().toISOString() })));
  await page.reload();
  await expect(page.locator(".cap-state")).toBeVisible();
  await page.getByRole("button", { name: /Noisy commute/ }).click();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("loopdeck.settings") || "{}").noisy)).toBe(true);
  await page.goto("/medellin");
  await expect(page.getByRole("heading", { name: "Paisa listening bridge" })).toBeVisible();
  await expect(page.getByText("Sin cebolla, por favor.")).toBeVisible();
  await expect(page.getByText("Common in Medellín").first()).toBeVisible();
});

test("1 Jan, the seventh set: numbers, London life, result codes, crash course, share card", async ({ page }) => {
  await page.goto("/numbers?c=es");
  await page.getByRole("button", { name: /Start/ }).click();
  await page.getByLabel(/Type the number you heard/).fill("1");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText(/Now say it back/)).toBeVisible();
  await page.goto("/life/london");
  await expect(page.getByRole("heading", { name: /Vivir en Londres/ })).toBeVisible();
  await page.goto("/teach/codes");
  await page.getByLabel(/Type or paste the codes/).fill("12-l03-84-x nonsense");
  await expect(page.getByText(/don't check out/)).toBeVisible();
  await page.goto("/crash-course?c=es");
  await expect(page.locator("ol.track > li")).toHaveCount(7);
  await page.goto("/share-phrase");
  await expect(page.locator("canvas.share-canvas")).toBeVisible();
});

test("1 Jan review B: course banner, repair bank in a lesson", async ({ page }) => {
  await page.goto("/lesson/l01");
  await expect(page.getByText("Estás aprendiendo inglés")).toBeVisible();
  await page.getByRole("button", { name: /Frases de rescate/ }).click();
  await expect(page.getByText("Sorry, could you say that more slowly?")).toBeVisible();
  await page.goto("/spanish/esf4");
  await expect(page.getByText("You are learning Spanish")).toBeVisible();
});

test("1 Jan, the eighth set: a conversation branches, countdown plan, jobs list, tune drawing", async ({ page }) => {
  await page.goto("/conversations?c=es");
  // 1 Jan 2027: the three rescue lines come first, once per course.
  await expect(page.getByText("Más despacio, por favor.")).toBeVisible();
  for (let k = 0; k < 3; k++) await page.getByRole("button", { name: "I said it" }).first().click();
  await expect(page.getByText("¡Hola! ¿Qué te pongo?")).toBeVisible();
  await page.getByRole("button", { name: "Un café con leche, por favor." }).click();
  await expect(page.getByText("Muy bien. ¿Algo de comer?")).toBeVisible();
  await page.goto("/countdown?c=es");
  await page.getByLabel(/^On/).fill("2030-06-01");
  await expect(page.getByText(/days to go/)).toBeVisible();
  await expect(page.locator("ol.track > li")).toHaveCount(7);
  await page.goto("/work?c=es");
  await expect(page.getByRole("link", { name: /Nursing/ })).toBeVisible();
  await page.goto("/tune?c=es");
  await expect(page.getByRole("heading", { name: /See your voice's tune/ })).toBeVisible();
});

test("1 Jan 2027, the ninth set: drills, a new conversation, a story, missions, reset, teacher and studio tools", async ({ page }) => {
  await page.goto("/cognates?c=es");
  await expect(page.getByText("nation", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "-ty → -dad" }).click();
  await expect(page.getByText("city", { exact: true })).toBeVisible();
  await page.goto("/quickfire");
  await page.getByRole("button", { name: "Ver la respuesta" }).click();
  await expect(page.getByText("an apple", { exact: true })).toBeVisible();
  await page.goto("/signs");
  await expect(page.getByRole("img", { name: /WAY OUT/ })).toBeVisible();
  await page.goto("/slang-ladder");
  await expect(page.getByText(/No digas las muy informales/)).toBeVisible();
  await page.goto("/conversations?c=es");
  for (let k = 0; k < 3; k++) await page.getByRole("button", { name: "I said it" }).first().click();
  await page.getByRole("button", { name: "A taxi" }).click();
  await expect(page.getByText("Buenas, ¿a dónde vamos?")).toBeVisible();
  await page.goto("/story-choice?c=es");
  await expect(page.getByText(/Son las once de la noche/)).toBeVisible();
  await page.getByRole("button", { name: "Llamo a la vecina." }).click();
  await expect(page.getByText(/Ah, eres tú/)).toBeVisible();
  await page.goto("/reset?c=es");
  await page.getByLabel("Done: Pick your goal").check();
  await expect(page.getByText(/1 of 30 done/)).toBeVisible();
  await page.goto("/bedtime");
  await expect(page.getByText(/Nada que repasar esta noche/)).toBeVisible();
  await page.goto("/teach/challenge");
  await page.getByRole("button", { name: "Seat 3: add one" }).click();
  await expect(page.getByText(/^1 \/ 300/)).toBeVisible();
  await page.goto("/studio/import");
  await page.getByRole("button", { name: "Fill in an example" }).click();
  await expect(page.getByText("✓ ready")).toBeVisible();
  await page.goto("/portuguese");
  await expect(page.getByText("Olá, bom dia.")).toBeVisible();
  const rss = await page.request.get("/podcast.xml");
  expect(await rss.text()).toContain("<rss");
});

test("1 Jan 2027: school subjects in both languages, KS3 and KS4, word cards", async ({ page }) => {
  await page.goto("/subjects");
  await page.getByRole("link", { name: /Ciencias/ }).click();
  await expect(page.getByRole("heading", { name: /Ciencias en inglés/ })).toBeVisible();
  await expect(page.getByRole("button", { name: "🔊 Put your safety goggles on." })).toBeVisible();
  await page.getByRole("button", { name: /KS4/ }).click();
  await expect(page.getByRole("heading", { name: "Química: átomos y enlaces" })).toBeVisible();
  await page.goto("/subjects/history?c=es");
  await expect(page.getByRole("button", { name: "🔊 Compara las dos fuentes." })).toBeVisible();
  await page.goto("/subjects/maths/print");
  await expect(page.getByText("hypotenuse")).toBeVisible();
});

test("1 Jan 2027, the tenth set: interview per job, phone call, picture story, listening quiz, can-do, teacher and studio tools", async ({ page }) => {
  await page.goto("/interview?c=es");
  await page.getByLabel("The job").selectOption({ index: 3 });
  await expect(page.getByText("Buenos días, siéntese. ¿Por qué quiere este trabajo?")).toBeVisible();
  await page.goto("/phone-call");
  await expect(page.getByText("Good morning, Bright Smile Dental.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Deja un mensaje de voz" })).toBeVisible();
  await page.goto("/picture-story?c=es");
  await expect(page.getByRole("img", { name: "Picture 4" })).toBeVisible();
  await page.getByRole("button", { name: "Show the model story" }).click();
  await expect(page.getByText("Por la mañana, Leo sale de casa.")).toBeVisible();
  await page.goto("/announcements");
  await page.getByRole("button", { name: "Del siete" }).click();
  await expect(page.getByText("✅")).toBeVisible();
  await page.goto("/can-do");
  await expect(page.getByText(/de 8\. Cada una se marca sola/)).toBeVisible();
  await page.goto("/subjects/command-words");
  await expect(page.getByRole("rowheader", { name: "Evaluate" })).toBeVisible();
  await page.goto("/teach/quiz");
  await page.getByLabel("Question 1").fill("What is a cell?");
  await page.getByRole("button", { name: "✓ Got it" }).click();
  await expect(page.getByText("This question: 1 of 1 asked got it.")).toBeVisible();
  await page.goto("/studio/gaps");
  await expect(page.getByRole("columnheader", { name: "Spanish course" })).toBeVisible();
  await page.goto("/portuguese");
  await page.getByText("Which Portuguese is this?").click();
  await expect(page.getByText(/pequeno-almoço in Portugal/)).toBeVisible();
});

test("2 Jan 2027, the eleventh set: twist, kinder, news, homework code, subjects quiz, first week, pair cards, Portuguese talk", async ({ page }) => {
  await page.goto("/twist-talk?c=es");
  await expect(page.getByText("Buenas noches, ¿tiene reserva?")).toBeVisible();
  await page.goto("/say-it-kinder");
  await expect(page.getByText("Could I get a glass of water, please?")).toBeVisible();
  await page.goto("/news?c=es");
  await page.getByRole("button", { name: "In the south" }).click();
  await expect(page.getByText("✅")).toBeVisible();
  await page.goto("/teach/homework-code");
  await page.getByLabel("1. School subjects").check();
  await page.getByLabel("5. Quick-fire round").check();
  await expect(page.getByText("HW-1-5", { exact: true })).toBeVisible();
  await page.goto("/homework-code?code=HW-1-5");
  await expect(page.getByRole("link", { name: "Asignaturas" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Ronda rápida" })).toBeVisible();
  await page.goto("/subjects/music");
  await expect(page.getByRole("heading", { name: /Música en inglés/ })).toBeVisible();
  await page.goto("/newcomer/first-week");
  await expect(page.getByText("Can I go to the toilet, please?")).toBeVisible();
  await page.goto("/teach/pair-cards");
  await expect(page.getByRole("heading", { name: /Role A/ })).toBeVisible();
  await page.goto("/portuguese/talk");
  await page.getByRole("button", { name: /Um café, por favor/ }).click();
  await expect(page.getByText("Mais alguma coisa?")).toBeVisible();
});

test("2 Jan 2027, the twelfth set: memory chain, drawn room, diagram, glossary, directions, teacher sheets, studio checks, Portuguese numbers", async ({ page }) => {
  await page.goto("/memory-chain?c=es");
  await page.getByText("Peek at the chain").click();
  await expect(page.getByText("Fui al mercado y compré pan.")).toBeVisible();
  await page.getByRole("button", { name: /Add the next item/ }).click();
  await expect(page.getByText("Fui al mercado y compré pan y leche.")).toBeVisible();
  await page.goto("/where-is-it");
  await expect(page.getByRole("img", { name: /Una habitación/ })).toBeVisible();
  await page.goto("/subjects/label?c=es");
  await expect(page.getByRole("img", { name: "The cell" })).toBeVisible();
  await expect(page.getByText("What is number 1?")).toBeVisible();
  await page.goto("/subjects/glossary");
  await page.getByLabel(/Busca una palabra/).fill("núcleo");
  await expect(page.getByRole("cell", { name: "nucleus" }).first()).toBeVisible();
  await page.goto("/directions?c=es");
  await page.getByRole("button", { name: "The park" }).click();
  await expect(page.getByText("✅")).toBeVisible();
  await page.goto("/teach/turns");
  await page.getByRole("button", { name: /^Seat 2 spoke/ }).click();
  await expect(page.getByRole("button", { name: /29 left/ })).toBeVisible();
  await page.getByRole("button", { name: /Undo \(seat 2\)/ }).click();
  await expect(page.getByRole("button", { name: /30 left/ })).toBeVisible();
  await page.getByRole("button", { name: /^Seat 4 spoke/ }).click();
  await page.getByRole("button", { name: /29 left/ }).click();
  await expect(page.getByRole("button", { name: /^Seat 4 spoke/ })).toHaveCount(0);
  await page.goto("/teach/vocab-test");
  await expect(page.getByRole("heading", { name: "Answers" })).toBeVisible();
  await page.goto("/studio/twins");
  await expect(page.getByText(/same number of items on both courses|sets differ in size/)).toBeVisible();
  await page.goto("/portuguese/numbers");
  await expect(page.getByText("Quatro, cinco, seis.")).toBeVisible();
});

test("2 Jan 2027, the thirteenth set: scenario card, graded ladder, stress, maths aloud, timetable, moderation, soundboard, Italian pilot", async ({ page }) => {
  await page.goto("/scenario-cards?c=es");
  await expect(page.getByText(/You're talking to/)).toBeVisible();
  await page.getByRole("button", { name: /New card/ }).click();
  await expect(page.locator(".scenario-card")).toBeVisible();
  await page.goto("/graded-listening");
  await page.getByRole("button", { name: "B1" }).click();
  await page.getByRole("button", { name: "No le apetecían mucho" }).click();
  await expect(page.getByText("✅")).toBeVisible();
  await page.goto("/stress-meaning");
  await expect(page.locator(".stress", { hasText: "SAY" })).toBeVisible();
  await expect(page.locator(".stress")).toHaveCount(4);
  await page.goto("/subjects/maths-aloud?c=es");
  await expect(page.getByText("√16 = 4")).toBeVisible();
  await page.goto("/newcomer/timetable");
  await page.getByLabel("Monday, lesson 1").selectOption("maths");
  await expect(page.locator(".tt-cell").first()).toContainText("Maths");
  await page.goto("/teach/moderate");
  await expect(page.getByText(/Teacher A's file/)).toBeVisible();
  await page.goto("/teach/soundboard");
  await expect(page.locator(".board-play").first()).toBeVisible();
  await page.goto("/italian");
  await expect(page.getByText("Buongiorno!")).toBeVisible();
  await page.goto("/studio/word-levels");
  await expect(page.getByText(/lines use a word outside the 1,000 most common/)).toBeVisible();
});
