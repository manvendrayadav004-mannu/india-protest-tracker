import { CATEGORIES, STATUS_STYLES } from '@/lib/constants'
import Link from 'next/link'

export default function MovementCard({ m }) {
  const cat = CATEGORIES[m.category] || CATEGORIES['Other']
  const status = STATUS_STYLES[m.status] || STATUS_STYLES['Subsided']

  return (
    <Link href={`/movements/${m.id}`} className="block group">
      <div className="bg-white border border-slate-200 rounded-xl p-4 hover:border-slate-400 hover:shadow-md transition-all duration-150">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-sm text-slate-900 leading-snug group-hover:text-blue-700 transition-colors flex-1">
            {m.title}
          </h3>
          <span className={`flex-shrink-0 flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${status.bg} ${status.text}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
            {m.status}
          </span>
        </div>
        <div className="flex items-center gap-2 flex-wrap mb-2">
          <span
            className="text-[10px] font-bold px-2 py-0.5 rounded-full border flex items-center gap-1"
            style={{ background: cat.bg, color: cat.color, borderColor: `${cat.color}30` }}
          >
            {cat.icon} {m.category}
          </span>
          <span className="text-[11px] text-slate-500 flex items-center gap-1">
            📍 {m.state}
          </span>
          <span className="text-[11px] text-slate-400">
            since {m.startDate}
          </span>
        </div>
        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
          {m.summary}
        </p>
      </div>
    </Link>
  )
}
