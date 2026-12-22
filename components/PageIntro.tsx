import Link from 'next/link'

type Props = {
  crumb: string
  title: string
  lead: string
}

/* Shared header for inner pages: breadcrumb, title and one-line summary. */
export default function PageIntro({ crumb, title, lead }: Props) {
  return (
    <div className="intro">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumbs">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">{crumb}</li>
          </ol>
        </nav>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
    </div>
  )
}
