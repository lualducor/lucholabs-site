import { headlineProject, t } from '../../data/resume'
import type { Locale } from '../../lib/locale'

interface FeaturedBuildCardProps {
  locale: Locale
}

export default function FeaturedBuildCard({ locale }: FeaturedBuildCardProps) {
  const isSpanish = locale === 'es'
  const featured = headlineProject && !headlineProject.isArchived ? headlineProject : undefined

  if (!featured) return null

  return (
    <section className="card bento-card bento-featured" data-reveal>
      <span className="bento-label">{isSpanish ? 'Proyecto destacado' : 'Featured build'}</span>
      <h2>{featured.name}</h2>
      <p>{t(featured.description, locale)}</p>
      <a href={`${isSpanish ? '/es/lab' : '/lab'}/${featured.slug}`} className="bento-link">
        {isSpanish ? 'Ver el proyecto' : 'See the project'}
      </a>
    </section>
  )
}
