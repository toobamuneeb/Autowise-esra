
import React, { useEffect, useState } from 'react'
import { listBookings } from '../api/client'

export default function MyBookings(){
  const [items, setItems] = useState([])
  useEffect(()=>{ listBookings().then(r => setItems(r.data)) },[])
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold mb-4">My Bookings</h1>
      {items.map(b => (
        <div key={b.id} className="border rounded-2xl p-4 mb-3">
          <div className="font-semibold">{b.id} — {b.status}</div>
          <div className="text-gray-600">Service: {b.service_type}</div>
        </div>
      ))}
    </div>
  )
}
