import Link from 'next/link'
import { LINKS } from '@/lib/content'

export default function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <span>Ben Probert · Guelph, Ontario</span>
        <nav aria-label="Footer">
          <Link href="/projects">Projects</Link>
          <Link href="/experience">Experience</Link>
          <Link href="/writing">Writing</Link>
          <Link href="/about">About</Link>
          <a href={LINKS.resume} target="_blank" rel="noopener noreferrer">Resume</a>
        </nav>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}
