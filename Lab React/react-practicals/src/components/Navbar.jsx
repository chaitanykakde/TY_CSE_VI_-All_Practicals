import { Link, NavLink } from 'react-router-dom'

function Navbar({ darkMode, onToggleDarkMode }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-lg dark:border-slate-700 dark:bg-slate-900/85">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div>
          <Link to="/" className="text-lg font-bold text-slate-900 dark:text-slate-100">
            React Practical Lab
          </Link>
          <p className="text-xs text-slate-500 dark:text-slate-400">17 Isolated Practicals</p>
        </div>
        <div className="flex items-center gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-full px-3 py-1.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'
              }`
            }
          >
            Dashboard
          </NavLink>
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
          >
            {darkMode ? 'Light' : 'Dark'}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
