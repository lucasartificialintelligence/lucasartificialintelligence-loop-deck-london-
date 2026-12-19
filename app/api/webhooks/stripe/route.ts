import { NextResponse } from "next/server";
import { verifyStripeSignature } from "@/lib/licence";
import { fulfil, paymentsOn } from "@/lib/licence-server";

/**
 * Stripe tells us a checkout finished (19 Dec). The signature is checked against STRIPE_WEBHOOK_SECRET before anything
 * else. Paid → a key is made (lib/licence-server fulfil). A failure answers 500 so Stripe tries again; a repeat changes
 * nothing. Nothing about the buyer is stored or logged.
 */
export async function POST(req: Request) {
  if (!paymentsOn()) return NextResponse.json({ received: false }, { status: 503 });
  const body = await req.text();
  if (!(await verifyStripeSignature(body, req.headers.get("stripe-signature"), process.env.STRIPE_WEBHOOK_SECRET || ""))) return NextResponse.json({ error: "Bad signature" }, { status: 400 });
  const ev = JSON.parse(body) as { id: string; type: string; data: { object: { id: string; payment_status?: string; metadata?: Record<string, string> } } };
  const s = ev.data.object;
  const paid = (ev.type === "checkout.session.completed" && s.payment_status === "paid") || ev.type === "checkout.session.async_payment_succeeded";
  if (!paid) return NextResponse.json({ received: true });
  return (await fulfil(ev.id, s)) ? NextResponse.json({ received: true }) : NextResponse.json({ error: "Try again" }, { status: 500 });
}
