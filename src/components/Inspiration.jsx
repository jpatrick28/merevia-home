import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  X,
} from 'lucide-react'
import { FaInstagram } from 'react-icons/fa'

const inspirationImages = [
  {
    id: 1,
    title: 'Quiet Morning',
    category: 'Living Room',
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=90',
    className: 'sm:col-span-2 sm:row-span-2',
  },
  {
    id: 2,
    title: 'Soft Geometry',
    category: 'Dining',
    image:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=90',
    className: '',
  },
  {
    id: 3,
    title: 'Natural Light',
    category: 'Bedroom',
    image:
      'https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1200&q=90',
    className: '',
  },
  {
    id: 4,
    title: 'Collected Objects',
    category: 'Décor',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=90',
    className: '',
  },
  {
    id: 5,
    title: 'Slow Dining',
    category: 'Tableware',
    image:
      'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=1200&q=90',
    className: '',
  },
  {
    id: 6,
    title: 'Warm Corners',
    category: 'Lighting',
    image:
      'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1200&q=90',
    className: 'sm:col-span-2',
  },
]

function Inspiration() {
  const [activeIndex, setActiveIndex] = useState(null)

  const activeImage =
    activeIndex !== null
      ? inspirationImages[activeIndex]
      : null

  function showPrevious() {
    setActiveIndex((current) =>
      current === 0
        ? inspirationImages.length - 1
        : current - 1,
    )
  }

  function showNext() {
    setActiveIndex((current) =>
      current === inspirationImages.length - 1
        ? 0
        : current + 1,
    )
  }

  function closeGallery() {
    setActiveIndex(null)
  }

  useEffect(() => {
    if (activeIndex === null) {
      document.body.style.overflow = ''
      return
    }

    document.body.style.overflow = 'hidden'

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        closeGallery()
      }

      if (event.key === 'ArrowLeft') {
        showPrevious()
      }

      if (event.key === 'ArrowRight') {
        showNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener(
        'keydown',
        handleKeyDown,
      )
    }
  }, [activeIndex])

  return (
    <>
      <section
        id="inspiration"
        className="relative overflow-hidden bg-[#f7f3ec] px-6 py-24 lg:px-10 lg:py-32"
      >
        <div className="absolute left-0 top-1/3 h-96 w-96 rounded-full bg-[#394236]/10 blur-[150px]" />

        <div className="relative mx-auto max-w-[1440px]">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#a66b52]">
                Interior inspiration
              </p>

              <h2 className="font-display mt-5 max-w-4xl text-5xl font-normal leading-[1.02] tracking-[-0.035em] text-stone-950 sm:text-6xl lg:text-7xl">
                Rooms made for
                <span className="italic text-[#a66b52]">
                  {' '}
                  slower living.
                </span>
              </h2>
            </div>

            <div className="max-w-xl lg:justify-self-end">
              <p className="text-base leading-8 text-stone-600">
                Explore interiors shaped by natural materials,
                soft light and objects that feel collected over
                time.
              </p>

              <a
                href="#newsletter"
                className="mt-7 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-950 transition hover:text-[#a66b52]"
              >
                <FaInstagram size={16} />
                Follow Merevia Home
              </a>
            </div>
          </div>

          <div className="mt-16 grid auto-rows-[280px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {inspirationImages.map((item, index) => (
              <article
                key={item.id}
                className={`group relative overflow-hidden bg-stone-200 ${item.className}`}
              >
                <img
                  src={item.image}
                  alt={`${item.title} ${item.category} interior`}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />

                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Open ${item.title} image`}
                  className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-white/30 bg-stone-950/20 text-white opacity-0 backdrop-blur-md transition hover:bg-white hover:text-stone-950 group-hover:opacity-100"
                >
                  <Expand size={18} />
                </button>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#dbc7a5]">
                    {item.category}
                  </p>

                  <h3 className="font-display mt-2 text-2xl text-white">
                    {item.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 grid gap-px border border-stone-300 bg-stone-300 sm:grid-cols-3">
            <InspirationValue
              number="01"
              title="Start with atmosphere"
              description="Consider how you want the room to feel before choosing individual objects."
            />

            <InspirationValue
              number="02"
              title="Layer materials"
              description="Combine wood, linen, ceramic and stone to create depth without visual noise."
            />

            <InspirationValue
              number="03"
              title="Leave room to evolve"
              description="A personal interior develops gradually rather than arriving fully finished."
            />
          </div>
        </div>
      </section>

      {activeImage && (
        <div className="fixed inset-0 z-[140] flex items-center justify-center bg-stone-950 p-4 sm:p-8">
          <button
            type="button"
            onClick={closeGallery}
            aria-label="Close gallery"
            className="absolute right-5 top-5 z-20 flex h-12 w-12 items-center justify-center border border-white/20 text-white transition hover:bg-white hover:text-stone-950"
          >
            <X size={21} />
          </button>

          <button
            type="button"
            onClick={showPrevious}
            aria-label="Show previous image"
            className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 bg-stone-950/30 text-white backdrop-blur-md transition hover:bg-white hover:text-stone-950 sm:left-6"
          >
            <ArrowLeft size={20} />
          </button>

          <button
            type="button"
            onClick={showNext}
            aria-label="Show next image"
            className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 bg-stone-950/30 text-white backdrop-blur-md transition hover:bg-white hover:text-stone-950 sm:right-6"
          >
            <ArrowRight size={20} />
          </button>

          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeImage.title} gallery image`}
            className="relative flex max-h-[88vh] max-w-6xl flex-col items-center"
          >
            <img
              src={activeImage.image}
              alt={`${activeImage.title} ${activeImage.category} interior`}
              className="max-h-[78vh] max-w-full object-contain"
            />

            <div className="mt-5 text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#dbc7a5]">
                {activeImage.category}
              </p>

              <h3 className="font-display mt-2 text-3xl text-white">
                {activeImage.title}
              </h3>

              <p className="mt-2 text-xs text-white/40">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(inspirationImages.length).padStart(2, '0')}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function InspirationValue({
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

export default Inspiration