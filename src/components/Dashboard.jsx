import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { SavingsGoals } from './SavingsGoals'  // Make sure this import is correct
import { Globe, LogOut } from 'lucide-react'

export function Dashboard() {
  const { user, signOut } = useAuth()

  const handleSignOut = async () => {
    await signOut()
  }

  if (!user) {
    return <div>Loading user data...</div>
  }

  return (
    <>
      {/* Header */}
      <header className="app-header">
        <div className="logo">
          <Globe className="logo-icon" />
          <div>
            <h1>NEPTUNE SAVINGS TRACKER</h1>
            <p className="user-email">Welcome, {user?.email}</p>
          </div>
        </div>
        <div className="header-actions">
          <button onClick={handleSignOut} className="sci-fi-button logout-button">
            <LogOut size={16} />
            LOGOUT
          </button>
        </div>
      </header>

      {/* Main Content - Only Savings Goals */}
      <main className="main-content">
        <SavingsGoals userId={user.id} />
      </main>
    </>
  )
}