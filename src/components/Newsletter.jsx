import { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  async function handleSubmit(event) {
    event.preventDefault()

    if (status === 'sending') {
      return
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

    if (!accessKey) {
      console.error(
        'Missing VITE_WEB3FORMS_ACCESS_KEY. Add it to your .env file and Cloudflare environment variables.',
      )

      setStatus('error')
      return
    }

    setStatus('sending')

    try {
      const response = await fetch(
        'https://api.web3forms.com/submit',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: 'New Merevia Home newsletter signup',
            from_name: 'Merevia Home Website',
            email: email.trim(),
            message:
              'A visitor subscribed to the Merevia Home newsletter.',
            botcheck: '',
          }),
        },
      )

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'The subscription could not be sent.',
        )
      }

      setEmail('')
      setStatus('success')

      window.setTimeout(() => {
        setStatus('idle')
      }, 6000)
    } catch (error) {
      console.error('Newsletter signup error:', error)
      setStatus('error')
    }
  }

  return (
    <section
      id="newsletter"
      className="relative overflow-hidden bg-[#f7f3ec] px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-[#394236]/10 blur-[150px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#a66b52]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid overflow-hidden bg-stone-950 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[520px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=90"
              alt="Warm contemporary interior with natural furniture"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-10 lg:p-12">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#dbc7a5]">
                Notes from Merevia
              </p>

              <h2 className="font-display mt-4 max-w-xl text-4xl leading-tight sm:text-5xl">
                Thoughtful ideas for the rooms you live in every day.
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-white/60">
                Receive seasonal collections, material guides, journal
                articles and occasional product announcements.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center p-7 text-white sm:p-10 lg:p-14">
            <div className="flex h-13 w-13 items-center justify-center border border-white/15 text-[#dbc7a5]">
              <Mail size={22} />
            </div>

            <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#dbc7a5]">
              Join the journal
            </p>

            <h3 className="font-display mt-4 text-4xl leading-tight sm:text-5xl">
              A quieter kind of inbox.
            </h3>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/50">
              We send occasional notes about interiors, materials and new
              collections. No constant promotions and no unnecessary noise.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-9"
            >
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex="-1"
                autoComplete="off"
              />

              <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                <label
                  htmlFor="newsletter-email"
                  className="sr-only"
                >
                  Email address
                </label>

                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)

                    if (status === 'error') {
                      setStatus('idle')
                    }
                  }}
                  placeholder="Your email address"
                  required
                  className="min-h-[58px] border border-white/15 bg-white/5 px-5 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#dbc7a5]"
                />

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex min-h-[58px] items-center justify-center gap-3 bg-[#dbc7a5] px-7 text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-950 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'sending'
                    ? 'Joining...'
                    : 'Join the journal'}

                  {status !== 'sending' && (
                    <ArrowRight size={16} />
                  )}
                </button>
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-3 border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-200"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0"
                  />

                  <p>
                    You are now subscribed to Merevia Home updates.
                  </p>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mt-4 border border-red-400/30 bg-red-400/10 p-4 text-sm leading-6 text-red-200"
                >
                  The signup could not be sent. Confirm the Web3Forms
                  access key is configured correctly.
                </div>
              )}
            </form>

            <div className="mt-7 grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-2">
              <NewsletterPromise
                icon={ShieldCheck}
                title="No spam"
                description="Only occasional editorial and collection updates."
              />

              <NewsletterPromise
                icon={Sparkles}
                title="Early access"
                description="Preview selected seasonal releases before launch."
              />
            </div>

            <p className="mt-6 text-xs leading-6 text-white/30">
              By subscribing, you agree to receive editorial and product
              updates from Merevia Home. You may unsubscribe at any time.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-px border border-stone-300 bg-stone-300 sm:grid-cols-3">
          <NewsletterValue
            number="01"
            title="New collections"
            description="Early previews of seasonal furniture and home objects."
          />

          <NewsletterValue
            number="02"
            title="Design notes"
            description="Practical guidance on materials, scale and atmosphere."
          />

          <NewsletterValue
            number="03"
            title="Care guides"
            description="Simple advice to help natural materials age well."
          />
        </div>
      </div>
    </section>
  )
}

function NewsletterPromise({
  icon: Icon,
  title,
  description,
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon
        size={17}
        className="mt-0.5 shrink-0 text-[#dbc7a5]"
      />

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
          {title}
        </p>

        <p className="mt-2 text-xs leading-6 text-white/40">
          {description}
        </p>
      </div>
    </div>
  )
}

function NewsletterValue({
  number,
  title,
  description,
}) {
  return (
    <article className="bg-white p-7">
      <p className="text-xs font-semibold tracking-[0.2em] text-[#a66b52]">
        {number}
      </p>

      <h3 className="font-display mt-4 text-2xl text-stone-950">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-stone-500">
        {description}
      </p>
    </article>
  )
}

export default Newsletter