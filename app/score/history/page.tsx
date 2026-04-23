'use client'
import { useState, useEffect, useMemo } from 'react'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { Trophy, Target, TrendingUp, TrendingDown, Search, Filter, X, ChevronDown } from 'lucide-react'

interface Match {
  id: string
  player1_name: string
  player2_name: string
  player1_score: number
  player2_score: number
  game_type: string
  location: string
  notes: string
  rating_change: number
  played_at: string
  winner_id: string | null
  player1_id: string | null
  player2_id: string | null
}

const GAME_TYPES = ['すべて', '9ボール', '8ボール', '10ボール', 'ストレートプール', 'ローテーション', '5-9', 'ジャパン']
const RESULTS = ['すべて', 'WIN', 'LOSE']
const SORT_OPTIONS = [
  { label: '新しい順', value: 'desc' },
  { label: '古い順',   value: 'asc' },
]

const PAGE_SIZE = 20

export default function HistoryPage() {
  const [matches,   setMatches]   = useState<Match[]>([])
  const [loading,   setLoading]   = useState(true)
  const [q,         setQ]         = useState('')
  const [gameFilter, setGameFilter] = useState('すべて')
  const [resultFilter, setResultFilter] = useState('すべて')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [page,      setPage]      = useState(0)
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    async function load() {
      setLoading(true)
      const { data } = await supabase
        .from('matches')
        .select('*')
        .order('played_at', { ascending: sortOrder === 'asc' })
      setMatches(data ?? [])
      setLoading(false)
    }
    load()
  }, [sortOrder])

  // Filter in memory
  const filtered = useMemo(() => {
    let list = matches
    if (q.trim()) {
      const lo = q.toLowerCase()
      list = list.filter(m =>
        m.player1_name.toLowerCase().includes(lo) ||
        m.player2_name.toLowerCase().includes(lo) ||
        (m.location ?? '').toLowerCase().includes(lo)
      )
    }
    if (gameFilter !== 'すべて') {
      list = list.filter(m => m.game_type === gameFilter)
    }
    return list
  }, [matches, q, gameFilter])

  // Stats from filtered
  const stats = useMemo(() => {
    const total = filtered.length
    const wins  = filtered.filter(m => m.player1_score > m.player2_score).length
    const ratingSum = filtered.reduce((s, m) => s + (m.rating_change ?? 0), 0)
    const winRate = total > 0 ? Math.round((wins / total) * 100) : 0
    return { total, wins, losses: total - wins, winRate, ratingSum }
  }, [filtered])

  // Pagination
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)

  const resetFilters = () => { setQ(''); setGameFilter('すべて'); setResultFilter('すべて'); setPage(0) }
  const hasFilters = q || gameFilter !== 'すべて' || resultFilter !== 'すべて'

  return (
    <>
      <AppHeader title="対戦履歴" backHref="/profile" showSearch={false} />
      <main className="main-content">

        {/* Stats bar */}
        <div style={{ padding: '16px 16px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
            {[
              { label: '総試合数',  value: String(stats.total),    color: 'var(--text-primary)' },
              { label: '勝率',      value: `${stats.winRate}%`,    color: 'var(--accent-green)' },
              { label: '勝 / 敗',   value: `${stats.wins}/${stats.losses}`, color: 'var(--accent-gold)' },
              { label: 'レート計',  value: (stats.ratingSum > 0 ? '+' : '') + stats.ratingSum, color: stats.ratingSum >= 0 ? 'var(--accent-green)' : '#e05555' },
            ].map((s, i) => (
              <div key={i} className="card animate-fadeUp" style={{ animationDelay: `${i * 0.05}s`, padding: '10px', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: s.color, lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 3, letterSpacing: '0.04em' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Search + filter toggle */}
        <div style={{ padding: '12px 16px 0', display: 'flex', gap: 8 }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={14} color="var(--text-muted)" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
            <input
              value={q} onChange={e => { setQ(e.target.value); setPage(0) }}
              placeholder="対戦相手・場所で検索…"
              style={{ width: '100%', padding: '9px 9px 9px 30px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 11, color: 'var(--text-primary)', fontSize: 13, fontFamily: 'var(--font-body)', outline: 'none' }}
            />
            {q && (
              <button onClick={() => setQ('')} style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <X size={13} />
              </button>
            )}
          </div>
          <button onClick={() => setShowFilters(f => !f)} style={{
            display: 'flex', alignItems: 'center', gap: 5, padding: '9px 13px',
            background: showFilters ? 'var(--accent-green)' : 'var(--bg-card)',
            color: showFilters ? '#040a06' : 'var(--text-secondary)',
            border: showFilters ? 'none' : '1px solid var(--border)',
            borderRadius: 11, cursor: 'pointer', fontSize: 12, fontWeight: 600, fontFamily: 'var(--font-body)',
          }}>
            <Filter size={13} /> フィルター
            {hasFilters && <span style={{ width: 6, height: 6, borderRadius: '50%', background: showFilters ? '#040a06' : 'var(--accent-green)' }} />}
          </button>
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div className="animate-fadeUp" style={{ margin: '10px 16px 0', padding: '14px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14 }}>

            <div style={{ marginBottom: 12 }}>
              <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.08em' }}>ゲーム種目</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {GAME_TYPES.map(g => (
                  <button key={g} onClick={() => { setGameFilter(g); setPage(0) }} style={{
                    padding: '5px 11px', borderRadius: 20, fontSize: 12, fontWeight: 500,
                    background: gameFilter === g ? 'var(--accent-green)' : 'var(--bg-elevated)',
                    color: gameFilter === g ? '#040a06' : 'var(--text-secondary)',
                    border: gameFilter === g ? 'none' : '1px solid var(--border)',
                    cursor: 'pointer', fontFamily: 'var(--font-body)',
                  }}>{g}</button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 12 }}>
              <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.08em' }}>並び順</p>
              <div style={{ display: 'flex', gap: 6 }}>
                {SORT_OPTIONS.map(s => (
                  <button key={s.value} onClick={() => setSortOrder(s.value as 'asc' | 'desc')} style={{
                    padding: '5px 14px', borderRadius: 20, fontSize: 12, fontWeight: 500,
                    background: sortOrder === s.value ? 'var(--accent-green)' : 'var(--bg-elevated)',
                    color: sortOrder === s.value ? '#040a06' : 'var(--text-secondary)',
                    border: sortOrder === s.value ? 'none' : '1px solid var(--border)',
                    cursor: 'pointer', fontFamily: 'var(--font-body)',
                  }}>{s.label}</button>
                ))}
              </div>
            </div>

            {hasFilters && (
              <button onClick={resetFilters} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#e05555', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
                <X size={13} /> フィルターをリセット
              </button>
            )}
          </div>
        )}

        {/* Result count */}
        <div style={{ padding: '10px 16px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{filtered.length}件の試合</span>
          {totalPages > 1 && (
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              {page + 1} / {totalPages} ページ
            </span>
          )}
        </div>

        {/* Match list */}
        <div style={{ padding: '10px 16px 16px' }}>
          {loading ? (
            <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>読み込み中…</div>
          ) : paginated.length === 0 ? (
            <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <Trophy size={36} color="var(--text-muted)" style={{ margin: '0 auto 12px', display: 'block' }} />
              <p style={{ fontSize: 14 }}>{hasFilters ? '条件に一致する試合がありません' : '試合記録がありません'}</p>
            </div>
          ) : (
            <div className="card" style={{ overflow: 'hidden' }}>
              {paginated.map((m, i) => {
                const isWin = m.player1_score > m.player2_score
                const dateStr = new Date(m.played_at).toLocaleDateString('ja-JP', { year: 'numeric', month: 'numeric', day: 'numeric' })
                return (
                  <div key={m.id} style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                    borderBottom: i < paginated.length - 1 ? '1px solid var(--border)' : 'none',
                    transition: 'background 0.1s',
                  }}>
                    {/* Result icon */}
                    <div style={{
                      width: 36, height: 36, borderRadius: 11, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: isWin ? 'rgba(0,201,107,0.12)' : 'rgba(224,85,85,0.12)',
                      border: `1px solid ${isWin ? 'rgba(0,201,107,0.25)' : 'rgba(224,85,85,0.25)'}`,
                    }}>
                      {isWin
                        ? <Trophy size={16} color="var(--accent-green)" />
                        : <Target size={16} color="#e05555" />}
                    </div>

                    {/* Info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {m.player1_name} <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>vs</span> {m.player2_name}
                      </p>
                      <div style={{ display: 'flex', gap: 8, marginTop: 2, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{m.game_type}</span>
                        {m.location && <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>· {m.location}</span>}
                        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>· {dateStr}</span>
                      </div>
                      {m.notes && <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.notes}</p>}
                    </div>

                    {/* Score + rating */}
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 800, color: isWin ? 'var(--accent-green)' : '#e05555', lineHeight: 1 }}>
                        {m.player1_score}–{m.player2_score}
                      </p>
                      <p style={{ fontSize: 10, color: isWin ? 'var(--accent-green)' : '#e05555', fontWeight: 700, marginTop: 2 }}>
                        {isWin ? 'WIN' : 'LOSE'}
                      </p>
                      {m.rating_change !== 0 && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'flex-end', marginTop: 2 }}>
                          {m.rating_change > 0
                            ? <TrendingUp size={10} color="var(--accent-green)" />
                            : <TrendingDown size={10} color="#e05555" />}
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: m.rating_change > 0 ? 'var(--accent-green)' : '#e05555' }}>
                            {m.rating_change > 0 ? '+' : ''}{m.rating_change}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 16 }}>
              <button
                onClick={() => setPage(p => Math.max(0, p - 1))}
                disabled={page === 0}
                style={{ padding: '8px 16px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg-card)', color: page === 0 ? 'var(--text-muted)' : 'var(--text-primary)', cursor: page === 0 ? 'not-allowed' : 'pointer', fontSize: 13, fontFamily: 'var(--font-body)' }}
              >← 前</button>

              {/* Page numbers */}
              {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
                const target = Math.max(0, Math.min(page - 2, totalPages - 5)) + i
                return (
                  <button key={i} onClick={() => setPage(target)} style={{
                    width: 36, height: 36, borderRadius: 10, cursor: 'pointer',
                    background: target === page ? 'var(--accent-green)' : 'var(--bg-card)',
                    color: target === page ? '#040a06' : 'var(--text-secondary)',
                    fontSize: 13, fontWeight: target === page ? 700 : 400, fontFamily: 'var(--font-mono)',
                    border: `1px solid ${target === page ? 'var(--accent-green)' : 'var(--border)'}`,
                  }}>{target + 1}</button>
                )
              })}

              <button
                onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                disabled={page >= totalPages - 1}
                style={{ padding: '8px 16px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg-card)', color: page >= totalPages - 1 ? 'var(--text-muted)' : 'var(--text-primary)', cursor: page >= totalPages - 1 ? 'not-allowed' : 'pointer', fontSize: 13, fontFamily: 'var(--font-body)' }}
              >次 →</button>
            </div>
          )}

          {/* No data prompt */}
          {!loading && matches.length === 0 && (
            <div style={{ marginTop: 16, textAlign: 'center' }}>
              <Link href="/score" className="btn-primary" style={{ display: 'inline-flex', justifyContent: 'center', fontSize: 14, textDecoration: 'none' }}>
                ＋ 試合を記録する
              </Link>
            </div>
          )}
        </div>

      </main>
      <BottomNav />
    </>
  )
}
