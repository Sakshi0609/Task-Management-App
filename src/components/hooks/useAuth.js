import { useState } from 'react'

const USERS_KEY = 'taskflow_users'
const getUsers  = () => { try { return JSON.parse(localStorage.getItem(USERS_KEY)) || [] } catch { return [] } }
const saveUsers = (u) => localStorage.setItem(USERS_KEY, JSON.stringify(u))

export default function useAuth() {
  const [user,    setUser]    = useState(() => { try { return JSON.parse(localStorage.getItem('taskflow_user')) } catch { return null } })
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')

  const login = async (email, password) => {
    setLoading(true); setError('')
    await new Promise(r => setTimeout(r, 800))
    const found = getUsers().find(u => u.email === email && u.password === password)
    if (!found) { setError('Invalid email or password'); setLoading(false); return false }
    const userData = { name: found.name, email: found.email }
    localStorage.setItem('taskflow_user', JSON.stringify(userData))
    setUser(userData); setLoading(false); return true
  }

  const register = async (name, email, password) => {
    setLoading(true); setError('')
    await new Promise(r => setTimeout(r, 800))
    const users = getUsers()
    if (users.find(u => u.email === email)) { setError('Email already registered'); setLoading(false); return false }
    saveUsers([...users, { name, email, password }])
    const userData = { name, email }
    localStorage.setItem('taskflow_user', JSON.stringify(userData))
    setUser(userData); setLoading(false); return true
  }

  const logout = () => { localStorage.removeItem('taskflow_user'); setUser(null) }

  return { user, loading, error, login, register, logout }
}