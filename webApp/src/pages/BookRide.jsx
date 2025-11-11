
import React, { useState } from 'react'
import { createBooking } from '../api/client'

export default function BookRide(){
  const [pickup, setPickup] = useState('')
  const [dropoff, setDropoff] = useState('')
  const submit = async () => {
    await createBooking({ service_type: 'chauffeur', pickup_address: pickup, dropoff_address: dropoff })
    alert('Request sent'); window.location.href = '/bookings'
  }
  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold mb-4">Book a Ride</h1>
      <label className="text-sm font-medium">Pickup</label>
      <input className="border rounded-xl px-3 py-2 w-full mb-3" value={pickup} onChange={e=>setPickup(e.target.value)} />
      <label className="text-sm font-medium">Dropoff</label>
      <input className="border rounded-xl px-3 py-2 w-full mb-6" value={dropoff} onChange={e=>setDropoff(e.target.value)} />
      <button onClick={submit} className="bg-black text-white rounded-xl px-4 py-2">Request Quote</button>
    </div>
  )
}
