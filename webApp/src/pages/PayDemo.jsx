
import React, { useState } from 'react'
import { createPaymentIntent } from '../api/client'

export default function PayDemo(){
  const [amount, setAmount] = useState('2500')
  const [result, setResult] = useState(null)

  async function createIntent(){
    const cents = Math.max(50, Math.round(parseFloat(amount)))
    const { data } = await createPaymentIntent(cents, 'usd')
    setResult(data)
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold mb-4">Payment (Stripe) Demo</h1>
      <label className="text-sm font-medium">Amount (cents)</label>
      <input className="border rounded-xl px-3 py-2 w-full mb-4" value={amount} onChange={e=>setAmount(e.target.value)} />
      <button onClick={createIntent} className="bg-black text-white rounded-xl px-4 py-2">Create Payment Intent</button>
      {result && (
        <div className="mt-4 border rounded-2xl p-4">
          <div>intent_id: {result.id}</div>
          <div>client_secret: <code>{result.client_secret}</code></div>
          <p className="text-gray-600 mt-2 text-sm">
            Use Stripe.js / Payment Element to confirm this client_secret on the front-end.
          </p>
        </div>
      )}
    </div>
  )
}
