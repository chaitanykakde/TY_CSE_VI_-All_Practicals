import { useEffect, useState } from 'react'
import PracticalShell from '../../components/PracticalShell'

function Practical7StateLifecycle() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [status, setStatus] = useState('Idle')
  const [mountTime] = useState(() => new Date().toLocaleTimeString())

  useEffect(() => {
    if (!isRunning) return undefined
    setStatus('Running')
    const timer = setInterval(() => setSeconds((prev) => prev + 1), 1000)
    return () => {
      clearInterval(timer)
      setStatus('Paused')
    }
  }, [isRunning])

  return (
    <PracticalShell id={7} title="State and Lifecycle" description="S2 CO3: useState + useEffect lifecycle simulation.">
      <div className="max-w-md rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/70">
        <p className="text-xs uppercase tracking-widest text-slate-500">Mounted at {mountTime}</p>
        <p className="mt-2 text-4xl font-bold text-blue-600 dark:text-blue-300">{seconds}s</p>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Lifecycle status: {status}</p>
        <div className="mt-4 flex gap-2">
          <button onClick={() => setIsRunning((prev) => !prev)} className="rounded-lg bg-blue-600 px-4 py-2 text-white">
            {isRunning ? 'Pause' : 'Start'}
          </button>
          <button
            onClick={() => {
              setSeconds(0)
              setIsRunning(false)
              setStatus('Reset')
            }}
            className="rounded-lg bg-slate-200 px-4 py-2 dark:bg-slate-700"
          >
            Reset
          </button>
        </div>
      </div>
    </PracticalShell>
  )
}

export default Practical7StateLifecycle
