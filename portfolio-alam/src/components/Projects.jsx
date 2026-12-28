import { m } from 'framer-motion'
import { projects } from '../data/projects'
import useReducedMotion from '../hooks/useReducedMotion'
import { revealVariants, onceViewport } from './reveal'
import ProjectArticle from './ProjectArticle'

export default function Projects() {
  const reduce = useReducedMotion()
  const { container, item, media } = revealVariants(reduce)

  return (
    <section
      id="proyek"
      aria-labelledby="proyek-judul"
      className="bg-raised py-28 md:py-36"
    >
      <div className="wrap">
        <m.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={onceViewport}
        >
          <m.h2
            id="proyek-judul"
            variants={item}
            className="text-[length:var(--text-h2)] font-semibold"
          >
            Proyek Pilihan
          </m.h2>
          <m.p variants={item} className="mt-4 max-w-xl text-lg text-muted">
            Enam proyek pilihan yang mewakili cara saya bekerja. Setiap artikel
            singkat menjelaskan apa proyeknya, maksud pembuatannya, dan gambarnya;
            buka tautan atau dokumen risetnya bila tersedia.
          </m.p>
          <div className="mt-16 space-y-24 lg:space-y-36">
            {projects.map((project, index) => (
              <ProjectArticle
                key={project.id}
                project={project}
                index={index}
                item={item}
                media={media}
              />
            ))}
          </div>
        </m.div>
      </div>
    </section>
  )
}
