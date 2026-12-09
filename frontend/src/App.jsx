import { useState } from 'react'
import { api } from './api.js'
import Login from './Login.jsx'
import Claims from './Claims.jsx'

const LOGO_URL = 'https://web-app.sanlamallianz.com.ng/Travel/Images/AllianzTravelLogo.png'

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')))

  function handleLogin({ token, user }) {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
    setUser(user)
  }

  async function logout() {
    await api('/logout', { method: 'POST' }).catch(() => {})
    localStorage.clear()
    setUser(null)
  }

  if (!user) {
    return (
      <main className="login-shell">
        <section className="login-card">
          <img className="login-logo" src={LOGO_URL} alt="Sanlam Allianz Travel" />
          <p className="login-intro">Sign in to start your session</p>
          <Login onLogin={handleLogin} />
          <p className="login-caption">Claims and policy services</p>
        </section>
        <p className="login-copyright">Sanlam Allianz · Claims Portal</p>
      </main>
    )
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Sanlam Allianz Claims Portal">
          <img src={LOGO_URL} alt="Sanlam Allianz Travel" />
          <span className="brand-divider" />
          <span className="brand-title">Claims Portal</span>
        </a>
        <div className="account-menu">
          <div className="account-copy">
            <strong>{user.name}</strong>
            <span>{user.role}</span>
          </div>
          <button className="button button-outline" onClick={logout}>Log out</button>
        </div>
      </header>

      <main className="dashboard">
        <div className="page-heading">
          <div>
            <p className="eyebrow">Travel insurance</p>
            <h1>Claims overview</h1>
            <p className="page-description">File a claim and follow its progress from review to resolution.</p>
          </div>
          <span className="role-pill">{user.role === 'officer' ? 'Claims officer' : 'Customer account'}</span>
        </div>
        <Claims user={user} />
      </main>

      <footer className="site-footer">Sanlam Allianz · Claims Portal</footer>
    </div>
  )
}
