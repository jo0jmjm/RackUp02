'use client'
import { useState } from 'react'

export interface MatchStats {
  breakAndRun:        number
  avgBallsOnBreak:    number
  breakAndWinRack:    number
  breakAndLoseRack:   number
  ballsPotted:        number
  missedPots:         number
  potSuccess:         number  // %
  longPotSuccess:     number  // %
  fouls:              number
  safetyErrors:       number
  safetyPlayed:       number
  masWari:            number
}

export const EMPTY_STATS: MatchStats = {
  breakAndRun: 0, avgBallsOnBreak: 0, breakAndWinRack: 0, breakAndLoseRack: 0,
  ballsPotted: 0, missedPots: 0, potSuccess: 0, longPotSuccess: 0,
  fouls: 0, safetyErrors: 0, safetyPlayed: 0, masWari: 0,
}

interface StatRow {
  key:   keyof MatchStats
  label: string
  unit?: string
  compare: 'high' | 'low' | 'none'
}

const STAT_ROWS: StatRow[] = [
  { key: 'masWari',         label: 'マスワリ',             compare: 'high' },
  { key: 'breakAndRun',     label: 'ブレイクランアウト',    compare: 'high' },
  { key: 'avgBallsOnBreak', label: 'ブレイク平均入球数',    compare: 'high' },
  { key: 'breakAndWinRack', label: 'ブレイクラック勝',      compare: 'high' },
  { key: 'breakAndLoseRack',label: 'ブレイクラック負',      compare: 'low'  },
  { key: 'ballsPotted',     label: '入球数',                compare: 'high' },
  { key: 'missedPots',      label: 'ミスショット',          compare: 'low'  },
  { key: 'potSuccess',      label: '入球成功率',  unit: '%', compare: 'high' },
  { key: 'longPotSuccess',  label: 'ロングショット成功率', unit: '%', compare: 'high' },
  { key: 'safetyPlayed',    label: 'セーフティ回数',        compare: 'none' },
  { key: 'safetyErrors',    label: 'セーフティミス',        compare: 'low'  },
  { key: 'fouls',           label: 'ファウル',              compare: 'low'  },
]

interface Props {
  player1: string
  player2: string
  score1:  number
  score2:  number
  stats1:  MatchStats
  stats2:  MatchStats
  gameType?: string
  color1?: string
  color2?: string
  compact?: boolean
}

function statColor(v1: number, v2: number, compare: string, side: 1 | 2) {
  if (compare === 'none') return 'var(--text-primary)'
  if (v1 === v2) return 'var(--text-primary)'
  const p1wins = compare === 'high' ? v1 > v2 : v1 < v2
  if (side === 1) return p1wins ? 'var(--accent-green)' : 'var(--text-muted)'
  return !p1wins ? 'var(--accent-green)' : 'var(--text-muted)'
}

function BarCompare({ v1, v2, compare }: { v1: number; v2: number; compare: string }) {
  const total = v1 + v2
  if (total === 0) return <div style={{ height: 3, background: 'var(--bg-elevated)', borderRadius: 2 }} />
  const pct1 = Math.round((v1 / total) * 100)
  const pct2 = 100 - pct1
  const p1wins = compare === 'high' ? v1 >= v2 : v1 <= v2
  return (
    <div style={{ display: 'flex', height: 3, borderRadius: 2, overflow: 'hidden', gap: 1 }}>
      <div style={{ flex: pct1, background: compare === 'none' ? 'var(--bg-elevated)' : p1wins ? 'var(--accent-green)' : 'var(--text-muted)', transition: 'flex 0.4s ease', borderRadius: '2px 0 0 2px' }} />
      <div style={{ flex: pct2, background: compare === 'none' ? 'var(--bg-elevated)' : !p1wins ? 'var(--accent-green)' : 'var(--text-muted)', transition: 'flex 0.4s ease', borderRadius: '0 2px 2px 0' }} />
    </div>
  )
}

export default function MatchStatsCard({
  player1, player2, score1, score2, stats1, stats2,
  gameType = '9ボール', color1 = 'var(--accent-green)', color2 = '#e05555',
  compact = false,
}: Props) {
  const [expanded, setExpanded] = useState(!compact)
  const p1wins = score1 > score2
  const p2wins = score2 > score1

  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, var(--bg-elevated) 0%, var(--bg-card) 100%)',
        borderBottom: '1px solid var(--border)',
      }}>
        {/* Game type */}
        <div style={{ textAlign: 'center', padding: '12px 16px 0' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
            MATCH STATS · {gameType}
          </span>
        </div>

        {/* Score row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', padding: '12px 20px 16px', gap: 12 }}>
          {/* Player 1 */}
          <div style={{ textAlign: 'left' }}>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.08em' }}>P1</p>
            <p style={{
              fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: '0.04em', lineHeight: 1.1,
              color: p1wins ? color1 : 'var(--text-secondary)',
              textShadow: p1wins ? `0 0 16px ${color1}60` : 'none',
            }}>{player1}</p>
            {p1wins && <span style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: color1, fontWeight: 700, letterSpacing: '0.1em' }}>WINNER</span>}
          </div>

          {/* Score */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{
                fontFamily: 'var(--font-display)', fontSize: 42, letterSpacing: '0.04em', lineHeight: 1,
                color: p1wins ? color1 : 'var(--text-secondary)',
                textShadow: p1wins ? `0 0 20px ${color1}60` : 'none',
              }}>{score1}</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: 'var(--text-muted)' }}>—</span>
              <span style={{
                fontFamily: 'var(--font-display)', fontSize: 42, letterSpacing: '0.04em', lineHeight: 1,
                color: p2wins ? color2 : 'var(--text-secondary)',
                textShadow: p2wins ? `0 0 20px ${color2}60` : 'none',
              }}>{score2}</span>
            </div>
          </div>

          {/* Player 2 */}
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.08em' }}>P2</p>
            <p style={{
              fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: '0.04em', lineHeight: 1.1,
              color: p2wins ? color2 : 'var(--text-secondary)',
              textShadow: p2wins ? `0 0 16px ${color2}60` : 'none',
            }}>{player2}</p>
            {p2wins && <span style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: color2, fontWeight: 700, letterSpacing: '0.1em' }}>WINNER</span>}
          </div>
        </div>
      </div>

      {/* Stats rows */}
      {expanded && (
        <div>
          {STAT_ROWS.map((row, i) => {
            const v1 = stats1[row.key]
            const v2 = stats2[row.key]
            const c1 = statColor(v1, v2, row.compare, 1)
            const c2 = statColor(v1, v2, row.compare, 2)
            return (
              <div key={row.key} style={{
                display: 'grid', gridTemplateColumns: '1fr auto 1fr',
                alignItems: 'center', gap: 8,
                padding: '0',
                borderBottom: i < STAT_ROWS.length - 1 ? '1px solid var(--border)' : 'none',
              }}>
                {/* Value 1 */}
                <div style={{ padding: '10px 16px', textAlign: 'left' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: 17,
                    color: c1,
                    textShadow: c1 === 'var(--accent-green)' ? '0 0 12px rgba(0,201,107,0.4)' : 'none',
                  }}>
                    {v1}{row.unit}
                  </span>
                </div>

                {/* Label + bar */}
                <div style={{ textAlign: 'center', minWidth: 120, padding: '8px 4px' }}>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 5, lineHeight: 1.3 }}>
                    {row.label}
                  </p>
                  <BarCompare v1={v1} v2={v2} compare={row.compare} />
                </div>

                {/* Value 2 */}
                <div style={{ padding: '10px 16px', textAlign: 'right' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: 17,
                    color: c2,
                    textShadow: c2 === 'var(--accent-green)' ? '0 0 12px rgba(0,201,107,0.4)' : 'none',
                  }}>
                    {v2}{row.unit}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Toggle (compact mode) */}
      {compact && (
        <button onClick={() => setExpanded(e => !e)} style={{
          width: '100%', padding: '10px', background: 'none', border: 'none',
          cursor: 'pointer', fontSize: 12, color: 'var(--accent-green)',
          fontFamily: 'var(--font-body)', borderTop: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
        }}>
          {expanded ? '▲ 閉じる' : '▼ 詳細スタッツを見る'}
        </button>
      )}
    </div>
  )
}
