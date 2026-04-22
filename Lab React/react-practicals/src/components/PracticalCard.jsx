import { Link } from 'react-router-dom'

function PracticalCard({ practical }) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-slate-800">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
        Practical {practical.id}
      </p>
      <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-100">{practical.title}</h3>
      <p className="mb-4 min-h-12 text-sm text-slate-600 dark:text-slate-300">{practical.description}</p>
      <Link
        to={`/practical/${practical.id}`}
        className="inline-flex items-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition group-hover:bg-blue-600 dark:bg-blue-600 dark:group-hover:bg-blue-500"
      >
        Open
      </Link>
    </article>
  )
}

export default PracticalCard
