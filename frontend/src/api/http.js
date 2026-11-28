// Thin fetch wrapper. Same-origin in production; proxied to Express by Vite in dev.
export async function request(path, options = {}) {
  let response
  try {
    response = await fetch(`/api${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
      body: options.body ? JSON.stringify(options.body) : undefined,
    })
  } catch {
    throw new Error('Cannot reach the server. Is the backend running?')
  }
  let data = null
  try {
    data = await response.json()
  } catch {
    /* empty or non-JSON body */
  }
  if (!response.ok) {
    const error = new Error((data && data.error) || `Request failed (${response.status}).`)
    error.status = response.status
    throw error
  }
  return data
}
