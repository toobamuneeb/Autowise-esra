
import React, { useState } from 'react'
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js'
import { createPaymentIntent } from '../api/client'

export default function PayConfirm(){
  const [amount, setAmount] = useState('2500')
  const [secret, setSecret] = useState(null)
  const stripe = useStripe()
  const elements = useElements()

  async function createIntent(){
    const cents = Math.max(50, Math.round(parseFloat(amount)))
    const { data } = await createPaymentIntent(cents, 'usd')
    setSecret(data.client_secret)
  }

  async function handlePay(e){
    e.preventDefault()
    if(!stripe || !elements || !secret) return
    const res = await stripe.confirmPayment({ elements, clientSecret: secret, confirmParams: {} })
    if(res.error){ alert(res.error.message) } else { alert('Payment confirmed!') }
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold mb-4">Stripe Elements</h1>
      <label className="text-sm font-medium">Amount (cents)</label>
      <input className="border rounded-xl px-3 py-2 w-full mb-4" value={amount} onChange={e=>setAmount(e.target.value)} />
      <button onClick={createIntent} className="bg-black text-white rounded-xl px-4 py-2">Create Intent</button>
      {secret && (
        <form onSubmit={handlePay} className="mt-4 border rounded-2xl p-4">
          <PaymentElement />
          <button className="mt-4 bg-black text-white rounded-xl px-4 py-2">Pay</button>
        </form>
      )}
    </div>
  )
}
