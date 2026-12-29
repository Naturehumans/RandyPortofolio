import { m } from 'framer-motion'
import { ArrowUpRight, Download, Mail, MapPin } from 'lucide-react'
import { contact, site, socials, gmailCompose } from '../data/content'
import useReducedMotion from '../hooks/useReducedMotion'
import { safeUrl, externalProps } from '../security/safeUrl'
import { revealVariants, onceViewport } from './reveal'

function Stamp() {
  return (
    <span
      aria-hidden="true"
      className="absolute right-7 top-7 hidden h-16 w-14 rotate-3 items-center justify-center rounded-md border-2 border-accent-soft sm:flex"
    >
      <svg width="20" height="24" viewBox="0 0 26 30" aria-hidden="true">
        <path
          d="M13 29 C 3 22, 1 10, 8 1 C 19 6, 24 18, 17 29 C 16 30, 14 30, 13 29 Z"
          fill="var(--c-accent-soft)"
          fillOpacity="0.7"
        />
      </svg>
    </span>
  )
}

function ContactDetails({ item }) {
  return (
    <div className="lg:col-span-4 lg:col-start-9">
      <m.h3 variants={item} className="text-lg font-semibold">
        Informasi kontak
      </m.h3>

      <m.ul variants={item} className="mt-5 space-y-3 text-[15px]">
        <li>
          <a
            href={safeUrl(gmailCompose) || '#'}
            {...externalProps(gmailCompose)}
            className="inline-flex min-h-[44px] items-center gap-2.5 font-medium text-ink hover:text-accent"
          >
            <Mail size={18} aria-hidden="true" />
            {site.email}
          </a>
        </li>
        <li className="flex items-center gap-2.5 text-muted">
          <MapPin size={18} aria-hidden="true" />
          {site.location}
        </li>
        {site.cvPath && (
          <li>
            <a
              href={safeUrl(site.cvPath) || '#'}
              download="CV_Randy_Frederick_Leonardy.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2.5 font-medium text-ink hover:text-accent"
            >
              <Download size={18} aria-hidden="true" />
              Unduh CV
            </a>
          </li>
        )}
      </m.ul>

      <m.ul variants={item} className="mt-9 flex flex-wrap gap-2.5">
        {socials.map((social) => {
          const href = safeUrl(social.url)
          if (!href) return null
          const external = href.startsWith('http')
          return (
            <li key={social.label}>
              <a
                href={href}
                {...(external ? externalProps(href) : {})}
                className="btn btn-quiet !min-h-[44px] px-5"
              >
                {social.label}
                {external && <ArrowUpRight size={16} aria-hidden="true" />}
              </a>
            </li>
          )
        })}
      </m.ul>
    </div>
  )
}

export default function Contact() {
  const reduce = useReducedMotion()
  const { container, item } = revealVariants(reduce)
  const gmailHref = safeUrl(gmailCompose)

  return (
    <section id="kontak" aria-labelledby="kontak-judul" className="bg-sunken py-28 md:py-36">
      <div className="wrap">
        <m.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={onceViewport}
          className="grid items-center gap-14 lg:grid-cols-12"
        >
          <m.div variants={item} className="paper relative bg-raised p-7 sm:p-10 lg:col-span-7">
            <Stamp />

            <h2 id="kontak-judul" className="max-w-md text-[length:var(--text-h2)] font-semibold">
              Kontak
            </h2>
            <p className="mt-4 max-w-md text-ink">{contact.blurb}</p>

            <a
              href={gmailHref || '#'}
              {...externalProps(gmailHref)}
              className="btn btn-solid mt-8 min-h-[52px] px-7"
            >
              <Mail size={18} aria-hidden="true" />
              Tulis Email lewat Gmail
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <p className="mt-4 text-sm text-muted">Membuka Gmail di tab baru.</p>
          </m.div>

          <ContactDetails item={item} />
        </m.div>
      </div>
    </section>
  )
}
