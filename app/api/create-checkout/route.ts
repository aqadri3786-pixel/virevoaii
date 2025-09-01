import { NextResponse } from 'next/server'
import Stripe from 'stripe'
const stripe = new Stripe(process.env.STRIPE_SECRET!, { apiVersion: '2022-11-15' })

export async function POST(req: Request) {
  const { priceId, userId } = await req.json()
  if (!priceId || !userId) return NextResponse.json({ error: 'missing' }, { status: 400 })

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.NEXTAUTH_URL}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXTAUTH_URL}/billing/cancel`,
    metadata: { userId },
  })

  return NextResponse.json({ url: session.url })
}
