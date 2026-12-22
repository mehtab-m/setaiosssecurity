import Link from 'next/link'

export default function CtaBand() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="wrap cta__in">
        <div>
          <h2 id="cta-title">Planning a tour, an event or a visit?</h2>
          <p>Tell us the dates, the places and who needs protecting. We will tell you honestly what we can cover.</p>
        </div>
        <Link href="/contact" className="btn btn--light">
          Request a consultation
        </Link>
      </div>
    </section>
  )
}
