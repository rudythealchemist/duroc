import { ArrowRight, CalendarDays, ShieldCheck, MapPin, Building2, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Home() {
  const badges = [
    [CalendarDays, '7+ Years in Business', 'Est. 2019'],
    [MapPin, 'Queens & NYC Local', 'Five Boroughs'],
    [ShieldCheck, 'Free On-Site Estimates', 'No-obligation'],
    [Building2, 'Residential & Commercial', 'Full-service'],
  ] as const

  return (
    <main>
      <section className="hero-bg flex min-h-[660px] items-center text-white md:min-h-[720px]">
        <div className="mx-auto w-full max-w-[1180px] px-5 lg:px-8">
          <div className="max-w-[710px] py-16">
            <div className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[.22em] text-amber-custom"><span className="h-px w-10 bg-amber-custom" />Serving Queens & NYC Since 2019</div>
            <h1 className="text-[43px] leading-[1.04] tracking-[-.035em] sm:text-[58px] lg:text-[68px]">Quality Home Renovations & Remodeling in Queens & NYC</h1>
            <p className="mt-6 max-w-[600px] text-lg leading-8 text-slate-100 sm:text-xl">Licensed, reliable craftsmanship serving Flushing and the five boroughs since 2019.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/estimate" className="flex items-center justify-center gap-3 rounded-sm bg-amber-custom px-7 py-[17px] text-[15px] font-extrabold text-navy">Request Your Free Quote <ArrowRight className="h-5 w-5" /></Link>
              <Link to="/work" className="rounded-sm border border-white/40 px-7 py-[17px] text-center text-[15px] font-bold text-white hover:bg-white/10">View Our Work</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[1180px] grid-cols-2 divide-x divide-y divide-slate-200 md:grid-cols-4 md:divide-y-0">
          {badges.map(([Icon, title, sub], index) => {
            const content = (
              <>
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-amber-custom/15 text-navy"><Icon className="h-5 w-5" /></div>
                <div>
                  <div className="flex items-center gap-1 text-[12px] font-extrabold text-navy sm:text-[13px]">
                    {title}
                    {index === 0 && <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 text-slate-500" />}
                  </div>
                  <div className={`mt-1 text-[11px] ${index === 0 ? 'text-slate-600 group-hover:underline' : 'text-slate-500'}`}>
                    {index === 0 ? `${sub} · Verify company` : sub}
                  </div>
                </div>
              </>
            )

            // The first credibility badge links to the external company directory.
            return index === 0 ? (
              <a
                key={title}
                href="https://www.nycompanyregistry.com/companies/hard-knock-duroc-home-renovation-inc/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Verify Hard Knock Duroc Home Renovation Inc. on the company directory (opens in a new tab)"
                className="group flex min-h-[112px] items-center gap-3 px-4 py-5 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-amber-custom sm:px-6"
              >
                {content}
              </a>
            ) : (
              <div key={title} className="flex min-h-[112px] items-center gap-3 px-4 py-5 sm:px-6">
                {content}
              </div>
            )
          })}
        </div>
      </section>
    </main>
  )
}
