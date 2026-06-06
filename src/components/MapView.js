'use client'

import { useEffect, useRef } from 'react'
import { CATEGORIES } from '@/lib/constants'

export default function MapView({ movements, mode }) {
  const mapRef = useRef(null)
  const leafletMapRef = useRef(null)
  const layersRef = useRef({ markers: [], heat: [] })

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (leafletMapRef.current) return

    const L = require('leaflet')

    // Fix default icon path issue with Next.js
    delete L.Icon.Default.prototype._getIconUrl
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    })

    const map = L.map(mapRef.current, {
      center: [22.5, 82.5],
      zoom: 5,
      zoomControl: true,
      scrollWheelZoom: true,
    })

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap contributors © CARTO',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map)

    leafletMapRef.current = map
    return () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove()
        leafletMapRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (!leafletMapRef.current) return
    const L = require('leaflet')
    const map = leafletMapRef.current

    // Clear existing layers
    layersRef.current.markers.forEach(l => map.removeLayer(l))
    layersRef.current.heat.forEach(l => map.removeLayer(l))
    layersRef.current = { markers: [], heat: [] }

    movements.forEach(m => {
      const cat = CATEGORIES[m.category] || CATEGORIES['Other']
      const lat = m.state === 'Pan-India' ? 22.5 : m.lat
      const lng = m.state === 'Pan-India' ? 78.9 : m.lng

      // Heatmap circles
      if (mode === 'heatmap' || mode === 'both') {
        const circle = L.circle([lat, lng], {
          radius: 120000,
          color: cat.color,
          fillColor: cat.color,
          fillOpacity: 0.12,
          weight: 0,
        }).addTo(map)
        layersRef.current.heat.push(circle)
      }

      // Markers
      if (mode === 'marker' || mode === 'both') {
        const icon = L.divIcon({
          className: '',
          html: `
            <div style="
              background: ${cat.color};
              color: white;
              border-radius: 50%;
              width: 32px;
              height: 32px;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 14px;
              border: 2px solid white;
              box-shadow: 0 2px 8px rgba(0,0,0,0.25);
              cursor: pointer;
            ">${cat.icon}</div>
          `,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
          popupAnchor: [0, -20],
        })

        const statusColors = { Ongoing: '#ca8a04', Active: '#16a34a', Subsided: '#94a3b8', Resolved: '#2563eb' }
        const statusDot = statusColors[m.status] || '#94a3b8'

        const marker = L.marker([lat, lng], { icon })
          .addTo(map)
          .bindPopup(`
            <div style="font-family: Sora, sans-serif; min-width: 200px; padding: 4px;">
              <div style="font-weight: 700; font-size: 13px; color: #0f172a; margin-bottom: 6px; line-height: 1.4;">${m.title}</div>
              <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 8px;">
                <span style="background: ${cat.bg}; color: ${cat.color}; border-radius: 999px; padding: 2px 8px; font-size: 10px; font-weight: 700;">${cat.icon} ${m.category}</span>
                <span style="display: flex; align-items: center; gap: 4px; font-size: 10px; color: #475569;">
                  <span style="width:7px;height:7px;border-radius:50%;background:${statusDot};display:inline-block;"></span>
                  ${m.status}
                </span>
              </div>
              <div style="font-size: 11px; color: #475569; margin-bottom: 8px;">📍 ${m.location}, ${m.state}</div>
              <a href="/movements/${m.id}" style="display: inline-block; background: #1d4ed8; color: white; border-radius: 6px; padding: 5px 12px; font-size: 11px; font-weight: 700; text-decoration: none;">View Details →</a>
            </div>
          `, { maxWidth: 280 })

        layersRef.current.markers.push(marker)
      }
    })
  }, [movements, mode])

  return <div ref={mapRef} className="h-full w-full" />
}
