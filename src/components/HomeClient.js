'use client'

import { useState, useMemo } from 'react'
import dynamic from 'next/dynamic'
import { CATEGORIES, STATUS_STYLES, STATES_LIST } from '@/lib/constants'
import MovementCard from '@/components/MovementCard'

const MapView = dynamic(() => import('@/components/MapView'), { ssr: false, loading: () => <MapPlaceholder /> })

function MapPlaceholder() {
  return (
    <div className="h-full w-full bg-blue-50 rounded-xl flex items-center justify-center text-slate-400 text-sm">
      Loading map…
    </div>
  )
}

export default function HomeClient({ movements, stats }) {
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('All')
  const [stateFilter, setStateFilter] = useState('All')
  const [mapMode, setMapMode] = useState('both')

  const filtered = useMemo(() =>
    movements.filter(m => {
      const q = search.toLowerCase()
      const matchSearch = !q || m.title.toLowerCase().includes(q) || m.state.toLowerCase().includes(q) || m.category.toLowerCase().includes(q) || m.summary.toLowerCase().includes(q)
      const matchCat = catFilter === 'All' || m.category === catFilter
      const matchState = stateFilter === 'All' || m.state === stateFilter
      return matchSearch && matchCat && matchState
    }), [movements, search, catFilter, stateFilter])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">

      {/* Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { icon: '📊', value: stats.total, label: 'Total Movements' },
          { icon: '🔴', value: stats.active, label: 'Ongoing / Active' },
          { icon: '🗺️', value: stats.states, label: 'States Affected' },
          { icon: '🏷️', value: Object.keys(CATEGORIES).length - 1, label: 'Categories' },
        ].map(s => (
          <div key={s.label} className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="text-xl mb-1">{s.icon}</div>
            <div className="text-2xl font-extrabold text-slate-900">{s.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 items-start">

        {/* Map — left 3 cols */}
        <div className="lg:col-span-3">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-sm text-slate-800">Movement Map</h2>
              <div className="flex gap-1.5">
                {['heatmap', 'marker', 'both'].map(m => (
                  <button
                    key={m}
                    onClick={() => setMapMode(m)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors capitalize ${
                      mapMode === m ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-[420px] rounded-xl overflow-hidden">
              <MapView movements={filtered} mode={mapMode} />
            </div>
            {/* Legend */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {Object.entries(CATEGORIES).slice(0, 9).map(([k, v]) => (
                <span
                  key={k}
                  className="text-[10px] px-2 py-0.5 rounded-full border flex items-center gap-1"
                  style={{ background: v.bg, color: v.color, borderColor: `${v.color}30` }}
                >
                  {v.icon} {k}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar — right 2 cols */}
        <div className="lg:col-span-2">
          {/* Search */}
          <input
            type="text"
            placeholder="🔍  Search movements, states, categories…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white mb-2.5"
          />

          {/* Filters */}
          <div className="flex gap-2 mb-3">
            <select
              value={catFilter}
              onChange={e => setCatFilter(e.target.value)}
              className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-slate-700"
            >
              <option value="All">All Categories</option>
              {Object.keys(CATEGORIES).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select
              value={stateFilter}
              onChange={e => setStateFilter(e.target.value)}
              className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-slate-700"
            >
              <option value="All">All States</option>
              {STATES_LIST.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* Results count */}
          <div className="text-[11px] text-slate-400 mb-2.5">
            Showing {filtered.length} of {movements.length} movements
          </div>

          {/* Movement list */}
          <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
            {filtered.length === 0
              ? (
                <div className="text-center py-12 text-slate-400 text-sm">
                  <div className="text-3xl mb-2">🔍</div>
                  No movements match your filters.
                </div>
              )
              : filtered.map(m => <MovementCard key={m.id} m={m} />)
            }
          </div>
        </div>
      </div>
    </div>
  )
}
