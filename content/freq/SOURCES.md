# Word frequency lists (26 Dec, improvement #26)

Used only by `scripts/word-coverage.ts` to check that each course uses the most common 1,000 words. Not shown to learners.

- `en-top1000.json`: the 1,000 most frequent English word forms in SUBTLEX-US (American English film subtitles), from the npm package `subtlex-word-frequencies` 2.0.0 (ISC). Contraction fragments (s, t, ll, don…) are left out.
- `es-top1000.json` and `es-forms.json`: the 1,000 most frequent Spanish base forms, and the word forms that belong to them, from the npm package `@langle/es` (CC BY-SA 4.0). Its frequency ranks come from FrequencyWords (Hermit Dave, OpenSubtitles 2018, CC BY-SA 4.0) and the Leipzig Corpora Collection (CC BY 4.0); its word forms from English Wiktionary via kaikki.org (CC BY-SA 4.0). These two files are shared under CC BY-SA 4.0.
