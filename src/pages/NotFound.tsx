import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <main className="grid min-h-[60vh] place-items-center bg-cream px-5 text-center">
      <div><div className="text-sm font-bold uppercase tracking-[.2em] text-[#b87908]">404</div><h1 className="mt-3 text-4xl text-navy">Page not found</h1><Link to="/" className="mt-6 inline-block rounded-sm bg-amber-custom px-6 py-3 font-bold text-navy">Return Home</Link></div>
    </main>
  )
}
