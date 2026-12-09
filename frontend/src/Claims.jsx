import { useEffect, useState } from 'react'
import { api } from './api.js'

const NEXT = {
  submitted: ['under_review'],
  under_review: ['approved', 'rejected'],
  approved: ['paid'],
}

const label = (s) => s.replace('_', ' ')

export default function Claims({ user }) {
  const [claims, setClaims] = useState([])
  const [error, setError] = useState('')

  const load = () => api('/claims').then(setClaims).catch((e) => setError(e.message))

  useEffect(() => { load() }, [])

  // Runs an API call, then reloads the list. Returns true on success.
  async function run(request) {
    setError('')
    try {
      await request()
      await load()
      return true
    } catch (e) {
      setError(e.message)
      return false
    }
  }

  async function submit(e) {
    e.preventDefault()
    const form = e.target
    const body = Object.fromEntries(new FormData(form))
    if (await run(() => api('/claims', { method: 'POST', body }))) form.reset()
  }

  const setStatus = (id, status) =>
    run(() => api(`/claims/${id}/status`, { method: 'PATCH', body: { status } }))

  return (
    <div className="claims-layout">
      {user.role === 'customer' && (
        <section className="panel claim-form-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Claim centre</p>
              <h2>File a claim</h2>
            </div>
          </div>
          <form className="claim-form" onSubmit={submit}>
            <label htmlFor="policy_number">Policy number</label>
            <input id="policy_number" name="policy_number" placeholder="e.g. TRV-20481" required />
            <label htmlFor="amount">Claim amount</label>
            <input id="amount" name="amount" type="number" min="1" step="0.01" placeholder="Enter amount" required />
            <label htmlFor="description">What happened?</label>
            <textarea id="description" name="description" placeholder="Tell us what happened and when" required />
            <button className="button button-primary">Submit claim</button>
          </form>
        </section>
      )}

      {error && <p className="error alert-error" role="alert">{error}</p>}

      <section className="claim-list-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Your account</p>
            <h2>Claims</h2>
          </div>
          <span className="count-pill">{claims.length} {claims.length === 1 ? 'claim' : 'claims'}</span>
        </div>
        {claims.length === 0 && (
          <div className="empty-state">
            <span className="empty-icon" aria-hidden="true">✓</span>
            <strong>No claims yet</strong>
            <p>Claims you file will appear here with their latest status.</p>
          </div>
        )}
        {claims.map((c) => (
          <article className="claim-card" key={c.id}>
            <div className="claim-card-heading">
              <div>
                <span className="claim-reference">Claim #{c.id}</span>
                <h3>Policy {c.policy_number}</h3>
              </div>
              <span className={`status-pill status-${c.status}`}>{label(c.status)}</span>
            </div>
            <p className="claim-description">{c.description}</p>
            <div className="claim-details">
              {user.role === 'officer' && (
                <div><span>Customer</span><strong>{c.user?.name || '—'}</strong></div>
              )}
              <div><span>Claim amount</span><strong>{Number(c.amount).toLocaleString()}</strong></div>
            </div>
            {c.history?.length > 0 && (
              <div className="history">
                <h4>Status history</h4>
                <ol className="history-list">
                  {c.history.map((entry) => (
                    <li key={entry.id}>
                      <span className="history-dot" />
                      <span><strong>{label(entry.status)}</strong><small>{entry.user?.name}</small></span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {user.role === 'officer' && NEXT[c.status]?.length > 0 && (
              <div className="claim-actions">
                {NEXT[c.status].map((s) => (
                  <button className="button button-outline" key={s} onClick={() => setStatus(c.id, s)}>
                    Mark {label(s)}
                  </button>
                ))}
              </div>
            )}
          </article>
        ))}
      </section>
    </div>
  )
}
