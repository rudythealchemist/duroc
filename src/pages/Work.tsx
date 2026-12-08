import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

// Resolve local images through Vite so they receive production asset URLs.
const bathroomCompleteTowels = new URL('../assets/BathroomCompleteTowels.JPG', import.meta.url).href
const bathroomBefore = new URL('../assets/bathroomBefore.JPG', import.meta.url).href
const bathroomAfter = new URL('../assets/bathroomAfter.JPG', import.meta.url).href

const projects = [
  { category: 'Kitchens', title: 'Modern Queens Kitchen', location: 'Flushing, NY', image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1000&q=85' },
  { category: 'Bathrooms', title: 'Spa-Inspired Bathroom', location: 'Forest Hills, NY', image: '../src/assets/bathtub.jpg' },
  { category: 'Kitchens', title: 'Open-Concept Remodel', location: 'Bayside, NY', image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=85' },
  { category: 'Bathrooms', title: 'Contemporary En Suite', location: 'Fresh Meadows, NY', image: bathroomCompleteTowels },
  { category: 'Other', title: 'Hardwood Floor Renewal', location: 'Queens, NY', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85' },
  { category: 'Other', title: 'Exterior Home Update', location: 'New York, NY', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85' },
]

export function Work() {
  const [filter, setFilter] = useState('All')
  const [slider, setSlider] = useState(52)
  // "All" shows every project; the other tabs match their category.
  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter)

  return (
    <main className="bg-navy py-20 lg:py-28">
      <div className="mx-auto max-w-[1180px] px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><div className="text-xs font-extrabold uppercase tracking-[.2em] text-amber-custom">Recent Work</div><h1 className="mt-3 text-4xl text-white lg:text-[48px]">A portfolio of possibility.</h1></div>
          <div className="flex w-fit rounded-sm border border-white/15 p-1">
            {['All', 'Kitchens', 'Bathrooms'].map(t => (
              <button key={t} onClick={() => setFilter(t)} className={`rounded-sm px-4 py-2 text-xs font-bold ${filter === t ? 'bg-amber-custom text-navy' : 'text-white hover:bg-white/10'}`}>{t}</button>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map(p => (
            <article key={p.title} className="project-card group overflow-hidden bg-white">
              <div className="relative h-[290px] overflow-hidden">
                <img src={p.image} alt={p.title} className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute left-4 top-4 rounded-sm bg-navy/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.14em] text-white">{p.category}</div>
              </div>
              <div className="flex items-end justify-between px-5 py-5">
                <div><h2 className="text-lg text-navy">{p.title}</h2><p className="mt-1 text-xs text-slate-500">{p.location}</p></div>
                <div className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 text-navy"><ArrowRight className="h-4 w-4" /></div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 grid overflow-hidden rounded-sm border border-white/10 lg:grid-cols-[1fr_360px]">
          <div className="before-after">
            <img src={bathroomAfter} alt="Before renovation" />
            <div className="after-layer" style={{ width: `${slider}%` }}>
              {/* Scale the top image to the container so only its left portion is revealed. */}
              <img src={bathroomBefore} alt="After renovation" style={{ width: `${10000 / slider}%` }} />
            </div>
            <input className="range" type="range" min="5" max="95" value={slider} onChange={e => setSlider(Number(e.target.value))} aria-label="Before and after comparison" />
            <div className="slider-button" style={{ left: `${slider}%` }} />
            <div className="absolute bottom-4 left-4 z-20 rounded-sm bg-navy/85 px-3 py-2 text-[10px] font-bold uppercase tracking-[.15em] text-white">Before</div>
            <div className="absolute bottom-4 right-4 z-20 rounded-sm bg-amber-custom px-3 py-2 text-[10px] font-bold uppercase tracking-[.15em] text-navy">After</div>
          </div>
          <div className="flex flex-col justify-center bg-[#10283e] px-8 py-10 text-white">
            <div className="text-xs font-bold uppercase tracking-[.18em] text-amber-custom">Transformation</div>
            <h2 className="mt-4 text-3xl">See the difference detail makes.</h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">Drag the slider to compare a renovation transformation.</p>
          </div>
        </div>
      </div>
    </main>
  )
}
