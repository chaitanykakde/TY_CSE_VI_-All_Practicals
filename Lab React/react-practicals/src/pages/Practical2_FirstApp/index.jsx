import { useState } from 'react'
import PracticalShell from '../../components/PracticalShell'

function FeatureChip({ text }) {
  return <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white">{text}</span>
}

function WelcomeWidget({ onCelebrate }) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-6 text-white shadow-xl">
      <h2 className="text-2xl font-bold">Hello React, Welcome to Your First App</h2>
      <p className="mt-2 max-w-xl text-blue-100">
        This starter module demonstrates component rendering, props, event handling, and dynamic UI updates.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <FeatureChip text="Reusable Components" />
        <FeatureChip text="Interactive UI" />
        <FeatureChip text="Responsive Design" />
      </div>
      <button
        type="button"
        onClick={onCelebrate}
        className="mt-6 rounded-lg bg-white px-4 py-2 font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-blue-50"
      >
        Render Success Message
      </button>
    </div>
  )
}

function Practical2FirstApp() {
  const [message, setMessage] = useState('')

  return (
    <PracticalShell id={2} title="Creating Your First React Program" description="S2 CO1, CO2: Component rendering basics.">
      <div className="space-y-4">
        <WelcomeWidget onCelebrate={() => setMessage('Your first React component rendered successfully.')} />
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Live Output</p>
          <p className="mt-2 text-lg font-semibold text-emerald-600">{message || 'Click the button to view output.'}</p>
        </div>
      </div>
    </PracticalShell>
  )
}

export default Practical2FirstApp
