import { useEffect, useMemo, useRef, useState } from 'react'
import EventCard from '../components/events/EventCard'
import Button from '../components/ui/Button'
import { categories } from '../data/events'
import SearchBar from '../components/ui/SearchBar'
import { useNavigate } from 'react-router-dom'
import { API_URL } from '../api'
import useFetch from '../hooks/useFetch'

function EventsPage() {

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

const { data, isLoading, error } = useFetch(`${API_URL}/events`)
const searchRef = useRef(null)

  const navigate = useNavigate();

useEffect(() => {
  searchRef.current.focus()
}, [])

const filredEvents = useMemo(() => {
  const events = data ?? []
  const query = search.toLowerCase()

  return events.filter((event) => {
    const matchCategory = category === 'All' || event.category === category;
    const matchSearch = event.title.toLowerCase().includes(query) || 
    event.club.toLowerCase().includes(query)
    return matchCategory && matchSearch
  })
}, [data, search, category])

  const handleCreateEvent = () => {
    navigate('/events/new')
  }

  return (
    <div className='mx-auto max-w-5xl p-8'>

      <div className='mb-6 flex items-center justify-between'>
        <div>
          <h1 className='text-2xl font-bold'>Upcoming events</h1>
          <p className='mt-1 text-sm text-muted'>Workshops, talks, outings and competitions organized by the school's clubs.</p>
        </div>
        <Button variant='secondary' onClick={handleCreateEvent}>Create event</Button>
      </div>

      <div className='mb-4 flex flex-col gap-4 md:flex-row md:items-end'>
        <div className='flex-1'>
          <SearchBar
         ref={searchRef}
         value={search}
         onChange={(event) => setSearch(event.target.value)}   />
        </div>
        <div className='flex flex-wrap gap-2'>
          {categories.map((item) => (
            <Button
            key={item}
            size='sm'
            variant={item === category ? 'primary' : 'secondary'}
            onClick={() => setCategory(item)}
            >
              {item}
            </Button>
          ))}
        </div>
      </div>
      {isLoading && (
        <p className='text-muted'> Loading events ...</p>
      )}
      {error && (
        <p className='text-danger'>{error}</p>
      )}

    {!isLoading && !error && (

  <>
      <p className='mb-4 text-sm text-muted'>{filredEvents.length} events</p>

        {filredEvents.length > 0 ? (
        <div className='grid gap-6 md:grid-cols-3'>
          {filredEvents.map((event) => (
            <EventCard
            key={event.id}
            id={event.id}
            category={event.category}
            title={event.title}
            club={event.club}
            date={event.date}
            time={event.time}
            location={event.location}
            spotsLeft={event.spotsLeft}
            onViewDetails={()=> navigate(`/events/${event.id}`)}
            />
          ))}
        </div>
        ) : (
          <div className='rounded-xl border border-dashed border-border bg-white p-12 text-center'>
            <p className='mb-3 text-muted'> No events found</p>
        </div>
        )}
      </>
  )}

   </div>

  
  )
}

export default EventsPage
