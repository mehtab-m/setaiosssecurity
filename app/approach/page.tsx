import type { Metadata } from 'next'
import PageIntro from '@/components/PageIntro'
import CtaBand from '@/components/CtaBand'
import { CASE, FOUNDER, PHASES } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Approach',
  description: 'How Storm Security 300 plans and runs an assignment: advance, brief, protect and review.',
}

export default function ApproachPage() {
  return (
    <>
      <PageIntro
        crumb="Approach"
        title="How we work"
        lead="Four stages, the same on every assignment. Arriving first and briefing early is what lets the detail stay calm on the day."
      />

      <section className="section" aria-labelledby="phases-title">
        <div className="wrap">
          <h2 id="phases-title" className="sr-only">
            The four stages
          </h2>
          <ol className="phases">
            {PHASES.map((p, i) => (
              <li key={p.title} className="phase">
                <p className="phase__num">Stage {i + 1}</p>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <ul className="checklist">
                  {p.checks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="case-title">
        <div className="wrap case">
          <div>
            <p className="eyebrow">Case study · {CASE.label}</p>
            <h2 id="case-title">{CASE.title}</h2>
            <p className="lead">{CASE.intro}</p>
            <figure className="pullquote">
              <blockquote>
                <p>“{CASE.quote}”</p>
              </blockquote>
              <figcaption>
                {FOUNDER}, founder of Storm Security 300
              </figcaption>
            </figure>
          </div>

          <ol className="steps">
            {CASE.steps.map((s, i) => (
              <li key={s.title}>
                <span className="steps__num" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
