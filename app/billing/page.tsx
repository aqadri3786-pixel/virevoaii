import React from 'react'

export default function BillingPage() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Billing & Credits</h2>
      <p className="mb-4 text-zinc-600">Buy credits to generate more images and videos.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 border rounded">
          <h3 className="font-semibold">50 credits — $5</h3>
          <p className="text-sm text-zinc-600 mb-2">Good for casual use.</p>
          <form method="post" action="/api/create-checkout">
            <input type="hidden" name="priceId" value={process.env.STRIPE_PRICE_50 || ''} />
            <button className="px-4 py-2 rounded bg-orange-500 text-white">Buy 50 credits</button>
          </form>
        </div>

        <div className="p-4 border rounded">
          <h3 className="font-semibold">200 credits — $15</h3>
          <p className="text-sm text-zinc-600 mb-2">Best value for power users.</p>
          <form method="post" action="/api/create-checkout">
            <input type="hidden" name="priceId" value={process.env.STRIPE_PRICE_200 || ''} />
            <button className="px-4 py-2 rounded bg-orange-500 text-white">Buy 200 credits</button>
          </form>
        </div>
      </div>

      <p className="mt-6 text-xs text-zinc-500">This is a demo. You need to configure Stripe price IDs in environment variables for checkout to work.</p>
    </div>
  )
}
