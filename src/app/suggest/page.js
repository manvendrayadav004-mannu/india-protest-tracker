'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CATEGORIES, STATES_LIST } from '@/lib/constants'

export default function SuggestPage() {
  const [form, setForm] = useState({ name: '', state: '', location: '', category: '', description: '', source: '' })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handle = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const submit = async () => {
    if (!form.name || !form.state || !form.description) {
      setError('Please fill in movement name, state, and description.')
      return
    }
    setError('')
    // In production you can hook this to an email service or just log locally
    // For now we simulate success
    setSubmitted(true)
  }

  if (submitted) return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <div className="text-5xl mb-4">✅</div>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-2">Submission received</h1>
      <p className="text-slate-500 text-sm mb-6">Thank you. We will review and consider adding this movement to the tracker.</p>
      <Link href="/" className="inline-block bg-blue-600 text-white font-bold px-5 py-2.5 rounded-lg text-sm hover:bg-blue-700 transition-colors">
        ← Back to Tracker
      </Link>
    </div>
  )

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-10">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 mb-6 transition-colors">
        ← Back to Tracker
      </Link>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Suggest a Movement</h1>
      <p className="text-sm text-slate-500 mb-8">Know of an organized public movement not yet tracked? Submit it for review. All submissions are moderated before publishing.</p>

      <div className="space-y-4">
        <Field label="Movement Name *">
          <input
            className={inputClass}
            placeholder="e.g. Telangana Farmers Water Rights Agitation"
            value={form.name}
            onChange={handle('name')}
          />
        </Field>

        <Field label="State *">
          <select className={inputClass} value={form.state} onChange={handle('state')}>
            <option value="">Select state…</option>
            {STATES_LIST.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </Field>

        <Field label="Location / District">
          <input
            className={inputClass}
            placeholder="e.g. Warangal district"
            value={form.location}
            onChange={handle('location')}
          />
        </Field>

        <Field label="Category">
          <select className={inputClass} value={form.category} onChange={handle('category')}>
            <option value="">Select category…</option>
            {Object.keys(CATEGORIES).map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>

        <Field label="Description *">
          <textarea
            className={`${inputClass} h-28 resize-none`}
            placeholder="Briefly describe the movement, its demands, and organizations involved."
            value={form.description}
            onChange={handle('description')}
          />
        </Field>

        <Field label="News Source Link">
          <input
            className={inputClass}
            placeholder="https://…"
            type="url"
            value={form.source}
            onChange={handle('source')}
          />
        </Field>

        {error && <p className="text-red-600 text-xs">{error}</p>}

        <button
          onClick={submit}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg text-sm transition-colors"
        >
          Submit Suggestion
        </button>
      </div>

      <p className="text-xs text-slate-400 mt-4 text-center">
        This tracker is non-partisan. Submissions must relate to organized collective public movements with documented media coverage.
      </p>
    </div>
  )
}

const inputClass = 'w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-slate-800'

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1.5">{label}</label>
      {children}
    </div>
  )
}
