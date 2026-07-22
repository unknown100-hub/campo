import { useState } from 'react'
import './signup.css'

export default function SignupPage({ onSubmit }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  function validate() {
    const next = {}
    if (!name.trim()) next.name = 'Enter your full name.'
    if (!email.trim()) next.email = 'Enter your campus email.'
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email address.'
    if (!password) next.password = 'Enter a password.'
    else if (password.length < 8) next.password = 'Passwords need at least 8 characters.'
    if (password !== confirm) next.confirm = 'Passwords do not match.'
    return next
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setSubmitting(true)
    try {
      if (onSubmit) {
        await onSubmit({ name, email, password })
      }
    } catch (err) {
      setErrors({ form: err?.message || "Couldn't create account. Try again." })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="cc-page">
      <div className="cc-card-wrap">
        <form className="cc-card" onSubmit={handleSubmit} noValidate>
          <p className="cc-eyebrow">Join Campus Connect —</p>
          <h1 className="cc-wordmark">Create an account</h1>
          <p className="cc-sub">Register with your campus email</p>

          <div className="cc-field">
            <label className="cc-field-label" htmlFor="cc-name">Full name</label>
            <div className="cc-input-wrap">
              <input id="cc-name" className="cc-input" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            {errors.name && <p className="cc-error">{errors.name}</p>}
          </div>

          <div className="cc-field">
            <label className="cc-field-label" htmlFor="cc-email">Campus email</label>
            <div className="cc-input-wrap">
              <input id="cc-email" className="cc-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            {errors.email && <p className="cc-error">{errors.email}</p>}
          </div>

          <div className="cc-field">
            <label className="cc-field-label" htmlFor="cc-password">Password</label>
            <div className="cc-input-wrap">
              <input id="cc-password" className="cc-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            {errors.password && <p className="cc-error">{errors.password}</p>}
          </div>

          <div className="cc-field">
            <label className="cc-field-label" htmlFor="cc-confirm">Confirm password</label>
            <div className="cc-input-wrap">
              <input id="cc-confirm" className="cc-input" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            </div>
            {errors.confirm && <p className="cc-error">{errors.confirm}</p>}
          </div>

          {errors.form && <p className="cc-error" style={{ marginBottom: '1rem' }}>{errors.form}</p>}

          <button className="cc-submit" type="submit" disabled={submitting}>{submitting ? 'Creating…' : 'Create account'}</button>

          <p className="cc-footer">Already have an account? <a href="/login">Sign in</a></p>
        </form>
      </div>
    </div>
  )
}
