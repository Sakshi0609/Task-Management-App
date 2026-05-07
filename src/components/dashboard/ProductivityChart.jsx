import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { day: 'Mon', tasks: 4 },
  { day: 'Tue', tasks: 7 },
  { day: 'Wed', tasks: 5 },
  { day: 'Thu', tasks: 9 },
  { day: 'Fri', tasks: 11 },
  { day: 'Sat', tasks: 6 },
]

function Ring({ pct }) {
  const r = 36, circ = 2 * Math.PI * r
  const dash = (pct / 100) * circ
  return (
    <div className="flex flex-col items-center justify-center py-2">
      <svg width="96" height="96" viewBox="0 0 96 96">
        <circle cx="48" cy="48" r={r} fill="none" stroke="currentColor" strokeWidth="8" className="text-slate-100 dark:text-slate-800" />
        <circle cx="48" cy="48" r={r} fill="none" stroke="#7c3aed" strokeWidth="8"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          transform="rotate(-90 48 48)" className="transition-all duration-700" />
        <text x="48" y="53" textAnchor="middle" fontSize="16" fontWeight="600" fill="#7c3aed">{pct}%</text>
      </svg>
      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">completion rate</p>
    </div>
  )
}

export default function ProductivityChart({ tasks }) {
  const total = tasks.length
  const done  = tasks.filter(t => t.completed).length
  const pct   = total ? Math.round(done / total * 100) : 0

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 transition-colors">
      <p className="text-xs text-slate-400 uppercase tracking-widest mb-0.5">Productivity</p>
      <h2 className="text-base font-semibold text-slate-800 dark:text-white mb-4">Weekly Progress</h2>

      <Ring pct={pct} />

      <div className="h-40 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#7c3aed" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0', boxShadow: 'none' }} />
            <Area type="monotone" dataKey="tasks" stroke="#7c3aed" strokeWidth={2} fill="url(#grad)" dot={{ r: 3, fill: '#7c3aed', strokeWidth: 0 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}