import { useEffect, useRef, useState } from 'react'
import {
  getAuthError,
  getCurrentAccount,
  isAuthConfigured,
  logIn,
  logOut,
  restoreSession,
  signUp,
} from '../services/back4appAuth.js'
import { AuthContext } from './useAuth.js'

export default function AuthProvider({ children }) {
  const sessionRequest = useRef(null)
  const [account, setAccount] = useState(undefined)
  const [sessionError, setSessionError] = useState('')
  const [notice, setNotice] = useState('')
  const [authenticating, setAuthenticating] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  useEffect(() => {
    if (!isAuthConfigured) return

    let active = true
    sessionRequest.current ??= restoreSession()
    sessionRequest.current.then(
      (restoredAccount) => {
        if (active) setAccount(restoredAccount)
      },
      () => {
        if (active) setSessionError('Could not check your session. Please try again.')
      },
    )

    return () => {
      active = false
    }
  }, [])

  async function authenticate(request, credentials) {
    setNotice('')
    setAuthenticating(true)
    try {
      setAccount(await request(credentials))
    } catch (error) {
      throw new Error(getAuthError(error), { cause: error })
    } finally {
      setAuthenticating(false)
    }
  }

  async function handleLogOut() {
    setNotice('')
    setLoggingOut(true)
    try {
      await logOut()
      setAccount(null)
    } catch (error) {
      const remainingAccount = getCurrentAccount()
      setAccount(remainingAccount)
      setNotice(remainingAccount
        ? getAuthError(error)
        : 'You were logged out on this device. Back4App could not confirm the logout.')
    } finally {
      setLoggingOut(false)
    }
  }

  const auth = {
    account,
    isConfigured: isAuthConfigured,
    sessionError,
    notice,
    authenticating,
    loggingOut,
    logIn: (credentials) => authenticate(logIn, credentials),
    signUp: (credentials) => authenticate(signUp, credentials),
    logOut: handleLogOut,
  }

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>
}
