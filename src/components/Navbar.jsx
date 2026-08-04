import { useState } from 'react'
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from 'lucide-react'
import { useCart } from '../context/CartContext'

const navLinks = [
  { label: 'New Arrivals', href: '#featured' },
  { label: 'Shop', href: '#shop' },
  { label: 'Collections', href: '#collection' },
  { label: 'Our Story', href: '#story' },
  { label: 'Inspiration', href: '#inspiration' },
  { label: 'Journal', href: '#journal' },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { cartCount, setIsCartOpen } = useCart()

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="relative z-50 border-b border-stone-200 bg-[#f7f3ec]">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 lg:px-10">
        <button
          type="button"
          onClick={() =>
            setIsMenuOpen((current) => !current)
          }
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          className="flex h-10 w-10 items-center justify-center text-stone-800 lg:hidden"
        >
          {isMenuOpen ? (
            <X size={22} />
          ) : (
            <Menu size={22} />
          )}
        </button>

        <a
          href="#home"
          onClick={closeMenu}
          className="text-center"
        >
          <span className="font-display block text-2xl tracking-[0.16em] text-stone-900 sm:text-3xl">
            MEREVIA
          </span>

          <span className="mt-0.5 block text-[8px] font-semibold uppercase tracking-[0.42em] text-[#a66b52]">
            Home
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[11px] font-semibold uppercase tracking-[0.15em] text-stone-600 transition hover:text-[#a66b52]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            aria-label="Search products"
            className="hidden h-10 w-10 items-center justify-center text-stone-700 transition hover:text-[#a66b52] sm:flex"
          >
            <Search size={19} />
          </button>

          <button
            type="button"
            aria-label="View account"
            className="hidden h-10 w-10 items-center justify-center text-stone-700 transition hover:text-[#a66b52] sm:flex"
          >
            <UserRound size={19} />
          </button>

          <button
            type="button"
            aria-label="View saved items"
            className="hidden h-10 w-10 items-center justify-center text-stone-700 transition hover:text-[#a66b52] sm:flex"
          >
            <Heart size={19} />
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open shopping cart with ${cartCount} items`}
            className="relative flex h-10 w-10 items-center justify-center text-stone-800 transition hover:text-[#a66b52]"
          >
            <ShoppingBag size={20} />

            {cartCount > 0 && (
              <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#a66b52] px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="absolute inset-x-0 top-full border-t border-stone-200 bg-[#f7f3ec] px-5 py-6 shadow-xl lg:hidden">
          <div className="mx-auto max-w-[1440px]">
            <div className="grid">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  className="border-b border-stone-200 py-4 font-display text-2xl text-stone-900"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <MobileAction
                icon={Search}
                label="Search"
              />

              <MobileAction
                icon={Heart}
                label="Saved"
              />

              <MobileAction
                icon={UserRound}
                label="Account"
              />
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

function MobileAction({ icon: Icon, label }) {
  return (
    <button
      type="button"
      className="flex flex-col items-center justify-center gap-2 border border-stone-200 bg-white px-3 py-4 text-xs font-semibold text-stone-600"
    >
      <Icon size={18} />
      {label}
    </button>
  )
}

export default Navbar