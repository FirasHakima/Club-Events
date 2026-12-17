import { API_URL } from '../api'

// Single place where fetch is called: every service goes through it.
export async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`)
  }
  return response.status === 204 ? null : response.json()
}
