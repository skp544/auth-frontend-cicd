import { Navigate, Outlet, Route, Routes } from 'react-router'
import { useAuth } from '../auth/useAuth.js'
import HomePage from '../pages/HomePage.jsx'
import LoginPage from '../pages/LoginPage.jsx'
import SignupPage from '../pages/SignupPage.jsx'

function RequireAccount() {
  const { account } = useAuth()
  return account ? <Outlet /> : <Navigate to="/login" replace />
}

function RequireGuest() {
  const { account } = useAuth()
  return account ? <Navigate to="/" replace /> : <Outlet />
}

export default function AppRoutes() {
  const { account, isConfigured, sessionError } = useAuth()

  if (!isConfigured) {
    return (
      <header className="card-header">
        <h1>Back4App setup required</h1>
        <p>Add VITE_APP_KEY and VITE_JS_KEY to .env, then restart the app.</p>
      </header>
    )
  }

  if (sessionError) {
    return (
      <>
        <header className="card-header">
          <h1>Unable to connect</h1>
          <p role="alert">{sessionError}</p>
        </header>
        <button type="button" onClick={() => window.location.reload()}>Try again</button>
      </>
    )
  }

  if (account === undefined) {
    return <p role="status">Checking your session…</p>
  }

  return (
    <Routes>
      <Route element={<RequireAccount />}>
        <Route path="/" element={<HomePage />} />
      </Route>
      <Route element={<RequireGuest />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
