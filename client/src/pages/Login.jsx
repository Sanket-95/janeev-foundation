import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginAdmin } from '../data/api'
import { saveAdminSession } from '../utils/adminSession'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setError('')

    const result = await loginAdmin(form)
    if (result.ok) {
      saveAdminSession(result.token, result.username, result.role)
      navigate('/admin')
    } else {
      setStatus('idle')
      setError(result.error)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary-800 via-primary-700 to-primary-900 px-4 py-12">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-accent-400 via-accent-500 to-primary-600 text-2xl shadow-md">
            🌱
          </span>
          <h1 className="mt-4 text-xl font-extrabold text-primary-900">प्रशासक लॉगिन</h1>
          <p className="mt-1 text-sm text-primary-900/70">जाणीव फाउंडेशन, रत्नागिरी</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-semibold text-primary-900">युजरनेम</label>
            <input
              required
              autoFocus
              name="username"
              value={form.username}
              onChange={handleChange}
              className="w-full rounded-lg border border-primary-200 px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
              placeholder="युजरनेम टाका"
              autoComplete="username"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-primary-900">पासवर्ड</label>
            <div className="relative">
              <input
                required
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={handleChange}
                className="w-full rounded-lg border border-primary-200 px-4 py-2.5 pr-16 text-sm focus:border-primary-500 focus:outline-none"
                placeholder="पासवर्ड टाका"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute inset-y-0 right-0 px-3 text-xs font-semibold text-primary-700 hover:text-accent-600"
              >
                {showPassword ? 'लपवा' : 'दाखवा'}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full rounded-full bg-gradient-to-r from-primary-700 to-primary-900 px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 hover:from-primary-800 hover:to-primary-950 disabled:opacity-60"
          >
            {status === 'sending' ? 'लॉगिन होत आहे...' : 'लॉगिन करा'}
          </button>
        </form>
      </div>
    </div>
  )
}
