import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroGraphic from '@/components/HeroGraphic'
import Icon from '@/components/Icon'
import { CASE, CLIENT_GROUPS, FACTS, FOUNDER, HUBS, SERVICES } from '@/lib/content'

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero__in">
          <div className="hero__copy">
            <p className="eyebrow">Executive protection · New York and worldwide</p>
            <h1 id="hero-title">
              Protection that is planned <span className="hl">before you arrive.</span>
            </h1>
            <p className="lead">
              Storm Security 300 protects artists, executives, dignitaries and families on tour, at events and at
              home. We advance every route, brief every agency and send people who will represent you well.
            </p>
            <div className="actions">
              <Link href="/contact" className="btn btn--primary">
                Request a consultation
              </Link>
              <Link href="/services" className="btn btn--ghost">
                View services
              </Link>
            </div>
            <p className="hero__note">Led by founder {FOUNDER}, executive protection specialist.</p>
          </div>

          <HeroGraphic />
        </div>
      </section>

      <section className="stats-wrap" aria-labelledby="facts-title">
        <div className="wrap">
          <h2 id="facts-title" className="sr-only">
            At a glance
          </h2>
          <dl className="stats">
            {FACTS.map((f) => (
              <div key={f.term}>
                <dt>{f.term}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section__head">
            <div>
              <p className="eyebrow">What we do</p>
              <h2 id="services-title">Six services, one standard of care.</h2>
            </div>
            <Link href="/services" className="textlink">
              All services in detail
            </Link>
          </div>

          <ol className="service-grid">
            {SERVICES.map((s, i) => (
              <li key={s.id} className="service-card">
                <span className="service-card__top" aria-hidden="true">
                  <span className="icon-tile">
                    <Icon name={s.id} />
                  </span>
                  <span className="service-card__num">{String(i + 1).padStart(2, '0')}</span>
                </span>
                <h3>
                  <Link href={`/services#${s.id}`}>{s.title}</Link>
                </h3>
                <p>{s.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="case-title">
        <div className="wrap case-teaser">
          <div>
            <p className="eyebrow">Case study · {CASE.label}</p>
            <h2 id="case-title">{CASE.title}</h2>
            <p>{CASE.intro}</p>
            <Link href="/approach" className="textlink">
              Read the full case and our approach
            </Link>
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

      <section className="section" aria-labelledby="reach-title">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Where we operate</p>
            <h2 id="reach-title">Five hubs on three continents.</h2>
            <p>
              Headquartered in New York, with associates who know the ground in each region we cover. Tell us where
              you are going, and we will tell you what we can cover there.
            </p>
            <table className="table">
              <caption className="sr-only">Operating hubs and their roles</caption>
              <thead>
                <tr>
                  <th scope="col">Location</th>
                  <th scope="col">Role</th>
                </tr>
              </thead>
              <tbody>
                {HUBS.map((h) => (
                  <tr key={h.city}>
                    <th scope="row">{h.city}</th>
                    <td>{h.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div>
            <p className="eyebrow">Selected engagements</p>
            <h2 className="h3">Festivals, labels and institutions.</h2>
            <div className="client-groups">
              {CLIENT_GROUPS.map((g) => (
                <div key={g.label}>
                  <h3>{g.label}</h3>
                  <ul>
                    {g.names.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
