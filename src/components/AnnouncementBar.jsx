import {
  ArrowRight,
  Truck,
} from 'lucide-react'

function AnnouncementBar() {
  return (
    <div className="bg-[#394236] px-4 py-2.5 text-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-3 text-center text-[10px] font-semibold uppercase tracking-[0.18em] sm:text-xs">
        <Truck
          size={15}
          className="shrink-0 text-[#d8c9aa]"
        />

        <span>
          Complimentary delivery on orders over $150
        </span>

        <a
          href="#shop"
          className="hidden items-center gap-1.5 text-[#d8c9aa] transition hover:text-white sm:inline-flex"
        >
          Shop now
          <ArrowRight size={13} />
        </a>
      </div>
    </div>
  )
}

export default AnnouncementBar