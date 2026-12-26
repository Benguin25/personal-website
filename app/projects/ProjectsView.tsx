'use client'
/* eslint-disable @next/next/no-img-element -- images are served unoptimized site-wide (next.config.js) */

import { useState } from 'react'
import { projects, type Project } from '@/lib/content'
import AttentionBox from '@/components/site/AttentionBox'
import { ArrowUpRight, DownloadIcon, GitHubIcon, PlayIcon } from '@/components/site/Icons'

type Cat = 'all' | 'ai' | 'web' | 'games'
const CATS: Array<[Cat, string]> = [['all', 'All'], ['ai', 'AI'], ['web', 'Web apps'], ['games', 'Games']]
const s = (n: number) => ({ ['--s' as string]: n })

function Links({ p }: { p: Project }) {
  return (
    <div className="lnk">
      {p.youtube && <a className="yt" href={p.youtube} target="_blank" rel="noopener noreferrer"><PlayIcon size={13} color="currentColor" />Watch demo</a>}
      {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer"><GitHubIcon size={15} />Code</a>}
      {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer"><ArrowUpRight />Live site</a>}
      {p.download && <a href={p.download}><DownloadIcon />Download for Windows</a>}
    </div>
  )
}

export default function ProjectsView() {
  const [cat, setCat] = useState<Cat>('all')
  const shown = (p: Project) => cat === 'all' || p.categories.includes(cat)
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)
  const featuredShown = featured.filter(shown)
  const restShown = rest.filter(shown)

  return (
    <main className="wrap" id="page">
      <div className="bento">
        <section className="tile ph" style={s(9)}>
          <h1>Projects</h1>
          <p>Things I've built: AI agents, full-stack apps and a few games. Each one has a demo video, code or a live site.</p>
          <div className="chips" role="group" aria-label="Filter projects">
            {CATS.map(([k, label]) => (
              <button key={k} className="chip" aria-pressed={cat === k} onClick={() => setCat(k)} data-name={`${label} filter`} data-th={k === 'all' ? 'Everything.' : `Just the ${label}.`}>
                {label}<b>{k === 'all' ? projects.length : projects.filter((p) => p.categories.includes(k)).length}</b>
              </button>
            ))}
          </div>
        </section>
        <section className="tile s-att" style={s(3)}><AttentionBox /></section>

        {featuredShown.length > 0 && (
          <>
            <div className="sech"><h2>Featured</h2><span>start here</span></div>
            {featuredShown.map((p) => (
              <article key={p.title} className="tile feat" style={s(featuredShown.length >= 3 ? 4 : 6)} data-name={p.title} data-th={p.th}>
                <div className="pim"><img src={p.image} alt="" loading="lazy" /></div>
                <div className="pb">
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                  <Links p={p} />
                </div>
              </article>
            ))}
          </>
        )}

        <div className="sech"><h2>{featuredShown.length ? 'Everything else' : 'Projects'}</h2><span>{restShown.length} project{restShown.length === 1 ? '' : 's'}</span></div>
        <div className="pgrid">
          {restShown.map((p) => (
            <article key={p.title} className="pc2" data-name={p.title} data-th={p.th}>
              <div className="pim"><img src={p.image} alt="" loading="lazy" /></div>
              <div className="pb">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tags">{p.tags.slice(0, 3).map((t) => <span key={t}>{t}</span>)}</div>
                <Links p={p} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
