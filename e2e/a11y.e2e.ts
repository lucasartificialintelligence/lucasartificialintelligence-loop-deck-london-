import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/** Accessibility (26 Dec, #42): no serious or critical problems on the main pages. */
for (const path of ["/stress?c=es","/swap","/fix-it?c=es","/retell","/spell?c=es","/messages","/why?c=es","/why","/phrasebook?c=es","/diary","/club?c=es","/work/hospitality","/work/reception?c=es","/teach/homework?c=es","/teach/playlist","/teach/letter?c=es","/teach/mock","/class?c=es&p=es-twist-card,taboo","/latam","/studio/quality","/make/en-bingo-tech", "/branch?c=es","/branch/es-br-cafe?c=es","/boss?c=es","/boss/a1?c=es","/culture","/series?c=es","/chants","/taboo?c=es","/slips?c=es","/tracks?c=es","/my-week","/family?c=es","/together","/voices?c=es","/research?c=es","/trial","/teach/pack?c=es","/teach/rubric","/teach/builder?c=es","/teach/log","/teach/exchange","/zh","/pl","/ar","/make/es-cube-sport?c=es", "/", "/spanish", "/classroom/es_hay_esta", "/cine/es_cine_001_perdido?c=es", "/cuentos/pip_y_la_pelota?c=es", "/escenas?c=es", "/stars?c=es", "/listen?c=es", "/today?c=es", "/map?c=es", "/hub/speak?c=es", "/search?c=es", "/review?c=es", "/natural?c=es", "/mixups?c=es", "/teach?c=es", "/placement", "/outandabout", "/regional?c=es", "/regional", "/backup?c=es", "/backup", "/sesenta?c=es", "/pricing?c=es", "/gift", "/gift?c=es", "/schools/pilot", "/schools/pilot?c=es", "/how-to-say", "/como-se-dice", "/how-to-say/i-want-to-try-the-food", "/como-se-dice/tengo-hambre", "/report", "/report?c=es", "/level", "/level?c=es", "/make", "/make?c=es", "/make/es-cube-meet", "/make/en-sort-make-do", "/make/create?c=es", "/make/wall", "/make/topic/cafe?c=es", "/make/es-board-everyday", "/make/en-faces-guess", "/make/es-grid-menu", "/real-life?c=es", "/real-life/en-twist-card", "/day?c=es", "/gym", "/gym/sprint?c=es", "/gym/noise", "/my-phrases?c=es", "/comeback", "/events?c=es", "/certificate", "/teach/term?c=es", "/teach/cover", "/teach/cpd?c=es", "/whiteboard", "/say?k=0&c=es", "/offline", "/accessibility?c=es", "/pt", "/tour?c=es", "/studio/phrases", "/level?c=es&demo=1", "/level?demo=1"]) {
  test(`a11y ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.locator("h1").first().waitFor();
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    const bad = r.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`), "accessibility problems").toEqual([]);
  });
}
