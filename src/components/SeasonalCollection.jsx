import {
  ArrowRight,
  Leaf,
  PackageCheck,
  Sparkles,
  SunMedium,
} from 'lucide-react'

const collectionDetails = [
  {
    icon: Leaf,
    title: 'Natural finishes',
    description:
      'Warm oak, soft clay, linen and stone create a calm, grounded palette.',
  },
  {
    icon: SunMedium,
    title: 'Soft atmosphere',
    description:
      'Layered lighting and tactile materials bring warmth to shorter days.',
  },
  {
    icon: PackageCheck,
    title: 'Limited release',
    description:
      'Selected pieces are produced in small quantities for the season.',
  },
]

function SeasonalCollection() {
  return (
    <section
      id="collection"
      className="relative overflow-hidden bg-[#394236] px-6 py-24 text-white lg:px-10 lg:py-32"
    >
      <div className="absolute -left-24 top-10 h-96 w-96 rounded-full bg-[#dbc7a5]/10 blur-[150px]" />
      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#a66b52]/15 blur-[150px]" />

      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid gap-7 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="group relative min-h-[680px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=90"
              alt="Warm living room featuring natural wood, linen and sculptural furniture"
              className="absolute inset-0 h-full w-full object-cover transition duration-1000 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/20 to-transparent" />

            <div className="absolute left-6 top-6 border border-white/30 bg-stone-950/20 px-4 py-3 backdrop-blur-md">
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#dbc7a5]">
                Seasonal edit
              </p>

              <p className="font-display mt-1 text-xl text-white">
                Autumn 2026
              </p>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10 lg:p-12">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#dbc7a5]">
                The Hearth Collection
              </p>

              <h2 className="font-display mt-5 max-w-4xl text-5xl font-normal leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
                A warmer way to
                <span className="block italic text-[#dbc7a5]">
                  welcome the season.
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/65">
                A focused collection of furniture, textiles and lighting
                selected to bring warmth, softness and a slower rhythm into
                the home.
              </p>

              <a
                href="#shop"
                className="mt-8 inline-flex items-center justify-center gap-3 bg-[#f7f3ec] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-950 transition hover:bg-[#dbc7a5]"
              >
                Shop the collection
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          <div className="grid gap-7">
            <article className="relative min-h-[320px] overflow-hidden bg-[#a66b52] p-7 sm:p-9">
              <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-white/10 blur-[100px]" />

              <div className="relative flex h-full flex-col justify-between">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center border border-white/25 text-[#f4dfbd]">
                    <Sparkles size={21} />
                  </div>

                  <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f4dfbd]">
                    Curated combination
                  </p>

                  <h3 className="font-display mt-4 max-w-md text-4xl leading-tight text-white sm:text-5xl">
                    Build a room around quiet, lasting materials.
                  </h3>
                </div>

                <a
                  href="#shop"
                  className="mt-8 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition hover:text-[#f4dfbd]"
                >
                  Explore coordinating pieces
                  <ArrowRight size={16} />
                </a>
              </div>
            </article>

            <div className="grid gap-px bg-white/15 sm:grid-cols-3 xl:grid-cols-1">
              {collectionDetails.map((detail) => {
                const Icon = detail.icon

                return (
                  <article
                    key={detail.title}
                    className="bg-[#30382e] p-6 sm:p-7"
                  >
                    <Icon
                      size={20}
                      className="text-[#dbc7a5]"
                    />

                    <h3 className="font-display mt-5 text-2xl text-white">
                      {detail.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-white/50">
                      {detail.description}
                    </p>
                  </article>
                )
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          <CollectionProduct
            number="01"
            name="Rowan Lounge Chair"
            detail="Natural oak · Linen"
            price="$1,280"
          />

          <CollectionProduct
            number="02"
            name="Liora Linen Throw"
            detail="Washed linen · Soft clay"
            price="$185"
          />

          <CollectionProduct
            number="03"
            name="Sora Table Lamp"
            detail="Ceramic · Linen shade"
            price="$295"
          />

          <CollectionProduct
            number="04"
            name="Tova Side Table"
            detail="Natural travertine"
            price="$540"
          />
        </div>

        <div className="mt-10 flex flex-col justify-between gap-6 border-t border-white/15 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-sm leading-7 text-white/45">
            The Hearth Collection is available while seasonal quantities
            remain. Individual pieces can also be purchased separately.
          </p>

          <a
            href="#shop"
            className="inline-flex shrink-0 items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#dbc7a5] transition hover:text-white"
          >
            View all seasonal pieces
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}

function CollectionProduct({
  number,
  name,
  detail,
  price,
}) {
  return (
    <article className="bg-[#394236] p-6">
      <p className="text-[10px] font-semibold tracking-[0.2em] text-[#dbc7a5]">
        {number}
      </p>

      <h3 className="font-display mt-5 text-2xl text-white">
        {name}
      </h3>

      <p className="mt-2 text-xs text-white/40">
        {detail}
      </p>

      <p className="mt-5 text-sm font-semibold text-white">
        {price}
      </p>
    </article>
  )
}

export default SeasonalCollection