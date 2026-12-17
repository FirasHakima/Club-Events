import React, { useState } from 'react'
import Card from '../components/ui/Card'
import { Link, useParams } from 'react-router-dom';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { API_URL } from '../api';
import useFetch from '../hooks/useFetch';
import { useFavorites } from '../context/FavoritesContext';

function Section({title, children}) {
    return(
         <Card className='flex flex-col gap-3'>
    <h2 className='text-lg font-semibold'>{title}</h2>
    {children}
 </Card>
    )
}

function DetailItem({label,value}) {
   return(
     <div>
        <p className='text-sm text-muted'> {label} </p>
        <p className='font-medium'> {value} </p>
    </div>
   )
}

function ProgressBar({ value, max }) {
  const percent = (value / max) * 100

  return (
    <div className='h-2 w-full rounded-full bg-border'>
      <div className='h-2 rounded-full bg-primary' style={{ width: `${percent}%` }}></div>
    </div>
  )
}

function EventDetailsPage() {

const { id } = useParams();
const { data: event, isLoading, error } = useFetch(`${API_URL}/events/${id}`)
const { favorites, toggleFavorite } = useFavorites();
const [isRegistered , setIsRegistered] = useState(false)


     if (isLoading) {
        return <p className='mx-auto max-w-5xl p-8 text-muted'>Loading event...</p>
     }

     if (error) {
        return(
            <div className='mx-auto max-w-5xl p-8 text-center'>
                <h1 className='text-2xl font-bold'>Event not found</h1>
                <Link to='/events'
                className='mt-4 inline-block font-medium text-primary hover:underline'
                >Back to events</Link>
            </div>
        )
     }

    const isFull = event.spotsLeft === 0
   const spotsLeft = isRegistered ? event.spotsLeft - 1 : event.spotsLeft
const registredUsers = event.capacity - spotsLeft;

 return (
    <div className='mx-auto max-w-5xl p-8'>

      <nav className='mb-4 text-sm'>
        <Link to='/events' className='text-primary hover:underline'>Events</Link>
        <span className='mx-2 text-muted'>/</span>
        <span className='text-muted'>{event.title}</span>
      </nav>

      <div className='grid gap-6 grid-cols-3'>

        <div className='flex flex-col gap-6 col-span-2'>
          <div>
            <Badge>{event.category}</Badge>
            <h1 className='mt-2 text-3xl font-bold'>{event.title}</h1>
            <p className='mt-1 text-muted'>Organized by {event.club}</p>
          </div>

          <Section title='About this event'>
            <p className='text-muted'>{event.description}</p>
          </Section>

          <Section title='Details'>
            <div className='grid grid-cols-2 gap-4'>
              <DetailItem label='Date' value={event.date} />
              <DetailItem label='Time' value={event.endTime ? `${event.time} to ${event.endTime}` : event.time} />
              <DetailItem label='Location' value={event.location} />
              <DetailItem label='Organizer' value={event.club} />
            </div>
          </Section>
        </div>

        <div>
          <Card className='flex flex-col gap-3'>
            <div>
              <p className='text-lg font-semibold'>{spotsLeft} of {event.capacity} spots left</p>
              <p className='text-sm text-muted'>{registredUsers} students registered</p>
            </div>

            <ProgressBar value={registredUsers} max={event.capacity} />

            <Button disabled={isFull} onClick={() => setIsRegistered(!isRegistered)}>
              {isFull ? 'Full' : isRegistered ? 'Cancel registration' : 'Register'}
            </Button>
            <Button variant='secondary' onClick={() => toggleFavorite(event.id)}>
              {favorites.includes(event.id) ? 'Remove from favorites' : 'Add to favorites'}
            </Button>

            <p className='text-sm text-muted'>Free · Open to all students</p>
          </Card>
        </div>

      </div>
    </div>
  )
}

export default EventDetailsPage