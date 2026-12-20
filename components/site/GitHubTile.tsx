'use client'

import { useEffect, useMemo, useState } from 'react'
import type { GitHubContributions } from '@/lib/github'
import { LINKS } from '@/lib/content'

const LEVELS = ['#1a1c2e', '#2b2f6b', '#4a52b8', '#6b74f0', '#a3aaff']
const LANG_COLORS = ['#8a93ff', '#5b63d6', '#c3c7ff', '#3a3d63']
const WEEKS = 26

export default function GitHubTile({ span = 5 }: { span?: number }) {
  const [data, setData] = useState<GitHubContributions | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/github', { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: GitHubContributions | null) => setData(d))
      .catch(() => undefined)
      .finally(() => setLoading(false))
    return () => controller.abort()
  }, [])

  const view = useMemo(() => {
    if (!data) return null
    const weeks = data.weeks.slice(-WEEKS)
    const days = weeks.flatMap((w) => w.contributionDays)
    const max = Math.max(1, ...days.map((d) => d.contributionCount))
    const total = days.reduce((a, d) => a + d.contributionCount, 0)
    return { weeks, max, total }
  }, [data])

  return (
    <a className="tile s-gh" style={{ ['--s' as string]: span, textDecoration: 'none' }} href={LINKS.github} target="_blank" rel="noopener noreferrer" data-name="GitHub graph" data-th="Six months of commits. He doesn't take many days off.">
      <div className="th"><h2>GitHub</h2><span style={{ color: 'var(--acc)', fontSize: 14, fontWeight: 500 }}>@Benguin25 ↗</span></div>
      {loading ? (
        <div className="skel" style={{ height: 180 }} aria-label="Loading GitHub activity" />
      ) : view ? (
        <>
          <div className="ghtop"><p><b>{view.total.toLocaleString()}</b> contributions, last 6 months</p></div>
          <div className="ghg" role="img" aria-label={`${view.total} GitHub contributions in the last six months`} style={{ gridTemplateColumns: `repeat(${view.weeks.length},minmax(0,1fr))` }}>
            {view.weeks.map((w, wi) =>
              Array.from({ length: 7 }, (_, wd) => {
                const d = w.contributionDays.find((x) => x.weekday === wd)
                const n = d?.contributionCount ?? 0
                const lv = n ? Math.max(1, Math.ceil((n / view.max) * 4)) : 0
                return <i key={`${wi}-${wd}`} title={d ? `${n} on ${d.date}` : undefined} style={{ background: d ? LEVELS[lv] : 'transparent' }} />
              })
            )}
          </div>
          {data!.languages?.length > 0 && (
            <div className="langs">
              <div className="lbar">{data!.languages.map((l, i) => <span key={l.name} style={{ flex: l.percent, background: LANG_COLORS[i % 4] }} />)}</div>
              <div className="lkey">{data!.languages.map((l, i) => <span key={l.name}><i style={{ background: LANG_COLORS[i % 4] }} />{l.name}<b>{l.percent}%</b></span>)}</div>
            </div>
          )}
        </>
      ) : (
        <p style={{ margin: 'auto 0', color: 'var(--mut)' }}>Activity is unavailable right now. Tap to see the profile on GitHub.</p>
      )}
    </a>
  )
}
