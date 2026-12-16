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

## Not in this version (on purpose)

- Payments (Stripe) and paid pronunciation scoring (Speechace): off. `/api/score` returns 501 until a key is set and the
  integration is written against their current documentation.
- Voice cloning, WhatsApp bot.

## Run it

1. `npm install`, then `npm run dev`. With no environment set, Lesson 1 plays with the device's voices.
2. For the studio and recorded voices: create a Supabase project, run `supabase/schema.sql`, and set the values in
   `.env.example` (as `.env.local`, or in Vercel's project settings).
3. Open `/studio`, enter the PIN, pick Lesson 1 and record the lines.

`npm test` runs the scoring, course and recall tests.
