import { useState } from 'react'
import { Link } from 'react-router'
import './AuthForm.css'

export default function AuthForm({ creatingAccount = false, onSubmit, pending, notice }) {
  const [error, setError] = useState('')
  const action = creatingAccount ? 'Create account' : 'Log in'
  const pendingAction = creatingAccount ? 'Creating account…' : 'Logging in…'
  const switchLabel = creatingAccount ? 'Log in' : 'Sign up'

  async function handleSubmit(event) {
    event.preventDefault()
    if (pending) return

    const fields = new FormData(event.currentTarget)
    const email = fields.get('email').trim().toLowerCase()
    const password = fields.get('password')
    const name = creatingAccount ? fields.get('name').trim() : ''

    if (creatingAccount && !name) {
      setError('Enter your name.')
      return
    }

    setError('')
    try {
      await onSubmit({ name, email, password })
    } catch (error) {
      setError(error.message)
    }
  }

  return (
    <>
      {notice && <p className="notice" role="status">{notice}</p>}
      <form className="auth-form" onSubmit={handleSubmit}>
        <fieldset disabled={pending}>
          {creatingAccount && (
            <label>
              Name
              <input name="name" autoComplete="name" placeholder="Your name" required />
            </label>
          )}
          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="username"
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete={creatingAccount ? 'new-password' : 'current-password'}
              required
            />
          </label>
          {error && <p className="error" role="alert">{error}</p>}
          <button type="submit">{pending ? pendingAction : action}</button>
        </fieldset>
      </form>
      <p className="auth-form-switch">
        {creatingAccount ? 'Already have an account?' : 'New here?'}{' '}
        {pending ? (
          <span>{switchLabel}</span>
        ) : (
          <Link to={creatingAccount ? '/login' : '/signup'}>{switchLabel}</Link>
        )}
      </p>
    </>
  )
}
