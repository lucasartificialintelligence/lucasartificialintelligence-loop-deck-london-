/**
 * Free text from learners, cleaned before it's kept (1 Jan): email addresses and phone numbers become «[…]». Used by
 * problem reports and phrase requests, so a learner who types their contact details by mistake doesn't leave them.
 */
export const scrub = (t: string) =>
  t
    .replace(/\S+@\S+\.\S+/g, "[…]")
    .replace(/\+?\d[\d\s-]{7,}\d/g, "[…]");
