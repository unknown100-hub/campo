import { useState } from 'react'
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import LoginPage from './components/loginpage'
import SignupPage from './components/signup'
import DashboardPage from './components/dashboard'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const AUTH_STORAGE_KEY = 'campo.auth'

function getStoredUser() {
  for (const storage of [localStorage, sessionStorage]) {
    try {
      const stored = storage.getItem(AUTH_STORAGE_KEY)
      if (stored) return JSON.parse(stored)
    } catch {
      storage.removeItem(AUTH_STORAGE_KEY)
    }
  }
  return null
}

async function request(path, body) {
  const response = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || 'The server could not complete that request.')
  return data
}

function LoginRoute({ onLogin }) {
  const navigate = useNavigate()
  const location = useLocation()

  async function handleLogin(credentials) {
    const { user, token } = await request('/auth/login', credentials)
    onLogin({ ...user, token }, credentials.remember)
    navigate('/dashboard', { replace: true })
  }

  return <LoginPage onSubmit={handleLogin} initialEmail={location.state?.email} registered={location.state?.registered} />
}

function SignupRoute() {
  const navigate = useNavigate()

  async function handleSignup(data) {
    await request('/auth/register', data)
    navigate('/login', { replace: true, state: { registered: true, email: data.email } })
  }

  return <SignupPage onSubmit={handleSignup} />
}

export default function App() {
  const [user, setUser] = useState(getStoredUser)

  function handleLogin(nextUser, remember) {
    const storage = remember ? localStorage : sessionStorage
    const otherStorage = remember ? sessionStorage : localStorage
    otherStorage.removeItem(AUTH_STORAGE_KEY)
    storage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser))
    setUser(nextUser)
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginRoute onLogin={handleLogin} />} />
        <Route path="/signup" element={<SignupRoute />} />
        <Route path="/dashboard" element={user ? <DashboardPage user={user} /> : <Navigate to="/login" replace />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  )
}
