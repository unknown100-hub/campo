import { useState, useEffect } from 'react'
import '../components/loginpage.css'

/**
 * Campus Connect — sign-in page
 *
 * Visual concept: an index card pinned to a corkboard, the way campus
 * bulletin boards have always worked — this is just the digital version.
 *
 * Wire this up by replacing handleSubmit with your real auth call
 * (fetch, Supabase, NextAuth, whatever your backend expects).
 */
export default function LoginPage({ onSubmit, onGoogleSignIn, onSsoSignIn, initialEmail, registered }) {
  const [email, setEmail] = useState(() => initialEmail || '')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  function validate() {
    const next = {}
    if (!email.trim()) {
      next.email = 'Enter your campus email to continue.'
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      next.email = "That email's missing something — check for typos."
    }
    if (!password) {
      next.password = 'Enter your password to continue.'
    } else if (password.length < 8) {
      next.password = 'Passwords need at least 8 characters.'
    }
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
        await onSubmit({ email, password, remember })
      }
    } catch (err) {
      setErrors({ form: err?.message || "Couldn't sign you in. Try again." })
    } finally {
      setSubmitting(false)
    }
  }

  useEffect(() => {
    if (initialEmail) setEmail(initialEmail)
  }, [initialEmail])

  return (
    <div className="cc-page">
      <div className="cc-board-decor" aria-hidden="true">
        <div className="cc-flyer cc-flyer--1">
          <div className="cc-flyer-line" style={{ width: '80%' }} />
          <div className="cc-flyer-line" style={{ width: '60%' }} />
          <div className="cc-flyer-line" style={{ width: '70%' }} />
        </div>
        <div className="cc-flyer cc-flyer--2">
          <div className="cc-flyer-line" style={{ width: '90%' }} />
          <div className="cc-flyer-line" style={{ width: '50%' }} />
        </div>
        <div className="cc-tab-strip">
          <strong>STUDY GROUP</strong>
          Rm 214, Tue 7pm
          <div className="cc-tabs">
            <span className="cc-tab">555-0134</span>
            <span className="cc-tab cc-tab--torn" />
            <span className="cc-tab">555-0134</span>
            <span className="cc-tab cc-tab--torn" />
          </div>
        </div>
      </div>

      <div className="cc-card-wrap">
        <svg className="cc-pin" viewBox="0 0 26 26" aria-hidden="true">
          <circle cx="13" cy="11" r="7" fill="#c94a3c" />
          <circle cx="10.5" cy="8.5" r="2" fill="#e7a89e" opacity="0.7" />
          <rect x="12" y="16" width="2" height="7" rx="1" fill="#7a2f26" />
        </svg>

        <form className="cc-card" onSubmit={handleSubmit} noValidate>
          <p className="cc-eyebrow">Fall check-in is open —</p>
          <h1 className="cc-wordmark">Campus Connect</h1>
          <p className="cc-sub">Sign in with your campus email</p>
          {registered && (
            <p className="cc-success">Account created — please sign in.</p>
          )}

          <div className="cc-field">
            <label className="cc-field-label" htmlFor="cc-email">
              Campus email
            </label>
            <div className="cc-input-wrap">
              <input
                id="cc-email"
                className="cc-input"
                type="email"
                autoComplete="email"
                placeholder="you@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'cc-email-error' : undefined}
              />
            </div>
            {errors.email && (
              <p className="cc-error" id="cc-email-error">{errors.email}</p>
            )}
          </div>

          <div className="cc-field">
            <label className="cc-field-label" htmlFor="cc-password">
              Password
            </label>
            <div className="cc-input-wrap">
              <input
                id="cc-password"
                className="cc-input"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? 'cc-password-error' : undefined}
                style={{ paddingRight: '3.2rem' }}
              />
              <button
                type="button"
                className="cc-toggle-pw"
                onClick={() => setShowPassword((v) => !v)}
                aria-pressed={showPassword}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && (
              <p className="cc-error" id="cc-password-error">{errors.password}</p>
            )}
          </div>

          <div className="cc-row">
            <label className="cc-remember">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Remember me
            </label>
            <a className="cc-forgot" href="/forgot-password">
              Forgot password?
            </a>
          </div>

          {errors.form && <p className="cc-error" style={{ marginBottom: '1rem' }}>{errors.form}</p>}

          <button className="cc-submit" type="submit" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>

          <div className="cc-divider">or continue with</div>

          <div className="cc-sso">
            <button type="button" className="cc-sso-btn" onClick={onGoogleSignIn}>
              Google
            </button>
            <button type="button" className="cc-sso-btn" onClick={onSsoSignIn}>
              University SSO
            </button>
          </div>

          <p className="cc-footer">
            New here? <a href="/signup">Create an account</a>
          </p>
        </form>
      </div>
    </div>
  )
}