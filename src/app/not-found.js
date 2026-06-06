import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="text-6xl mb-4">🗺️</div>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-2">Page Not Found</h1>
      <p className="text-slate-500 text-sm mb-6">The movement or page you're looking for doesn't exist.</p>
      <Link href="/" className="bg-blue-600 text-white font-bold px-5 py-2.5 rounded-lg text-sm hover:bg-blue-700 transition-colors">
        ← Back to Tracker
      </Link>
    </div>
  )
}
