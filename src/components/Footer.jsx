import {
  ArrowUp,
  Mail,
  MapPin,
  Phone,
  Truck,
} from 'lucide-react'
import {
  FaInstagram,
  FaPinterestP,
} from 'react-icons/fa'

const shopLinks = [
  { label: 'New Arrivals', href: '#featured' },
  { label: 'Furniture', href: '#shop' },
  { label: 'Lighting', href: '#shop' },
  { label: 'Décor', href: '#shop' },
  { label: 'Textiles', href: '#shop' },
  { label: 'Tableware', href: '#shop' },
]

const aboutLinks = [
  { label: 'Our Story', href: '#story' },
  { label: 'Seasonal Collection', href: '#collection' },
  { label: 'Interior Inspiration', href: '#inspiration' },
  { label: 'Journal', href: '#journal' },
]

const serviceLinks = [
  { label: 'Delivery Information', href: '#footer-services' },
  { label: 'Returns & Exchanges', href: '#footer-services' },
  { label: 'Product Care', href: '#journal' },
  { label: 'Contact Us', href: 'mailto:hello@mereviahome.com' },
]

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      id="footer"
      className="bg-stone-950 px-6 py-14 text-white lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-12 border-b border-white/10 pb-12 xl:grid-cols-[1.3fr_repeat(3,0.7fr)]">
          <div>
            <a href="#home" className="inline-block">
              <span className="font-display block text-3xl tracking-[0.16em] text-white">
                MEREVIA
              </span>

              <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.42em] text-[#dbc7a5]">
                Home
              </span>
            </a>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/50">
              Thoughtful furniture, lighting and objects selected for natural
              character, practical use and quieter everyday living.
            </p>

            <div className="mt-7 space-y-4">
              <ContactDetail
                icon={Mail}
                value="hello@mereviahome.com"
                href="mailto:hello@mereviahome.com"
              />

              <ContactDetail
                icon={Phone}
                value="+1 503 555 0148"
                href="tel:+15035550148"
              />

              <ContactDetail
                icon={MapPin}
                value="Portland, Oregon"
              />
            </div>

            <div className="mt-7 flex gap-3">
              <SocialLink
                icon={FaInstagram}
                label="Instagram"
                href="https://www.instagram.com/"
              />

              <SocialLink
                icon={FaPinterestP}
                label="Pinterest"
                href="https://www.pinterest.com/"
              />
            </div>
          </div>

          <FooterColumn
            title="Shop"
            links={shopLinks}
          />

          <FooterColumn
            title="Explore"
            links={aboutLinks}
          />

          <FooterColumn
            title="Customer care"
            links={serviceLinks}
          />
        </div>

        <div
          id="footer-services"
          className="grid gap-px border-b border-white/10 bg-white/10 py-10 sm:grid-cols-3"
        >
          <ServiceCard
            title="Complimentary delivery"
            description="Available on orders over $150 within the continental United States."
          />

          <ServiceCard
            title="Thirty-day returns"
            description="Return eligible unused items within 30 days of delivery."
          />

          <ServiceCard
            title="Personal support"
            description="Contact our team for product guidance, care advice and order assistance."
          />
        </div>

        <div className="grid gap-8 border-b border-white/10 py-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#dbc7a5]">
              The Merevia journal
            </p>

            <h3 className="font-display mt-3 text-3xl text-white">
              Notes on materials, interiors and considered living.
            </h3>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/45">
              Receive seasonal releases, care guides and occasional journal
              articles.
            </p>
          </div>

          <a
            href="#newsletter"
            className="inline-flex min-h-[54px] items-center justify-center bg-[#dbc7a5] px-7 text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-950 transition hover:bg-white"
          >
            Join the journal
          </a>
        </div>

        <div className="flex flex-col justify-between gap-6 pt-8 sm:flex-row sm:items-end">
          <div className="text-xs leading-6 text-white/35">
            <p>
              © {currentYear} Merevia Home. All rights reserved.
            </p>

            <p className="mt-1">
              Fictional e-commerce website designed and developed by J Patrick
              Magadia.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="text-xs text-white/30">
              Privacy
            </span>

            <span className="text-xs text-white/30">
              Terms
            </span>

            <span className="text-xs text-white/30">
              Accessibility
            </span>

            <a
              href="#home"
              className="inline-flex items-center gap-2 border border-white/15 px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition hover:border-white hover:bg-white hover:text-stone-950"
            >
              Back to top
              <ArrowUp size={15} />
            </a>
          </div>
        </div>

        <p className="mt-8 border-t border-white/10 pt-6 text-center text-[11px] leading-6 text-white/25">
          Products, reviews, prices, company details and customer-service
          information are fictional and included only for this portfolio
          demonstration.
        </p>
      </div>
    </footer>
  )
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#dbc7a5]">
        {title}
      </p>

      <div className="mt-6 flex flex-col gap-4">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-sm text-white/45 transition hover:text-white"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  )
}

function ContactDetail({ icon: Icon, value, href }) {
  const content = (
    <>
      <Icon
        size={16}
        className="shrink-0 text-[#dbc7a5]"
      />

      <span>{value}</span>
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        className="flex items-center gap-3 text-sm text-white/45 transition hover:text-white"
      >
        {content}
      </a>
    )
  }

  return (
    <div className="flex items-center gap-3 text-sm text-white/45">
      {content}
    </div>
  )
}

function SocialLink({ icon: Icon, label, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center border border-white/15 text-white/50 transition hover:border-[#dbc7a5] hover:bg-[#dbc7a5] hover:text-stone-950"
    >
      <Icon size={17} />
    </a>
  )
}

function ServiceCard({ title, description }) {
  return (
    <article className="bg-stone-950 p-6">
      <Truck
        size={20}
        className="text-[#dbc7a5]"
      />

      <h3 className="font-display mt-5 text-2xl text-white">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-white/45">
        {description}
      </p>
    </article>
  )
}

export default Footer