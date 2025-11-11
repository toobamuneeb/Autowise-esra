import React, { useEffect, useState } from 'react'
import AdminGate from '../components/AdminGate'
import { myDriverDocs, verifyDriverDoc } from '../api/client'

export default function AdminDriverDocs() {
  const [docs, setDocs] = useState([])

  async function load() {
    const { data } = await myDriverDocs() // Placeholder: using user's docs; replace later with admin list
    setDocs(data)
  }

  useEffect(() => {
    load()
  }, [])

  async function verify(id) {
    await verifyDriverDoc(id)
    await load()
  }

  return (
    <AdminGate>
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-extrabold mb-4">Driver Docs — Review</h1>
        <p className="text-gray-600 mb-4">
          Demo: shows current user's docs. In production, replace endpoint with an admin list.
        </p>

        <div className="grid gap-3">
          {docs.map(d => (
            <div key={d.id} className="border rounded-2xl p-4">
              <div className="font-semibold">{d.doc_type}</div>
              <div className="text-gray-600">{d.url}</div>
              <div className="text-sm">
                Verified: {d.verified_at ? d.verified_at : 'No'}
              </div>
              <button
                onClick={() => verify(d.id)}
                className="mt-2 bg-black text-white rounded-xl px-3 py-1"
              >
                Mark Verified
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminGate>
  )
}
