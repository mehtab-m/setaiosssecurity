import type { Metadata } from 'next'
import PageIntro from '@/components/PageIntro'
import CtaBand from '@/components/CtaBand'
import Icon from '@/components/Icon'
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

      <div className="wrap service-list">
          {SERVICES.map((s, i) => (
            <section key={s.id} id={s.id} className="service-item" aria-labelledby={`${s.id}-title`}>
              <div className="service-item__media" aria-hidden="true">
                <Icon name={s.id} size={64} />
                <span>{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="service-item__body">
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
              </div>
            </section>
          ))}
      </div>

      <CtaBand />
    </>
  )
}
