# Payments runbook

Payments are **built but switched off**. Nothing changes for anyone until you do every step below. With them off:

- `/unlock` says everything is free.
- London Mate works as before (it's still off on its own switch).
- No page is behind a paywall.

## How it works

- **Buying.** A buyer picks something on `/unlock`, pays on Stripe's own checkout page, and comes back to `/unlock`. A key (`LD-XXXX-XXXX`) appears and is used on that device straight away. They can copy it or save it as a file, and it's also kept in their `.loopdeck` backup.
- **No accounts.** Loop Deck stores no name, email or card details; Stripe keeps the receipt. The database keeps only a hash of each key, what it unlocks, the credits left, and random device ids. Those ids are separate from the "share my scores" id, so a purchase can't be tied to anyone's scores.
- **Devices.** A buyer's key works on 3 devices. Changing phone: on the old one, open `/unlock` and tap "Remove this device".
- **Credits.** They pay for London Mate. Each reply takes one credit before the AI is called, and gives it back if the call fails. With no credits left, London Mate says so and points to the free scenes and calls.
- **A class of 25** (for tutors or schools). The buyer gets a tutor key (`LD-ADM-…`) and 25 pupil codes (`LD-STU-…`). Each pupil code works on one device and has **no AI credits**, so no pupil's words go to an AI. The codes and which are in use appear on `/unlock` and `/tutor`, along with Copy all and Save as CSV. Codes only, no names.
- **Packs.** These are listed in `lib/paid-packs.ts`, and the list is **empty**. A pack is a set of pages. The gate on those pages is on the screen only: the lessons are part of the site's code. That suits low-price packs. Anything that costs money per use (AI) is checked on the server.

## Switching it on

1. **Test mode first.** Do all of this in Stripe's test mode with test keys, and buy with Stripe's test cards (see Stripe's documentation). Switch to live keys only once a test purchase works end to end.
2. **Supabase.** Run `supabase/schema.sql` again. It adds the `licences`, `licence_claims` and `stripe_events` tables and the functions `activate_licence`, `debit_credits`, `add_credits` and `release_device`.
3. **Stripe products.** In the Stripe dashboard, create a one-time price for each thing you'll sell. **You choose the prices; none are in the code.**
   - 150 London Mate credits
   - A class of 25
   - Each pack, if you add any to `lib/paid-packs.ts`, plus "every pack" when there are two or more
4. **Stripe webhook.** Add an endpoint:
   - URL: `https://<your site>/api/webhooks/stripe`
   - Events: `checkout.session.completed` and `checkout.session.async_payment_succeeded`
   - Copy its signing secret.
5. **Vercel environment variables:**
   - `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET`
   - `STRIPE_PRICE_CREDITS_150`, `STRIPE_PRICE_COHORT_25`, and `STRIPE_PRICE_PACK_<ID>` for each pack. Anything without a price isn't shown.
   - `PAYMENTS_ON=1`
   - Redeploy.
6. **London Mate.** Credits only matter if London Mate is on: `ANTHROPIC_API_KEY` and `MATE_ON=1`. Every reply then costs you an AI call. The credit price should cover that cost with room to spare, and `MAX_TURNS` (8 per conversation) caps each conversation.
7. **Statement descriptor.** In Stripe, set the name buyers see on their card statement to one they'll recognise.

## Refunds and disputes

- **Refund** in the Stripe dashboard, then cancel the key in Supabase's SQL editor:
  `update licences set revoked = true where stripe_session = '<cs_… from Stripe>';`
- **For a class**, cancel the pupil codes too:
  `update licences set revoked = true where parent_hash = (select key_hash from licences where stripe_session = '<cs_…>');`
- **Disputes and chargebacks** are handled in Stripe. Cancel the key the same way if you lose one.

## Before taking real money (check these yourself or with an adviser)

- **Terms of sale and a refund policy** on the site. Who can buy: adults, 18+. What a key gives. Credits don't expire unless you decide otherwise.
- **Tax.** Whether you need to register for VAT, and how digital sales to buyers in other countries are taxed. Check with HMRC or an accountant; the code makes no assumptions about it.
- **Privacy page.** `/privacidad` already explains what buying involves. If you switch London Mate on, re-read the London Mate line too.
- **Run `docs/DEVICE_QA.md` first.** Speech recognition should be reliable on real devices before anyone pays.

## Where the code is

- **Keys, hashing, Stripe signature, what each item gives:** `lib/licence.ts` (tested in `tests/licence.test.ts`)
- **Database side:** `lib/licence-server.ts`
- **Stripe API:** `lib/stripe.ts`
- **Packs:** `lib/paid-packs.ts`
- **Device side:** `lib/entitlements.ts`
- **Routes:**
  - `app/api/checkout` (what's on sale, start a purchase)
  - `app/api/checkout/claim` (collect the key)
  - `app/api/webhooks/stripe`
  - `app/api/entitlements/{activate,status,release,cohort}`
- **Metering:** `app/api/spar`
- **Screens:**
  - `app/unlock`
  - `components/CreditBadge.tsx`
  - `components/PackGate.tsx`
  - `components/CohortSeats.tsx`
- **Pronunciation check (`/api/score`):** still not integrated (it returns 501). When it is, meter it the same way as `app/api/spar`, with `debit` before the call and `refund` on failure.

## Payments in stages (26 Dec)

On top of `PAID_SERVICES=on` and `PAYMENTS_ON=1`, `PAYMENTS_STAGE` decides how far payments go. Each step waits for the owner's yes; leave it unset and nothing is on sale.

| Stage | Set `PAYMENTS_STAGE` to | What it allows |
| --- | --- | --- |
| 1 | `test` | Stripe **test mode** only: refused unless `STRIPE_SECRET_KEY` starts `sk_test_`. No real money moves. |
| 2 | `schools` | Live keys, but only the class licence (`cohort-*`), for schools paying by invoice. |
| 3 | `cards` | Live keys, everything on sale. |

A test key never runs stage 2 or 3, so a mix-up can't take real money. See `lib/payment-stage.ts` and `tests/payment-stage.test.ts`.
