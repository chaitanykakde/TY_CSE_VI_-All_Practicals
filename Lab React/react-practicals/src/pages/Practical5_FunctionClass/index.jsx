import { Component } from 'react'
import PracticalShell from '../../components/PracticalShell'

function FunctionalGreeting() {
  return (
    <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-900/30">
      <p className="font-semibold text-blue-700 dark:text-blue-300">Functional Component</p>
      <p className="mt-2 text-sm text-blue-600 dark:text-blue-200">Uses hooks and concise syntax. Great for modern React workflows.</p>
    </div>
  )
}

class ClassGreeting extends Component {
  state = { views: 0 }

  render() {
    return (
      <div className="rounded-xl border border-purple-200 bg-purple-50 p-4 dark:border-purple-800 dark:bg-purple-900/30">
        <p className="font-semibold text-purple-700 dark:text-purple-300">Class Component</p>
        <p className="mt-2 text-sm text-purple-600 dark:text-purple-200">Supports lifecycle methods and state management in OOP style.</p>
        <button
          type="button"
          onClick={() => this.setState((prev) => ({ views: prev.views + 1 }))}
          className="mt-3 rounded bg-purple-600 px-3 py-1 text-xs font-semibold text-white"
        >
          Class Clicks: {this.state.views}
        </button>
      </div>
    )
  }
}

function Practical5FunctionClass() {
  return (
    <PracticalShell id={5} title="Function and Class Components" description="S2 CO3: Understand both component types.">
      <div className="grid gap-4 md:grid-cols-2">
        <FunctionalGreeting />
        <ClassGreeting />
      </div>
    </PracticalShell>
  )
}

export default Practical5FunctionClass
