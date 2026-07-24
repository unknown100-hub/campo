import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate, useNavigate, useLocation } from 'react-router-dom';
import LoginPage from './components/loginpage';
import SignupPage from './components/signup';
import DashboardPage from './components/dashboard';

function App() {
  const [authenticated, setAuthenticated] = useState(false)

  function LoginWrapper() {
    const navigate = useNavigate()
    const location = useLocation()
    const registered = location.state?.registered
    const initialEmail = location.state?.email
    const handleLogin = async (creds) => {
      // replace with real auth call
      await Promise.resolve()
      setAuthenticated(true)
      navigate('/dashboard', { replace: true })
    }
    return <LoginPage onSubmit={handleLogin} initialEmail={initialEmail} registered={registered} />
  }

  function SignupWrapper() {
    const navigate = useNavigate()
    const handleSignup = async (data) => {
      // replace with real registration call
      await Promise.resolve()
      navigate('/login', { replace: true, state: { registered: true, email: data?.email } })
    }
    return <SignupPage onSubmit={handleSignup} />
  }

  return (
    <>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginWrapper />} />
          <Route path="/signup" element={<SignupWrapper />} />
          <Route
            path="/dashboard"
            element={authenticated ? <DashboardPage /> : <Navigate to="/login" replace />}
          />
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </>
  )
}
export default App;