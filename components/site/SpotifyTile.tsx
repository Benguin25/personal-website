'use client'

import { useEffect, useState } from 'react'
import type { SpotifyTrack } from '@/lib/spotify'

export default function SpotifyTile() {
  const [track, setTrack] = useState<SpotifyTrack | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/spotify', { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: SpotifyTrack | null) => setTrack(d))
      .catch(() => undefined)
      .finally(() => setLoading(false))
    return () => controller.abort()
  }, [])

  if (loading) {
    return (
      <div className="tile spot" aria-label="Loading Spotify status">
        <span className="art skel" />
        <span style={{ flex: 1 }}><span className="skel" style={{ display: 'block', height: 12, width: '40%' }} /><span className="skel" style={{ display: 'block', height: 16, width: '70%', marginTop: 8 }} /></span>
      </div>
    )
  }

  if (!track) {
    return (
      <div className="tile spot off" data-name="Spotify" data-th="Quiet right now. Probably coding.">
        <span className="art" aria-hidden="true" />
        <span style={{ minWidth: 0 }}><small>Spotify</small><b>Not playing right now</b></span>
      </div>
    )
  }

  return (
    <a className="tile spot" href={track.trackUrl} target="_blank" rel="noopener noreferrer" data-name="Spotify" data-th="He's got music on. Good taste, probably.">
      {track.albumImageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="art" src={track.albumImageUrl} alt={`${track.album} album art`} />
      ) : (
        <span className="art" aria-hidden="true" />
      )}
      <span style={{ minWidth: 0 }}>
        <small>{track.isPlaying ? 'Now playing' : 'Recently played'}{track.isPlaying && <span className="eq" aria-hidden="true"><i /><i /><i /></span>}</small>
        <b>{track.title}</b>
        <span className="ar">{track.artist}</span>
      </span>
    </a>
  )
}
