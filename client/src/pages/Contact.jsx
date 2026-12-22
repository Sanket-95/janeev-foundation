import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { getOrgInfo, submitContactForm } from '../data/api'

const initialForm = { name: '', phone: '', email: '', subject: '', message: '' }

export default function Contact() {
  const org = getOrgInfo()
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    await submitContactForm(form)
    setStatus('sent')
    setForm(initialForm)
  }

  return (
    <>
      <PageHeader title="संपर्क साधा" subtitle="तुमचे प्रश्न, सूचना किंवा सहकार्यासाठी आमच्याशी संपर्क साधा" />

      <section className="section-container grid gap-12 py-16 lg:grid-cols-2">
        <div className="space-y-5">
          <div className="rounded-xl border border-primary-100 bg-white p-6 shadow-md">
            <h3 className="font-bold text-primary-800">फोन</h3>
            <a href={`tel:${org.phone}`} className="mt-1 block text-primary-900/80 hover:text-primary-700">{org.phone}</a>
          </div>
          <div className="rounded-xl border border-primary-100 bg-white p-6 shadow-md">
            <h3 className="font-bold text-primary-800">ईमेल</h3>
            <a href={`mailto:${org.email}`} className="mt-1 block break-all text-primary-900/80 hover:text-primary-700">{org.email}</a>
          </div>
          <div className="rounded-xl border border-primary-100 bg-white p-6 shadow-md">
            <h3 className="font-bold text-primary-800">पत्ता</h3>
            <p className="mt-1 text-primary-900/80">{org.address}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-primary-100 bg-white p-6 shadow-md sm:p-8">
          <div>
            <label className="mb-1 block text-sm font-semibold text-primary-900">नाव</label>
            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-lg border border-primary-200 px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-semibold text-primary-900">मोबाईल</label>
              <input
                required
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="w-full rounded-lg border border-primary-200 px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-primary-900">ईमेल</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-lg border border-primary-200 px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-primary-900">विषय</label>
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              className="w-full rounded-lg border border-primary-200 px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-primary-900">संदेश</label>
            <textarea
              required
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={4}
              className="w-full rounded-lg border border-primary-200 px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full rounded-full bg-gradient-to-r from-primary-700 to-primary-900 px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 hover:from-primary-800 hover:to-primary-950 disabled:opacity-60"
          >
            {status === 'sending' ? 'पाठवत आहे...' : 'संदेश पाठवा'}
          </button>
          {status === 'sent' && (
            <p className="text-center text-sm font-semibold text-primary-600">
              धन्यवाद! आम्ही लवकरच तुमच्याशी संपर्क साधू.
            </p>
          )}
        </form>
      </section>
    </>
  )
}
