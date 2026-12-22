import type { Metadata } from 'next'
import PageIntro from '@/components/PageIntro'
import ContactForm from '@/components/ContactForm'
import { FAQ } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Request a consultation with Storm Security 300 for a tour, event, residence or visit.',
}

export default function ContactPage() {
  return (
    <>
      <PageIntro
        crumb="Contact"
        title="Request a consultation"
        lead="Tell us what you are planning. Requests are read by the team that will plan the work, and kept confidential."
      />

      <section className="section" aria-label="Consultation request">
        <div className="wrap split split--wide-left">
          <ContactForm />

          <aside className="contact-aside">
            <div className="card">
              <h2 className="card__title">What happens next</h2>
              <ol className="numbered">
                <li>We read your request and ask any questions we need answered.</li>
                <li>We tell you honestly what we can cover, and where.</li>
                <li>If we are the right fit, we agree a plan and begin the advance.</li>
              </ol>
            </div>
            <div className="card">
              <h2 className="card__title" lang="es">
                ¿Prefiere español?
              </h2>
              <p lang="es">Escríbanos en español. Toda la planificación puede hacerse en su idioma.</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="faq-title">
        <div className="wrap narrow">
          <h2 id="faq-title">Common questions</h2>
          <div className="faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
