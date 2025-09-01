import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { prisma } from '@/lib/prisma'

const stripe = new Stripe(process.env.STRIPE_SECRET!, { apiVersion: '2022-11-15' })

export async function POST(req: Request) {
  const payload = await req.text()
  const sig = req.headers.get('stripe-signature') || ''
  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(payload, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (err) {
    return new Response('Webhook signature verification failed', { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    const userId = session.metadata?.userId
    // Map price to credits
    const priceId = session.display_items?.[0]?.price?.id || ''
    const credits = priceId === process.env.STRIPE_PRICE_200 ? 200 : (priceId === process.env.STRIPE_PRICE_50 ? 50 : 0)
    if (userId && credits) {
      await prisma.user.update({ where: { id: userId }, data: { credits: { increment: credits } } })
    }
  }

  return NextResponse.json({ received: true })
}
