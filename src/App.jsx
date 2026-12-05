import { BrowserRouter } from 'react-router'
import AuthProvider from './auth/AuthProvider.jsx'
import AccountLayout from './components/AccountLayout.jsx'
import AppRoutes from './routes/AppRoutes.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AccountLayout>
          <AppRoutes />
        </AccountLayout>
      </AuthProvider>
    </BrowserRouter>
  )
}
