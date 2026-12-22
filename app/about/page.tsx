import type { Metadata } from 'next'
import Link from 'next/link'
import PageIntro from '@/components/PageIntro'
import { HUBS, PRINCIPLES } from '@/lib/content'

export const metadata: Metadata = {
  title: 'About',
  description: 'Storm Security 300 was founded by Peter Storm, an executive protection specialist with 30 years in the field.',
}

const CREDENTIALS = [
  'Executive protection specialist',
  'Martial arts instructor',
  'Fluent in English and Spanish',
  'Owner, Storm Security 300 LLC',
]

export default function AboutPage() {
  return (
    <>
      <PageIntro
        crumb="About"
        title="About Storm Security 300"
        lead="A New York protection company built on thirty years in the field, and on the belief that clear communication matters as much as the plan."
      />

      <section className="section" aria-labelledby="founder-title">
        <div className="wrap split split--wide-left">
          <div className="prose">
            <p className="eyebrow">The founder</p>
            <h2 id="founder-title">Peter Storm</h2>
            <p>
              Peter Storm has protected performers on world stages, lived and worked on Palm Beach Island, and managed
              physical security for some of the largest festivals in the United States. He founded Storm Security 300
              to do that work with a team that shares his standards.
            </p>
            <p>
              Every assignment begins the same way: understand what the client truly needs, plan for it properly, and
              send people who will represent them well. In his words, experience alone does not equal qualification;
              a genuine, well-mannered personality is the first thing he looks for.
            </p>
          </div>

          <aside className="card" aria-labelledby="cred-title">
            <h2 id="cred-title" className="card__title">
              Background
            </h2>
            <ul className="checklist">
              {CREDENTIALS.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="principles-title">
        <div className="wrap">
          <p className="eyebrow">What we stand for</p>
          <h2 id="principles-title">Three principles behind every detail.</h2>
          <ul className="principles">
            {PRINCIPLES.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="hubs-title">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Locations</p>
            <h2 id="hubs-title">Where our people are.</h2>
            <ul className="hub-list">
              {HUBS.map((h) => (
                <li key={h.city}>
                  <strong>{h.city}</strong>
                  <span>{h.role}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card card--brand" id="careers">
            <p className="eyebrow">Careers</p>
            <h2>Character first. Everything else can be taught.</h2>
            <p>
              We look for people who are honest, consistent and good with people, then train the rest. If that
              describes you, we would like to hear from you for future tours, events and assignments.
            </p>
            <Link href="/contact" className="btn btn--light">
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
