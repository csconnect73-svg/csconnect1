import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 text-center">
      <div>
        <p className="text-7xl font-black text-blue-950">404</p>
        <h1 className="mt-4 text-2xl font-bold text-slate-900">Page not found</h1>
        <p className="mt-3 max-w-md text-slate-600">
          The page you requested does not exist or may have moved.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-lg bg-blue-950 px-5 py-3 font-semibold text-white"
        >
          <ArrowLeft size={18} /> Return to Home
        </Link>
      </div>
    </main>
  )
}
