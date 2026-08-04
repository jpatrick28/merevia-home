import {
  ArrowRight,
  Hand,
  Leaf,
  Recycle,
  Ruler,
  ShieldCheck,
} from 'lucide-react'

const principles = [
  {
    icon: Hand,
    title: 'Made with intention',
    description:
      'We favor considered construction, honest materials and details that reveal the hand of the maker.',
  },
  {
    icon: Leaf,
    title: 'Natural character',
    description:
      'Wood grain, stone variation and woven texture are treated as qualities rather than imperfections.',
  },
  {
    icon: Ruler,
    title: 'Useful proportions',
    description:
      'Every piece is selected for how it works in real rooms and supports everyday routines.',
  },
  {
    icon: Recycle,
    title: 'Longer life',
    description:
      'We choose objects designed to age well, remain useful and reduce the need for frequent replacement.',
  },
]

function BrandStory() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-white px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-[#a66b52]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid gap-12 xl:grid-cols-[0.9fr_1.1fr] xl:items-center">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden bg-stone-200">
              <img
                src="https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=1600&q=90"
                alt="Craftsperson working with natural wood in a furniture studio"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-8 -right-4 max-w-xs border border-stone-300 bg-[#f7f3ec] p-6 shadow-xl sm:-right-8 lg:p-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a66b52]">
                Our point of view
              </p>

              <p className="font-display mt-4 text-3xl leading-tight text-stone-950">
                A home should feel collected, not completed.
              </p>

              <p className="mt-4 text-sm leading-7 text-stone-500">
                The most personal spaces evolve slowly through objects that
                remain useful, meaningful and quietly beautiful.
              </p>
            </div>
          </div>

          <div className="pt-10 xl:pl-12 xl:pt-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#a66b52]">
              The Merevia story
            </p>

            <h2 className="font-display mt-5 max-w-3xl text-5xl font-normal leading-[1.02] tracking-[-0.035em] text-stone-950 sm:text-6xl lg:text-7xl">
              Less noise.
              <span className="block italic text-[#a66b52]">
                More meaning.
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-8 text-stone-600">
              Merevia began with a simple belief: the objects we live with
              should make daily life feel better, not simply make a room look
              finished.
            </p>

            <p className="mt-5 max-w-2xl text-base leading-8 text-stone-600">
              Our collections bring together furniture, lighting and household
              objects with quiet forms, tactile materials and a practical
              purpose. Rather than following rapid trends, we look for pieces
              with enough character to remain relevant as a home changes.
            </p>

            <div className="mt-9 grid gap-px border border-stone-300 bg-stone-300 sm:grid-cols-2">
              <StoryDetail
                number="01"
                title="Selected, not stocked"
                description="A focused assortment instead of endless product volume."
              />

              <StoryDetail
                number="02"
                title="Designed for living"
                description="Comfort, usefulness and proportion come before novelty."
              />

              <StoryDetail
                number="03"
                title="Material honesty"
                description="Natural variation is allowed to remain visible."
              />

              <StoryDetail
                number="04"
                title="Quiet longevity"
                description="Pieces chosen to support the home over time."
              />
            </div>

            <a
              href="#journal"
              className="mt-9 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-950 transition hover:text-[#a66b52]"
            >
              Read our design journal
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

        <div className="mt-24 grid gap-px border border-stone-300 bg-stone-300 sm:grid-cols-2 xl:grid-cols-4">
          {principles.map((principle) => {
            const Icon = principle.icon

            return (
              <article
                key={principle.title}
                className="bg-[#f7f3ec] p-7 lg:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center border border-stone-300 text-[#a66b52]">
                  <Icon size={21} />
                </div>

                <h3 className="font-display mt-6 text-2xl text-stone-950">
                  {principle.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-stone-500">
                  {principle.description}
                </p>
              </article>
            )
          })}
        </div>

        <div className="mt-12 grid gap-8 bg-stone-950 p-7 text-white lg:grid-cols-[0.8fr_1.2fr] lg:p-10">
          <div>
            <div className="flex h-12 w-12 items-center justify-center border border-white/15 text-[#dbc7a5]">
              <ShieldCheck size={22} />
            </div>

            <h3 className="font-display mt-6 text-4xl leading-tight">
              Considered service, from selection to delivery.
            </h3>
          </div>

          <div className="grid gap-px bg-white/15 sm:grid-cols-3">
            <ServicePoint
              title="Personal guidance"
              description="Help selecting pieces that suit the scale and atmosphere of your space."
            />

            <ServicePoint
              title="Careful delivery"
              description="Furniture and fragile objects are handled with appropriate packaging and care."
            />

            <ServicePoint
              title="Ongoing support"
              description="Clear advice on product care, returns and replacement parts."
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function StoryDetail({
  number,
  title,
  description,
}) {
  return (
    <article className="bg-white p-5">
      <p className="text-[10px] font-semibold tracking-[0.18em] text-[#a66b52]">
        {number}
      </p>

      <h3 className="font-display mt-3 text-xl text-stone-950">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-stone-500">
        {description}
      </p>
    </article>
  )
}

function ServicePoint({
  title,
  description,
}) {
  return (
    <article className="bg-stone-950 p-5">
      <h4 className="font-display text-xl text-white">
        {title}
      </h4>

      <p className="mt-3 text-sm leading-6 text-white/45">
        {description}
      </p>
    </article>
  )
}

export default BrandStory