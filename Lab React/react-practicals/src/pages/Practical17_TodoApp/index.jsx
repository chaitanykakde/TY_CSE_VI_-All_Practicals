import { useEffect, useMemo, useState } from 'react'
import PracticalShell from '../../components/PracticalShell'

const FILTERS = ['All', 'Pending', 'Completed']

function Practical17TodoApp() {
  const [task, setTask] = useState('')
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todo-practical-items')
    return saved ? JSON.parse(saved) : []
  })
  const [filter, setFilter] = useState('All')
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')

  const addTodo = () => {
    if (!task.trim()) return
    setTodos((prev) => [...prev, { id: crypto.randomUUID(), title: task.trim(), done: false }])
    setTask('')
  }

  const toggleTodo = (id) => {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)))
  }

  const deleteTodo = (id) => setTodos((prev) => prev.filter((todo) => todo.id !== id))

  const saveEdit = () => {
    if (!editText.trim()) return
    setTodos((prev) => prev.map((todo) => (todo.id === editingId ? { ...todo, title: editText.trim() } : todo)))
    setEditingId(null)
    setEditText('')
  }

  const visibleTodos = useMemo(() => {
    if (filter === 'Pending') return todos.filter((todo) => !todo.done)
    if (filter === 'Completed') return todos.filter((todo) => todo.done)
    return todos
  }, [todos, filter])

  useEffect(() => {
    localStorage.setItem('todo-practical-items', JSON.stringify(todos))
  }, [todos])

  return (
    <PracticalShell id={17} title="Premium Todo App" description="S2 CO3, CO5: Filtered, editable and persistent task manager.">
      <div className="max-w-2xl space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/70">
        <div className="flex gap-2">
          <input
            value={task}
            onChange={(event) => setTask(event.target.value)}
            placeholder="Enter new task"
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-blue-500 focus:ring-2 dark:border-slate-600 dark:bg-slate-900"
          />
          <button onClick={addTodo} className="rounded-lg bg-blue-600 px-4 py-2 text-white">Add</button>
        </div>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`rounded-full px-3 py-1 text-sm transition ${
                filter === tab ? 'bg-slate-900 text-white dark:bg-blue-600' : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <ul className="mt-4 space-y-2">
          {visibleTodos.map((todo) => (
            <li key={todo.id} className="rounded-lg bg-white p-3 shadow transition hover:shadow-md dark:bg-slate-900">
              <div className="flex items-center justify-between gap-3">
                <label className="flex flex-1 items-center gap-3">
                  <input type="checkbox" checked={todo.done} onChange={() => toggleTodo(todo.id)} className="h-4 w-4 accent-blue-600" />
                  {editingId === todo.id ? (
                    <input value={editText} onChange={(event) => setEditText(event.target.value)} className="w-full rounded border border-slate-300 px-2 py-1 text-sm dark:border-slate-700 dark:bg-slate-800" />
                  ) : (
                    <span className={`text-sm transition ${todo.done ? 'text-slate-400 line-through' : 'text-slate-800 dark:text-slate-100'}`}>
                      {todo.title}
                    </span>
                  )}
                </label>
                <div className="flex gap-2 text-xs">
                  {editingId === todo.id ? (
                    <button onClick={saveEdit} className="rounded bg-emerald-500 px-2 py-1 text-white">Save</button>
                  ) : (
                    <button
                      onClick={() => {
                        setEditingId(todo.id)
                        setEditText(todo.title)
                      }}
                      className="rounded bg-amber-500 px-2 py-1 text-white"
                    >
                      Edit
                    </button>
                  )}
                  <button onClick={() => deleteTodo(todo.id)} className="rounded bg-rose-500 px-2 py-1 text-white">Delete</button>
                </div>
              </div>
            </li>
          ))}
          {!visibleTodos.length && <li className="text-sm text-slate-500">No tasks in this section.</li>}
        </ul>
      </div>
    </PracticalShell>
  )
}

export default Practical17TodoApp
