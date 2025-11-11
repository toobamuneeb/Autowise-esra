
import React, { createContext, useContext, useEffect, useState } from 'react'
import { me } from './api/client'

const Ctx = createContext({ user: null })
export function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  useEffect(()=>{ me().then(r=>setUser(r.data)).catch(()=>setUser(null)) },[])
  return <Ctx.Provider value={{user, setUser}}>{children}</Ctx.Provider>
}
export function useAuth(){ return useContext(Ctx) }
