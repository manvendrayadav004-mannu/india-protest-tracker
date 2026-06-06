import Link from 'next/link'

export const metadata = {
  title: 'About — India Protest Tracker',
  description: 'About the India Protest Tracker project, its purpose, and disclaimer.',
}

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 mb-6 transition-colors">
        ← Back to Tracker
      </Link>

      <h1 className="text-2xl font-extrabold text-slate-900 mb-6">About This Project</h1>

      <div className="prose prose-slate prose-sm max-w-none space-y-8">

        <Section title="What Is This?">
          <p>The <strong>India Protest Tracker</strong> is a neutral, factual public record of major organized public movements, protests, agitations, strikes, and civil society mobilizations in India that receive significant media coverage.</p>
          <p>It serves two purposes: (1) to provide citizens, researchers, and journalists with an accessible, structured overview of ongoing public movements; and (2) to demonstrate skills in public affairs, political communication, and governance through a practical portfolio project.</p>
        </Section>

        <Section title="What This Is Not">
          <ul className="list-disc pl-4 space-y-1 text-slate-700">
            <li>This platform does not advocate for or against any movement, party, or ideology.</li>
            <li>It is not affiliated with any political party, government body, or civil society organization.</li>
            <li>It is not a real-time news service and is not updated continuously.</li>
            <li>It is not a legal or official record of any kind.</li>
          </ul>
        </Section>

        <Section title="Disclaimer">
          <p>All data on this platform is compiled from publicly available media reports and secondary sources. The summaries represent factual descriptions of documented events as reported in credible media outlets.</p>
          <p>Movement statuses (Ongoing, Active, Subsided, Resolved) reflect the best available information at the time of last update and may not reflect real-time ground conditions. Users are encouraged to verify information from primary news sources.</p>
          <p>This platform does not take editorial positions on the merits, legitimacy, or outcomes of any movement.</p>
        </Section>

        <Section title="Contact & Suggestions">
          <p>To suggest a movement for inclusion, use the <Link href="/suggest" className="text-blue-600 hover:underline">Suggest a Movement</Link> page. All submissions are reviewed before publishing.</p>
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
