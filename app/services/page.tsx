import type { Metadata } from 'next'
import PageIntro from '@/components/PageIntro'
import CtaBand from '@/components/CtaBand'
import { SERVICES } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Executive protection, tour security, festival and event security, residential security, dignitary protection and high-risk deployments.',
}

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        crumb="Services"
        title="Services"
        lead="Every assignment is planned around the principal, the place and the people involved. These are the six kinds of work we do."
      />

      <div className="wrap with-aside">
        <aside className="toc" aria-labelledby="toc-title">
          <h2 id="toc-title">On this page</h2>
          <ol>
            {SERVICES.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </aside>

        <div className="service-list">
          {SERVICES.map((s, i) => (
            <section key={s.id} id={s.id} className="service-item" aria-labelledby={`${s.id}-title`}>
              <p className="service-item__num">Service {String(i + 1).padStart(2, '0')}</p>
              <h2 id={`${s.id}-title`}>{s.title}</h2>
              <p className="service-item__summary">{s.summary}</p>
              <p>{s.detail}</p>
              <h3 className="service-item__label">Typical scope</h3>
              <ul className="checklist">
                {s.scope.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <CtaBand />
    </>
  )
}
