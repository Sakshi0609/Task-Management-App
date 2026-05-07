import { useState } from 'react'

const PRIORITY_DOT   = { high: 'bg-rose-500', medium: 'bg-amber-500', low: 'bg-emerald-500' }
const PRIORITY_BADGE = {
  high:   'text-rose-600 dark:text-rose-400 bg-rose-500/10',
  medium: 'text-amber-600 dark:text-amber-400 bg-amber-500/10',
  low:    'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10',
}

export default function TaskItem({ task, onToggle, onDelete, onEdit, index, onReorder }) {
  const [editing,   setEditing]   = useState(false)
  const [editValue, setEditValue] = useState(task.title)
  const [dragOver,  setDragOver]  = useState(false)

  const isOverdue  = task.dueDate && !task.completed && new Date(task.dueDate) < new Date()
  const formatDate = d => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

  const handleSave = () => {
    const trimmed = editValue.trim()
    if (trimmed && trimmed !== task.title) onEdit(task.id, trimmed)
    setEditing(false)
  }

  return (
    <li
      draggable
      onDragStart={e => e.dataTransfer.setData('text/plain', index)}
      onDragOver={e => { e.preventDefault(); setDragOver(true) }}
      onDragLeave={() => setDragOver(false)}
      onDrop={e => {
        e.preventDefault(); setDragOver(false)
        const from = parseInt(e.dataTransfer.getData('text/plain'))
        if (from !== index) onReorder(from, index)
      }}
      className={`task-enter group flex items-center gap-3 border rounded-xl px-4 py-3 transition-all cursor-grab active:cursor-grabbing
        ${dragOver ? 'border-violet-500/60 bg-violet-500/5' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${PRIORITY_DOT[task.priority] || 'bg-slate-400'}`} />

      <button onClick={() => onToggle(task.id)}
        className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all
          ${task.completed ? 'bg-violet-500 border-violet-500' : 'border-slate-300 dark:border-slate-600 hover:border-violet-500'}`}>
        {task.completed && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      {editing ? (
        <>
          <input autoFocus value={editValue} onChange={e => setEditValue(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleSave(); if (e.key === 'Escape') { setEditValue(task.title); setEditing(false) } }}
            className="flex-1 bg-slate-100 dark:bg-slate-800 border border-violet-500/50 rounded-lg px-3 py-1 text-sm text-slate-900 dark:text-slate-100 outline-none"
          />
          <button onClick={handleSave} className="text-xs text-violet-500 hover:text-violet-400 font-medium transition-colors">Save</button>
          <button onClick={() => { setEditValue(task.title); setEditing(false) }} className="text-xs text-slate-400 hover:text-slate-600 transition-colors">Cancel</button>
        </>
      ) : (
        <>
          <div className="flex-1 min-w-0">
            <p className={`text-sm transition-all truncate ${task.completed ? 'text-slate-400 line-through' : 'text-slate-800 dark:text-slate-200'}`}>
              {task.title}
            </p>
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`font-mono text-xs px-1.5 py-0.5 rounded capitalize ${PRIORITY_BADGE[task.priority]}`}>{task.priority}</span>
              {task.dueDate && (
                <span className={`font-mono text-xs ${isOverdue ? 'text-rose-500' : 'text-slate-400'}`}>
                  {isOverdue ? '⚠ ' : ''}{formatDate(task.dueDate)}
                </span>
              )}
            </div>
          </div>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={() => setEditing(true)}
              className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 flex items-center justify-center text-xs transition-all">✏</button>
            <button onClick={() => onDelete(task.id)}
              className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-500 flex items-center justify-center text-xs transition-all">✕</button>
          </div>
        </>
      )}
    </li>
  )
}
