'use client'

import { useState, useEffect } from 'react'

interface Workout {
  id: string
  type: string
  duration: number
  calories: number
  date: string
  notes: string
}

export default function Home() {
  const [workouts, setWorkouts] = useState<Workout[]>([])
  const [formData, setFormData] = useState({
    type: 'running',
    duration: '',
    calories: '',
    notes: ''
  })

  useEffect(() => {
    const saved = localStorage.getItem('workouts')
    if (saved) {
      setWorkouts(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('workouts', JSON.stringify(workouts))
  }, [workouts])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newWorkout: Workout = {
      id: Date.now().toString(),
      type: formData.type,
      duration: parseInt(formData.duration),
      calories: parseInt(formData.calories),
      date: new Date().toISOString(),
      notes: formData.notes
    }

    setWorkouts([newWorkout, ...workouts])
    setFormData({
      type: 'running',
      duration: '',
      calories: '',
      notes: ''
    })
  }

  const deleteWorkout = (id: string) => {
    setWorkouts(workouts.filter(w => w.id !== id))
  }

  const totalWorkouts = workouts.length
  const totalMinutes = workouts.reduce((sum, w) => sum + w.duration, 0)
  const totalCalories = workouts.reduce((sum, w) => sum + w.calories, 0)
  const avgDuration = totalWorkouts > 0 ? Math.round(totalMinutes / totalWorkouts) : 0

  return (
    <div className="container">
      <div className="header">
        <h1>💪 Fitness Tracker</h1>
        <p>Track your workouts and achieve your fitness goals</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Workouts</h3>
          <div className="value">{totalWorkouts}</div>
        </div>
        <div className="stat-card">
          <h3>Total Minutes</h3>
          <div className="value">{totalMinutes}</div>
        </div>
        <div className="stat-card">
          <h3>Calories Burned</h3>
          <div className="value">{totalCalories}</div>
        </div>
        <div className="stat-card">
          <h3>Avg Duration</h3>
          <div className="value">{avgDuration} min</div>
        </div>
      </div>

      <div className="main-content">
        <div className="card">
          <h2>Log New Workout</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Workout Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                required
              >
                <option value="running">Running</option>
                <option value="cycling">Cycling</option>
                <option value="swimming">Swimming</option>
                <option value="weightlifting">Weightlifting</option>
                <option value="yoga">Yoga</option>
                <option value="hiit">HIIT</option>
                <option value="walking">Walking</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Duration (minutes)</label>
              <input
                type="number"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="30"
                min="1"
                required
              />
            </div>

            <div className="form-group">
              <label>Calories Burned</label>
              <input
                type="number"
                value={formData.calories}
                onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                placeholder="250"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label>Notes (optional)</label>
              <input
                type="text"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Felt great today!"
              />
            </div>

            <button type="submit" className="btn">Log Workout</button>
          </form>
        </div>

        <div className="card">
          <h2>Workout History</h2>
          <div className="workout-list">
            {workouts.length === 0 ? (
              <div className="empty-state">
                <p>No workouts logged yet. Start tracking!</p>
              </div>
            ) : (
              workouts.map(workout => (
                <div key={workout.id} className="workout-item">
                  <div className="workout-info">
                    <h4>{workout.type.charAt(0).toUpperCase() + workout.type.slice(1)}</h4>
                    <p>{workout.notes || 'No notes'}</p>
                  </div>
                  <div className="workout-meta">
                    <div className="duration">{workout.duration} min • {workout.calories} cal</div>
                    <div className="date">{new Date(workout.date).toLocaleDateString()}</div>
                    <button
                      className="delete-btn"
                      onClick={() => deleteWorkout(workout.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
