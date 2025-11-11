
import React, { useState } from 'react'
import { createTicket } from '../api/client'
export default function Support(){
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')
  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold mb-4">Support</h1>
      <label className="text-sm font-medium">Subject</label>
      <input className="border rounded-xl px-3 py-2 w-full mb-3" value={subject} onChange={e=>setSubject(e.target.value)} />
      <label className="text-sm font-medium">Message</label>
      <textarea className="border rounded-xl px-3 py-2 w-full mb-6" value={body} onChange={e=>setBody(e.target.value)} />
      <button onClick={async()=>{ await createTicket({subject, body}); alert('Sent'); }} className="bg-black text-white rounded-xl px-4 py-2">Send</button>
    </div>
  )
}
