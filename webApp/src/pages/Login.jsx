
import React, { useState } from 'react'
import { login, registerUser } from '../api/client'
import { setTokens } from '../authStore'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isRegister, setIsRegister] = useState(false)

  async function submit(e){
    e.preventDefault()
    const fn = isRegister ? registerUser : login
    const { data } = await fn({ email, password })
    setTokens(data.access_token, data.refresh_token)
    window.location.href = '/home'
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <form onSubmit={submit} className="w-full max-w-md bg-white rounded-2xl shadow p-6">
        <h1 className="text-2xl font-bold">SWIFFT Web</h1>
        <p className="text-gray-500 mb-6">{isRegister ? 'Create account' : 'Sign in to continue'}</p>
        <label className="text-sm font-medium">Email</label>
        <input required className="border rounded-xl px-3 py-2 w-full mb-3" value={email} onChange={e=>setEmail(e.target.value)} />
        <label className="text-sm font-medium">Password</label>
        <input required type="password" className="border rounded-xl px-3 py-2 w-full mb-6" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="w-full bg-black text-white rounded-xl py-2">{isRegister ? 'Register' : 'Sign in'}</button>
        <button type="button" onClick={()=>setIsRegister(!isRegister)} className="w-full mt-2 text-sm text-gray-600 underline">
          {isRegister ? 'Have an account? Sign in' : 'New here? Create account'}
        </button>
      </form>
    </div>
  )
}
