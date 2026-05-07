import { LayoutDashboard, CheckSquare, BarChart3, Settings, Zap } from 'lucide-react'

const menu = [
  { name: 'Dashboard', icon: LayoutDashboard, active: true },
  { name: 'Tasks',     icon: CheckSquare },
  { name: 'Analytics', icon: BarChart3 },
  { name: 'Settings',  icon: Settings },
]

export default function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col w-60 border-r border-slate-100 dark:border-slate-800/60 bg-white dark:bg-slate-900 min-h-screen sticky top-0 transition-colors">
      <div className="h-16 flex items-center gap-2.5 px-6 border-b border-slate-100 dark:border-slate-800/60">
        <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center">
          <Zap size={14} className="text-white" />
        </div>
        <span className="text-base font-semibold text-slate-800 dark:text-white tracking-tight">TaskFlow</span>
      </div>

      <nav className="flex-1 p-3 space-y-0.5">
        <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest px-3 pt-3 pb-1.5">Menu</p>
        {menu.map(({ name, icon: Icon, active }) => (
          <button key={name}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all
              ${active
                ? 'bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 font-medium'
                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200'}`}>
            <Icon size={16} />
            {name}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100 dark:border-slate-800/60">
        <div className="rounded-xl bg-violet-50 dark:bg-violet-500/10 border border-violet-100 dark:border-violet-500/20 p-4">
          <p className="text-xs text-violet-500 dark:text-violet-400 font-medium mb-1">Weekly streak</p>
          <p className="text-2xl font-semibold text-violet-700 dark:text-violet-300">92%</p>
          <div className="mt-2 h-1.5 bg-violet-100 dark:bg-violet-500/20 rounded-full overflow-hidden">
            <div className="h-full w-[92%] bg-violet-500 rounded-full" />
          </div>
        </div>
      </div>
    </aside>
  )
}