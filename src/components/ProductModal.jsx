import { useEffect, useState } from 'react'
import {
  Check,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react'
import { useCart } from '../context/CartContext'

function ProductModal({
  product,
  onClose,
}) {
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(
    product?.image || '',
  )

  const { addToCart } = useCart()

  useEffect(() => {
    if (!product) {
      return
    }

    setQuantity(1)
    setActiveImage(product.image)
    document.body.style.overflow = 'hidden'

    function handleEscape(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener(
        'keydown',
        handleEscape,
      )
    }
  }, [product, onClose])

  if (!product) {
    return null
  }

  const productImages =
    product.gallery?.length > 0
      ? product.gallery
      : [product.image]

  function handleAddToCart() {
    addToCart(product, quantity)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6">
      <button
        type="button"
        aria-label="Close product quick view"
        onClick={onClose}
        className="absolute inset-0 bg-stone-950/65 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name} quick view`}
        className="relative z-10 grid max-h-[92vh] w-full max-w-6xl overflow-y-auto bg-[#f7f3ec] shadow-2xl lg:grid-cols-2"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center bg-white text-stone-800 shadow-md transition hover:bg-stone-950 hover:text-white"
        >
          <X size={20} />
        </button>

        <div className="bg-stone-200 p-4 sm:p-6">
          <div className="aspect-[4/5] overflow-hidden">
            <img
              src={activeImage}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {productImages.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveImage(image)}
                aria-label={`View image ${index + 1} of ${product.name}`}
                className={`aspect-[4/3] overflow-hidden border-2 ${
                  activeImage === image
                    ? 'border-[#a66b52]'
                    : 'border-transparent'
                }`}
              >
                <img
                  src={image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#a66b52]">
            {product.category}
          </p>

          <h2 className="font-display mt-4 text-4xl leading-tight text-stone-950 sm:text-5xl">
            {product.name}
          </h2>

          <div className="mt-5 flex items-center gap-3">
            <span className="text-xl font-semibold text-stone-950">
              ${product.price.toFixed(2)}
            </span>

            {product.originalPrice && (
              <span className="text-base text-stone-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <p className="mt-7 text-sm leading-7 text-stone-600">
            {product.description}
          </p>

          <div className="mt-8 grid gap-px border border-stone-300 bg-stone-300 sm:grid-cols-2">
            <ProductDetail
              label="Material"
              value={product.material}
            />

            <ProductDetail
              label="Finish"
              value={product.color}
            />

            <ProductDetail
              label="Dimensions"
              value={product.dimensions}
            />

            <ProductDetail
              label="Availability"
              value="Ready to dispatch"
            />
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <div className="flex min-h-[56px] items-center justify-between border border-stone-300 bg-white sm:w-36">
              <button
                type="button"
                onClick={() =>
                  setQuantity((current) =>
                    Math.max(1, current - 1),
                  )
                }
                aria-label="Decrease quantity"
                className="flex h-full w-12 items-center justify-center text-stone-600"
              >
                <Minus size={16} />
              </button>

              <span className="text-sm font-semibold">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() =>
                  setQuantity((current) => current + 1)
                }
                aria-label="Increase quantity"
                className="flex h-full w-12 items-center justify-center text-stone-600"
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="inline-flex min-h-[56px] flex-1 items-center justify-center gap-3 bg-stone-950 px-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#a66b52]"
            >
              <ShoppingBag size={17} />
              Add to cart
            </button>
          </div>

          <div className="mt-7 space-y-3 border-t border-stone-300 pt-6">
            <ProductPromise text="Complimentary delivery over $150" />
            <ProductPromise text="Secure checkout and payment processing" />
            <ProductPromise text="Returns accepted within 30 days" />
          </div>
        </div>
      </div>
    </div>
  )
}

function ProductDetail({ label, value }) {
  return (
    <div className="bg-white p-4">
      <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-stone-400">
        {label}
      </p>

      <p className="mt-2 text-sm text-stone-700">
        {value}
      </p>
    </div>
  )
}

function ProductPromise({ text }) {
  return (
    <div className="flex items-center gap-3 text-xs text-stone-500">
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#394236] text-white">
        <Check size={12} />
      </span>

      {text}
    </div>
  )
}

export default ProductModal