import Parse from 'parse'

const appId = import.meta.env.VITE_APP_KEY?.trim()
const javascriptKey = import.meta.env.VITE_JS_KEY?.trim()

export const isAuthConfigured = Boolean(appId && javascriptKey)

if (isAuthConfigured) {
  Parse.initialize(appId, javascriptKey)
  Parse.serverURL = 'https://parseapi.back4app.com'
}

export async function signUp({ name, email, password }) {
  const user = new Parse.User()
  const account = await user.signUp({ name, email, username: email, password })
  return toAccount(account)
}

export async function logIn({ email, password }) {
  const user = await Parse.User.logIn(email, password, { usePost: true })
  return toAccount(user)
}

export function logOut() {
  return Parse.User.logOut()
}

export function getCurrentAccount() {
  return toAccount(Parse.User.current())
}

export async function restoreSession() {
  const token = Parse.User.current()?.getSessionToken()
  if (!token) return null

  try {
    return toAccount(await Parse.User.me(token))
  } catch (error) {
    if (error.code !== Parse.Error.INVALID_SESSION_TOKEN) throw error
    await logOut().catch(() => {
      // The SDK clears local storage before trying to revoke the invalid session.
    })
    return null
  }
}

function toAccount(user) {
  if (!user) return null

  return {
    name: user.get('name'),
    email: user.getEmail() || user.getUsername(),
  }
}

export function getAuthError(error) {
  switch (error.code) {
    case Parse.Error.OBJECT_NOT_FOUND:
      return 'The email or password is incorrect.'
    case Parse.Error.USERNAME_TAKEN:
    case Parse.Error.EMAIL_TAKEN:
      return 'An account with this email already exists. Log in instead.'
    case Parse.Error.CONNECTION_FAILED:
      return 'Could not reach Back4App. Check your connection and try again.'
    default:
      return error.message || 'Something went wrong. Please try again.'
  }
}
