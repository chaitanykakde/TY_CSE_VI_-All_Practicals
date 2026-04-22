import { useEffect, useState } from 'react'
import PracticalShell from '../../components/PracticalShell'

const buttonRows = [
  ['AC', 'DEL', '%', '/'],
  ['7', '8', '9', '*'],
  ['4', '5', '6', '-'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
]

function Practical3Calculator() {
  const [expression, setExpression] = useState('')
  const [result, setResult] = useState('0')

  const appendToken = (token) => {
    setExpression((prev) => `${prev}${token}`)
  }

  const evaluateExpression = () => {
    if (!expression.trim()) return
    try {
      const safeExpression = expression.replace(/%/g, '/100')
      const computed = Function(`"use strict"; return (${safeExpression})`)()
      setResult(String(Number.isFinite(computed) ? Number(computed.toFixed(6)) : 'Error'))
      setExpression(String(computed))
    } catch {
      setResult('Error')
    }
  }

  const handleButtonClick = (value) => {
    if (value === 'AC') {
      setExpression('')
      setResult('0')
      return
    }
    if (value === 'DEL') {
      setExpression((prev) => prev.slice(0, -1))
      return
    }
    if (value === '=') {
      evaluateExpression()
      return
    }
    appendToken(value)
  }

  useEffect(() => {
    const onKeyDown = (event) => {
      const allowed = '0123456789+-*/%.'
      if (allowed.includes(event.key)) appendToken(event.key)
      if (event.key === 'Enter') {
        event.preventDefault()
        evaluateExpression()
      }
      if (event.key === 'Backspace') setExpression((prev) => prev.slice(0, -1))
      if (event.key.toLowerCase() === 'c') {
        setExpression('')
        setResult('0')
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [expression])

  return (
    <PracticalShell id={3} title="Advanced Calculator Application" description="S2 CO2: Real keypad with expression evaluation and keyboard support.">
      <div className="mx-auto max-w-sm rounded-3xl bg-slate-950 p-4 shadow-2xl">
        <div className="rounded-2xl bg-slate-900 p-4 text-right">
          <p className="min-h-6 break-all text-sm text-slate-400">{expression || '0'}</p>
          <p className="mt-1 min-h-10 break-all text-3xl font-bold text-emerald-300">{result}</p>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2">
          {buttonRows.flat().map((button) => (
            <button
              key={button}
              type="button"
              onClick={() => handleButtonClick(button)}
              className={`rounded-xl py-3 text-lg font-semibold transition active:scale-95 ${
                button === '='
                  ? 'col-span-2 bg-blue-600 text-white hover:bg-blue-500'
                  : ['AC', 'DEL'].includes(button)
                    ? 'bg-rose-500/80 text-white hover:bg-rose-500'
                    : ['/', '*', '-', '+', '%'].includes(button)
                      ? 'bg-indigo-500/80 text-white hover:bg-indigo-500'
                      : 'bg-slate-800 text-slate-100 hover:bg-slate-700'
              }`}
            >
              {button}
            </button>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-slate-400">Tip: Use keyboard numbers/operators + Enter/Backspace/C</p>
      </div>
    </PracticalShell>
  )
}

export default Practical3Calculator
