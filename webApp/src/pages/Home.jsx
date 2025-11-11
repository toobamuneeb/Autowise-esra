
import React from 'react'
export default function Home(){
  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold">Welcome to SWIFFT</h1>
      <p className="text-gray-600">Book rides, manage fleet, and support tenants.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <a href="/book" className="border rounded-2xl p-4">Book a Ride</a>
        <a href="/bookings" className="border rounded-2xl p-4">My Bookings</a>
        <a href="/driver" className="border rounded-2xl p-4">Driver Dashboard</a>
      </div>
    </div>
  )
}
