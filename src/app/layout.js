import './globals.css'

export const metadata = {
  title: 'India Protest Tracker',
  description: 'A neutral, factual public record of major organized public movements in India.',
  keywords: 'India, protests, movements, tracker, public affairs, civil society',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body className="bg-slate-50 text-slate-900 font-sans antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

function Header() {
  return (
    <header className="bg-slate-900 text-white sticky top-0 z-50 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 via-green-600 to-blue-600 flex items-center justify-center text-sm flex-shrink-0">
            🗺️
          </div>
          <div>
            <div className="font-extrabold text-sm tracking-tight leading-none">India Protest Tracker</div>
            <div className="text-[9px] text-slate-400 tracking-widest uppercase leading-none mt-0.5">Public Movements Monitor</div>
          </div>
        </a>
        <nav className="flex items-center gap-1">
          <NavLink href="/">Tracker</NavLink>
          <NavLink href="/methodology">Methodology</NavLink>
          <NavLink href="/about">About</NavLink>
          <NavLink href="/suggest" highlight>Suggest</NavLink>
        </nav>
      </div>
    </header>
  )
}

function NavLink({ href, children, highlight }) {
  return (
    <a
      href={href}
      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
        highlight
          ? 'bg-blue-600 text-white hover:bg-blue-700'
          : 'text-slate-400 hover:text-white hover:bg-slate-800'
      }`}
    >
      {children}
    </a>
  )
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-slate-500">
          <div>
            <div className="font-bold text-slate-700 mb-2">India Protest Tracker</div>
            <p>A neutral, factual public record of organized public movements in India. Not affiliated with any political party or organization.</p>
          </div>
          <div>
            <div className="font-bold text-slate-700 mb-2">Navigate</div>
            <div className="space-y-1">
              <a href="/" className="block hover:text-slate-800">← Home</a>
              <a href="/methodology" className="block hover:text-slate-800">Methodology</a>
              <a href="/about" className="block hover:text-slate-800">About & Disclaimer</a>
              <a href="/suggest" className="block hover:text-slate-800">Suggest a Movement</a>
            </div>
          </div>
          <div>
            <div className="font-bold text-slate-700 mb-2">Disclaimer</div>
            <p>Data compiled from publicly available media sources. This is not an official record. Movement statuses may not reflect real-time ground conditions.</p>
          </div>
        </div>
        <div className="border-t border-slate-100 mt-6 pt-4 text-[10px] text-slate-400 text-center">
          Neutral · Factual · Non-Partisan · Updated periodically from public media sources
        </div>
      </div>
    </footer>
  )
}
