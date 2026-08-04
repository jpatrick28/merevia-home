import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Clock3,
} from 'lucide-react'

const articles = [
  {
    category: 'Design Notes',
    title: 'How to create warmth without adding visual clutter',
    excerpt:
      'A practical approach to balancing texture, tone and negative space in calm, lived-in interiors.',
    date: 'August 1, 2026',
    readTime: '6 min read',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1500&q=90',
    featured: true,
  },
  {
    category: 'Material Guide',
    title: 'Why natural wood changes beautifully over time',
    excerpt:
      'Understanding grain, patina and the small changes that give timber furniture more character as it ages.',
    date: 'July 22, 2026',
    readTime: '5 min read',
    image:
      'https://images.unsplash.com/photo-1538688423619-a81d3f23454b?auto=format&fit=crop&w=1200&q=90',
  },
  {
    category: 'At Home',
    title: 'A slower approach to furnishing a new space',
    excerpt:
      'Why beginning with function and atmosphere often leads to a more personal and enduring interior.',
    date: 'July 10, 2026',
    readTime: '7 min read',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=90',
  },
  {
    category: 'Care Guide',
    title: 'Caring for linen, stone and handmade ceramics',
    excerpt:
      'Simple routines that help natural materials remain useful, tactile and beautiful for longer.',
    date: 'June 28, 2026',
    readTime: '4 min read',
    image:
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1200&q=90',
  },
]

function Journal() {
  const featuredArticle = articles.find((article) => article.featured)
  const secondaryArticles = articles.filter((article) => !article.featured)

  return (
    <section
      id="journal"
      className="relative overflow-hidden bg-white px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-[#a66b52]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#a66b52]">
              The Merevia journal
            </p>

            <h2 className="font-display mt-5 max-w-4xl text-5xl font-normal leading-[1.02] tracking-[-0.035em] text-stone-950 sm:text-6xl lg:text-7xl">
              Ideas for a more
              <span className="italic text-[#a66b52]">
                {' '}
                considered home.
              </span>
            </h2>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <p className="text-base leading-8 text-stone-600">
              Notes on materials, thoughtful interiors and the practical
              choices that help a home become more useful and personal.
            </p>

            <a
              href="#newsletter"
              className="mt-7 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-950 transition hover:text-[#a66b52]"
            >
              Receive new journal entries
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

        <div className="mt-16 grid gap-7 xl:grid-cols-[1.15fr_0.85fr]">
          <article className="group overflow-hidden bg-stone-950 text-white">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/15 to-transparent" />

              <div className="absolute left-6 top-6">
                <span className="bg-[#dbc7a5] px-4 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-stone-950">
                  Featured article
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#dbc7a5]">
                  {featuredArticle.category}
                </p>

                <h3 className="font-display mt-4 max-w-3xl text-4xl leading-tight sm:text-5xl">
                  {featuredArticle.title}
                </h3>
              </div>
            </div>

            <div className="p-7 sm:p-9">
              <p className="max-w-3xl text-sm leading-7 text-white/55">
                {featuredArticle.excerpt}
              </p>

              <div className="mt-7 flex flex-col justify-between gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
                <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/45">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={14} />
                    {featuredArticle.date}
                  </span>

                  <span className="inline-flex items-center gap-2">
                    <Clock3 size={14} />
                    {featuredArticle.readTime}
                  </span>
                </div>

                <a
                  href="#newsletter"
                  className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition hover:text-[#dbc7a5]"
                >
                  Read article
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </article>

          <div className="grid gap-5">
            {secondaryArticles.map((article) => (
              <article
                key={article.title}
                className="group grid overflow-hidden border border-stone-300 bg-[#f7f3ec] sm:grid-cols-[180px_1fr]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-stone-200 sm:aspect-auto">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col p-6">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#a66b52]">
                    {article.category}
                  </p>

                  <h3 className="font-display mt-3 text-2xl leading-tight text-stone-950">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-stone-500">
                    {article.excerpt}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-4 pt-5">
                    <span className="flex items-center gap-2 text-[10px] text-stone-400">
                      <Clock3 size={13} />
                      {article.readTime}
                    </span>

                    <a
                      href="#newsletter"
                      aria-label={`Read ${article.title}`}
                      className="flex h-10 w-10 items-center justify-center border border-stone-300 text-stone-700 transition hover:border-stone-950 hover:bg-stone-950 hover:text-white"
                    >
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-8 bg-[#394236] p-7 text-white lg:grid-cols-[0.75fr_1.25fr] lg:p-10">
          <div>
            <div className="flex h-12 w-12 items-center justify-center border border-white/20 text-[#dbc7a5]">
              <BookOpen size={21} />
            </div>

            <h3 className="font-display mt-6 text-4xl leading-tight">
              Read slowly. Live thoughtfully.
            </h3>
          </div>

          <div className="grid gap-px bg-white/15 sm:grid-cols-3">
            <JournalValue
              number="01"
              title="Materials"
              description="Simple guidance on wood, linen, stone and ceramics."
            />

            <JournalValue
              number="02"
              title="Interiors"
              description="Practical ideas for calmer and more useful rooms."
            />

            <JournalValue
              number="03"
              title="Everyday care"
              description="Ways to help well-made objects last longer."
            />
          </div>
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-stone-400">
          Journal articles are fictional and included for this portfolio
          demonstration.
        </p>
      </div>
    </section>
  )
}

function JournalValue({
  number,
  title,
  description,
}) {
  return (
    <article className="bg-[#394236] p-5">
      <p className="text-[10px] font-semibold tracking-[0.18em] text-[#dbc7a5]">
        {number}
      </p>

      <h4 className="font-display mt-4 text-xl text-white">
        {title}
      </h4>

      <p className="mt-3 text-sm leading-6 text-white/45">
        {description}
      </p>
    </article>
  )
}

export default Journal