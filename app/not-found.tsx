import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap narrow">
        <p className="eyebrow">Error 404</p>
        <h1>Page not found</h1>
        <p className="lead">The page you are looking for does not exist or has moved.</p>
        <Link href="/" className="btn btn--primary">
          Go to the home page
        </Link>
      </div>
    </section>
  )
}
