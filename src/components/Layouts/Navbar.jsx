import { Bell, Search } from 'lucide-react'
import ThemeToggle from '../common/ThemeToggle'

export default function Navbar({ dark, toggleTheme, search, onSearch }) {
  return (
    <header className="h-16 px-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-40 transition-colors">
      <div className="relative w-72">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={e => onSearch(e.target.value)}
          placeholder="Search tasks…"
          className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-slate-800 dark:text-slate-200 placeholder-slate-400 rounded-xl pl-9 pr-4 py-2 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-400/10 transition-all"
        />
      </div>
      <div className="flex items-center gap-3">
        <button className="relative w-9 h-9 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
          <Bell size={15} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-rose-500 rounded-full" />
        </button>
        <ThemeToggle dark={dark} toggle={toggleTheme} />
        <div className="flex items-center gap-2.5 pl-3 border-l border-slate-100 dark:border-slate-800">
          <div className="w-8 h-8 rounded-xl bg-violet-100 dark:bg-violet-500/20 flex items-center justify-center text-xs font-semibold text-violet-600 dark:text-violet-400">S</div>
          <div className="hidden lg:block">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200 leading-none">Sakshi</p>
            <p className="text-[11px] text-slate-400 mt-0.5">UI/UX · Frontend</p>
          </div>
        </div>
      </div>
    </header>
  )
}