import Link from 'next/link'
import Mark from './Mark'
import { HUBS, LEGAL, NAV, SERVICES } from '@/lib/content'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__brand">
          <Mark inverse />
          <p>Executive protection, tour and event security. Consistency, honesty and relationships.</p>
          <Link href="/contact" className="btn btn--accent btn--sm">
            Request a consultation
          </Link>
        </div>

        <div>
          <h2 className="site-footer__label">Company</h2>
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="site-footer__label">Services</h2>
          <ul>
            {SERVICES.map((s) => (
              <li key={s.id}>
                <Link href={`/services#${s.id}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="site-footer__label">Locations</h2>
          <ul>
            {HUBS.map((h) => (
              <li key={h.city}>{h.city}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap site-footer__base">
        <span>
          © {new Date().getFullYear()} {LEGAL}. All rights reserved.
        </span>
        <span>English · Español</span>
      </div>
    </footer>
  )
}
