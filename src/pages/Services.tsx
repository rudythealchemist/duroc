import { Hammer, Bath, House, Layers, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const services = [
  [Hammer, 'Kitchen Remodeling', 'Custom layouts, cabinetry, countertops, and finishes designed around your routine.'],
  [Bath, 'Bathroom Renovations', 'Clean, durable bathrooms with thoughtful fixtures, tile, and storage.'],
  [House, 'Full Home & Basement Remodels', 'Coordinated renovations that add function, comfort, and lasting value.'],
  [Layers, 'Flooring, Drywall & Painting', 'Precision prep and polished finishes that bring every room together.'],
] as const

export function Services() {
  return (
    <main className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-[1180px] px-5 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><div className="text-xs font-extrabold uppercase tracking-[.2em] text-[#b87908]">What We Do</div><h1 className="mt-3 text-4xl leading-tight text-navy lg:text-[48px]">Built for the way you live.</h1></div>
          <p className="max-w-[430px] text-sm leading-7 text-slate-600">From focused upgrades to complete transformations, every detail is planned and built with care.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map(([Icon, title, copy]) => (
            <article key={title} className="card-lift border-t-4 border-navy bg-white p-7">
              <div className="grid h-12 w-12 place-items-center rounded-sm bg-navy text-amber-custom"><Icon /></div>
              <h2 className="mt-7 text-xl text-navy">{title}</h2>
              <p className="mt-3 text-[13px] leading-6 text-slate-600">{copy}</p>
              <Link to="/estimate" className="mt-6 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.12em] text-navy">Get an estimate <ArrowRight className="h-4 w-4" /></Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
