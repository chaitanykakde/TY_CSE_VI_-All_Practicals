import { useState } from 'react'
import PracticalShell from '../../components/PracticalShell'

function Practical11Forms() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    course: '',
    semester: '',
    mode: 'offline',
    terms: false,
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  const onChange = (event) => {
    const { name, value, type, checked } = event.target
    // Support checkbox and standard input controls with one handler.
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (type === 'checkbox') setFormData((prev) => ({ ...prev, [name]: checked }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const nextErrors = {}
    if (formData.fullName.trim().length < 3) nextErrors.fullName = 'Name should be at least 3 characters.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nextErrors.email = 'Enter valid email.'
    if (!/^\d{10}$/.test(formData.phone)) nextErrors.phone = 'Phone must be 10 digits.'
    if (!formData.city.trim()) nextErrors.city = 'City is required.'
    if (!formData.course.trim()) nextErrors.course = 'Course is required.'
    if (!formData.semester) nextErrors.semester = 'Select semester.'
    if (!formData.terms) nextErrors.terms = 'You must accept terms.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const onSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return
    setSubmitted(formData)
  }

  return (
    <PracticalShell id={11} title="Smart Admission Form" description="S2 CO5: Controlled form with real-world validation feedback.">
      <form onSubmit={onSubmit} className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/70 md:grid-cols-2">
        <div>
          <input name="fullName" value={formData.fullName} onChange={onChange} placeholder="Full Name" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-blue-500 focus:ring-2 dark:border-slate-700 dark:bg-slate-900" />
          {errors.fullName && <p className="mt-1 text-xs text-rose-500">{errors.fullName}</p>}
        </div>
        <div>
          <input name="email" value={formData.email} onChange={onChange} placeholder="Email" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-blue-500 focus:ring-2 dark:border-slate-700 dark:bg-slate-900" />
          {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}
        </div>
        <div>
          <input name="phone" value={formData.phone} onChange={onChange} placeholder="Phone (10 digits)" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-blue-500 focus:ring-2 dark:border-slate-700 dark:bg-slate-900" />
          {errors.phone && <p className="mt-1 text-xs text-rose-500">{errors.phone}</p>}
        </div>
        <div>
          <input name="city" value={formData.city} onChange={onChange} placeholder="City" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-blue-500 focus:ring-2 dark:border-slate-700 dark:bg-slate-900" />
          {errors.city && <p className="mt-1 text-xs text-rose-500">{errors.city}</p>}
        </div>
        <div>
          <input name="course" value={formData.course} onChange={onChange} placeholder="Course" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-blue-500 focus:ring-2 dark:border-slate-700 dark:bg-slate-900" />
          {errors.course && <p className="mt-1 text-xs text-rose-500">{errors.course}</p>}
        </div>
        <div>
          <select name="semester" value={formData.semester} onChange={onChange} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-blue-500 focus:ring-2 dark:border-slate-700 dark:bg-slate-900">
            <option value="">Select Semester</option>
            <option value="1">Semester 1</option>
            <option value="2">Semester 2</option>
            <option value="3">Semester 3</option>
            <option value="4">Semester 4</option>
          </select>
          {errors.semester && <p className="mt-1 text-xs text-rose-500">{errors.semester}</p>}
        </div>
        <div className="md:col-span-2">
          <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">Learning Mode</p>
          <div className="flex gap-3">
            {['offline', 'online', 'hybrid'].map((mode) => (
              <label key={mode} className="flex items-center gap-2 text-sm">
                <input type="radio" name="mode" value={mode} checked={formData.mode === mode} onChange={onChange} />
                {mode}
              </label>
            ))}
          </div>
        </div>
        <div className="md:col-span-2">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="terms" checked={formData.terms} onChange={onChange} />
            I agree to the terms and data policy.
          </label>
          {errors.terms && <p className="mt-1 text-xs text-rose-500">{errors.terms}</p>}
        </div>
        <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-500 md:col-span-2">Submit Application</button>
      </form>
      {submitted && (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
          Submission received for {submitted.fullName}. Mode: {submitted.mode}, Course: {submitted.course}, Semester: {submitted.semester}.
        </div>
      )}
    </PracticalShell>
  )
}

export default Practical11Forms
