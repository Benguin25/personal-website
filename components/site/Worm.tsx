'use client'

// The worm: a little creature that follows your cursor and pays attention to
// whatever you're near. Anything inside <main id="page"> with data-th / data-name
// attributes is a candidate. It draws wires to candidates, corner brackets on its
// focus, and fills in the AttentionBox (#rbox) if the page has one.
// Ported from docs/redesign/prototypes/round9.html.

import { useEffect, useRef } from 'react'

type Item = {
  id: string
  name: string
  kind: 'cursor' | 'thing'
  s: number
  w: number
  th: string
  pt?: [number, number]
  r?: DOMRect
}

export default function Worm() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const fx = ref.current
    if (!fx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    let alive = true

    // colours from CSS variables
    const rootStyle = getComputedStyle(document.documentElement)
    const ACC = rootStyle.getPropertyValue('--acc').trim() || '#8a93ff'
    const INK = rootStyle.getPropertyValue('--ink').trim() || '#eceaf5'

    // pointer
    const M = { x: innerWidth * 0.6, y: innerHeight * 0.45, t: -1e9, over: null as Element | null }
    const onMove = (e: PointerEvent) => { M.x = e.clientX; M.y = e.clientY; M.t = performance.now() }
    const onOver = (e: PointerEvent) => { const t = e.target as Element | null; M.over = t && t.closest ? t.closest('[data-th]') : null }
    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('pointerdown', onMove, { passive: true })
    addEventListener('pointerover', onOver)

    let wt = 0
    const cursorPt = (now: number, dt: number): [number, number] => {
      if (now - M.t < 2500) return [M.x, M.y]
      wt += dt
      return [innerWidth * (0.55 + 0.3 * Math.sin(wt * 0.45)), innerHeight * (0.5 + 0.25 * Math.sin(wt * 0.7 + 1))]
    }

    // attention
    let cur: string | null = null
    const attend = (now: number, dt: number) => {
      const [cx, cy] = cursorPt(now, dt)
      const items: Item[] = [{ id: 'cursor', name: 'You', kind: 'cursor', s: 1, w: 0, pt: [cx, cy], th: 'Just following you around.' }]
      document.querySelectorAll<HTMLElement>('#page [data-th], .nav [data-th]').forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.bottom < 0 || r.top > innerHeight || !r.width) return
        const nx = Math.min(Math.max(cx, r.left), r.right), ny = Math.min(Math.max(cy, r.top), r.bottom)
        const d = Math.hypot(cx - nx, cy - ny)
        const hov = M.over === el || (M.over ? el.contains(M.over) : false)
        // a small thing hovered inside a big one wins
        const s = hov ? 6 + 3 / Math.max(1, (r.width * r.height) / 40000) : 2.2 * Math.exp(-d / 160)
        const name = el.dataset.name || el.textContent?.trim().slice(0, 30) || ''
        items.push({ id: name, name, kind: 'thing', s, w: 0, r, th: el.dataset.th || '' })
      })
      const sum = items.reduce((a, b) => a + b.s, 0)
      items.forEach((i) => { i.w = i.s / sum })
      items.sort((a, b) => b.w - a.w)
      const best = items[0], held = cur ? items.find((i) => i.id === cur) : undefined
      if (!held || best.w > held.w + 0.12 || held.w < 0.15) cur = best.id
      return { items, focus: items.find((i) => i.id === cur) || best, cx, cy }
    }

    // creature
    let c: CanvasRenderingContext2D | null = null, vw = 0, vh = 0
    const C = { x: innerWidth * 0.7, y: innerHeight * 0.6, vx: 0, vy: 0, h: Math.PI, v: 0, seg: [] as [number, number][], lookX: 0, lookY: 0 }
    for (let i = 0; i < 11; i++) C.seg.push([C.x + i * 9, C.y])
    const fit = () => {
      const d = devicePixelRatio || 1
      fx.width = Math.round(vw * d); fx.height = Math.round(vh * d)
      c = fx.getContext('2d'); c?.setTransform(d, 0, 0, d, 0, 0)
    }
    const steer = (tx: number, ty: number, dt: number, maxS: number) => {
      const dx = tx - C.x, dy = ty - C.y, d = Math.hypot(dx, dy) || 1, sp = maxS * Math.min(1, d / 170)
      let ax = (dx / d) * sp - C.vx, ay = (dy / d) * sp - C.vy
      const f = Math.hypot(ax, ay), lim = 1800 * dt
      if (f > lim) { ax *= lim / f; ay *= lim / f }
      C.vx += ax; C.vy += ay; C.x += C.vx * dt; C.y += C.vy * dt
      C.v = Math.hypot(C.vx, C.vy)
      if (C.v > 8) C.h = Math.atan2(C.vy, C.vx)
    }
    const body = () => {
      C.seg[0] = [C.x, C.y]
      for (let i = 1; i < C.seg.length; i++) {
        const p = C.seg[i - 1], s = C.seg[i], dx = p[0] - s[0], dy = p[1] - s[1], d = Math.hypot(dx, dy) || 1, L = i === 1 ? 12 : 8
        if (d > L) { s[0] += (dx * (d - L)) / d; s[1] += (dy * (d - L)) / d }
      }
    }
    const drawCreature = (c: CanvasRenderingContext2D, tx: number, ty: number) => {
      const n = C.seg.length
      for (let i = n - 1; i >= 1; i--) {
        const [x, y] = C.seg[i]
        c.globalAlpha = 0.25 + 0.6 * (1 - i / n); c.fillStyle = ACC
        c.beginPath(); c.arc(x, y, 3 + 9 * (1 - i / n), 0, 7); c.fill()
      }
      c.globalAlpha = 1; c.fillStyle = ACC; c.beginPath(); c.arc(C.x, C.y, 13, 0, 7); c.fill()
      const a = Math.atan2(ty - C.y, tx - C.x)
      C.lookX += (Math.cos(a) - C.lookX) * 0.2; C.lookY += (Math.sin(a) - C.lookY) * 0.2
      const px = -Math.sin(C.h), py = Math.cos(C.h)
      for (const s of [-1, 1]) {
        const ex = C.x + Math.cos(C.h) * 4 + px * s * 5, ey = C.y + Math.sin(C.h) * 4 + py * s * 5
        c.fillStyle = '#fff'; c.beginPath(); c.arc(ex, ey, 3.8, 0, 7); c.fill()
        c.fillStyle = '#0b0c14'; c.beginPath(); c.arc(ex + C.lookX * 1.6, ey + C.lookY * 1.6, 1.9, 0, 7); c.fill()
      }
    }
    const brackets = (c: CanvasRenderingContext2D, r: DOMRect, pad: number, len: number) => {
      const L = r.left - pad, T = r.top - pad, R = r.right + pad, B = r.bottom + pad
      c.beginPath()
      c.moveTo(L, T + len); c.lineTo(L, T); c.lineTo(L + len, T)
      c.moveTo(R - len, T); c.lineTo(R, T); c.lineTo(R, T + len)
      c.moveTo(R, B - len); c.lineTo(R, B); c.lineTo(R - len, B)
      c.moveTo(L + len, B); c.lineTo(L, B); c.lineTo(L, B - len)
      c.stroke()
    }
    const anchor = (it: Item): [number, number] => {
      if (it.kind !== 'thing' || !it.r) return it.pt!
      const r = it.r
      return [Math.min(Math.max(C.x, r.left), r.right), Math.min(Math.max(C.y, r.top), r.bottom)]
    }

    // wires
    const BR: Record<string, number> = {}
    const drawWires = (c: CanvasRenderingContext2D, items: Item[], focus: Item, dt: number) => {
      c.lineCap = 'round'
      for (const it of items) {
        if (it.w < 0.03) continue
        const [ax, ay] = anchor(it)
        c.strokeStyle = ACC; c.globalAlpha = 0.12 + 0.7 * it.w; c.lineWidth = 0.75 + 3.5 * it.w
        c.beginPath(); c.moveTo(C.x, C.y); c.lineTo(ax, ay); c.stroke()
        c.globalAlpha = 0.4 + 0.6 * it.w; c.fillStyle = ACC
        c.beginPath(); c.arc(ax, ay, 2 + 2 * it.w, 0, 7); c.fill(); c.globalAlpha = 1
      }
      const seen = new Set<string>()
      for (const it of items) {
        if (it.kind !== 'thing' || !it.r) continue
        seen.add(it.id)
        const goal = it === focus ? 1 : it.w > 0.2 ? 0.3 : 0
        BR[it.id] = (BR[it.id] || 0) + (goal - (BR[it.id] || 0)) * Math.min(1, dt * 10)
        const a = BR[it.id]
        if (a < 0.02) continue
        c.globalAlpha = a; c.strokeStyle = it === focus ? INK : ACC; c.lineWidth = 1.5
        brackets(c, it.r, 6 + 4 * a, 10 + 6 * a); c.globalAlpha = 1
      }
      for (const k in BR) if (!seen.has(k)) delete BR[k]
    }

    // readout box (looked up each time, since pages change)
    let rT = 0, lastTh = ''
    const readout = (now: number, items: Item[], focus: Item) => {
      if (now - rT < 90) return
      rT = now
      const rows = document.getElementById('r-rows'), th = document.getElementById('r-th')
      if (!rows || !th) { lastTh = ''; return }
      const els = Array.from(rows.children) as HTMLElement[]
      els.forEach((r, i) => {
        const it = items[i]
        r.style.visibility = it ? '' : 'hidden'
        if (!it) return
        r.classList.toggle('hi', it === focus)
        ;(r.children[0] as HTMLElement).textContent = it.name
        ;(r.children[1] as HTMLElement).textContent = Math.round(it.w * 100) + '%'
        const u = r.querySelector('u'); if (u) u.style.width = (it.w * 100).toFixed(1) + '%'
      })
      if (focus.th !== lastTh || th.textContent !== focus.th) { lastTh = focus.th; th.textContent = focus.th }
    }

    // loop
    let lt = 0
    const frame = (now: number) => {
      if (!alive) return
      const dt = Math.min(0.05, (now - (lt || now)) / 1000); lt = now
      if (vw !== innerWidth || vh !== innerHeight) { vw = innerWidth; vh = innerHeight; fit() }
      if (c) c.clearRect(0, 0, vw, vh)
      // only on the redesigned pages (the work-term reports have no #page)
      if (c && document.getElementById('page')) {
        const { items, focus, cx, cy } = attend(now, dt)
        let tx = cx, ty = cy
        // stay with the cursor; when inspecting something, keep inside it with a small wobble
        if (focus.kind === 'thing' && focus.r) {
          const r = focus.r, orb = now / 600, m = 14
          tx = Math.min(r.right - m, Math.max(r.left + m, cx)) + Math.cos(orb) * 10
          ty = Math.min(r.bottom - m, Math.max(r.top + m, cy)) + Math.sin(orb) * 8
        }
        steer(tx, ty, dt, 440)
        C.x = Math.max(-40, Math.min(vw + 40, C.x)); C.y = Math.max(-40, Math.min(vh + 40, C.y))
        readout(now, items, focus)
        if (!reduced.matches) { drawWires(c, items, focus, dt); body(); drawCreature(c, tx, ty) }
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerdown', onMove)
      removeEventListener('pointerover', onOver)
    }
  }, [])

  return <canvas id="fx" ref={ref} aria-hidden="true" />
}
