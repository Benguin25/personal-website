'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { LINKS } from '@/lib/content'

const PAGES = [
  { href: '/', label: 'Home', th: 'Back to the start.' },
  { href: '/projects', label: 'Projects', th: 'Fourteen projects. Start with the Mario Kart one.' },
  { href: '/experience', label: 'Experience', th: 'Magnet, RBC, a stealth startup. Busy year.' },
  { href: '/writing', label: 'Writing', th: 'Co-op reports. Honest ones.' },
  { href: '/about', label: 'About', th: 'Ref, ump, hockey player. Also codes.' },
]

export default function Nav() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [path])
  const isOn = (href: string) => (href === '/' ? path === '/' : path?.startsWith(href))

  return (
    <header className="nav">
      <div className="wrap">
        <Link href="/" style={{ fontWeight: 600, fontSize: 17, marginRight: 'auto', textDecoration: 'none', color: 'var(--ink)' }}>Ben Probert</Link>
        <nav aria-label="Pages">
          {PAGES.map((p) => (
            <Link key={p.href} href={p.href} className={isOn(p.href) ? 'on' : undefined} aria-current={isOn(p.href) ? 'page' : undefined} data-name={`${p.label} link`} data-th={p.th}>{p.label}</Link>
          ))}
        </nav>
        <a className="res" href={LINKS.resume} target="_blank" rel="noopener noreferrer" data-name="Resume button" data-th="The resume. Bold move. I respect it.">Resume</a>
        <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mnav" onClick={() => setOpen((o) => !o)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
        </button>
      </div>
      <nav id="mnav" className={`mnav${open ? ' open' : ''}`} aria-label="Pages (mobile)">
        {PAGES.map((p) => (
          <Link key={p.href} href={p.href} className={isOn(p.href) ? 'on' : undefined}>{p.label}</Link>
        ))}
      </nav>
    </header>
  )
}
