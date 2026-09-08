import { useState } from 'react'
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import LoginPage from './components/loginpage'
import SignupPage from './components/signup'
import DashboardPage from './components/dashboard'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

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
    onLogin({ ...user, token })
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
  const [user, setUser] = useState(null)

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginRoute onLogin={setUser} />} />
        <Route path="/signup" element={<SignupRoute />} />
        <Route path="/dashboard" element={user ? <DashboardPage user={user} /> : <Navigate to="/login" replace />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  )
}
