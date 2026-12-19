/**
 * The master switch for anything that costs money (19 Dec, the owner: "make sure no one can use any paid-for services
 * and leave me with a surprise bill"). Claude (London Mate, studio drafts), Speechace and Stripe all stay off unless
 * PAID_SERVICES is exactly "on" in Vercel, on top of each service's own key and switch. Adding a key by mistake turns
 * nothing on. Server only: the value is never sent to the browser.
 */
export const paidOn = (): boolean => process.env.PAID_SERVICES === "on";
export const PAID_OFF = "Paid services are switched off for now. Nothing here costs anything.";
