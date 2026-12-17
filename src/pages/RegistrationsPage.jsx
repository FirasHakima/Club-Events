import React from 'react'
import { Link } from 'react-router-dom'

function RegistrationsPage() {
  return (
    <div className='mx-auto max-w-5xl p-8'>
        <h1 className='text-2xl font-bold'> My registrations</h1>
        <p className='mt-1 text-sm text-muted'> The events you registred for</p>
      
      <div  className='mt-6 rounded-xl border border-dashed border-border text-center bg-white p-12'>
        <p className="mb-3 text-muted"> You have no registration yet</p>
        <Link to="/events" className="text-sm font-medium text-primary hover:underline"> Browse events</Link>
      </div>
    </div>
  )
}

export default RegistrationsPage
