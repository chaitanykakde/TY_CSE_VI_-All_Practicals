import { useState } from 'react'
import PracticalShell from '../../components/PracticalShell'

function ChildComponent({ message }) {
  return (
    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-900/30">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Child Component</p>
      <p className="text-sm text-emerald-700 dark:text-emerald-200">{message}</p>
    </div>
  )
}

function Practical6ParentChild() {
  const [parentMessage, setParentMessage] = useState('Message from Parent: React props make components reusable.')

  return (
    <PracticalShell id={6} title="Parent to Child Props" description="S2 CO3: Pass and render data via props.">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">Parent Component</p>
          <textarea
            value={parentMessage}
            onChange={(event) => setParentMessage(event.target.value)}
            rows={4}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-blue-500 focus:ring-2 dark:border-slate-600 dark:bg-slate-900"
          />
        </div>
        <ChildComponent message={parentMessage} />
      </div>
    </PracticalShell>
  )
}

export default Practical6ParentChild
