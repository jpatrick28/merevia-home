import {
  ArrowRight,
  Armchair,
  LampFloor,
  Package,
  PanelsTopLeft,
  Sparkles,
  Utensils,
} from 'lucide-react'

const categories = [
  {
    title: 'Furniture',
    description:
      'Seating, tables and storage defined by natural materials and enduring form.',
    itemCount: '42 pieces',
    icon: Armchair,
    image:
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1400&q=90',
    className: 'lg:col-span-2 lg:row-span-2',
  },
  {
    title: 'Lighting',
    description:
      'Sculptural table, floor and pendant lighting for soft, layered interiors.',
    itemCount: '28 pieces',
    icon: LampFloor,
    image:
      'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1200&q=90',
    className: '',
  },
  {
    title: 'Décor',
    description:
      'Objects, vessels and accents selected for quiet character and texture.',
    itemCount: '56 pieces',
    icon: Sparkles,
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=90',
    className: '',
  },
  {
    title: 'Textiles',
    description:
      'Throws, cushions and rugs made from tactile, carefully sourced fibres.',
    itemCount: '34 pieces',
    icon: PanelsTopLeft,
    image:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=90',
    className: '',
  },
  {
    title: 'Tableware',
    description:
      'Considered pieces for everyday meals, shared tables and slow gatherings.',
    itemCount: '31 pieces',
    icon: Utensils,
    image:
      'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=1200&q=90',
    className: '',
  },
]

function Categories() {
  return (
    <section
      id="categories"
      className="relative overflow-hidden bg-[#f7f3ec] px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-[#a66b52]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#a66b52]">
              Shop by category
            </p>

            <h2 className="font-display mt-5 max-w-4xl text-5xl font-normal leading-[1.02] tracking-[-0.035em] text-stone-950 sm:text-6xl lg:text-7xl">
              Objects for every
              <span className="italic text-[#a66b52]">
                {' '}
                part of home.
              </span>
            </h2>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <p className="text-base leading-8 text-stone-600">
              Explore furniture and objects selected for material quality,
              practical use and the quiet atmosphere they bring to a room.
            </p>

            <a
              href="#shop"
              className="mt-7 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-950 transition hover:text-[#a66b52]"
            >
              Browse the complete collection
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

        <div className="mt-16 grid auto-rows-[330px] gap-5 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon

            return (
              <article
                key={category.title}
                className={`group relative overflow-hidden bg-stone-900 ${category.className}`}
              >
                <img
                  src={category.image}
                  alt={`${category.title} collection`}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent" />

                <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center border border-white/30 bg-stone-950/20 text-[#dbc7a5] backdrop-blur-md">
                  <Icon size={20} />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#dbc7a5]">
                    {category.itemCount}
                  </p>

                  <div className="mt-3 flex items-end justify-between gap-5">
                    <div>
                      <h3 className="font-display text-3xl text-white">
                        {category.title}
                      </h3>

                      <p className="mt-3 max-w-md text-sm leading-7 text-white/60">
                        {category.description}
                      </p>
                    </div>

                    <a
                      href="#shop"
                      aria-label={`Shop ${category.title}`}
                      className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/30 text-white transition hover:border-white hover:bg-white hover:text-stone-950"
                    >
                      <ArrowRight size={17} />
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-12 grid gap-px border border-stone-300 bg-stone-300 sm:grid-cols-3">
          <CategoryValue
            number="01"
            title="Material first"
            description="Natural wood, linen, stone, ceramic and metal chosen for lasting character."
          />

          <CategoryValue
            number="02"
            title="Made to be used"
            description="Every piece balances visual restraint with comfort and practical purpose."
          />

          <CategoryValue
            number="03"
            title="Selected slowly"
            description="Collections are kept focused so each object earns its place in the home."
          />
        </div>

        <div className="mt-10 flex flex-col justify-between gap-6 border-t border-stone-300 pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 items-center justify-center border border-stone-300 text-[#a66b52]">
              <Package size={19} />
            </span>

            <p className="max-w-xl text-sm leading-7 text-stone-500">
              New pieces are introduced in small seasonal collections
              throughout the year.
            </p>
          </div>

          <a
            href="#newsletter"
            className="inline-flex shrink-0 items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-950 transition hover:text-[#a66b52]"
          >
            Receive collection updates
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}

function CategoryValue({ number, title, description }) {
  return (
    <article className="bg-white p-7 lg:p-8">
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

export default Categories