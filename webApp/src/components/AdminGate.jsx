
import React from 'react'
import { useAuth } from '../authContext'
export default function AdminGate({ children }){
  const { user } = useAuth()
  if(!user) return <div className="p-6">Loading...</div>
  if(user.role !== 'ADMIN' && user.role !== 'DISPATCH') return <div className="p-6 text-red-600">Forbidden</div>
  return children
}
