import { useState } from 'react'
import PracticalShell from '../../components/PracticalShell'

function Practical13UseStateHook() {
  const [count, setCount] = useState(0)
  const [theme, setTheme] = useState('Light')
  const [status, setStatus] = useState('Learning hooks')
  const [likes, setLikes] = useState(0)

  return (
    <PracticalShell id={13} title="useState Hook Demo" description="S2 CO5: Counter and multiple state variables.">
      <div className="max-w-lg space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/70">
        <p className="text-3xl font-bold">Counter: {count}</p>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setCount((prev) => prev + 1)} className="rounded-lg bg-blue-600 px-4 py-2 text-white">Increment</button>
          <button onClick={() => setCount((prev) => prev - 1)} className="rounded-lg bg-indigo-600 px-4 py-2 text-white">Decrement</button>
          <button onClick={() => setCount(0)} className="rounded-lg bg-slate-300 px-4 py-2 dark:bg-slate-700">Reset</button>
        </div>
        <div className="rounded-lg bg-white p-3 text-sm dark:bg-slate-900">
          <p>Theme State: {theme}</p>
          <p>Status State: {status}</p>
          <p>Likes State: {likes}</p>
          <button onClick={() => setTheme((prev) => (prev === 'Light' ? 'Dark' : 'Light'))} className="mt-2 mr-2 rounded bg-purple-600 px-3 py-1 text-white">Toggle Theme</button>
          <button onClick={() => setStatus('State updated successfully')} className="mt-2 mr-2 rounded bg-emerald-600 px-3 py-1 text-white">Update Status</button>
          <button onClick={() => setLikes((prev) => prev + 1)} className="mt-2 rounded bg-rose-600 px-3 py-1 text-white">Like</button>
        </div>
      </div>
    </PracticalShell>
  )
}

export default Practical13UseStateHook
