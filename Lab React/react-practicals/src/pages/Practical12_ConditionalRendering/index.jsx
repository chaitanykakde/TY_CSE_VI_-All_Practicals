import { useState } from 'react'
import PracticalShell from '../../components/PracticalShell'

function Practical12ConditionalRendering() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isPremium, setIsPremium] = useState(false)

  return (
    <PracticalShell id={12} title="Conditional Rendering" description="S2 CO5: Show and hide UI based on state.">
      <div className="max-w-xl rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/70">
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setIsLoggedIn((prev) => !prev)} className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white">
            {isLoggedIn ? 'Logout' : 'Login'}
          </button>
          <button
            onClick={() => setIsPremium((prev) => !prev)}
            className="rounded-lg bg-purple-600 px-4 py-2 font-medium text-white"
            disabled={!isLoggedIn}
          >
            {isPremium ? 'Disable Premium' : 'Enable Premium'}
          </button>
        </div>
        <div className="mt-4 rounded-lg bg-white p-4 dark:bg-slate-900">
          {isLoggedIn ? (
            <div>
              <p className="text-emerald-600">Welcome back! You are logged in.</p>
              {isPremium ? (
                <p className="mt-2 rounded bg-purple-100 p-2 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">Premium panel unlocked: streaming in 4K + no ads.</p>
              ) : (
                <p className="mt-2 rounded bg-amber-100 p-2 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">Upgrade to premium to unlock advanced features.</p>
              )}
            </div>
          ) : (
            <p className="text-amber-600">Please login to access private content.</p>
          )}
        </div>
      </div>
    </PracticalShell>
  )
}

export default Practical12ConditionalRendering
