import { getMovementById, getAllMovements } from '@/lib/movements'
import { CATEGORIES, STATUS_STYLES } from '@/lib/constants'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export async function generateStaticParams() {
  const movements = getAllMovements()
  return movements.map(m => ({ id: String(m.id) }))
}

export async function generateMetadata({ params }) {
  const m = getMovementById(params.id)
  if (!m) return { title: 'Not Found' }
  return {
    title: `${m.title} — India Protest Tracker`,
    description: m.summary,
  }
}

export default function MovementPage({ params }) {
  const m = getMovementById(params.id)
  if (!m) notFound()

  const cat = CATEGORIES[m.category] || CATEGORIES['Other']
  const status = STATUS_STYLES[m.status] || STATUS_STYLES['Subsided']
  const newsUrl = `https://news.google.com/search?q=${encodeURIComponent(m.title + ' India protest')}`

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">

      {/* Back */}
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 mb-6 transition-colors">
        ← Back to Tracker
      </Link>

      {/* Header */}
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span
          className="text-xs font-bold px-3 py-1 rounded-full border flex items-center gap-1"
          style={{ background: cat.bg, color: cat.color, borderColor: `${cat.color}40` }}
        >
          {cat.icon} {m.category}
        </span>
        <span className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${status.bg} ${status.text}`}>
          <span className={`w-2 h-2 rounded-full ${status.dot}`} />
          {m.status}
        </span>
      </div>

      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-2">
        {m.title}
      </h1>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500 mb-6">
        <span>📍 {m.location}, {m.state}</span>
        <span>📅 Started {m.startDate}</span>
      </div>

      {/* Latest News CTA */}
      <a
        href={newsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold px-5 py-2.5 rounded-lg transition-colors mb-8"
      >
        🔍 View Latest News →
      </a>

      <div className="space-y-8">

        {/* Summary */}
        <Section title="Summary">
          <p className="text-sm text-slate-700 leading-relaxed">{m.summary}</p>
        </Section>

        {/* Demands */}
        <Section title="Key Demands">
          <ul className="space-y-2">
            {m.demands.map((d, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="text-blue-500 mt-0.5 flex-shrink-0">→</span>
                {d}
              </li>
            ))}
          </ul>
        </Section>

        {/* Organizations */}
        <Section title="Organizations Involved">
          <div className="flex flex-wrap gap-2">
            {m.organizations.map((o, i) => (
              <span key={i} className="bg-slate-100 border border-slate-200 text-slate-700 text-xs px-3 py-1 rounded-full">
                {o}
              </span>
            ))}
          </div>
        </Section>

        {/* Stakeholders */}
        <Section title="Major Stakeholders">
          <div className="flex flex-wrap gap-2">
            {m.stakeholders.map((s, i) => (
              <span key={i} className="bg-slate-50 border border-slate-200 text-slate-600 text-xs px-3 py-1 rounded-full">
                {s}
              </span>
            ))}
          </div>
        </Section>

        {/* Timeline */}
        <Section title="Timeline">
          <div className="relative pl-5 border-l-2 border-slate-200 space-y-5">
            {m.timeline.map((t, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[23px] w-2.5 h-2.5 rounded-full bg-blue-500 border-2 border-white top-1" />
                <div className="text-xs font-bold text-blue-600 mb-0.5">{t.date}</div>
                <div className="text-sm text-slate-700 leading-relaxed">{t.event}</div>
              </div>
            ))}
          </div>
        </Section>

        {/* Sources */}
        <Section title="Sources & References">
          <div className="flex flex-wrap gap-2">
            {m.sources.map((s, i) => (
              <a
                key={i}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 bg-white border border-slate-200 hover:border-blue-400 text-blue-600 text-xs px-3 py-1.5 rounded-lg transition-colors"
              >
                {s.title} ↗
              </a>
            ))}
          </div>
        </Section>

      </div>

      {/* Bottom nav */}
      <div className="mt-10 pt-6 border-t border-slate-200 flex items-center justify-between">
        <Link href="/" className="text-sm text-slate-500 hover:text-slate-800 transition-colors">← Back to Tracker</Link>
        <a
          href={newsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-blue-600 hover:text-blue-800 font-semibold transition-colors"
        >
          Latest News →
        </a>
      </div>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div>
      <h2 className="text-[11px] font-bold text-slate-400 tracking-widest uppercase mb-3">{title}</h2>
      {children}
    </div>
  )
}
