import { useAuth } from '../auth/useAuth.js'
import './HomePage.css'

export default function HomePage() {
  const { account, logOut, loggingOut, notice } = useAuth()

  return (
    <>
      <header className="card-header">
        <h1>{account.name ? `Welcome, ${account.name}` : 'Welcome'}</h1>
        <p>You’re logged in.</p>
      </header>
      <dl className="account-details">
        <dt>Email</dt>
        <dd>{account.email}</dd>
      </dl>
      {notice && <p className="error" role="alert">{notice}</p>}
      <button type="button" className="logout-button" onClick={logOut} disabled={loggingOut}>
        {loggingOut ? 'Logging out…' : 'Log out'}
      </button>
    </>
  )
}
