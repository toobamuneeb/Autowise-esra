
import React from 'react'
import { loadStripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_xxx')

export default function StripeProvider({ children }){
  return <Elements stripe={stripePromise}>{children}</Elements>
}
