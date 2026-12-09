import { useState } from 'react'
import { api } from './api.js'

export default function Login({ onLogin }) {
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    setError('')
    const body = Object.fromEntries(new FormData(e.target))
    try {
      onLogin(await api('/login', { method: 'POST', body }))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form className="login-form" onSubmit={submit}>
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" placeholder="Email" autoComplete="username" required />
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" placeholder="Password" autoComplete="current-password" required />
      {error && <p className="error" role="alert">{error}</p>}
      <button className="button button-primary">Log in</button>
    </form>
  )
}
