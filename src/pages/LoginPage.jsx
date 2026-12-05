import { useAuth } from '../auth/useAuth.js'
import AuthForm from '../components/AuthForm.jsx'

export default function LoginPage() {
  const { logIn, authenticating, notice } = useAuth()

  return (
    <>
      <header className="card-header">
        <h1>Welcome back</h1>
        <p>Log in to your account.</p>
      </header>
      <AuthForm onSubmit={logIn} pending={authenticating} notice={notice} />
    </>
  )
}
