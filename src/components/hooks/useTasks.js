import { useState } from 'react'

const SAMPLE = [
  { id: 1, title: 'Design system audit', priority: 'high',   dueDate: '2026-05-08', completed: false },
  { id: 2, title: 'Component library setup', priority: 'medium', dueDate: '2026-05-10', completed: true },
  { id: 3, title: 'Accessibility review', priority: 'high',  dueDate: '2026-05-06', completed: false },
  { id: 4, title: 'Write Storybook docs', priority: 'low',   dueDate: '2026-05-15', completed: false },
  { id: 5, title: 'Dark mode tokens', priority: 'medium',    dueDate: '2026-05-12', completed: true },
]

export default function useTasks() {
  const [tasks, setTasks] = useState(SAMPLE)

  const addTask    = (t)       => setTasks(p => [...p, { ...t, id: Date.now(), completed: false }])
  const toggleTask = (id)      => setTasks(p => p.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  const deleteTask = (id)      => setTasks(p => p.filter(t => t.id !== id))
  const editTask   = (id, title) => setTasks(p => p.map(t => t.id === id ? { ...t, title } : t))
  const clearDone  = ()        => setTasks(p => p.filter(t => !t.completed))
  const reorderTask = (from, to) => setTasks(p => {
    const arr = [...p]
    arr.splice(to, 0, arr.splice(from, 1)[0])
    return arr
  })

  return { tasks, addTask, toggleTask, deleteTask, editTask, clearDone, reorderTask }
}