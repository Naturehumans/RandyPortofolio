import { m } from 'framer-motion'
import { ArrowUpRight, FileText } from 'lucide-react'
import { safeUrl, externalProps } from '../security/safeUrl'
import ParallaxBox from './ParallaxBox'
import SmartImage from './SmartImage'

function ProjectText({ project, flipped }) {
  const span = flipped ? 'lg:col-start-8 lg:col-span-5' : 'lg:col-start-1 lg:col-span-5'
  return (
    <div className={`${span} lg:row-start-1 lg:self-start`}>
      <h3 className="font-display text-3xl font-semibold leading-[1.12]">{project.title}</h3>
      <p className="mt-3 text-sm text-muted">
        {project.category} · {project.year}
      </p>
      <p className="mt-5 text-ink">{project.about}</p>
      <p className="mt-4 text-ink">
        <strong className="font-semibold">Tujuan.</strong> {project.intention}
      </p>
      <p className="mt-4 text-sm text-muted">Peran: {project.role}</p>
    </div>
  )
}

function mediaClass(image, index, hasHalf, aspect) {
  const base = `group slot slot-fit paper ${aspect}`
  if (hasHalf) return `${base} ${image.half ? '' : 'sm:col-span-2'}`
  return `${base} ${index > 0 ? 'sm:ml-auto sm:w-[86%]' : ''}`
}

function ProjectMedia({ project, flipped, media }) {
  const span = flipped ? 'lg:col-start-1 lg:col-span-7' : 'lg:col-start-6 lg:col-span-7'
  const hasHalf = project.images.some((image) => image.half)
  const gridClass = hasHalf
    ? 'grid grid-cols-1 gap-5 sm:grid-cols-2'
    : 'space-y-5'
  return (
    <figure className={`${span} m-0 lg:row-start-1 lg:row-span-2 lg:self-center`}>
      <div className={gridClass}>
        {project.images.map((image, index) => (
          <ParallaxBox
            key={image.src}
            variants={media}
            amount={0}
            className={mediaClass(image, index, hasHalf, project.aspect)}
          >
            <SmartImage
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="group-hover:scale-[1.03]"
            />
          </ParallaxBox>
        ))}
      </div>
    </figure>
  )
}

function ProjectActions({ project, flipped }) {
  const href = safeUrl(project.url)
  const docHref = safeUrl(project.document?.href)
  if (!href && !docHref) return null
  const span = flipped ? 'lg:col-start-8 lg:col-span-5' : 'lg:col-start-1 lg:col-span-5'
  return (
    <div className={`${span} flex flex-wrap items-center gap-3 lg:row-start-2 lg:self-start`}>
      {href && (
        <a
          href={href}
          {...(href.startsWith('http') ? externalProps(href) : {})}
          className="btn btn-solid gap-1.5"
        >
          {project.linkLabel || 'Buka proyek'}
          <ArrowUpRight size={18} aria-hidden="true" />
          <span className="sr-only">{`, ${project.title}`}</span>
        </a>
      )}
      {docHref && (
        <a
          href={docHref}
          {...externalProps(docHref)}
          className="btn btn-quiet gap-1.5"
        >
          <FileText size={18} aria-hidden="true" />
          {project.document.label || 'Baca dokumen riset'}
          <span className="sr-only">{`, PDF, ${project.title}`}</span>
        </a>
      )}
    </div>
  )
}

export default function ProjectArticle({ project, index, item, media }) {
  const flipped = index % 2 === 1
  return (
    <m.article
      variants={item}
      className="grid gap-x-10 gap-y-6 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-y-5"
    >
      <ProjectText project={project} flipped={flipped} />
      <ProjectMedia project={project} flipped={flipped} media={media} />
      <ProjectActions project={project} flipped={flipped} />
    </m.article>
  )
}
