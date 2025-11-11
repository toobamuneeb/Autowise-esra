
import React, { useEffect, useState } from 'react'
import { listVehicles } from '../api/client'
export default function Fleet(){
  const [items, setItems] = useState([])
  useEffect(()=>{ listVehicles().then(r => setItems(r.data)) },[])
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold mb-4">Fleet</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {items.map(v => (
          <div key={v.id} className="border rounded-2xl p-4">
            <div className="font-semibold">{v.category}</div>
            <div className="text-gray-600">{v.type}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
