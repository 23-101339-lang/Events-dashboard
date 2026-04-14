import { BrowserRouter } from 'react-router-dom'
import { useState } from 'react'
import { AppRoutes } from './routes/AppRoutes'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem('event_admin_auth') === 'true',
  )

  const handleLogin = () => {
    localStorage.setItem('event_admin_auth', 'true')
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    localStorage.removeItem('event_admin_auth')
    setIsAuthenticated(false)
  }

  return (
    <BrowserRouter>
      <AppRoutes
        isAuthenticated={isAuthenticated}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />
    </BrowserRouter>
  )
}

export default App
