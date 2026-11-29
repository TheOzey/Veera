import { useEffect, useRef } from 'react'

const CELL = 33
const COLS = 30
const ROWS = 9
// Cells that stay softly filled, echoing the original layout.
const STATIC = new Set(['2-1', '6-2', '4-3', '9-4'])

/**
 * Faint graph-paper grid behind the hero. Cells under the cursor light up
 * and fade out, leaving a soft trail. The pointer is tracked on the parent so
 * links on top stay clickable.
 */
export function HeroGrid() {
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const grid = gridRef.current
    const host = grid?.parentElement
    if (!grid || !host) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover)').matches) return

    let last = -1
    const onMove = (e: PointerEvent) => {
      const r = grid.getBoundingClientRect()
      const c = Math.floor((e.clientX - r.left) / CELL)
      const row = Math.floor((e.clientY - r.top) / CELL)
      if (c < 0 || row < 0 || c >= COLS || row >= ROWS) return
      const i = row * COLS + c
      if (i === last) return
      last = i
      const cell = grid.children[i] as HTMLElement | undefined
      if (!cell) return
      cell.style.transition = 'background-color 0ms'
      cell.style.backgroundColor = 'rgba(66,133,244,0.07)'
      requestAnimationFrame(() => {
        cell.style.transition = 'background-color 1200ms cubic-bezier(0.16,1,0.3,1)'
        cell.style.backgroundColor = cell.dataset.bg ?? ''
      })
    }
    host.addEventListener('pointermove', onMove)
    return () => host.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <div
      aria-hidden
      ref={gridRef}
      className="pointer-events-none absolute top-0 left-1/2 grid -translate-x-1/2"
      style={{
        gridTemplateColumns: `repeat(${COLS}, ${CELL}px)`,
        gridTemplateRows: `repeat(${ROWS}, ${CELL}px)`,
        maskImage: 'radial-gradient(ellipse 55% 75% at 40% 30%, #000 30%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse 55% 75% at 40% 30%, #000 30%, transparent 80%)',
      }}
    >
      {Array.from({ length: COLS * ROWS }, (_, i) => {
        const key = `${i % COLS}-${Math.floor(i / COLS)}`
        return (
          <div
            key={key}
            className="border-r border-b border-[var(--grid-line)]"
            data-bg={STATIC.has(key) ? 'var(--grid-fill)' : undefined}
            style={STATIC.has(key) ? { backgroundColor: 'var(--grid-fill)' } : undefined}
          />
        )
      })}
    </div>
  )
}
