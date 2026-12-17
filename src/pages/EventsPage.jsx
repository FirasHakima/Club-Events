import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import EventCard from '../components/events/EventCard'
import CategoryFilter from '../components/events/CategoryFilter'
import Button from '../components/ui/Button'
import SearchBar from '../components/ui/SearchBar'
import { categories } from '../data/events'
import { getEvents } from '../services/eventService'
import { useFavorites } from '../context/FavoritesContext'
import useFetch from '../hooks/useFetch'
import useDebounce from '../hooks/useDebounce'

function EventsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [favoritesOnly, setFavoritesOnly] = useState(false)

  const { data, isLoading, error, refetch } = useFetch(getEvents)
  const { favorites } = useFavorites()
  const searchRef = useRef(null)
  const navigate = useNavigate()
  const debouncedSearch = useDebounce(search, 250)

  useEffect(() => {
    searchRef.current?.focus()
  }, [])

  const filteredEvents = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase()
    return (data ?? []).filter((event) => {
      const matchCategory = category === 'All' || event.category === category
      const matchSearch = event.title.toLowerCase().includes(query) || event.club.toLowerCase().includes(query)
      const matchFavorite = !favoritesOnly || favorites.includes(event.id)
      return matchCategory && matchSearch && matchFavorite
    })
  }, [data, debouncedSearch, category, favoritesOnly, favorites])

  const resetFilters = () => {
    setSearch('')
    setCategory('All')
    setFavoritesOnly(false)
  }

  return (
    <div className="mx-auto max-w-5xl p-4 sm:p-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Upcoming events</h1>
          <p className="mt-1 text-sm text-muted">Workshops, talks, outings and competitions organized by the school's clubs.</p>
        </div>
        <Button variant="secondary" onClick={() => navigate('/events/new')}>Create event</Button>
      </div>

      <div className="mb-4 flex flex-col gap-4 md:flex-row md:items-end">
        <div className="flex-1">
          <SearchBar ref={searchRef} value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <CategoryFilter categories={categories} selected={category} onChange={setCategory} />
        <Button
          size="sm"
          variant={favoritesOnly ? 'primary' : 'secondary'}
          aria-pressed={favoritesOnly}
          onClick={() => setFavoritesOnly((v) => !v)}
        >
          Favorites only
        </Button>
      </div>

      {isLoading && <p className="text-muted">Loading events...</p>}
      {error && (
        <div className="rounded-xl border border-danger bg-danger-soft p-4 text-danger">
          <p>{error}</p>
          <Button size="sm" className="mt-3" onClick={refetch}>Try again</Button>
        </div>
      )}

      {!isLoading && !error && (
        <>
          <p className="mb-4 text-sm text-muted" aria-live="polite">{filteredEvents.length} events</p>
          {filteredEvents.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((event) => (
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
                  onViewDetails={() => navigate(`/events/${event.id}`)}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-border bg-white p-12 text-center">
              <p className="mb-3 text-muted">No event matches your filters.</p>
              <Button size="sm" variant="secondary" onClick={resetFilters}>Clear filters</Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default EventsPage
