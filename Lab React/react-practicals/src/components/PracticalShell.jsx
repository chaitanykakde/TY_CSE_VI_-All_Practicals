import { Link } from 'react-router-dom'

function PracticalShell({ id, title, description, children }) {
  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft dark:border-slate-700 dark:bg-slate-900">
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-blue-900 p-6 text-white dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
        <div className="mx-auto flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">Practical {id}</p>
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="text-sm text-slate-200">{description}</p>
          </div>
          <Link
            to="/"
            className="rounded-lg border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
      <div className="p-6">
        <div>
          {children}
        </div>
      </div>
    </section>
  )
}

export default PracticalShell
