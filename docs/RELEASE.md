# What "done" means for a release

A change ships when every automatic gate below is green. Before a release that touches the microphone, voices, storage
or printing, someone also runs the matching rows of the real-device checklist (`docs/DEVICE_QA.md`) on an iPhone (Safari),
an Android phone (Chrome) and a computer (Chrome).

## Automatic (CI on every push; main moves only when green)

- Types (`tsc`), unit tests (`vitest`) and the dependency audit.
- Browser checks (`playwright`): every page loads on a computer and a phone width, the accessibility scan, and the learner
  journeys.
- Print rules: no unscoped "hide everything" print rule (`tests/print-rules.test.ts`).
- Lesson ids: `docs/MODULE-IDS.md` matches the code (`npx tsx scripts/gen-ids.ts`).

## By hand, on real devices (the test browser has no microphone and no sound)

| Area | Done when |
|---|---|
| Mic permission | Allow: it listens. Deny: a plain message and a way on (say it, then mark yourself). |
| Speech recognition | A full lesson scores on each device; a long silence ends the turn without freezing; "again", "slower", "skip" work. |
| Quiet mode | 🤫 on: no mic prompt at all; each line asks you to mark yourself (Nailed it / Almost / Again); the choice is remembered. |
| Voices | A Spain Spanish voice and a British English voice are offered; with none installed, the page says so and still plays. |
| Storage | Private mode: lessons still work for the visit. Backup out and back in on another browser keeps scores and badges. |
| Print / PDF | Level report: "Print summary" is one A4 page; "Print everything" opens every stage. Light boxes, readable text. |
| Payments | Still OFF (`PAID_SERVICES`): no checkout reachable. |
