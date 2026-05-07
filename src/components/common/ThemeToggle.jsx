import { Sun, Moon } from 'lucide-react'

export default function ThemeToggle({ dark, toggle }) {
  return (
    <button onClick={toggle} aria-label="Toggle theme"
      className={`relative w-14 h-7 rounded-full border transition-all duration-300 flex items-center
        ${dark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'}`}>
      <span className={`absolute w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300
        ${dark ? 'translate-x-7 bg-violet-500' : 'translate-x-1 bg-white border border-slate-200'}`}>
        {dark
          ? <Moon size={11} className="text-white" />
          : <Sun size={11} className="text-amber-500" />}
      </span>
    </button>
  )
}