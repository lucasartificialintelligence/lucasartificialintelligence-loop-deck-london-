# Loop Deck · London English

Spanish → London English, audio-first. Earphones in, phone in a pocket: the Guide asks in Spanish, a chime opens the mic,
you answer out loud, the phone scores it and says one thing back. No notes, no reading.

## What's in this first version

- **Lesson player** (`components/Player.tsx`): plays a lesson's timeline. Lock-screen and earphone controls (Media
  Session). Thinking time short / normal / long. Speed 0.85× / 1× / 1.15×. Background beds: studio, café, Tube platform
  (made from filtered noise, no recordings). Text hidden by default; one switch shows it.
- **Three voices**: the Guide, Ana (Student A, confident) and Diego (Student B, makes the classic Spanish-speaker
  mistakes and is corrected). Each line plays its recorded stem when there is one, and the device's own voice when there
  isn't (British English for the English voices; your chosen Spanish for the Guide).
- **Five kinds of segment** (`lib/types.ts`): `say`, `prompt` (Spanish → your answer → model answer, accepting the clear
  British and the London street form), `rhythm` (speak on the beat), `xray` (fast → slow, how the words fuse → fast),
  `recall` (filled from your recall queue).
- **Pronunciation check on the phone** (`lib/score.ts`, `lib/listen.ts`): words (accuracy and completeness, near misses
  part-credited), flow (pace and pauses), rhythm (your loudness shape against the recorded model, when there is one), a
  London Flow Bonus for the street form, and rule checks for Spanish-speaker habits the transcript can show ("I have 25
  years", "espeak", a missing -s). Rings, coloured words, "Mi versión" next to "Londres", raw data on request. This is
  not a phoneme analysis, and the screen says so.
- **Spaced recall without flashcards** (`lib/recall.ts`): phrases scored under 75 come back inside later lessons after
  1, 3 and 7 days.
- **60-second drill** on the weakest sounds at the end of a lesson.
- **Share card** at 85%+ (an image to share to WhatsApp or Stories).
- **Time capsule** (`/capsule`): Day 1 against today, both recordings kept on the phone only.
- **Your Spanish**: neutral Latin American, Rioplatense (vos), Colombia/Andes, Caribbean, Spain.
- **Offline** (`public/sw.js`): pages, lessons and recorded lines cached after the first play.
- **Studio** (`/studio`, behind `STUDIO_PIN`): every line of a lesson listed by voice; record each one in the browser;
  edit the script; save or publish.
- **Course**: 12 modules outlined (`content/curriculum.ts`), street simulations at 4, 8 and 12; Lesson 1 written in full
  (`content/lesson-01.ts`).
- **Database** (`supabase/schema.sql`): lessons, stems (and the `stems` storage bucket), and opt-in attempts (numbers
  only, never audio or names).

## Added from the roadmap

- **Branching street simulations**: a `street` segment (a Londoner speaks, you answer in your own words; a good answer
  moves the scene on, a weak one gets a London clarification and another go). Lesson 4, the café rush, uses it.
- **Lessons 2, 3 and 4** written in full (`content/lesson-02.ts` to `lesson-04.ts`).
- **Self-grade** (Lo clavé / Casi / Otra vez) where the browser can't recognise speech; "Otra vez" goes to recall.
- **Pitch curve** on the score card: your rise and fall against the recorded London model.
- **Video share clip** at 85%+: the London model then your take, with a moving waveform, as a vertical video.
- **Studio insights** (`/studio/insights`): the hardest lines, from shared scores.
- **AI drafting in the studio** (needs `ANTHROPIC_API_KEY`): drafts a module's lesson into the editor; never publishes.

## Added from the second round of reviews

- **Lessons 5–8** in full: It's worth it (flatsharing), Have you ever…? (Camden), Could you / Would you mind…? (the
  letting agent, with the polite fall-rise), and the Tube-delay street simulation at King's Cross, over the platform bed.
- **Hands-free on phones**: one mic stream and one audio context for the whole lesson (iOS stops dropping to the earpiece
  or losing Bluetooth after the first answer), the bed ducks while you speak, "otra vez" / "again" or silence replays the
  prompt once without counting against you, earphone double-tap = I'm ready, triple-tap = this segment again.
- **Beat-grid rhythm** (`lib/rhythm.ts`): the stressed syllables are timed against the clicks (±120 ms), with "you rushed
  'call'" / "came in late" feedback. Works on every drill, recorded or not.
- **Four pronunciation pillars** on the score card (sound, London glue, rhythm, tune), with the end-of-line tune
  (fall / rise / fall-rise) heard and coached where a line asks for one. Estimates on the phone, labelled as such.
- **Grow the sentence** (`grow` on a prompt), **recall twists** (a sibling sentence comes back, not the same one), and
  **decode** segments ("what did the Londoner just say?"). `lib/sentence-builder.ts` builds grow steps, tense contrasts
  and habit-trap gauntlets from small tables.
- **Placement check** (six spoken prompts → start at module 1, 5 or 9), **street tests 1 and 2**, and the **readiness
  radar** in Mi progreso (understanding the street, rhythm and flow, Spanish-habit control, reacting in the street).
- **Seven labs** (Track C): habit traps, what did you just hear?, street-noise survival, the five times, schwa, the
  London t, th. **Track B** outlined (modules 13–24), with module 13 (because / so / but) written. All on `/practice`.
- **Studio**: voice tabs (record only Ana's lines, say), a live level meter that flashes on clipping, every take trimmed
  and levelled (now to about −16 LUFS) as a 24 kHz WAV before upload, and continuous mode (space bar = next unrecorded line).
- **Backup file** in Mi progreso: scores, recall and the Day 1 recording in one `.loopdeck` file to open on a new phone.
- **London Mate** (`/mate`): free conversation with an AI Londoner in four scenes, with a Spanish tip per answer. Only the
  text heard is sent, after the learner agrees; nothing stored. Off until `ANTHROPIC_API_KEY` and `MATE_ON=1` are set.

## Added from the third round of reviews

- **The whole core course**: modules 9–12 written (British understatement at work, "what I mean is…" in a job interview,
  telling a story after the match, and the Brixton night-out simulation), and street test 3.
- **Michel Thomas scaffolding**: freeze, say "no sé" or "what does that mean?" and the Guide whispers what was asked
  and the first words to start with; "más despacio" replays slowly; short good answers in street scenes get a nudge to
  stretch them ("añade «because I'm knackered»"). Stallers ("let me think", "hold on, how do you say…", "the thing is")
  are set aside before scoring, never counted as mistakes. London Mate does the same, plus comprehension check-ins.
- **Ear engine**: the peel-back loop (raw street hit → anchor hunt → fused pieces → again faster over noise), spot-the-trap
  contrast pairs (cold/gold, live/leave, can/can't), what-they-said-vs-what-they-meant segments, and synthesised scene
  sounds (espresso, Tube doors, rain, pub, shop bell).
- **Eight new labs**: five-minute ear labs in five stages (glottal cuts, wanna/gonna/hafta, h, dark l and sliding vowels,
  street contractions), spot the trap, buying time out loud, and the cultural decoder. **Three London Life packs**:
  arrival and getting around, housing and flatmates, work, gigs and socialising.
- **Smart coach on the phone**: "why did I miss that?" (fast speech, Spanish habit, rhythm, words), a warm-up of earlier
  phrases with the learner's weakest sound, a physical reset cue before that sound, one thing to listen for today at
  the end, and a thinking pause that adapts to how long the learner really takes.
- **Studio**: grouping by voice, a re-record queue (auto-flagged when a take clips or is too quiet, or flagged by ear),
  and a warning before publishing with flagged lines.
- **Sharing and feedback**: a "Day 1 vs today" video from Mi progreso; "where did you get lost?" at the end of each
  lesson (sent only with score sharing on) shown in `/studio/insights`. Needs the `lost` table: run `supabase/schema.sql`
  again.

## Added from the fourth round of reviews

- **Mis resultados** (`/results`, `lib/results.ts`): a six-slide deck to swipe (snapshot, four meters, distance to
  passing each module at 75%, distance to the learner's own goal, what to do next, this week's audio plan), a 4-week
  and 3-month trend, and **"Escuchar mis resultados"**: the Guide speaks the whole picture, nothing to read, and ends
  with a drill on the weakest sound. The goal (an entrance test, an interview, a level) and its pass mark are the
  learner's; the readiness against it is labelled everywhere as Loop Deck's estimate, not an official result.
- **The coach's face** (`components/CoachFace.tsx`): drawn, on the phone, free and offline. The mouth moves with the
  device voice word by word (in a talking rhythm for recordings), the ring pulses while listening, and before a tricky
  sound it shows where the sound lives (th, dark l, the London t, h). On in the spoken results; a setting in lessons.
- **Weekly and monthly tests** (`/test/week`, `/test/month`, `lib/periodic.ts`): built from the learner's own lessons
  and recall, spoken and ear-first, with the change against the last one.
- **Tap mode** (`/tap`, `lib/tap.ts`): ten screen-on activities for when speaking isn't possible: ear picks, chunk
  order, spot the Spanish habit. Saved into progress; speaking stays the core.
- **Eavesdrop and step in**: Ana and Diego talk, it stops at the key moment, and the learner takes over.
- Not built: photorealistic AI video faces (paid streaming services, per minute; on hold with payments).

## Added from the fifth round of reviews

- **One path on the front door**: a big Continue button (the module you're on), three-minute rescues under it, the
  twelve modules folded away. **Pocket mode** in every lesson: the whole screen is one control (tap: pause; swipe
  right: I'm ready / next; left: again; down: leave).
- **Smart spacing** (`lib/recall.ts`): stability and difficulty per phrase, FSRS-style. A nailed phrase rests for a
  week; a missed one comes back a few minutes later in the same session and again tomorrow.
- **Listening to the sound, not just the transcript** (`lib/acoustic.ts`): a vowel before the s of "speak" and a
  missing final -s are heard in the signal even when speech recognition tidies them away. Flags only, never scores.
- **Shadow mode**: when recognition fails twice running (a noisy Tube), the lesson switches to say it → hear the model
  → tap how it went, so the loop never freezes. Also a setting.
- **Coach face v2**: mouth shapes from the words being spoken (th, f/v, round, wide, closed), nods when you start,
  tilts while you think, smiles when you nail it, the London pitch curve as a halo, tap on an x-ray for 0.75×. In the
  spoken results, each line brings its slide under the face. Soundscape volume slider.
- **Shadow and groove** drills (listen with the pulse, speak along at 0.85×, solo on the beat) and the groove lab.
- **The Ana and Diego story**: every module is an episode, with what happened before and what's next.
- **Rescate rápido**: four three-minute packs (GP or pharmacy, flat viewing, trial shift, rounds at the pub).
- **First day vs today** for every Lesson 1 phrase: the coach plays both and says what changed; share as a video.
- **Results**: three buckets (pronunciation and rhythm, memory and recall, grammar and sentences) and three targets for
  the next session; print or save as PDF. **/tutor**: open learners' backup files for a deck each and a group summary,
  in the browser, nothing uploaded, learners numbered.
- **Calibration**: every threshold and weight in `lib/calibration.ts`; `/studio/calibrate` suggests new ones from
  learners you label. Takes levelled to about −16 LUFS. The studio tracks Block 1 (lessons 1–4 and the cuts lab).
  After each street simulation, a free version of the scene with London Mate.
- Run `supabase/schema.sql` again (adds the attempts `kind` column).
- Not built: photorealistic avatars and neural viseme models (paid services or large downloads).

## Added from the 300-point list (six batches)

1. **Scoring and memory**: contractions, London forms, prices, times and UK spellings normalised before scoring; five recognition alternatives; a noise floor; one mic stream per lesson; FSRS-style spacing (a phrase graduates at 60+ days and 80%+ on two different days); backchaining, a struggle breaker, a mid-lesson review and a fatigue check.
2. **The player**: text off / key words / full; rapid feedback; separate voice and effects volume; haptics; session length; sunlight and readable modes; resume per lesson; a transport bar and keyboard shortcuts; "Save for the Underground"; colour-blind marks; "why did I lose points?"; a sound check page.
3. **Offline, security, privacy and CI**: a send-later outbox, byte-range audio offline, a PIN brute-force brake, a 1.5 s database fallback, CSP and security headers, `/api/health`, error codes and "report a problem", passphrase-encrypted backups, a PIN lock, a new random ID, delete everything, and GitHub CI (real `tsc`, vitest, `npm audit`).
4. **Studio**: teleprompter with 3-2-1, ghost reference, A/B takes, R and Enter shortcuts, 80 ms / 120 ms pads with fades, low-level and room-tone warnings, a loudness report, live validation, a runtime estimate, a duplicate finder, a pre-publish gate for x-ray and rhythm lines, phone preview (`/preview/[id]`), compare with published, version history and rollback, orphan clean-up, ZIP and JSON export, Diego variants with AI, guest links for voice actors, and impact-sorted insights with habit heatmaps.
5. **Content**: 15 new labs, six boss battles, three new London Life packs with cultural notes, an emergency rescue, a two-minute welcome, four new habits (false friends, silent letters, b/v, weak forms), voicemails in the weekly and monthly tests, and a minimal pair inside eight core lessons.
6. **Growth and coaching**: WhatsApp challenges (`/reto`), country pages (`/para/[pais]`), an embeddable ear quiz (`/embed/oido`), phrase requests, a six-axis accent profile, stamps, counters, the best phrase and change since day one, goal presets and a trip countdown, one cue a day on the home page, London Mate street polish, articulation tips, "Mis frases", and a 5 / 15 / 30-minute playlist.

After deploying: rerun `supabase/schema.sql` (new tables `errors`, `reports`, `lesson_versions` and `phrase_requests`, plus indexes and the retention function), then run `supabase/checks.sql`. Every row should say "ok".

## Added in December 2026

- **The Spanish course** (for English speakers), built to mirror the English one: `content/spanish*.ts`, scenes in
  `content/scenes-es.ts` (59) next to `content/scenes-en.ts` (65), meanings in `content/scene-meanings.ts`.
- **Scenes and hacks**: each hack (`/lesson/enh…`, `/spanish/esh…`) ends in a scene to play and a 1-minute call.
- **The call** (`/llamada/[id]`, `components/CallFinale.tsx`, `components/CallCharacter.tsx`): a drawn caller in a
  room (four per course, `lib/callers.ts`) who lip-syncs, blinks and nods; your tile with no camera shows the words
  heard live, with Done and Type it. The caller reacts to what you mention (`lib/call-react.ts`), acknowledges your
  own words, speaks up when the line goes quiet, and never scores its own voice coming back (`lib/echo.ts`). The end
  screen shows what the phone heard on each missed line. Still a script: replies to anything need London Mate (off).
- **Sounds and alphabet** (`/sounds/[lang]`, `/alphabet/[lang]`): sessions with mouth diagrams (`lib/mouth.ts`), stress
  dots, a minimal-pair ear trainer (`/sounds/[lang]/pairs`).
- **Advanced (C1–C2)** in three stages on `/start` (Think on your feet, Sound natural, Hold the floor), with lessons
  `esa1–4` / `ena1–4` (`content/advanced.ts`) and eleven labs, each in both courses (`?c=es`): hot seat, pass it on,
  concede and turn, devil's advocate ladder, repair clinic, hold your turn, tone dial, say it without the word,
  subtext radar, claim audit, dialect room (`lib/hotseat.ts`, `lib/advlab.ts`, `lib/friction.ts`, `lib/ear.ts`).
- **The path**: the profile is remembered, finished labs mark themselves done (`lib/lab-progress.ts`), and `/start`
  offers "Carry on: next →".
- **Mic test** (`components/MicTest.tsx`, `lib/mic-test.ts`): ten seconds, once per device, before the call, the hot
  seat and the path (and on `/sound-check`). Shows the words heard, switches to words-only listening when the usual way
  hears nothing, remembers what worked, and asks about earphones.
- **Branching scenes** (`content/branches.ts`, `lib/branch.ts`): one reaction per accepted answer, and an answer can
  change the next line. Written for 26 scenes (the first on each course, and "what a day"); the rest use the general
  reactions. In calls and in scenes.
- **Teacher mode** (`/tutor/work`, `/clase`, `lib/class-work.ts`): a teacher sets up to 8 calls as class work and
  shares a link; pupils type only their class number, do the calls, and send back a short checked code; the teacher
  pastes the codes and sees a table by number. No names, nothing on a server.

## Before sharing a lesson publicly: the phone test

The full real-device checklist (iPhone, Android, Mac; with and without earphones; the call, the hot seat, the labs and
the sounds) is in `docs/DEVICE_QA.md`. The short version for a lesson:

Run once on mobile data (not Wi-Fi), with Bluetooth earphones, in Chrome on Android and Safari on iOS:

1. Start Lesson 1, lock the screen, answer three prompts hands-free. The voice stays in the earphones; the lock-screen
   controls stay; double-tap skips the thinking pause.
2. Halfway through, switch on airplane mode: lessons and recorded lines already played keep going from the cache.
3. Score 85% or more and share the card and the video to WhatsApp: the text is readable and the video plays.
4. Say "otra vez" during a prompt: the prompt repeats and nothing is added to the recall queue.

## Not in this version (on purpose)

- Payments: built but switched off (`docs/MONETISATION_RUNBOOK.md`); nothing is paid until the owner sets the Stripe keys and
  chooses what's in each pack. Paid pronunciation scoring (Speechace): off. `/api/score` returns 501 until a key is set and the
  integration is written against their current documentation.
- Voice cloning, WhatsApp bot.
- Modules 14–24 (Track B): outlined in `content/curriculum.ts`, not yet written. Modules 1–13 and checkpoints 1–3 are
  written (`content/lesson-01.ts` … `lesson-13.ts`, `content/checks.ts`).
- A 6-word recovery phrase for progress: it would need a server copy. The backup file does the same with nothing stored.

## Run it

1. `npm install`, then `npm run dev`. With no environment set, Lesson 1 plays with the device's voices.
2. For the studio and recorded voices: create a Supabase project, run `supabase/schema.sql`, and set the values in
   `.env.example` (as `.env.local`, or in Vercel's project settings).
3. Open `/studio`, enter the PIN, pick Lesson 1 and record the lines.

`npm test` runs the scoring, course and recall tests.
