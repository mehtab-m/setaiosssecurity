'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import Mark from './Mark'
import { NAV } from '@/lib/content'

export default function Header() {
  const pathname = usePathname()
  const menu = useRef<HTMLDetailsElement>(null)

  // Close the phone menu after navigating to another page.
  useEffect(() => {
    if (menu.current) menu.current.open = false
  }, [pathname])

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  const links = NAV.map((item) => (
    <li key={item.href}>
      <Link href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>
        {item.label}
      </Link>
    </li>
  ))

  return (
    <header className="site-header">
      <div className="utility">
        <div className="wrap utility__in">
          <span>New York headquarters · Operating worldwide</span>
          <span lang="es">Atendemos en inglés y español</span>
        </div>
      </div>
      <div className="wrap site-header__in">
        <Link href="/" className="site-header__home" aria-label="Storm Security 300, home">
          <Mark />
        </Link>

        <nav className="nav nav--wide" aria-label="Main">
          <ul>{links}</ul>
          <Link href="/contact" className="btn btn--primary btn--sm">
            Request a consultation
          </Link>
        </nav>

        <details className="nav nav--narrow" ref={menu}>
          <summary>
            <span className="burger" aria-hidden="true" />
            Menu
          </summary>
          <nav aria-label="Main">
            <ul>{links}</ul>
            <Link href="/contact" className="btn btn--primary">
              Request a consultation
            </Link>
          </nav>
        </details>
      </div>
    </header>
  )
}
