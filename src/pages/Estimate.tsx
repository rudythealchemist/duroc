import { useState, type SubmitEvent } from 'react'
import { ArrowRight, Mail, Phone } from 'lucide-react'

export function Estimate() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    setStatus('sending')
    setErrorMessage('')

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          phone: formData.get('phone'),
          location: formData.get('location'),
          project: formData.get('project'),
          details: formData.get('details'),
        }),
      })
      // Read the response as text so the app can handle empty or non-JSON responses safely.
      const responseBody = await response.text()
      let result: { error?: string } = {}

      // Parse the response only when it contains content and extract an API error message if available.
      if (responseBody.trim()) {
        const parsed: unknown = JSON.parse(responseBody)
        if (
          typeof parsed === 'object' &&
          parsed !== null &&
          'error' in parsed &&
          typeof parsed.error === 'string'
        ) {
          result = { error: parsed.error }
        }
      }

      // Show the API's error message, or a fallback message if the response does not provide one.
      if (!response.ok) {
        throw new Error(result.error || 'Unable to send your request right now. Please try again.')
      }

      // Clear the form and show a success state after a successful submission.
      form.reset()
      setStatus('success')
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to send your request right now. Please try again.')
      setStatus('error')
    }
  }

  return (
    <main className="bg-cream py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 lg:grid-cols-[.75fr_1.25fr] lg:px-8">
        <div className="rounded-sm bg-navy p-8 text-white lg:p-10">
          <div className="text-xs font-extrabold uppercase tracking-[.2em] text-amber-custom">Start Your Project</div>
          <h1 className="mt-4 text-4xl leading-tight">Let's talk about your renovation.</h1>
          <p className="mt-5 text-sm leading-7 text-slate-300">Tell us what you're planning. We'll follow up to discuss your goals and schedule a free on-site estimate.</p>
          <div className="mt-9 space-y-5">
            <a href="tel:+13479958448" className="flex items-center gap-4 text-sm font-bold"><span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-amber-custom"><Phone className="h-5 w-5" /></span>(347) 995-8448</a>
            <a href="mailto:raldinehenry@gmail.com" className="flex items-center gap-4 text-sm font-bold"><span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-amber-custom"><Mail className="h-5 w-5" /></span>raldinehenry@gmail.com</a>
          </div>
        </div>
        <form onSubmit={submit} className="grid gap-5 rounded-sm border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(11,31,51,.08)] sm:grid-cols-2 lg:p-8">
          {status === 'success' && <div role="status" className="sm:col-span-2 rounded-sm border border-green-200 bg-green-50 px-4 py-3 text-sm font-bold text-green-800">Thanks! Your request was sent. We’ll be in touch soon.</div>}
          {status === 'error' && <div role="alert" className="sm:col-span-2 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-800">{errorMessage}</div>}
          <label className="text-xs font-extrabold uppercase tracking-[.08em] text-navy">Name<input required name="name" className="mt-2 h-12 w-full rounded-sm border border-slate-300 px-4 text-sm font-normal normal-case tracking-normal outline-none focus:border-amber-custom" placeholder="Your name" /></label>
          <label className="text-xs font-extrabold uppercase tracking-[.08em] text-navy">Phone Number<input required name="phone" type="tel" className="mt-2 h-12 w-full rounded-sm border border-slate-300 px-4 text-sm font-normal normal-case tracking-normal outline-none focus:border-amber-custom" placeholder="(718) 000-0000" /></label>
          <label className="text-xs font-extrabold uppercase tracking-[.08em] text-navy">Neighborhood / Zip Code<input required name="location" className="mt-2 h-12 w-full rounded-sm border border-slate-300 px-4 text-sm font-normal normal-case tracking-normal outline-none focus:border-amber-custom" placeholder="Flushing, 11354" /></label>
          <label className="text-xs font-extrabold uppercase tracking-[.08em] text-navy">Project Type<select required name="project" className="mt-2 h-12 w-full rounded-sm border border-slate-300 px-4 text-sm font-normal normal-case tracking-normal outline-none focus:border-amber-custom"><option value="">Select a project</option><option>Kitchen Remodeling</option><option>Bathroom Renovations</option><option>Full Home Remodel</option><option>Basement Remodel</option><option>Flooring, Drywall & Painting</option><option>Commercial Renovation</option></select></label>
          <label className="text-xs font-extrabold uppercase tracking-[.08em] text-navy sm:col-span-2">Brief Details<textarea name="details" rows={5} className="mt-2 w-full resize-none rounded-sm border border-slate-300 px-4 py          cd ~/Desktop/coding/duroc
          git init -b main
          git add .
          git status --short   # Make sure no .env or secrets are staged
          git commit -m "Initial commit"
          git remote add origin https://github.com/rudythealchemist/duroc.git
          git push -u origin main-3 text-sm font-normal normal-case tracking-normal outline-none focus:border-amber-custom" placeholder="Tell us about the space, scope, timeline, and any questions you have." /></label>
          <button type="submit" disabled={status === 'sending'} className="flex h-14 items-center justify-center gap-3 rounded-sm bg-amber-custom text-sm font-extrabold text-navy hover:bg-[#ffc14d] disabled:cursor-wait disabled:opacity-70 sm:col-span-2">
            {status === 'sending' ? 'Sending request…' : 'Request My Free Estimate'}
            {status !== 'sending' && <ArrowRight className="h-5 w-5" />}
          </button>
        </form>
      </div>
    </main>
  )
}
