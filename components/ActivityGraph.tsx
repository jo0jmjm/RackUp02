'use client'
import { useState } from 'react'

function generateData(weeks = 16) {
  const today = new Date()
  const cells: { date: Date; count: number }[][] = []
  let week: { date: Date; count: number }[] = []

  const cur = new Date(today)
  cur.setDate(cur.getDate() - (weeks * 7 - 1))

  while (cur <= today) {
    const isToday = cur.toDateString() === today.toDateString()
    const count = isToday ? 0
      : Math.random() < 0.42 ? 0
      : Math.random() < 0.52 ? 1
      : Math.random() < 0.65 ? 2
      : Math.random() < 0.78 ? 3
      : 4
    week.push({ date: new Date(cur), count })
    if (week.length === 7) { cells.push(week); week = [] }
    cur.setDate(cur.getDate() + 1)
  }
  if (week.length > 0) cells.push(week)
  return cells
}

const DAYS_ALL = ['日', '月', '火', '水', '木', '金', '土']
const JA_MONTHS = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月']

function cellColor(count: number) {
  if (count === 0) return 'var(--bg-elevated)'
  if (count === 1) return 'rgba(0,201,107,0.22)'
  if (count === 2) return 'rgba(0,201,107,0.45)'
  if (count === 3) return 'rgba(0,201,107,0.72)'
  return 'var(--accent-green)'
}

export default function ActivityGraph({ weeks = 16 }: { weeks?: number }) {
  const data = generateData(weeks)
  const [tooltip, setTooltip] = useState<{ x: number; y: number; text: string } | null>(null)

  const CELL = 13
  const GAP  = 3

  // Month labels: show when first day of week is in a new month
  const monthLabels: { col: number; label: string }[] = []
  data.forEach((week, wi) => {
    const firstDay = week[0]?.date
    if (!firstDay) return
    const prevWeek = data[wi - 1]
    if (!prevWeek || prevWeek[0]?.date.getMonth() !== firstDay.getMonth()) {
      monthLabels.push({ col: wi, label: JA_MONTHS[firstDay.getMonth()] })
    }
  })

  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Month labels */}
      <div style={{ display: 'flex', marginBottom: 5, position: 'relative', height: 16, marginLeft: 24 }}>
        {monthLabels.map((m, i) => (
          <div key={i} style={{
            position: 'absolute',
            left: m.col * (CELL + GAP),
            fontSize: 10, color: 'var(--text-muted)',
            whiteSpace: 'nowrap', lineHeight: 1,
          }}>{m.label}</div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 0 }}>
        {/* Day labels */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: GAP, marginRight: 5, flexShrink: 0 }}>
          {DAYS_ALL.map((d, i) => (
            <div key={i} style={{
              height: CELL, fontSize: 9, lineHeight: `${CELL}px`,
              color: i % 2 === 1 ? 'var(--text-muted)' : 'transparent',
              width: 14, textAlign: 'right',
            }}>{d}</div>
          ))}
        </div>

        {/* Grid — clipped so today marker doesn't overflow */}
        <div style={{ display: 'flex', gap: GAP, overflowX: 'auto', overflowY: 'hidden', paddingBottom: 2 }}>
          {data.map((week, wi) => (
            <div key={wi} style={{ display: 'flex', flexDirection: 'column', gap: GAP, flexShrink: 0 }}>
              {week.map((cell, di) => {
                const isToday = cell.date.toDateString() === new Date().toDateString()
                const dateStr = cell.date.toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric' })
                return (
                  <div
                    key={di}
                    onMouseEnter={e => {
                      const rect = (e.target as HTMLElement).getBoundingClientRect()
                      setTooltip({ x: rect.left + rect.width / 2, y: rect.top, text: `${dateStr} — ${cell.count}試合` })
                    }}
                    onMouseLeave={() => setTooltip(null)}
                    style={{
                      width: CELL, height: CELL, borderRadius: 3, flexShrink: 0,
                      background: cellColor(cell.count),
                      // Today: use boxShadow instead of outline to avoid overflow
                      boxShadow: isToday ? `0 0 0 2px var(--accent-green)` : 'none',
                      cursor: 'pointer',
                      transition: 'opacity 0.1s',
                    }}
                  />
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 10, justifyContent: 'flex-end' }}>
        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>少ない</span>
        {[0, 1, 2, 3, 4].map(v => (
          <div key={v} style={{ width: 11, height: 11, borderRadius: 2, background: cellColor(v) }} />
        ))}
        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>多い</span>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div style={{
          position: 'fixed', top: tooltip.y - 34, left: tooltip.x,
          transform: 'translateX(-50%)',
          background: 'var(--bg-elevated)', border: '1px solid var(--border-strong)',
          borderRadius: 8, padding: '5px 10px', fontSize: 11, color: 'var(--text-primary)',
          whiteSpace: 'nowrap', zIndex: 999, pointerEvents: 'none',
          boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
        }}>
          {tooltip.text}
        </div>
      )}
    </div>
  )
}
