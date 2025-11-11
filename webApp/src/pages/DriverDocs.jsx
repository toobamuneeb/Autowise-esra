
import React, { useEffect, useState } from 'react'
import { myDriverDocs, presign, addDriverDoc } from '../api/client'

export default function DriverDocs(){
  const [docs, setDocs] = useState([])
  const [file, setFile] = useState(null)
  const [docType, setDocType] = useState('license')

  async function load(){ const {data} = await myDriverDocs(); setDocs(data) }
  useEffect(()=>{ load() }, [])

  async function upload(){
    if(!file) return alert('Choose a file')
    const { data: p } = await presign(file.name, file.type)
    await fetch(p.upload_url, { method: 'PUT', body: file, headers: { 'Content-Type': file.type } })
    await addDriverDoc({ doc_type: docType, key: p.key, url: p.public_url })
    setFile(null); await load()
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold mb-4">Driver Documents</h1>
      <div className="border rounded-2xl p-4 mb-6">
        <label className="text-sm font-medium">Type</label>
        <select className="border rounded-xl px-3 py-2 w-full mb-3" value={docType} onChange={e=>setDocType(e.target.value)}>
          <option value="license">Driver License</option>
          <option value="insurance">Insurance</option>
          <option value="w9">W-9</option>
          <option value="tlc">TLC</option>
        </select>
        <input type="file" onChange={e=>setFile(e.target.files?.[0] || null)} />
        <button onClick={upload} className="ml-3 bg-black text-white rounded-xl px-4 py-2">Upload</button>
      </div>
      <div className="grid gap-3">
        {docs.map(d => (
          <div key={d.id} className="border rounded-2xl p-4">
            <div className="font-semibold">{d.doc_type}</div>
            <a className="text-blue-600 underline" href={d.url} target="_blank">View</a>
          </div>
        ))}
      </div>
    </div>
  )
}
