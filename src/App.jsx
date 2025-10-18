import React from 'react'
import { useAuth } from './contexts/AuthContext'
import { Auth } from './components/Auth'
import { Dashboard } from './components/Dashboard'
import './App.css'

function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return <LoadingScreen />
  }

  return (
    <div className="neptune-app">
      {/* Animated Background */}
      <div className="stars-bg">
        <div className="star-field">
          <div className="layer"></div>
          <div className="layer"></div>
          <div className="layer"></div>
        </div>
      </div>

      <div className="container">
        {user ? <Dashboard /> : <Auth />}
      </div>
    </div>
  )
}

function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="stars-bg">
        <div className="star-field">
          <div className="layer"></div>
          <div className="layer"></div>
          <div className="layer"></div>
        </div>
      </div>
      <div className="loading-content">
        <div className="loading-spinner"></div>
        <h2>INITIALIZING NEPTUNE SYSTEMS...</h2>
        <p>Establishing secure connection</p>
      </div>
    </div>
  )
}

export default App