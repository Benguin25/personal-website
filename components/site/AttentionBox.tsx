// The live readout of what the worm is paying attention to. Worm.tsx fills it in.
// Put it inside a tile with id="att-slot"-style placement; it only shows while the worm runs.
export default function AttentionBox() {
  return (
    <aside className="rbox docked" id="rbox" aria-label="What the worm is paying attention to, live">
      <div className="rh"><span className="dot" aria-hidden="true" /><span className="t">what the worm is looking at</span></div>
      <div className="rb">
        <div id="r-rows" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <div className="rr" key={i} style={{ visibility: i ? 'hidden' : undefined }}><span>{i ? '' : 'You'}</span><span>{i ? '' : '100%'}</span><i><u style={{ width: i ? 0 : '100%' }} /></i></div>
          ))}
        </div>
        <p className="thought" id="r-th">Just following you around.</p>
      </div>
    </aside>
  )
}
