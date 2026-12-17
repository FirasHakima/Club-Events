import { useCallback, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import ProgressBar from '../components/ui/ProgressBar'
import { getEvent } from '../services/eventService'
import { cancelRegistration, getRegistrations, registerToEvent } from '../services/registrationService'
import useFetch from '../hooks/useFetch'
import { useFavorites } from '../context/FavoritesContext'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

// Composition: Section wraps any children, DetailItem is a tiny label/value pair.
function Section({ title, children }) {
  return (
    <Card className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      {children}
    </Card>
  )
}

function DetailItem({ label, value }) {
  return (
    <div>
      <p className="text-sm text-muted">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  )
}

function EventDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { favorites, toggleFavorite } = useFavorites()
  const { showToast } = useToast()
  const [isBusy, setIsBusy] = useState(false)

  const fetchEvent = useCallback((signal) => getEvent(id, signal), [id])
  const fetchRegistrations = useCallback(
    (signal) => (user ? getRegistrations(user.id, signal) : Promise.resolve([])),
    [user],
  )
  const { data: event, isLoading, error, refetch: refetchEvent } = useFetch(fetchEvent)
  const { data: registrations, refetch: refetchRegistrations } = useFetch(fetchRegistrations)

  const registration = (registrations ?? []).find((r) => r.eventId === id)

  const handleRegistration = async () => {
    if (!user) {
      navigate('/signup')
      return
    }
    setIsBusy(true)
    try {
      if (registration) {
        await cancelRegistration(registration)
        showToast('Registration cancelled')
      } else {
        await registerToEvent(id, user.id)
        showToast('You are registered')
      }
      refetchEvent()
      refetchRegistrations()
    } catch (err) {
      showToast(err.message, 'danger')
    } finally {
      setIsBusy(false)
    }
  }

  if (isLoading) return <p className="mx-auto max-w-5xl p-8 text-muted">Loading event...</p>

  if (error || !event) {
    return (
      <div className="mx-auto max-w-5xl p-8 text-center">
        <h1 className="text-2xl font-bold">Event not found</h1>
        <Link to="/events" className="mt-4 inline-block font-medium text-primary hover:underline">Back to events</Link>
      </div>
    )
  }

  const isFull = event.spotsLeft === 0
  const registeredCount = event.capacity - event.spotsLeft
  const isFavorite = favorites.includes(event.id)

  let registerLabel = 'Register'
  if (!user) registerLabel = 'Sign up to register'
  else if (registration) registerLabel = 'Cancel registration'
  else if (isFull) registerLabel = 'Full'

  return (
    <div className="mx-auto max-w-5xl p-4 sm:p-8">
      <nav className="mb-4 text-sm" aria-label="Breadcrumb">
        <Link to="/events" className="text-primary hover:underline">Events</Link>
        <span className="mx-2 text-muted">/</span>
        <span className="text-muted">{event.title}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <div>
            <Badge>{event.category}</Badge>
            <h1 className="mt-2 text-3xl font-bold">{event.title}</h1>
            <p className="mt-1 text-muted">Organized by {event.club}</p>
          </div>

          <Section title="About this event">
            <p className="text-muted">{event.description}</p>
          </Section>

          <Section title="Details">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <DetailItem label="Date" value={event.date} />
              <DetailItem label="Time" value={event.endTime ? `${event.time} to ${event.endTime}` : event.time} />
              <DetailItem label="Location" value={event.location} />
              <DetailItem label="Organizer" value={event.club} />
            </div>
          </Section>
        </div>

        <div>
          <Card className="flex flex-col gap-3">
            <div>
              <p className="text-lg font-semibold">{event.spotsLeft} of {event.capacity} spots left</p>
              <p className="text-sm text-muted">{registeredCount} students registered</p>
            </div>
            <ProgressBar value={registeredCount} max={event.capacity} />

            <Button disabled={isBusy || (isFull && !registration)} onClick={handleRegistration}>
              {isBusy ? 'Please wait...' : registerLabel}
            </Button>
            <Button variant="secondary" onClick={() => toggleFavorite(event.id)}>
              {isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            </Button>
            <p className="text-sm text-muted">Free · Open to all students</p>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default EventDetailsPage
