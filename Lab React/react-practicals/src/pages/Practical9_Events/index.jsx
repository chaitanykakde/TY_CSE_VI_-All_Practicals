import { useState } from 'react'
import PracticalShell from '../../components/PracticalShell'

function Practical9Events() {
  const [clickCount, setClickCount] = useState(0)
  const [name, setName] = useState('')
  const [hovering, setHovering] = useState(false)
  const [color, setColor] = useState('#4f46e5')

  return (
    <PracticalShell id={9} title="Event Handling in React" description="S2 CO4: Click, input and hover events.">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
          <p className="mb-2 text-sm font-medium">Click Event</p>
          <button onClick={() => setClickCount((prev) => prev + 1)} className="rounded-lg bg-blue-600 px-3 py-2 text-white">
            Click Me
          </button>
          <p className="mt-2 text-sm">Count: {clickCount}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
          <p className="mb-2 text-sm font-medium">Input Event</p>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Type your name"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-900"
          />
          <p className="mt-2 text-sm">Hello, {name || 'Guest'}!</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
          <p className="mb-2 text-sm font-medium">Hover Event</p>
          <div
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            style={{ backgroundColor: color }}
            className="rounded-lg p-3 text-center text-white transition-all"
          >
            Hover Here
          </div>
          <p className="mt-2 text-sm">{hovering ? 'Mouse is hovering.' : 'Mouse is not hovering.'}</p>
          <input type="color" value={color} onChange={(event) => setColor(event.target.value)} className="mt-2 h-8 w-12 cursor-pointer rounded border" />
        </div>
      </div>
    </PracticalShell>
  )
}

export default Practical9Events
