import { request } from './http'

export const getEvents = (signal) => request('/events', { signal })
export const getEvent = (id, signal) => request(`/events/${id}`, { signal })
export const createEvent = (data) =>
  request('/events', {
    method: 'POST',
    body: JSON.stringify({ ...data, spotsLeft: data.capacity }),
  })
export const updateSpotsLeft = (id, spotsLeft) =>
  request(`/events/${id}`, { method: 'PATCH', body: JSON.stringify({ spotsLeft }) })
