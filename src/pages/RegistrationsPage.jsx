import { useCallback, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import RegistrationItem from '../components/events/RegistrationItem'
import { getEvents } from '../services/eventService'
import { cancelRegistration, getRegistrations } from '../services/registrationService'
import useFetch from '../hooks/useFetch'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

function EmptyState({ children }) {
  return (
    <div className="mt-6 rounded-xl border border-dashed border-border bg-white p-12 text-center">
      {children}
    </div>
  )
}

function RegistrationsPage() {
  const { user } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [busyId, setBusyId] = useState(null)

  const fetchRegistrations = useCallback(
    (signal) => (user ? getRegistrations(user.id, signal) : Promise.resolve([])),
    [user],
  )
  const { data: registrations, isLoading, error, refetch } = useFetch(fetchRegistrations)
  const { data: events } = useFetch(getEvents)

  // Join registrations with their event (memoized: only recomputed when one of the two lists changes).
  const items = useMemo(() => {
    const byId = new Map((events ?? []).map((e) => [e.id, e]))
    return (registrations ?? [])
      .map((r) => ({ registration: r, event: byId.get(r.eventId) }))
      .filter((item) => item.event)
  }, [registrations, events])

  const handleCancel = async (eventId) => {
    const item = items.find((i) => i.event.id === eventId)
    setBusyId(eventId)
    try {
      await cancelRegistration(item.registration)
      showToast('Registration cancelled')
      refetch()
    } catch (err) {
      showToast(err.message, 'danger')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="mx-auto max-w-5xl p-4 sm:p-8">
      <h1 className="text-2xl font-bold">My registrations</h1>
      <p className="mt-1 text-sm text-muted">The events you registered for</p>

      {!user && (
        <EmptyState>
          <p className="mb-3 text-muted">Sign up to register for events.</p>
          <Link to="/signup" className="text-sm font-medium text-primary hover:underline">Create an account</Link>
        </EmptyState>
      )}

      {user && isLoading && <p className="mt-6 text-muted">Loading your registrations...</p>}
      {user && error && <p className="mt-6 text-danger">{error}</p>}

      {user && !isLoading && !error && (items.length === 0 ? (
        <EmptyState>
          <p className="mb-3 text-muted">You have no registration yet</p>
          <Link to="/events" className="text-sm font-medium text-primary hover:underline">Browse events</Link>
        </EmptyState>
      ) : (
        <div className="mt-6 flex flex-col gap-4">
          {items.map(({ event }) => (
            <RegistrationItem
              key={event.id}
              event={event}
              isBusy={busyId === event.id}
              onCancel={handleCancel}
              onView={(id) => navigate(`/events/${id}`)}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export default RegistrationsPage
