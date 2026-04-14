import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'

export function LoginPage({ onLogin }) {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const onSubmit = (event) => {
    event.preventDefault()
    if (username === 'omar' && password === 'omar') {
      onLogin()
      navigate('/', { replace: true })
      return
    }
    setError('Invalid username or password')
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={onSubmit}>
        <h1>Admin Login</h1>
        <label className="field">
          <span className="field-label">Username</span>
          <input
            className="field-input"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Enter username"
          />
        </label>
        <label className="field">
          <span className="field-label">Password</span>
          <input
            type="password"
            className="field-input"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter password"
          />
        </label>
        {error ? <span className="field-error">{error}</span> : null}
        <Button type="submit" className="login-btn">
          Login
        </Button>
      </form>
    </main>
  )
}
