
import axios from 'axios'
import { getAccess, getRefresh, setTokens, clearTokens } from '../authStore'
//  import.meta.env.VITE_API_URL ||
const baseURL = 'http://localhost:8000/api'
export const api = axios.create({ baseURL })

api.interceptors.request.use((config) => {
  const tok = getAccess()
  if (tok) config.headers.Authorization = `Bearer ${tok}`
  return config
})

let refreshing = null
api.interceptors.response.use(r=>r, async (err) => {
  const original = err.config || {}
  if(err.response && err.response.status === 401 && !original.__retry){
    original.__retry = true
    if(!refreshing){
      const rt = getRefresh()
      if(!rt){ clearTokens(); return Promise.reject(err) }
      refreshing = fetch(baseURL + '/auth/refresh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: rt })
      }).then(r=>r.json()).then(tok => {
        setTokens(tok.access_token, tok.refresh_token)
        refreshing = null
        return tok.access_token
      }).catch(e=>{ clearTokens(); refreshing = null; throw e })
    }
    const at = await refreshing
    original.headers = original.headers || {}
    original.headers.Authorization = 'Bearer ' + at
    return api(original)
  }
  return Promise.reject(err)
})

export const login = (payload) => api.post('/auth/login', payload)
export const registerUser = (payload) => api.post('/auth/register', payload)
export const me = () => api.get('/auth/me')
export const listVehicles = () => api.get('/vehicles')
export const createBooking = (payload) => api.post('/bookings', payload)
export const listBookings = () => api.get('/bookings')
export const createTicket = (payload) => api.post('/support/tickets', payload)
export const presign = (filename, content_type='application/octet-stream') => api.get('/files/presign', { params: { filename, content_type } })
export const myDriverDocs = () => api.get('/driver-docs')
export const addDriverDoc = (payload) => api.post('/driver-docs', payload)
export const verifyDriverDoc = (doc_id) => api.post(`/driver-docs/${doc_id}/verify`)
export const quote = (payload) => api.post('/quote', payload)
export const createPaymentIntent = (amount_cents, currency='usd') => api.post('/payments/intent?amount_cents='+amount_cents+'&currency='+currency)
