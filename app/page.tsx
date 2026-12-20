/* eslint-disable @next/next/no-img-element -- images are served unoptimized site-wide (next.config.js) */
import Link from 'next/link'
import { LINKS, demoTitles, projects, techRoles } from '@/lib/content'
import Socials from '@/components/site/Socials'
import SpotifyTile from '@/components/site/SpotifyTile'
import GitHubTile from '@/components/site/GitHubTile'
import AttentionBox from '@/components/site/AttentionBox'
import { PlayIcon } from '@/components/site/Icons'

const s = (n: number) => ({ ['--s' as string]: n })

const demos = demoTitles.map((t) => projects.find((p) => p.title === t)!).filter((p) => p?.youtube)

const xp = [
  ...techRoles.map((r) => ({ name: r.short, role: r.title, when: r.shortPeriod, th: r.th, report: r.report?.href })),
  { name: 'Code Ninjas', role: 'Lead Coding Instructor', when: '2025', th: 'Lead Coding Instructor.', report: undefined },
]

export default function Home() {
  const now = techRoles[0]
  return (
    <main className="wrap" id="page">
      <div className="bento">
        {/* row 1 */}
        <section className="tile s-intro" style={s(6)}>
          <a className="badge" href={LINKS.email} data-name="Open-to-work badge" data-th="He's looking for a co-op. Just saying."><i />Open to internship &amp; co-op roles</a>
          <h1>Ben Probert</h1>
          <p className="intro"><b>CS at the University of Guelph</b>, statistics minor. I build AI agents, full-stack apps and games.</p>
          <div className="btns">
            <Link className="cta pri" href="/projects" data-name="View projects" data-th="Fourteen projects. Start with the Mario Kart one.">View projects</Link>
            <a className="cta alt" href={LINKS.resume} target="_blank" rel="noopener noreferrer" data-name="Resume (hero)" data-th="One page. He kept it tight.">Resume</a>
            <Socials />
          </div>
        </section>
        <figure className="tile s-photo" style={{ ...s(3), margin: 0 }} data-name="His photo" data-th="That's him. At the Reservely booth.">
          <img src="/images/goodImage6.jpg" alt="Ben at the Reservely booth" />
        </figure>
        <div className="tile s-side" style={s(3)}>
          <SpotifyTile />
          <Link className="tile now" href={now.report?.href ?? '/experience'} style={{ textDecoration: 'none' }} data-name="Current job" data-th="Forensics software. He finds out what your browser remembers.">
            <div className="th" style={{ marginBottom: 12 }}><h2>Right now</h2></div>
            <span className="logo">M</span>
            <b>{now.title}</b>
            <span>{now.company} · {now.shortPeriod}</span>
            <span style={{ color: 'var(--acc)', fontSize: 14, fontWeight: 500, marginTop: 'auto', paddingTop: 14 }}>Read the work-term report →</span>
          </Link>
        </div>

        {/* row 2 */}
        <section className="tile" style={s(12)}>
          <div className="th"><h2>Project demos</h2><Link href="/projects" data-name="All projects link" data-th="All fourteen projects live here.">All projects →</Link></div>
          <div className="demos">
            {demos.map((p) => (
              <a key={p.title} className="demo" href={p.youtube} target="_blank" rel="noopener noreferrer" data-name={`${p.title} demo`} data-th={p.th}>
                <div className="im"><img src={p.image} alt="" loading="lazy" /><span className="play"><PlayIcon /></span></div>
                <b>{p.title}</b>
                <span className="d">{p.tagline}</span>
              </a>
            ))}
          </div>
        </section>

        {/* row 3 */}
        <section className="tile s-exp" style={s(4)}>
          <div className="th"><h2>Experience</h2><Link href="/experience">Full history →</Link></div>
          <ul className="xp">
            {xp.map((x) => (
              <li key={x.name} data-name={x.name} data-th={x.th}>
                <b>{x.name}</b><em>{x.when}</em><span>{x.role}</span>
                {x.report && <Link href={x.report} style={{ textAlign: 'right' }}>Report →</Link>}
              </li>
            ))}
          </ul>
        </section>
        <GitHubTile span={5} />
        <section className="tile s-att" style={s(3)}><AttentionBox /></section>
      </div>
    </main>
  )
}
