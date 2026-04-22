import { useState } from 'react'
import PracticalShell from '../../components/PracticalShell'

function Practical8ListsKeys() {
  const [topic, setTopic] = useState('')
  const [topics, setTopics] = useState([
    { id: crypto.randomUUID(), label: 'React Components' },
    { id: crypto.randomUUID(), label: 'React State' },
    { id: crypto.randomUUID(), label: 'React Props' },
  ])
  const [search, setSearch] = useState('')

  const addTopic = () => {
    if (!topic.trim()) return
    setTopics((prev) => [...prev, { id: crypto.randomUUID(), label: topic.trim() }])
    setTopic('')
  }

  const removeTopic = (id) => setTopics((prev) => prev.filter((item) => item.id !== id))

  const filteredTopics = topics.filter((item) => item.label.toLowerCase().includes(search.toLowerCase()))

  return (
    <PracticalShell id={8} title="Lists and Keys" description="S2 CO3: Dynamic rendering using unique keys.">
      <div className="max-w-lg space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/70">
        <div className="flex gap-2">
          <input
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            placeholder="Add new topic"
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-900"
          />
          <button onClick={addTopic} className="rounded-lg bg-blue-600 px-4 py-2 text-white">
            Add
          </button>
        </div>
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Filter topics..."
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-900"
        />
        <ul className="space-y-2">
          {filteredTopics.map((item) => (
            <li key={item.id} className="flex items-center justify-between rounded-lg bg-white p-3 text-sm shadow dark:bg-slate-900">
              <span>{item.label}</span>
              <button onClick={() => removeTopic(item.id)} className="rounded bg-rose-500 px-2 py-1 text-xs text-white">
                Remove
              </button>
            </li>
          ))}
          {!filteredTopics.length && <li className="text-sm text-slate-500">No matching topics.</li>}
        </ul>
      </div>
    </PracticalShell>
  )
}

export default Practical8ListsKeys
