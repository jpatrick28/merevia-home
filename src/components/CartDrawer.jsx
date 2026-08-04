import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react'
import { useCart } from '../context/CartContext'

function CartDrawer() {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
  } = useCart()

  return (
    <>
      <div
        aria-hidden="true"
        onClick={() => setIsCartOpen(false)}
        className={`fixed inset-0 z-[90] bg-stone-950/50 backdrop-blur-sm transition ${
          isCartOpen
            ? 'visible opacity-100'
            : 'invisible opacity-0'
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`fixed right-0 top-0 z-[100] flex h-full w-full max-w-md flex-col bg-[#f7f3ec] shadow-2xl transition-transform duration-300 ${
          isCartOpen
            ? 'translate-x-0'
            : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-5">
          <div>
            <p className="font-display text-2xl text-stone-950">
              Your cart
            </p>

            <p className="mt-1 text-xs text-stone-500">
              {cartCount}{' '}
              {cartCount === 1 ? 'item' : 'items'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping cart"
            className="flex h-10 w-10 items-center justify-center border border-stone-300 text-stone-700 transition hover:bg-stone-950 hover:text-white"
          >
            <X size={19} />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-stone-200 text-stone-500">
              <ShoppingBag size={27} />
            </span>

            <h2 className="font-display mt-6 text-3xl text-stone-950">
              Your cart is empty.
            </h2>

            <p className="mt-3 max-w-xs text-sm leading-7 text-stone-500">
              Discover furniture and objects chosen to
              bring warmth, utility and quiet beauty into
              your home.
            </p>

            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="mt-7 inline-flex items-center gap-3 bg-stone-950 px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#a66b52]"
            >
              Continue shopping
              <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <div className="space-y-5">
                {cartItems.map((item) => (
                  <article
                    key={item.id}
                    className="grid grid-cols-[100px_1fr] gap-4 border-b border-stone-200 pb-5"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="aspect-square h-full w-full object-cover"
                    />

                    <div className="flex min-w-0 flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#a66b52]">
                            {item.category}
                          </p>

                          <h3 className="font-display mt-1 text-xl text-stone-950">
                            {item.name}
                          </h3>

                          <p className="mt-1 text-sm font-semibold text-stone-700">
                            ${item.price.toFixed(2)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(item.id)
                          }
                          aria-label={`Remove ${item.name} from cart`}
                          className="text-stone-400 transition hover:text-red-600"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>

                      <div className="mt-auto flex items-center justify-between pt-4">
                        <div className="flex items-center border border-stone-300 bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity - 1,
                              )
                            }
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="flex h-9 w-9 items-center justify-center text-stone-600"
                          >
                            <Minus size={14} />
                          </button>

                          <span className="min-w-8 text-center text-sm font-semibold">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity + 1,
                              )
                            }
                            aria-label={`Increase quantity of ${item.name}`}
                            className="flex h-9 w-9 items-center justify-center text-stone-600"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <p className="text-sm font-semibold text-stone-900">
                          $
                          {(
                            item.price * item.quantity
                          ).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="border-t border-stone-200 bg-white px-6 py-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-stone-600">
                  Subtotal
                </span>

                <span className="font-display text-2xl text-stone-950">
                  ${cartSubtotal.toFixed(2)}
                </span>
              </div>

              <p className="mt-2 text-xs leading-6 text-stone-500">
                Shipping and taxes are calculated during
                checkout.
              </p>

              <button
                type="button"
                className="mt-5 inline-flex w-full items-center justify-center gap-3 bg-stone-950 px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#a66b52]"
              >
                Proceed to checkout
                <ArrowRight size={16} />
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}

export default CartDrawer