import { useState } from 'react'

const PRIORITIES = ['low', 'medium', 'high']
const PRIORITY_STYLES = {
  low:    'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
  medium: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
  high:   'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30',
}

export default function TaskForm({ onAdd }) {
  const [title,    setTitle]    = useState('')
  const [priority, setPriority] = useState('medium')
  const [dueDate,  setDueDate]  = useState('')
  const [open,     setOpen]     = useState(false)
  const [busy,     setBusy]     = useState(false)

  const handleAdd = async () => {
    const trimmed = title.trim()
    if (!trimmed) return
    setBusy(true)
    try {
      await onAdd({ title: trimmed, priority, dueDate })
      setTitle(''); setDueDate(''); setPriority('medium'); setOpen(false)
    } finally { setBusy(false) }
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 mb-6">
      <div className="flex gap-2">
        <input
          type="text" value={title} onChange={e => setTitle(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          onFocus={() => setOpen(true)}
          placeholder="Add a new task…" disabled={busy} maxLength={200}
          className="flex-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 outline-none focus:border-violet-500 transition-colors"
        />
        <button
          onClick={handleAdd} disabled={busy || !title.trim()}
          className="bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-all active:scale-95"
        >
          {busy ? '…' : '+ Add'}
        </button>
      </div>

      {open && (
        <div className="flex flex-wrap gap-3 mt-3 pt-3 border-t border-slate-200 dark:border-slate-800">
          <div className="flex gap-1.5">
            {PRIORITIES.map(p => (
              <button key={p} onClick={() => setPriority(p)}
                className={`text-xs font-medium px-3 py-1.5 rounded-lg border capitalize transition-all
                  ${priority === p ? PRIORITY_STYLES[p] : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>
                {p}
              </button>
            ))}
          </div>
          <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)}
            className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400 outline-none focus:border-violet-500 transition-colors [color-scheme:dark]"
          />
          <button onClick={() => setOpen(false)} className="ml-auto text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            collapse ↑
          </button>
        </div>
      )}
    </div>
  )
}
