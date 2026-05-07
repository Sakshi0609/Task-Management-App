import { CheckCircle, Clock, AlertTriangle, ListTodo } from 'lucide-react'

export default function StatsCards({ tasks }) {
  const total     = tasks.length
  const completed = tasks.filter(t => t.completed).length
  const active    = tasks.filter(t => !t.completed).length
  const overdue   = tasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate) < new Date()).length
  const pct       = total ? Math.round(completed / total * 100) : 0

  const cards = [
    { label: 'Total tasks',  value: total,     icon: ListTodo,      accent: '#7c3aed', bg: 'bg-violet-50 dark:bg-violet-500/10',  ic: 'text-violet-500' },
    { label: 'Completed',    value: completed, icon: CheckCircle,   accent: '#059669', bg: 'bg-emerald-50 dark:bg-emerald-500/10', ic: 'text-emerald-500' },
    { label: 'Active',       value: active,    icon: Clock,         accent: '#0284c7', bg: 'bg-sky-50 dark:bg-sky-500/10',         ic: 'text-sky-500' },
    { label: 'Overdue',      value: overdue,   icon: AlertTriangle, accent: '#dc2626', bg: 'bg-rose-50 dark:bg-rose-500/10',       ic: 'text-rose-500' },
  ]

  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      {cards.map(({ label, value, icon: Icon, accent, bg, ic }) => (
        <div key={label}
          className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 transition-colors"
          style={{ borderLeft: `3px solid ${accent}` }}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-widest">{label}</p>
            <span className={`w-8 h-8 rounded-xl ${bg} ${ic} flex items-center justify-center`}>
              <Icon size={15} />
            </span>
          </div>
          <p className="text-3xl font-semibold text-slate-800 dark:text-white">{value}</p>
          {label === 'Completed' && (
            <div className="mt-2">
              <div className="h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
              </div>
              <p className="text-[10px] text-slate-400 mt-1">{pct}% of total</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}