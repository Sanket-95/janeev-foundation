import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { getWorkAreas, submitVolunteerForm } from '../data/api'

const initialForm = { name: '', phone: '', email: '', area: '', message: '' }

export default function Volunteer() {
  const workAreas = getWorkAreas()
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    await submitVolunteerForm(form)
    setStatus('sent')
    setForm(initialForm)
  }

  return (
    <>
      <PageHeader
        title="स्वयंसेवक बना"
        subtitle="तुमचा वेळ आणि कौशल्य समाजासाठी द्या — जाणीव फाउंडेशनसोबत जोडले जा"
      />

      <section className="section-container grid gap-12 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-extrabold text-primary-900">स्वयंसेवक का व्हावे?</h2>
          <ul className="mt-5 list-inside list-disc space-y-3 text-primary-900/85 marker:text-primary-500">
            <li>प्रत्यक्ष ग्रामीण भागात सामाजिक कार्याचा अनुभव घ्या.</li>
            <li>२५०+ स्वयंसेवकांच्या टीमचा भाग व्हा.</li>
            <li>शिक्षण, आरोग्य, पर्यावरण अशा तुमच्या आवडीच्या क्षेत्रात योगदान द्या.</li>
            <li>प्रमाणपत्र व सामाजिक ओळख मिळवा.</li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-primary-100 bg-white p-6 shadow-sm sm:p-8">
          <div>
            <label className="mb-1 block text-sm font-semibold text-primary-900">पूर्ण नाव</label>
            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-lg border border-primary-200 px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
              placeholder="तुमचे नाव"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-semibold text-primary-900">मोबाईल क्रमांक</label>
              <input
                required
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="w-full rounded-lg border border-primary-200 px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
                placeholder="98XXXXXXXX"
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
                placeholder="you@example.com"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-primary-900">आवडीचे कार्यक्षेत्र</label>
            <select
              name="area"
              value={form.area}
              onChange={handleChange}
              className="w-full rounded-lg border border-primary-200 px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
            >
              <option value="">निवडा</option>
              {workAreas.map((area) => (
                <option key={area.slug} value={area.slug}>{area.title}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-primary-900">संदेश</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={4}
              className="w-full rounded-lg border border-primary-200 px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none"
              placeholder="तुमच्याबद्दल थोडक्यात सांगा..."
            />
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full rounded-full bg-gradient-to-r from-primary-700 to-primary-900 px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:from-primary-800 hover:to-primary-950 disabled:opacity-60"
          >
            {status === 'sending' ? 'पाठवत आहे...' : 'नोंदणी करा'}
          </button>
          {status === 'sent' && (
            <p className="text-center text-sm font-semibold text-primary-600">
              धन्यवाद! आमची टीम लवकरच तुमच्याशी संपर्क साधेल.
            </p>
          )}
        </form>
      </section>
    </>
  )
}
