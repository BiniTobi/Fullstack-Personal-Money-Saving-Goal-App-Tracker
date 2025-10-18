import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Zap, User, Lock, Mail } from 'lucide-react'

export function Auth() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const { signIn, signUp } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const { data, error } = isLogin 
        ? await signIn(email, password)
        : await signUp(email, password)

      if (error) throw error
      
      if (!isLogin) {
        setMessage('Check your email for verification link!')
      }
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-panel sci-fi-panel">
        <div className="auth-header">
          <Zap className="auth-icon" />
          <h2>NEPTUNE ACCESS</h2>
          <p>Enter your credentials to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group">
            <label>
              <Mail size={16} />
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="commander@neptune.space"
              className="sci-fi-input"
              required
            />
          </div>

          <div className="input-group">
            <label>
              <Lock size={16} />
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your access code"
              className="sci-fi-input"
              required
            />
          </div>

          {message && (
            <div className={`auth-message ${message.includes('Check your email') ? 'success' : 'error'}`}>
              {message}
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="sci-fi-button auth-button"
          >
            <User size={16} />
            {loading ? 'ACCESSING...' : isLogin ? 'LOGIN' : 'REGISTER'}
          </button>
        </form>

        <div className="auth-switch">
          <p>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="switch-button"
            >
              {isLogin ? 'Register' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}