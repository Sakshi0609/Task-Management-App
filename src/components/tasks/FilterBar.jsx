const FILTERS = [
  { key: 'all',       label: 'All' },
  { key: 'active',    label: 'Active' },
  { key: 'completed', label: 'Completed' },
]

export default function FilterBar({ filter, onFilterChange, taskCount, onClearCompleted, hasCompleted }) {
  return (
    <div className="flex items-center gap-2 mb-4 flex-wrap">
      <div className="flex bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl p-1 gap-1">
        {FILTERS.map(({ key, label }) => (
          <button key={key} onClick={() => onFilterChange(key)}
            className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-all
              ${filter === key
                ? 'bg-violet-600 text-white'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}>
            {label}
          </button>
        ))}
      </div>
      <span className="font-mono text-xs text-slate-400">{taskCount} task{taskCount !== 1 ? 's' : ''}</span>
      {hasCompleted && (
        <button onClick={onClearCompleted}
          className="ml-auto text-xs text-slate-400 hover:text-rose-500 transition-colors">
          clear done
        </button>
      )}
    </div>
  )
}