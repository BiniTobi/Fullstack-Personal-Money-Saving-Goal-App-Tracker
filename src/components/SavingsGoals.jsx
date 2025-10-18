import React, { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { Target, Sparkles, AlertCircle, Plus, Trash2 } from 'lucide-react'

export function SavingsGoals({ userId }) {
  const [goals, setGoals] = useState([])
  const [title, setTitle] = useState('')
  const [targetAmount, setTargetAmount] = useState('')
  const [savedAmount, setSavedAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (userId) {
      loadGoals()
    }
  }, [userId])

  const loadGoals = async () => {
    try {
      setError('')
      const { data, error } = await supabase
        .from('savings_goals')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (error) throw error
      setGoals(data || [])
    } catch (error) {
      console.error('Error loading goals:', error)
      setError('Failed to load savings goals. Please refresh the page.')
    }
  }

  const addGoal = async () => {
    if (!title || !targetAmount) {
      setError('Please fill in goal title and target amount')
      return
    }

    if (!userId) {
      setError('User not authenticated')
      return
    }

    setLoading(true)
    setError('')
    setSuccess('')
    
    try {
      const { data, error } = await supabase
        .from('savings_goals')
        .insert([
          {
            title,
            target_amount: parseFloat(targetAmount),
            saved_amount: parseFloat(savedAmount) || 0,
            currency: 'ETB',
            user_id: userId
          }
        ])
        .select()

      if (error) throw error

      setGoals(prev => [data[0], ...prev])
      setTitle('')
      setTargetAmount('')
      setSavedAmount('')
      setSuccess('Savings goal created successfully!')
      
      setTimeout(() => setSuccess(''), 3000)
    } catch (error) {
      console.error('Error adding goal:', error)
      setError(`Failed to create goal: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  const updateSavedAmount = async (id, newSavedAmount) => {
    try {
      const { error } = await supabase
        .from('savings_goals')
        .update({ saved_amount: parseFloat(newSavedAmount) || 0 })
        .eq('id', id)
        .eq('user_id', userId)

      if (error) throw error

      setGoals(prev => prev.map(goal => 
        goal.id === id ? {...goal, saved_amount: parseFloat(newSavedAmount) || 0} : goal
      ))
    } catch (error) {
      console.error('Error updating goal:', error)
      setError('Failed to update goal amount')
    }
  }

  const deleteGoal = async (id) => {
    try {
      const { error } = await supabase
        .from('savings_goals')
        .delete()
        .eq('id', id)
        .eq('user_id', userId)

      if (error) throw error

      setGoals(prev => prev.filter(goal => goal.id !== id))
      setSuccess('Goal deleted successfully!')
      setTimeout(() => setSuccess(''), 3000)
    } catch (error) {
      console.error('Error deleting goal:', error)
      setError('Failed to delete goal')
    }
  }

  const totalSaved = goals.reduce((sum, goal) => sum + goal.saved_amount, 0)
  const totalTarget = goals.reduce((sum, goal) => sum + goal.target_amount, 0)
  const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0

  return (
    <div className="savings-goals">
      <div className="panel sci-fi-panel">
        <div className="goals-header">
          <Target size={24} />
          <h2>NEPTUNE SAVINGS GOALS</h2>
          <p>Track your financial objectives across the galaxy</p>
        </div>

        {error && (
          <div className="error-message">
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        {success && (
          <div className="success-message">
            <Sparkles size={16} />
            {success}
          </div>
        )}

        {/* Create New Goal Form */}
        <div className="create-goal-form">
          <h3>
            <Plus size={18} />
            CREATE NEW GOAL
          </h3>
          
          <div className="input-group">
            <label>Goal Title</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What are you saving for? (e.g., New Spaceship, Planet Tour, etc.)"
              className="sci-fi-input"
              disabled={loading}
            />
          </div>

          <div className="input-row">
            <div className="input-group">
              <label>Target Amount (ETB)</label>
              <input 
                type="number" 
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
                placeholder="0.00"
                className="sci-fi-input"
                disabled={loading}
              />
            </div>

            <div className="input-group">
              <label>Currently Saved (ETB)</label>
              <input 
                type="number" 
                value={savedAmount}
                onChange={(e) => setSavedAmount(e.target.value)}
                placeholder="0.00"
                className="sci-fi-input"
                disabled={loading}
              />
            </div>
          </div>

          <button 
            onClick={addGoal} 
            className="sci-fi-button create-button"
            disabled={loading || !userId}
          >
            <Target size={16} />
            {loading ? 'CREATING...' : 'CREATE SAVINGS GOAL'}
          </button>
        </div>

        {/* Overall Progress */}
        {goals.length > 0 && (
          <div className="overall-progress">
            <h3>
              <Sparkles size={18} />
              FLEET PROGRESS OVERVIEW
            </h3>
            <div className="progress-bar large">
              <div 
                className="progress-fill"
                style={{ width: `${Math.min(overallProgress, 100)}%` }}
              ></div>
            </div>
            <div className="progress-stats">
              <div className="stat">
                <span className="stat-label">Total Saved</span>
                <span className="stat-value">{totalSaved} ETB</span>
              </div>
              <div className="stat">
                <span className="stat-label">Total Target</span>
                <span className="stat-value">{totalTarget} ETB</span>
              </div>
              <div className="stat">
                <span className="stat-label">Completion</span>
                <span className="stat-value highlight">{overallProgress.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        )}

        {/* Goals List */}
        <div className="goals-list">
          <h3>
            <Target size={18} />
            ACTIVE MISSION OBJECTIVES
          </h3>
          
          {goals.length === 0 ? (
            <div className="no-data">
              <Target size={48} />
              <p>No active savings goals</p>
              <span>Create your first goal to start tracking!</span>
            </div>
          ) : (
            <div className="goals-grid">
              {goals.map((goal) => {
                const progress = (goal.saved_amount / goal.target_amount) * 100
                const remaining = goal.target_amount - goal.saved_amount
                
                return (
                  <div key={goal.id} className="goal-card">
                    <div className="goal-card-header">
                      <h4>{goal.title}</h4>
                      <button 
                        onClick={() => deleteGoal(goal.id)}
                        className="delete-goal-button"
                        title="Delete goal"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    
                    <div className="goal-amounts">
                      <div className="amount-display">
                        <span className="saved">{goal.saved_amount} ETB</span>
                        <span className="separator">/</span>
                        <span className="target">{goal.target_amount} ETB</span>
                      </div>
                      {remaining > 0 && (
                        <div className="remaining">
                          {remaining} ETB remaining
                        </div>
                      )}
                    </div>

                    <div className="progress-section">
                      <div className="progress-bar">
                        <div 
                          className="progress-fill"
                          style={{ width: `${Math.min(progress, 100)}%` }}
                        ></div>
                      </div>
                      <div className="progress-text">
                        {progress.toFixed(1)}% Complete
                      </div>
                    </div>

                    <div className="goal-actions">
                      <input 
                        type="number" 
                        placeholder="Update saved amount..."
                        onChange={(e) => updateSavedAmount(goal.id, e.target.value)}
                        className="sci-fi-input small"
                      />
                    </div>

                    <div className="goal-meta">
                      Created: {new Date(goal.created_at).toLocaleDateString()}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}