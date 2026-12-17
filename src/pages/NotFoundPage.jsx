import React from 'react'
import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className='mx-auto max-w-5xl text-center p-8'>
<p className='text-5xl font-bold text-primary'> 404</p>
<h1 className='mt-2 text-2xl font-bold'> Page not found </h1>
    <p className='mt-1 text-muted'> The page you are looking for noes not exist</p>
    <Link to='/events'
     className='mt-4 inline-block font-medium text-primary hover:underline'>
        Back to events
    </Link>
    </div>
  )
}

export default NotFoundPage
