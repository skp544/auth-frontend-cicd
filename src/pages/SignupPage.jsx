import { useAuth } from '../auth/useAuth.js'
import AuthForm from '../components/AuthForm.jsx'

export default function SignupPage() {
  const { signUp, authenticating } = useAuth()

  return (
    <>
      <header className="card-header">
        <h1>Create an account</h1>
        <p>Enter your details to get started.</p>
      </header>
      <AuthForm creatingAccount onSubmit={signUp} pending={authenticating} />
    </>
  )
}
