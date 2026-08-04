import {
  ArrowDown,
  ArrowRight,
  CirclePlay,
} from 'lucide-react'

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[780px] overflow-hidden bg-stone-900 text-white"
    >
      <img
        src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90"
        alt="Warm contemporary living room furnished with natural materials"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-950/35 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/55 via-transparent to-stone-950/10" />

      <div className="relative mx-auto flex min-h-[780px] max-w-[1440px] items-center px-6 py-24 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#dbc7a5]">
            The autumn collection · 2026
          </p>

          <h1 className="font-display mt-6 text-5xl font-normal leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-8xl">
            Thoughtful objects
            <span className="block italic text-[#dbc7a5]">
              for considered living.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
            Furniture, lighting and objects selected for
            their material integrity, quiet character and
            ability to make everyday spaces feel more
            intentional.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#featured"
              className="inline-flex items-center justify-center gap-3 bg-[#f7f3ec] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-stone-950 transition hover:bg-[#dbc7a5]"
            >
              Shop New Arrivals
              <ArrowRight size={16} />
            </a>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-3 border border-white/35 bg-white/10 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md transition hover:bg-white hover:text-stone-950"
            >
              <CirclePlay size={17} />
              View the Collection
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-6 hidden items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60 lg:left-10 lg:flex">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30">
            <ArrowDown size={15} />
          </span>

          Explore Merevia
        </div>

        <div className="absolute bottom-8 right-6 hidden border-l border-white/25 pl-6 text-right lg:right-10 lg:block">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#dbc7a5]">
            Featured piece
          </p>

          <p className="font-display mt-2 text-2xl">
            The Rowan Lounge Chair
          </p>

          <p className="mt-1 text-sm text-white/55">
            Hand-finished oak and linen
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero