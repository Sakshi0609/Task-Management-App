import { useState } from 'react'

export default function Login({ onLogin, onRegister, loading, error }) {
  const [mode,     setMode]     = useState('login')
  const [name,     setName]     = useState('')
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [show,     setShow]     = useState(false)

  const handle = async () => {
    if (mode === 'login') await onLogin(email, password)
    else await onRegister(name, email, password)
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#080c14] flex items-center justify-center px-4">

      {/* Background glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-sm relative z-10">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-violet-800 mb-4 shadow-2xl shadow-violet-500/40">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M4 14L10 20L24 6" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="14" cy="14" r="12" stroke="white" strokeWidth="1.5" strokeOpacity="0.3"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">TaskFlow</h1>
          <p className="text-sm text-slate-500 mt-1">
            {mode === 'login' ? 'Welcome back 👋' : 'Start organizing your work'}
          </p>
        </div>

        {/* Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xl shadow-slate-200/60 dark:shadow-violet-500/5">

          {/* Mode toggle */}
          <div className="flex bg-slate-100 dark:bg-slate-800 rounded-xl p-1 mb-6 gap-1">
            {[{ key: 'login', label: 'Sign In' }, { key: 'register', label: 'Sign Up' }].map(({ key, label }) => (
              <button key={key} onClick={() => { setMode(key); setName(''); setEmail(''); setPassword('') }}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200
                  ${mode === key
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>
                {label}
              </button>
            ))}
          </div>

          <div className="space-y-4">

            {/* Name — register only */}
            <div className={`overflow-hidden transition-all duration-300 ${mode === 'register' ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'}`}>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">Full Name</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">👤</span>
                <input type="text" value={name} onChange={e => setName(e.target.value)}
                  placeholder="Sakshi Sharma"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">Email Address</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">✉️</span>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  onKeyDown={e => e.key === 'Enter' && handle()}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium text-slate-600 dark:text-slate-400">Password</label>
                {mode === 'login' && (
                  <button className="text-xs text-violet-500 hover:text-violet-400 transition-colors">Forgot password?</button>
                )}
              </div>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔒</span>
                <input type={show ? 'text' : 'password'} value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  onKeyDown={e => e.key === 'Enter' && handle()}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-10 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all"
                />
                <button onClick={() => setShow(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 text-xs transition-colors">
                  {show ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {/* Password strength */}
            {mode === 'register' && password.length > 0 && (
              <div className="space-y-1.5">
                <div className="flex gap-1">
                  {[1,2,3,4].map(i => (
                    <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                      password.length >= i * 2
                        ? password.length >= 8 ? 'bg-emerald-500' : password.length >= 6 ? 'bg-amber-500' : 'bg-rose-500'
                        : 'bg-slate-200 dark:bg-slate-700'}`}
                    />
                  ))}
                </div>
                <p className="text-xs text-slate-500">
                  {password.length < 4 ? 'Too short' : password.length < 6 ? 'Weak' : password.length < 8 ? 'Fair' : 'Strong ✓'}
                </p>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2.5 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 rounded-xl px-4 py-3">
                <span className="text-rose-500 text-sm flex-shrink-0">⚠</span>
                <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>
              </div>
            )}

            {/* Submit */}
            <button onClick={handle}
              disabled={loading || !email || !password || (mode === 'register' && !name)}
              className="w-full bg-gradient-to-r from-violet-600 to-violet-700 hover:from-violet-500 hover:to-violet-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded-xl transition-all duration-200 active:scale-95 shadow-lg shadow-violet-500/30 mt-1 flex items-center justify-center gap-2">
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3"/>
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                  </svg>
                  Please wait…
                </>
              ) : <>{mode === 'login' ? 'Sign In' : 'Create Account'} →</>}
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
            <span className="text-xs text-slate-400">or continue with</span>
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
          </div>

          {/* Social buttons */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: 'G', label: 'Google',  bg: 'hover:bg-red-50 dark:hover:bg-red-500/10 hover:border-red-200 dark:hover:border-red-500/30' },
              { icon: '𝕏', label: 'Twitter', bg: 'hover:bg-slate-100 dark:hover:bg-slate-700 hover:border-slate-300 dark:hover:border-slate-600' },
            ].map(({ icon, label, bg }) => (
              <button key={label}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-400 font-medium transition-all ${bg}`}>
                <span className="font-bold">{icon}</span>{label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-5">
          By continuing you agree to our{' '}
          <span className="text-violet-500 cursor-pointer hover:underline">Terms</span>{' '}and{' '}
          <span className="text-violet-500 cursor-pointer hover:underline">Privacy Policy</span>
        </p>
      </div>
    </div>
  )
}