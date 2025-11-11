
import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './tailwind.css'
import StripeProvider from './StripeProvider.jsx'
import { AuthProvider } from './authContext.jsx'
import Login from './pages/Login.jsx'
import Home from './pages/Home.jsx'
import BookRide from './pages/BookRide.jsx'
import MyBookings from './pages/MyBookings.jsx'
import DriverDashboard from './pages/DriverDashboard.jsx'
import Fleet from './pages/Fleet.jsx'
import Wallet from './pages/Wallet.jsx'
import Support from './pages/Support.jsx'
import DriverDocs from './pages/DriverDocs.jsx'
import Quote from './pages/Quote.jsx'
import PayConfirm from './pages/PayConfirm.jsx'
import AdminDriverDocs from './pages/AdminDriverDocs.jsx'
import PayDemo from './pages/PayDemo.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <StripeProvider>
      <AuthProvider>
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/book" element={<BookRide />} />
      <Route path="/bookings" element={<MyBookings />} />
      <Route path="/driver" element={<DriverDashboard />} />
      <Route path="/fleet" element={<Fleet />} />
      <Route path="/wallet" element={<Wallet />} />
      <Route path="/support" element={<Support />} />
      <Route path="/driver-docs" element={<DriverDocs />} />
      <Route path="/quote" element={<Quote />} />
      <Route path="/admin/driver-docs" element={<AdminDriverDocs />} />
      <Route path="/pay" element={<PayDemo />} />
      <Route path="/pay/confirm" element={<PayConfirm />} />
    </Routes>
            </AuthProvider>
    </StripeProvider>
  </BrowserRouter>
)
