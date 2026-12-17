import { request } from './http'

export const findUserByEmail = async (email) => {
  const users = await request(`/users?email=${encodeURIComponent(email)}`)
  return users[0] ?? null
}
export const createUser = (data) =>
  request('/users', { method: 'POST', body: JSON.stringify(data) })
