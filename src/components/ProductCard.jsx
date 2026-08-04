import { useState } from 'react'
import {
  Eye,
  Heart,
  Plus,
  ShoppingBag,
} from 'lucide-react'
import { useCart } from '../context/CartContext'

function ProductCard({
  product,
  onQuickView,
}) {
  const [isSaved, setIsSaved] = useState(false)
  const { addToCart } = useCart()

  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-200">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />

        {product.badge && (
          <span className="absolute left-4 top-4 bg-[#f7f3ec] px-3 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-stone-900">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => setIsSaved((current) => !current)}
          aria-label={
            isSaved
              ? `Remove ${product.name} from saved items`
              : `Save ${product.name}`
          }
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition ${
            isSaved
              ? 'bg-[#a66b52] text-white'
              : 'bg-white/85 text-stone-700 hover:bg-white'
          }`}
        >
          <Heart
            size={17}
            fill={isSaved ? 'currentColor' : 'none'}
          />
        </button>

        <div className="absolute inset-x-4 bottom-4 grid translate-y-4 gap-2 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-white px-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-950 transition hover:bg-[#dbc7a5]"
          >
            <Eye size={15} />
            Quick view
          </button>

          <button
            type="button"
            onClick={() => addToCart(product)}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-stone-950 px-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#a66b52]"
          >
            <ShoppingBag size={15} />
            Add to cart
          </button>
        </div>
      </div>

      <div className="pt-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#a66b52]">
              {product.category}
            </p>

            <h3 className="font-display mt-2 text-2xl text-stone-950">
              {product.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to cart`}
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-stone-300 text-stone-700 transition hover:border-stone-950 hover:bg-stone-950 hover:text-white sm:hidden"
          >
            <Plus size={17} />
          </button>
        </div>

        <p className="mt-2 text-sm text-stone-500">
          {product.material}
        </p>

        <div className="mt-4 flex items-center gap-3">
          <span className="text-sm font-semibold text-stone-950">
            ${product.price.toFixed(2)}
          </span>

          {product.originalPrice && (
            <span className="text-sm text-stone-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="mt-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-500 underline decoration-stone-300 underline-offset-4 transition hover:text-[#a66b52] sm:hidden"
        >
          View details
        </button>
      </div>
    </article>
  )
}

export default ProductCard