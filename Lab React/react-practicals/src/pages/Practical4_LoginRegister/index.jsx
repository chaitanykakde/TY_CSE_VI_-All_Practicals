import { useState } from 'react'
import PracticalShell from '../../components/PracticalShell'

function Practical4LoginRegister() {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState({ type: '', text: '' })

  const onChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const nextErrors = {}
    if (!isLogin && formData.name.trim().length < 3) nextErrors.name = 'Enter minimum 3 characters.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nextErrors.email = 'Enter a valid email address.'
    if (formData.password.length < 6) nextErrors.password = 'Password must be at least 6 characters.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return
    setMessage({
      type: 'success',
      text: isLogin ? 'Login successful. Redirecting to dashboard...' : 'Account created successfully. Welcome!',
    })
  }

  return (
    <PracticalShell id={4} title="Modern Login and Registration" description="S2 CO2: Real-world auth UI with validation and password visibility.">
      <div className="mx-auto grid max-w-4xl overflow-hidden rounded-2xl border border-slate-200 shadow-lg dark:border-slate-700 md:grid-cols-2">
        <div className="bg-gradient-to-br from-blue-700 to-indigo-700 p-6 text-white">
          <p className="text-sm uppercase tracking-widest text-blue-100">{isLogin ? 'Sign in' : 'Create account'}</p>
          <h2 className="mt-2 text-2xl font-bold">{isLogin ? 'Welcome back' : 'Join the platform'}</h2>
          <p className="mt-2 text-blue-100">
            Google and Paytm inspired minimal authentication layout with practical form validation.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3 bg-white p-6 dark:bg-slate-900">
          <div className={`space-y-3 transition-all ${isLogin ? 'max-h-0 overflow-hidden opacity-0' : 'max-h-40 opacity-100'}`}>
            {!isLogin && (
              <div>
                <input
                  name="name"
                  value={formData.name}
                  onChange={onChange}
                  placeholder="Full name"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 outline-none ring-blue-500 focus:ring-2 dark:border-slate-700 dark:bg-slate-800"
                />
                {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name}</p>}
              </div>
            )}
          </div>
          <div>
            <input
              name="email"
              value={formData.email}
              onChange={onChange}
              placeholder="Email"
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 outline-none ring-blue-500 focus:ring-2 dark:border-slate-700 dark:bg-slate-800"
            />
            {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}
          </div>
          <div>
            <div className="flex rounded-lg border border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
              <input
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={onChange}
                placeholder="Password"
                className="w-full bg-transparent px-3 py-2 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="px-3 text-sm font-medium text-slate-600 dark:text-slate-300"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-xs text-rose-500">{errors.password}</p>}
          </div>
          <button type="submit" className="w-full rounded-lg bg-blue-600 py-2 font-semibold text-white transition hover:bg-blue-500">
            {isLogin ? 'Login' : 'Register'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsLogin((prev) => !prev)
              setErrors({})
              setMessage({ type: '', text: '' })
            }}
            className="w-full text-sm font-medium text-blue-600 dark:text-blue-400"
          >
            {isLogin ? "Don't have an account? Register" : 'Already registered? Login'}
          </button>
          {message.text && (
            <p className={`text-sm font-medium ${message.type === 'success' ? 'text-emerald-600' : 'text-rose-500'}`}>
              {message.text}
            </p>
          )}
        </form>
      </div>
    </PracticalShell>
  )
}

export default Practical4LoginRegister
