import { request } from './http'
import { getEvent, updateSpotsLeft } from './eventService'

export const getRegistrations = (userId, signal) =>
  request(`/registrations?userId=${userId}`, { signal })

// Register: re-read the event (spots may have changed), create the registration, then remove one spot.
export async function registerToEvent(eventId, userId) {
  const event = await getEvent(eventId)
  if (event.spotsLeft <= 0) throw new Error('This event is full')
  const registration = await request('/registrations', {
    method: 'POST',
    body: JSON.stringify({ eventId, userId, createdAt: new Date().toISOString() }),
  })
  await updateSpotsLeft(eventId, event.spotsLeft - 1)
  return registration
}

// Cancel: give the spot back, then delete the registration.
export async function cancelRegistration(registration) {
  const event = await getEvent(registration.eventId)
  await updateSpotsLeft(event.id, Math.min(event.spotsLeft + 1, event.capacity))
  await request(`/registrations/${registration.id}`, { method: 'DELETE' })
}
