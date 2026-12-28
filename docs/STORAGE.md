# What Loop Deck keeps on the phone, and how it changes

Loop Deck has no accounts. A learner's progress lives in the browser on their phone (localStorage, plus IndexedDB for the
time-capsule recordings the learner chooses to keep). This note is for whoever changes that data.

## The rules

1. **Every key starts with `loopdeck.`.** The backup file (`/backup`, `lib/backup-io.ts`) copies exactly those keys, and
   "Delete everything" removes those keys and the recordings database.
2. **A key's shape never changes in place.** To change what's stored, read the old shape and write the new one, either:
   - under the same key, if every reader accepts both shapes (add optional fields only, never rename or retype one), or
   - under a new key with a version on the end (`loopdeck.recall.v1` → `loopdeck.recall.v2`), with a one-off move from
     the old key on first read, and the old key then removed.
3. **Every reader must survive rubbish.** A `read…()` wraps `JSON.parse` in try/catch and checks the shape (for example
   `Array.isArray`). A broken or missing value means "nothing saved yet", never a crash.
4. **Private mode and full storage are normal.** Every write should be wrapped in try/catch; the feature still works for the visit.
5. **Nothing about a child.** Seat codes and numbers only, never a pupil's name, never a pupil's recording, never a
   safeguarding note.

## The data version (`loopdeck.schema`)

- `lib/storage-version.ts` keeps `SCHEMA_VERSION` (1 on 28 Dec 2026) and a list of steps. On every visit
  (`components/StorageUpgrade` in the layout) any step newer than the phone's `loopdeck.schema` runs once, in order.
- **Renaming a lesson id after release:** add `old: "new"` to `ID_RENAMES`, add a step `(s) => void renameIds(s)`, and add a
  test. Scores move to the new id; nothing is dropped. Never rename a course-map stage id (badges are kept by stage id).
- **Changing a rubric or pass mark:** old scores stay as they were scored. Badges already earned are never taken away
  (`lib/course-progress.ts`).
- A step never deletes progress, and an earlier step is never edited once released.

## The backup file (.loopdeck)

- One JSON file: `{ app: "loopdeck-london", v, at, local, capsules }`. `v` is the version that made it (now 1:
  `BACKUP_VERSION` in `lib/backup.ts`).
- Opening a file: `readBackup()` brings older shapes up to date (a file with no `capsules` part still opens), and refuses a
  file from a newer version with a plain message ("reload the page and open it again"), rather than half-reading it.
- When the backup shape changes: bump `BACKUP_VERSION`, teach `readBackup()` to turn the previous version into the new one,
  and add a test with a file of the previous version.
- Merging into a phone that already has progress (`mergeLocal`): scores are combined (latest 500), the recall and review
  queues are combined card by card, and anything else keeps this phone's own value.
- An optional passphrase seals the whole file on the phone first (AES-GCM, `lib/crypto.ts`). A forgotten passphrase can't
  be recovered by anyone.

## The keys

The keys in use on 26 Dec 2026 (search the code for `"loopdeck.` to see who reads each one):

attempts, es.attempts, recall.v1, more-review, trouble, clutch, mias, settings, profile, goal, direction, es.mode,
device, licence, licdevice, lock, mictest, offline, outbox, shadow, cold-start, today.quiet, films, classroom,
podcasts, pod.side, karaoke, hotseat, alpha, places, dirs, dirs.at, labs, stars.seen, stars.revisit, capsule.keep,
prepnote, voicetip.closed, rp.remix, rp.cutin, rp.clear, rp.means, rp.companion, rp.calm, teach, teach.scheme,
classwork.set, gcse, gcse.parent, gcse.guide, mate.ok, preview.pin, studio.levels, studio.flags.

Some features build keys from an ID (for example a scene's results under its scene ID). Those IDs are listed in
`docs/MODULE-IDS.md` and never change once shipped.
