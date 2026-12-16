import { hireHref, identity, t } from '../../data/resume'
import { track } from '../../lib/analytics'
import type { Locale } from '../../lib/locale'

interface HeroCardProps {
  locale: Locale
}

function TitleWithAccent({ locale }: HeroCardProps) {
  const title = t(identity.title, locale)
  const accentText = locale === 'es' ? 'verifico lo que construyen' : 'verify what they build'
  const [before, after] = title.split(accentText)

  if (after === undefined) return <>{title}</>

  return (
    <>
      {before}
      <em className="bento-accent">{accentText}</em>
      {after}
    </>
  )
}

export default function HeroCard({ locale }: HeroCardProps) {
  const isSpanish = locale === 'es'

  return (
    <section className="card bento-card bento-hero">
      <span className="bento-kicker">AI AUTOMATION & TECHNICAL OPERATIONS</span>
      <h1>
        <TitleWithAccent locale={locale} />
      </h1>
      <p className="bento-sub">
        {isSpanish
          ? 'Uso Claude Code y Codex con fluidez y orquesto agentes con una metodología propia. Ellos escriben la mayor parte del código; yo respondo por la especificación, las decisiones, la verificación y el resultado.'
          : 'Fluent in Claude Code and Codex. I orchestrate agents with a methodology I devised. They write most of the code; I own the specification, the decisions, the verification and the result.'}
      </p>
      <div className="bento-ctas">
        <a href={hireHref} onClick={() => track('cta_click_hire')} className="bento-btn bento-btn-solid">
          {isSpanish ? 'Contrátame' : 'Hire me'}
        </a>
        <a href={isSpanish ? '/es/lab' : '/lab'} className="bento-btn bento-btn-ghost">
          {isSpanish ? 'IR AL LAB →' : 'GO TO THE LAB →'}
        </a>
        <a href="#experience" className="bento-btn bento-btn-ghost">
          {isSpanish ? 'Ver experiencia' : 'View experience'}
        </a>
        <a href="#contact" className="bento-btn bento-btn-ghost">
          {isSpanish ? 'Buscando activamente · abierto a startups' : 'Actively looking · open to startups'}
        </a>
      </div>
    </section>
  )
}
