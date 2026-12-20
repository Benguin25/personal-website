/* eslint-disable @next/next/no-img-element -- images are served unoptimized site-wide (next.config.js) */
import type { Metadata } from 'next'
import Link from 'next/link'
import { writing } from '@/lib/content'
import AttentionBox from '@/components/site/AttentionBox'

export const metadata: Metadata = {
  title: 'Writing · Ben Probert',
  description: 'Co-op work-term reports by Ben Probert.',
}

const s = (n: number) => ({ ['--s' as string]: n })

export default function WritingPage() {
  return (
    <main className="wrap" id="page">
      <div className="bento">
        <section className="tile ph" style={s(9)}>
          <h1>Writing</h1>
          <p>Reports from my co-op work terms: what I built, what a normal day looked like, and what I took away.</p>
        </section>
        <section className="tile s-att" style={s(3)}><AttentionBox /></section>
        <div className="sech"><h2>Work-term reports</h2><span>{writing.length} reports</span></div>
        <div className="wl">
          {writing.map((w) => (
            <Link key={w.href} href={w.href} className="tile feat" data-name={w.title} data-th={w.th}>
              <div className="pim"><img src={w.image} alt="" loading="lazy" /></div>
              <div className="pb">
                <div className="meta"><span>{w.period}</span><span>{w.kind}</span></div>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
                <span style={{ color: 'var(--acc)', fontWeight: 500, fontSize: 15, marginTop: 'auto' }}>Read it →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
