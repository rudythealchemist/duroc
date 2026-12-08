import { useEffect, useState, type ReactNode } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const nav = [
  ['/', 'Home'],
  ['/services', 'Services'],
  ['/work', 'Recent Work'],
  ['/about', 'About'],
] as const

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    // Close the mobile menu and return to the top after each page change.
    setOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy/95 text-white backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1180px] items-center justify-between px-5 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-sm border-2 border-amber-custom">
              <span className="font-bold text-amber-custom">HKD</span>
            </div>
            <div className="leading-tight">
              <div className="text-[14px] font-bold uppercase tracking-[.08em] sm:text-[16px]">Hard Knock Duroc</div>
              <div className="mt-1 text-[9px] uppercase tracking-[.22em] text-slate-300 sm:text-[10px]">Home Renovation Inc.</div>
            </div>
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map(([to, label]) => (
              <NavLink key={to} to={to} className={({ isActive }) => `text-sm font-semibold ${isActive ? 'text-amber-custom' : 'text-slate-100 hover:text-white'}`}>{label}</NavLink>
            ))}
          </nav>
          <Link to="/estimate" className="hidden items-center gap-2 rounded-sm bg-amber-custom px-5 py-3 text-sm font-extrabold text-navy md:flex">
            Get a Free Estimate <ArrowRight className="h-4 w-4" />
          </Link>
          <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center md:hidden" aria-label="Toggle navigation">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav className="border-t border-white/10 bg-navy px-5 py-5 md:hidden">
            {nav.map(([to, label]) => <NavLink key={to} to={to} className="block border-b border-white/10 py-3 text-sm font-semibold">{label}</NavLink>)}
            <Link to="/estimate" className="mt-4 block rounded-sm bg-amber-custom py-3 text-center text-sm font-extrabold text-navy">Get a Free Estimate</Link>
          </nav>
        )}
      </header>
      {/* Keying by path restarts the entrance animation for each route. */}
      <div key={location.pathname} className="page-transition pt-[76px]">{children}</div>
      <footer className="bg-[#071827] text-white">
        <div className="mx-auto grid max-w-[1180px] gap-8 px-5 py-10 md:grid-cols-3 lg:px-8">
          <div><div className="text-lg font-bold">Hard Knock Duroc</div><div className="mt-1 text-[10px] uppercase tracking-[.22em] text-slate-400">Home Renovation Inc.</div></div>
          <div className="text-sm text-slate-300"><div className="text-xs font-bold uppercase tracking-[.15em] text-amber-custom">Location</div><p className="mt-2">Flushing, Queens, NY<br />Serving all five boroughs</p></div>
          <div className="md:text-right"><div className="text-xs font-bold uppercase tracking-[.15em] text-amber-custom">Contact</div><a className="mt-2 block text-sm" href="tel:+13479958448">(347) 995-8448</a><a className="mt-1 block text-sm" href="mailto:raldinehenry@gmail.com">raldinehenry@gmail.com</a></div>
        </div>
        <div className="border-t border-white/10"><div className="mx-auto flex max-w-[1180px] flex-col gap-2 px-5 py-5 text-[11px] text-slate-500 sm:flex-row sm:justify-between lg:px-8"><span>© {new Date().getFullYear()} Hard Knock Duroc Home Renovation Inc.</span><span>Queens • Brooklyn • The Bronx • Manhattan • Staten Island</span></div></div>
      </footer>
    </>
  )
}
