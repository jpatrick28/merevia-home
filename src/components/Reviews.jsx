import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Quote,
  Star,
} from 'lucide-react'

const reviews = [
  {
    quote:
      'The Rowan Lounge Chair feels even better than it looks. The oak finish is beautiful, the proportions are generous and delivery was carefully handled.',
    name: 'Maya Bennett',
    location: 'Portland, Oregon',
    product: 'Rowan Lounge Chair',
    initials: 'MB',
  },
  {
    quote:
      'The Aster Pendant completely changed the atmosphere of our dining space. It gives off a warm light without becoming the loudest object in the room.',
    name: 'Daniel Cho',
    location: 'Seattle, Washington',
    product: 'Aster Pendant Light',
    initials: 'DC',
  },
  {
    quote:
      'I appreciated how simple the whole experience felt. The product details were clear, the packaging was excellent and the vase has real handmade character.',
    name: 'Elena Marquez',
    location: 'Austin, Texas',
    product: 'Elowen Ceramic Vase',
    initials: 'EM',
  },
  {
    quote:
      'The Liora Throw has the relaxed texture I was looking for. It feels substantial without being heavy and the clay tone works beautifully with neutral furniture.',
    name: 'Sophie Grant',
    location: 'Brooklyn, New York',
    product: 'Liora Linen Throw',
    initials: 'SG',
  },
]

function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0)

  function showPrevious() {
    setActiveIndex((current) =>
      current === 0 ? reviews.length - 1 : current - 1,
    )
  }

  function showNext() {
    setActiveIndex((current) =>
      current === reviews.length - 1 ? 0 : current + 1,
    )
  }

  const activeReview = reviews[activeIndex]

  return (
    <section className="relative overflow-hidden bg-stone-950 px-6 py-24 text-white lg:px-10 lg:py-32">
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-[#a66b52]/10 blur-[150px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#dbc7a5]/5 blur-[150px]" />

      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid gap-12 xl:grid-cols-[0.72fr_1.28fr] xl:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#dbc7a5]">
              Customer reviews
            </p>

            <h2 className="font-display mt-5 text-5xl font-normal leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
              Lived with.
              <span className="block italic text-[#dbc7a5]">
                Loved over time.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/55">
              Thoughtful design matters most when it becomes part of everyday
              life. Here is what customers say after bringing Merevia pieces
              into their homes.
            </p>

            <div className="mt-10 flex items-center gap-3">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Show previous review"
                className="flex h-12 w-12 items-center justify-center border border-white/20 text-white transition hover:border-white hover:bg-white hover:text-stone-950"
              >
                <ArrowLeft size={18} />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Show next review"
                className="flex h-12 w-12 items-center justify-center border border-white/20 text-white transition hover:border-white hover:bg-white hover:text-stone-950"
              >
                <ArrowRight size={18} />
              </button>

              <span className="ml-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/35">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(reviews.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="relative border border-white/15 bg-white/[0.04] p-7 sm:p-10 lg:p-14">
            <Quote
              size={46}
              className="text-[#dbc7a5]/35"
            />

            <div className="mt-8 flex gap-1 text-[#dbc7a5]">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={16}
                  fill="currentColor"
                  strokeWidth={1.5}
                />
              ))}
            </div>

            <blockquote className="font-display mt-8 text-3xl leading-[1.35] text-white sm:text-4xl lg:text-5xl">
              “{activeReview.quote}”
            </blockquote>

            <div className="mt-10 flex flex-col justify-between gap-6 border-t border-white/15 pt-7 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#dbc7a5]/30 bg-[#dbc7a5]/10 text-sm font-semibold text-[#dbc7a5]">
                  {activeReview.initials}
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                    {activeReview.name}
                  </p>

                  <p className="mt-1 text-xs text-white/45">
                    {activeReview.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-white/45">
                <CheckCircle2
                  size={15}
                  className="text-[#dbc7a5]"
                />

                Verified purchase · {activeReview.product}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          <ReviewMetric
            value="4.9 / 5"
            label="Average rating"
          />

          <ReviewMetric
            value="96%"
            label="Would recommend"
          />

          <ReviewMetric
            value="1,200+"
            label="Verified reviews"
          />

          <ReviewMetric
            value="30 days"
            label="Returns window"
          />
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-white/30">
          Reviews and customer names are fictional and included for this
          portfolio demonstration.
        </p>
      </div>
    </section>
  )
}

function ReviewMetric({ value, label }) {
  return (
    <article className="bg-stone-950 px-6 py-8 text-center">
      <p className="font-display text-4xl text-[#dbc7a5]">
        {value}
      </p>

      <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
        {label}
      </p>
    </article>
  )
}

export default Reviews