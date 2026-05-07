import Sidebar from './Sidebar'
import Navbar  from './Navbar'

export default function DashboardLayout({ children, dark, toggleTheme, search, onSearch }) {
  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-[#0a0f1e] transition-colors duration-300">
        <div className="flex">
          <Sidebar />
          <main className="flex-1 min-h-screen">
            <Navbar dark={dark} toggleTheme={toggleTheme} search={search} onSearch={onSearch} />
            <div className="p-6 lg:p-8 max-w-7xl mx-auto">{children}</div>
          </main>
        </div>
      </div>
    </div>
  )
}