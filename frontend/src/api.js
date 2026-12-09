// Every call to the backend goes through this function
export async function api(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token')

  const res = await fetch(`/api${path}`, {
    method,
    headers: {
      Accept: 'application/json',
      ...(body && { 'Content-Type': 'application/json' }),
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  })

  if (res.status === 204) return null
  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    // Expired or invalid token: sign out
    if (res.status === 401) {
      localStorage.clear()
      window.location.reload()
    }
    throw new Error(data.message || `Request failed (${res.status})`)
  }
  return data
}
