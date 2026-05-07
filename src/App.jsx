import { useState } from 'react'
import useAuth           from './components/hooks/useAuth'
import useTheme          from './components/hooks/useTheme'
import useTasks          from './components/hooks/useTasks'
import Login             from './components/Pages/Login'
import DashboardLayout   from './components/Layouts/DashboardLayout'
import StatsCards        from './components/dashboard/StatsCards'
import ProductivityChart from './components/dashboard/ProductivityChart'
import TaskForm          from './components/tasks/TaskForm'
import TaskList          from './components/tasks/TaskList'
import FilterBar         from './components/tasks/FilterBar'

export default function App() {
  const { user, loading, error, login, register, logout } = useAuth()
  const { dark, toggle } = useTheme()

  if (!user) {
    return (
      <div className={dark ? 'dark' : ''}>
        <Login onLogin={login} onRegister={register} loading={loading} error={error} />
      </div>
    )
  }

  return <Dashboard dark={dark} toggle={toggle} user={user} logout={logout} />
}

function Dashboard({ dark, toggle, user, logout }) {
  const { tasks, addTask, toggleTask, deleteTask, editTask, clearDone, reorderTask } = useTasks()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = tasks.filter(t => {
    const matchFilter = filter === 'all' ? true : filter === 'active' ? !t.completed : t.completed
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

  return (
    <div className={dark ? 'dark' : ''}>
      <DashboardLayout dark={dark} toggleTheme={toggle} search={search} onSearch={setSearch} user={user} onLogout={logout}>
        <StatsCards tasks={tasks} />
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-4">
            <TaskForm onAdd={addTask} />
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 transition-colors">
              <FilterBar
                filter={filter} onFilterChange={setFilter}
                taskCount={filtered.length}
                hasCompleted={tasks.some(t => t.completed)}
                onClearCompleted={clearDone}
              />
              <TaskList
                tasks={filtered} onToggle={toggleTask}
                onDelete={deleteTask} onEdit={editTask} onReorder={reorderTask}
              />
            </div>
          </div>
          <div className="space-y-6">
            <ProductivityChart tasks={tasks} />
          </div>
        </div>
      </DashboardLayout>
    </div>
  )
}