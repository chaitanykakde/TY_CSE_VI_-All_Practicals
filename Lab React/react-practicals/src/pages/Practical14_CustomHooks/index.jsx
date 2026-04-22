import { useState } from 'react'
import PracticalShell from '../../components/PracticalShell'

// Reusable custom hook for any input field.
function useInput(initialValue) {
  const [value, setValue] = useState(initialValue)
  const onChange = (event) => setValue(event.target.value)
  const reset = () => setValue(initialValue)
  return { value, onChange, reset }
}

function useToggle(defaultValue = false) {
  const [value, setValue] = useState(defaultValue)
  const toggle = () => setValue((prev) => !prev)
  return { value, toggle }
}

function Practical14CustomHooks() {
  const email = useInput('')
  const skill = useInput('')
  const notifications = useToggle(true)

  return (
    <PracticalShell id={14} title="Build Your Custom Hook" description="S2 CO5: Reusable hook abstraction.">
      <div className="max-w-md space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/70">
        <input value={email.value} onChange={email.onChange} placeholder="Email" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-900" />
        <input value={skill.value} onChange={skill.onChange} placeholder="Favorite Skill" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-900" />
        <button onClick={notifications.toggle} className="rounded-lg bg-purple-600 px-4 py-2 text-white">
          Notifications: {notifications.value ? 'On' : 'Off'}
        </button>
        <button
          onClick={() => {
            email.reset()
            skill.reset()
          }}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          Reset Fields
        </button>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Preview: {email.value || 'email'} | {skill.value || 'skill'} | Alerts: {notifications.value ? 'enabled' : 'disabled'}
        </p>
      </div>
    </PracticalShell>
  )
}

export default Practical14CustomHooks
