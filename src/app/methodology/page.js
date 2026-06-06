import Link from 'next/link'

export const metadata = {
  title: 'Methodology — India Protest Tracker',
  description: 'How movements are selected, verified, and documented on the India Protest Tracker.',
}

export default function MethodologyPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 mb-6 transition-colors">
        ← Back to Tracker
      </Link>

      <h1 className="text-2xl font-extrabold text-slate-900 mb-2">Methodology</h1>
      <p className="text-sm text-slate-500 mb-8">How movements are selected, categorized, and documented on this platform.</p>

      <div className="space-y-8">

        <Section title="Movement Selection Criteria">
          <p>A movement is included on this tracker when it meets all of the following criteria:</p>
          <ol className="list-decimal pl-4 space-y-2 text-slate-700">
            <li><strong>Organized collective action:</strong> The movement involves a recognizable group with stated demands, not a spontaneous or isolated incident.</li>
            <li><strong>Media coverage:</strong> The movement has been reported by at least two credible, independent news organizations.</li>
            <li><strong>Public significance:</strong> The movement addresses issues of broad public interest — policy, rights, governance, or social conditions — rather than purely private disputes.</li>
            <li><strong>Recency:</strong> Version 1 focuses on movements active within approximately the last 4–5 months, or ongoing movements with continuing public relevance.</li>
          </ol>
        </Section>

        <Section title="What Is Excluded">
          <ul className="list-disc pl-4 space-y-1 text-slate-700">
            <li>Isolated incidents or individual cases without organizational backing</li>
            <li>Movements with no verifiable media documentation</li>
            <li>Purely local disputes with no broader policy dimension</li>
            <li>Movements for which independent verification is not possible</li>
          </ul>
        </Section>

        <Section title="Neutrality Policy">
          <p>This platform applies a strict neutrality standard to all content:</p>
          <ul className="list-disc pl-4 space-y-1 text-slate-700">
            <li>Summaries describe documented facts and reported demands only.</li>
            <li>Editorial opinions, moral judgments, and value assessments are excluded.</li>
            <li>Language is chosen to be descriptive rather than evaluative.</li>
            <li>Both the demands of movement participants and the positions of governments or counterparties are documented where publicly available.</li>
            <li>Status labels (Ongoing, Subsided, Resolved) reflect observable public activity, not normative assessments.</li>
          </ul>
        </Section>

        <Section title="Source Standards">
          <p>Primary sources used include:</p>
          <ul className="list-disc pl-4 space-y-1 text-slate-700">
            <li>National newspapers of record (The Hindu, Indian Express, Hindustan Times, Times of India)</li>
            <li>Wire services and digital outlets (NDTV, The Wire, Scroll, The Print)</li>
            <li>Regional and specialized publications where relevant</li>
            <li>Official government statements and Supreme Court orders where applicable</li>
          </ul>
          <p>Social media, unverified blogs, and single-source reports are not used as primary documentation.</p>
        </Section>

        <Section title="Update Frequency">
          <p>This tracker is updated periodically — not in real time. Movement statuses and timelines reflect the best available information at the time of last update. Users requiring current information are encouraged to follow linked sources directly.</p>
        </Section>

        <Section title="Data Storage">
          <p>All movement data is stored in a local JSON file (<code className="bg-slate-100 px-1 rounded text-xs">/data/movements.json</code>) within the project. No external database or paid API is used. The full data is open and editable by the site owner.</p>
        </Section>

      </div>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div>
      <h2 className="text-base font-bold text-slate-900 mb-3 pb-2 border-b border-slate-100">{title}</h2>
      <div className="text-sm text-slate-600 leading-relaxed space-y-3">{children}</div>
    </div>
  )
}
