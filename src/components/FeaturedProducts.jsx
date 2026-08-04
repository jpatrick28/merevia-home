import { useCallback, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
} from 'lucide-react'
import { products } from '../data/products'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'

function FeaturedProducts() {
  const [startIndex, setStartIndex] = useState(0)
  const [selectedProduct, setSelectedProduct] =
    useState(null)

  const visibleProducts = Array.from(
    { length: 4 },
    (_, index) =>
      products[(startIndex + index) % products.length],
  )

  function showPrevious() {
    setStartIndex((current) =>
      current === 0
        ? products.length - 1
        : current - 1,
    )
  }

  function showNext() {
    setStartIndex(
      (current) => (current + 1) % products.length,
    )
  }

  const closeModal = useCallback(() => {
    setSelectedProduct(null)
  }, [])

  return (
    <>
      <section
        id="featured"
        className="bg-white px-6 py-24 lg:px-10 lg:py-32"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#a66b52]">
                New and noteworthy
              </p>

              <h2 className="font-display mt-5 text-5xl font-normal leading-[1.02] tracking-[-0.035em] text-stone-950 sm:text-6xl lg:text-7xl">
                Pieces selected for
                <span className="italic text-[#a66b52]">
                  {' '}
                  everyday beauty.
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Show previous products"
                className="flex h-12 w-12 items-center justify-center border border-stone-300 text-stone-700 transition hover:border-stone-950 hover:bg-stone-950 hover:text-white"
              >
                <ArrowLeft size={18} />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Show next products"
                className="flex h-12 w-12 items-center justify-center border border-stone-300 text-stone-700 transition hover:border-stone-950 hover:bg-stone-950 hover:text-white"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
            {visibleProducts.map((product) => (
              <ProductCard
                key={`${product.id}-${startIndex}`}
                product={product}
                onQuickView={setSelectedProduct}
              />
            ))}
          </div>

          <div className="mt-14 flex flex-col justify-between gap-6 border-t border-stone-300 pt-8 sm:flex-row sm:items-center">
            <p className="max-w-2xl text-sm leading-7 text-stone-500">
              Each collection is intentionally limited,
              allowing us to focus on craftsmanship,
              material quality and lasting usefulness.
            </p>

            <a
              href="#shop"
              className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-950 transition hover:text-[#a66b52]"
            >
              View all products
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={closeModal}
      />
    </>
  )
}

export default FeaturedProducts