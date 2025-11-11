
import React, { useState } from 'react'
import { quote } from '../api/client'

export default function Quote(){
  const [o, setO] = useState('40.7128,-74.0060')
  const [d, setD] = useState('40.6413,-73.7781')
  const [res, setRes] = useState(null)

  async function submit(){
    const [olat, olng] = o.split(',').map(Number)
    const [dlat, dlng] = d.split(',').map(Number)
    const { data } = await quote({ origin: [olat, olng], destination: [dlat, dlng], service_type: 'chauffeur' })
    setRes(data)
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold mb-4">Get a Quote</h1>
      <label className="text-sm font-medium">Origin (lat,lng)</label>
      <input className="border rounded-xl px-3 py-2 w-full mb-3" value={o} onChange={e=>setO(e.target.value)} />
      <label className="text-sm font-medium">Destination (lat,lng)</label>
      <input className="border rounded-xl px-3 py-2 w-full mb-6" value={d} onChange={e=>setD(e.target.value)} />
      <button onClick={submit} className="bg-black text-white rounded-xl px-4 py-2">Quote</button>
      {res && <div className="mt-4 border rounded-2xl p-4">Distance: {res.distance_km} km — Amount: ${(res.amount_cents/100).toFixed(2)} {res.currency}</div>}
    </div>
  )
}
