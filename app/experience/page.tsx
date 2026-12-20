/* eslint-disable @next/next/no-img-element -- images are served unoptimized site-wide (next.config.js) */
import type { Metadata } from 'next'
import Link from 'next/link'
import { LINKS, awards, leadership, otherWork, techRoles } from '@/lib/content'
import AttentionBox from '@/components/site/AttentionBox'

export const metadata: Metadata = {
  title: 'Experience · Ben Probert',
  description: 'Software roles at Magnet Forensics, RBC and a stealth startup, plus other work, leadership and awards.',
}

const s = (n: number) => ({ ['--s' as string]: n })

export default function ExperiencePage() {
  return (
    <main className="wrap" id="page">
      <div className="bento">
        <section className="tile ph" style={s(9)}>
          <h1>Experience</h1>
          <p>Three tech roles in 2026, plus the jobs, clubs and hackathons that got me there.</p>
          <div className="jump">
            <a href="#tech" data-name="Tech roles jump" data-th="The software jobs.">Tech roles</a>
            <a href="#other" data-name="Other work jump" data-th="Teaching, reffing, selling.">Other work</a>
            <a href="#lead" data-name="Leadership jump" data-th="Clubs and exec roles.">Leadership &amp; awards</a>
            <a className="btn2" href={LINKS.resume} target="_blank" rel="noopener noreferrer" data-name="Resume (PDF)" data-th="All of this, on one page.">Resume (PDF)</a>
          </div>
        </section>
        <section className="tile s-att" style={s(3)}><AttentionBox /></section>

        <div className="sech" id="tech"><h2>Tech roles</h2><span>2026</span></div>
        {techRoles.map((r) => (
          <article key={r.company} className="tile role" style={s(12)} data-name={r.short} data-th={r.th}>
            <div className="rim"><img src={r.image} alt="" loading="lazy" /></div>
            <div className="rbd">
              <div className="meta"><span>{r.period}</span><span>{r.location}</span></div>
              <h3>{r.title}</h3>
              <div className="co">{r.company}</div>
              <ul>{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              {r.report && <Link className="btn2" href={r.report.href}>{r.report.label} →</Link>}
            </div>
          </article>
        ))}

        <div className="sech" id="other"><h2>Other work</h2><span>2019 – now</span></div>
        <div className="ogrid">
          {otherWork.map((o) => (
            <article key={o.company} className="oj" data-name={o.company} data-th={o.text}>
              <div className="oim"><img className={o.contain ? 'ct' : undefined} src={o.image} alt="" loading="lazy" /></div>
              <div className="obd"><em>{o.period}</em><b>{o.title}</b><span className="co">{o.company}</span><p>{o.text}</p></div>
            </article>
          ))}
        </div>

        <div className="sech" id="lead"><h2>Leadership &amp; awards</h2><span /></div>
        <section className="tile" style={s(6)}>
          <div className="th"><h2>Leadership</h2></div>
          <ul className="ll">{leadership.map((l) => <li key={l.title} data-name={l.title} data-th={l.text}><b>{l.title}</b><em>{l.period}</em><span>{l.org} · {l.text}</span></li>)}</ul>
        </section>
        <section className="tile" style={s(6)}>
          <div className="th"><h2>Awards &amp; hackathons</h2></div>
          <ul className="ll">{awards.map((a) => <li key={a.title} data-name={a.title} data-th={a.text}><b>{a.title}</b><em>{a.period}</em><span>{a.text}</span></li>)}</ul>
        </section>
      </div>
    </main>
  )
}
