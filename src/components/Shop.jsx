import { useCallback, useMemo, useState } from 'react'
import {
  ArrowDownAZ,
  Filter,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { products } from '../data/products'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'

const categories = [
  'All',
  'Furniture',
  'Lighting',
  'Décor',
  'Textiles',
  'Tableware',
]

const sortOptions = [
  {
    value: 'featured',
    label: 'Featured',
  },
  {
    value: 'price-low',
    label: 'Price: Low to High',
  },
  {
    value: 'price-high',
    label: 'Price: High to Low',
  },
  {
    value: 'name',
    label: 'Name: A to Z',
  },
]

function Shop() {
  const [selectedCategory, setSelectedCategory] =
    useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('featured')
  const [selectedProduct, setSelectedProduct] =
    useState(null)
  const [isFilterOpen, setIsFilterOpen] =
    useState(false)

  const filteredProducts = useMemo(() => {
    let result = [...products]

    if (selectedCategory !== 'All') {
      result = result.filter(
        (product) =>
          product.category === selectedCategory,
      )
    }

    const normalizedSearch = searchTerm
      .trim()
      .toLowerCase()

    if (normalizedSearch) {
      result = result.filter((product) => {
        const searchableContent = [
          product.name,
          product.category,
          product.material,
          product.color,
          product.description,
        ]
          .join(' ')
          .toLowerCase()

        return searchableContent.includes(
          normalizedSearch,
        )
      })
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price)
    }

    if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price)
    }

    if (sortBy === 'name') {
      result.sort((a, b) =>
        a.name.localeCompare(b.name),
      )
    }

    return result
  }, [selectedCategory, searchTerm, sortBy])

  function clearFilters() {
    setSelectedCategory('All')
    setSearchTerm('')
    setSortBy('featured')
  }

  const closeModal = useCallback(() => {
    setSelectedProduct(null)
  }, [])

  return (
    <>
      <section
        id="shop"
        className="relative overflow-hidden bg-[#f7f3ec] px-6 py-24 lg:px-10 lg:py-32"
      >
        <div className="absolute left-0 top-1/3 h-96 w-96 rounded-full bg-[#394236]/10 blur-[150px]" />

        <div className="relative mx-auto max-w-[1440px]">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#a66b52]">
                The complete collection
              </p>

              <h2 className="font-display mt-5 text-5xl font-normal leading-[1.02] tracking-[-0.035em] text-stone-950 sm:text-6xl lg:text-7xl">
                Find the piece that
                <span className="italic text-[#a66b52]">
                  {' '}
                  belongs in your home.
                </span>
              </h2>
            </div>

            <p className="max-w-xl text-base leading-8 text-stone-600 lg:justify-self-end">
              Browse the complete Merevia collection by
              category, material or name. Each piece is
              selected for practical use, natural character
              and lasting relevance.
            </p>
          </div>

          <div className="mt-14 border border-stone-300 bg-white">
            <div className="grid gap-px bg-stone-300 lg:grid-cols-[1fr_auto_auto]">
              <div className="relative bg-white">
                <label
                  htmlFor="product-search"
                  className="sr-only"
                >
                  Search products
                </label>

                <Search
                  size={18}
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-stone-400"
                />

                <input
                  id="product-search"
                  type="search"
                  value={searchTerm}
                  onChange={(event) =>
                    setSearchTerm(event.target.value)
                  }
                  placeholder="Search by product, material or finish"
                  className="min-h-[62px] w-full bg-white pl-14 pr-12 text-sm text-stone-800 outline-none placeholder:text-stone-400"
                />

                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    aria-label="Clear product search"
                    className="absolute right-4 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-stone-400 transition hover:text-stone-950"
                  >
                    <X size={17} />
                  </button>
                )}
              </div>

              <div className="relative bg-white">
                <label
                  htmlFor="product-sort"
                  className="sr-only"
                >
                  Sort products
                </label>

                <ArrowDownAZ
                  size={18}
                  className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-stone-400"
                />

                <select
                  id="product-sort"
                  value={sortBy}
                  onChange={(event) =>
                    setSortBy(event.target.value)
                  }
                  className="min-h-[62px] min-w-[230px] appearance-none bg-white pl-14 pr-12 text-sm text-stone-700 outline-none"
                >
                  {sortOptions.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() =>
                  setIsFilterOpen((current) => !current)
                }
                className="inline-flex min-h-[62px] items-center justify-center gap-3 bg-stone-950 px-7 text-[11px] font-semibold uppercase tracking-[0.17em] text-white transition hover:bg-[#a66b52] lg:hidden"
              >
                <Filter size={17} />
                Filters
              </button>
            </div>

            <div
              className={`border-t border-stone-300 px-5 py-5 ${
                isFilterOpen
                  ? 'block'
                  : 'hidden lg:block'
              }`}
            >
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(category)
                        setIsFilterOpen(false)
                      }}
                      className={`border px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] transition ${
                        selectedCategory === category
                          ? 'border-stone-950 bg-stone-950 text-white'
                          : 'border-stone-300 bg-white text-stone-600 hover:border-[#a66b52] hover:text-[#a66b52]'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-5 lg:justify-end">
                  <p className="text-xs text-stone-500">
                    {filteredProducts.length}{' '}
                    {filteredProducts.length === 1
                      ? 'product'
                      : 'products'}
                  </p>

                  {(selectedCategory !== 'All' ||
                    searchTerm ||
                    sortBy !== 'featured') && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#a66b52] transition hover:text-stone-950"
                    >
                      <X size={14} />
                      Clear filters
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setSelectedProduct}
                />
              ))}
            </div>
          ) : (
            <div className="mt-12 flex min-h-[360px] flex-col items-center justify-center border border-stone-300 bg-white px-6 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f7f3ec] text-[#a66b52]">
                <SlidersHorizontal size={22} />
              </span>

              <h3 className="font-display mt-6 text-3xl text-stone-950">
                No matching pieces found.
              </h3>

              <p className="mt-3 max-w-md text-sm leading-7 text-stone-500">
                Try a different search term or clear the
                active category and sorting options.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-7 bg-stone-950 px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.17em] text-white transition hover:bg-[#a66b52]"
              >
                Reset collection
              </button>
            </div>
          )}

          <div className="mt-16 grid gap-px border border-stone-300 bg-stone-300 sm:grid-cols-3">
            <ShopValue
              title="Small collections"
              description="Focused seasonal releases instead of overwhelming product volume."
            />

            <ShopValue
              title="Natural materials"
              description="Furniture and objects selected for texture, durability and honest character."
            />

            <ShopValue
              title="Useful by design"
              description="Every product is intended to support everyday living, not simply decorate it."
            />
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

function ShopValue({
  title,
  description,
}) {
  return (
    <article className="bg-white p-7">
      <h3 className="font-display text-2xl text-stone-950">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-stone-500">
        {description}
      </p>
    </article>
  )
}

export default Shop