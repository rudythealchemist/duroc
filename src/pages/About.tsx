import { Check } from 'lucide-react'

export function About() {
  return (
    <main className="bg-white py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <div className="relative">
          {/* https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=85 */}
          <img src="../src/assets/HKDhero.png" alt="Home renovation professional at work" className="h-[410px] w-full object-cover" />
          <div className="absolute -bottom-5 right-5 bg-amber-custom px-6 py-5 text-navy shadow-xl sm:right-[-20px]"><div className="text-4xl font-bold">7+</div><div className="mt-1 text-xs font-extrabold uppercase tracking-[.12em]">Years of experience</div></div>
        </div>
        <div className="lg:pl-10">
          <div className="text-xs font-extrabold uppercase tracking-[.2em] text-[#b87908]">Our Commitment</div>
          <h1 className="mt-3 text-4xl leading-tight text-navy lg:text-[48px]">Local work. Lasting quality.</h1>
          <p className="mt-6 text-base leading-8 text-slate-600">Hard Knock Duroc Home Renovation Inc., led by Donovan Samuels, brings dependable craftsmanship to homes and businesses across Flushing and New York City.</p>
          <div className="mt-7 grid gap-3 text-sm font-bold text-navy sm:grid-cols-2">
            {['Clear communication', 'Detailed project planning', 'Respect for your property', 'Reliable on-site work'].map(t => (
              <div key={t} className="flex items-center gap-3"><span className="grid h-6 w-6 place-items-center rounded-full bg-amber-custom"><Check className="h-4 w-4" /></span>{t}</div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
