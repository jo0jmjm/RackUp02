'use client'
import { useState } from 'react'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import Link from 'next/link'
import { Trophy, Target, TrendingUp, TrendingDown, MessageCircle, UserPlus, UserCheck, MapPin, Star } from 'lucide-react'
// DB-compatible player shape
interface Player {
  id: string; name: string; avatar: string; handle: string; location: string
  level: number; rating: number; rank: number; games: string[]; bio: string; following: boolean
  stats: { matches: number; wins: number; winRate: number; avgScore: number; maxStreak: number; masWari: number }
  recentMatches: { opponent: string; result: 'WIN' | 'LOSE'; score: string; game: string; date: string }[]
  achievements: { icon: string; label: string; locked: boolean }[]
}

export default function PlayerProfile({ player }: { player: Player }) {
  const [following, setFollowing] = useState(player.following)
  const [tab, setTab] = useState(0)

  const rankColor = player.rank === 1 ? 'var(--accent-gold)' : player.rank === 2 ? '#c0c0c0' : '#cd7f32'

  return (
    <>
      <AppHeader title="プロフィール" backHref="/community" showSearch={false} />
      <main className="main-content">

        {/* Hero banner */}
        <div style={{ height: 120, background: `linear-gradient(135deg, var(--bg-elevated) 0%, ${
          player.rank === 1 ? 'rgba(201,162,39,0.3)' : player.rank === 2 ? 'rgba(0,201,107,0.2)' : 'rgba(224,85,85,0.2)'
        } 100%)`, position: 'relative' }}>
          <div style={{
            position: 'absolute', top: 14, right: 16, background: 'rgba(0,0,0,0.5)',
            borderRadius: 20, padding: '4px 12px', display: 'flex', alignItems: 'center', gap: 6,
            backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.1)',
          }}>
            <Trophy size={13} color={rankColor} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: rankColor, fontWeight: 700 }}>#{player.rank}</span>
          </div>
        </div>

        {/* Profile card */}
        <div style={{ padding: '0 16px', marginTop: -32 }}>
          <div className="card animate-fadeUp" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 }}>
              <div className="avatar" style={{
                width: 72, height: 72, fontSize: 26, fontWeight: 800,
                background: `linear-gradient(135deg, var(--accent-muted), ${player.rank === 1 ? 'var(--accent-gold)' : 'var(--accent-green)'})`,
                color: '#040a06', marginTop: -8,
                boxShadow: `0 0 24px ${player.rank === 1 ? 'rgba(201,162,39,0.4)' : 'rgba(0,201,107,0.3)'}`,
              }}>{player.avatar}</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button style={{ width: 38, height: 38, borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                  <MessageCircle size={17} />
                </button>
                <button onClick={() => setFollowing(f => !f)} style={{
                  display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 12,
                  border: following ? '1px solid var(--border-strong)' : 'none',
                  background: following ? 'transparent' : 'var(--accent-green)',
                  color: following ? 'var(--text-secondary)' : '#040a06',
                  fontWeight: 700, fontSize: 13, cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'var(--font-body)',
                }}>
                  {following ? <><UserCheck size={15} /> フォロー中</> : <><UserPlus size={15} /> フォロー</>}
                </button>
              </div>
            </div>

            <h1 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>{player.name}</h1>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 8 }}>@{player.handle}</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-muted)' }}>
                <MapPin size={12} />{player.location}
              </span>
              <span className="badge badge-gold">Level {player.level}</span>
              {player.games.map((g, i) => <span key={i} className="badge badge-green" style={{ fontSize: 10 }}>{g}</span>)}
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, whiteSpace: 'pre-wrap', marginBottom: 14 }}>{player.bio}</p>

            <div style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--bg-elevated)', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2 }}>レーティング</p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--accent-green)', lineHeight: 1 }}>{player.rating.toLocaleString()}</p>
              </div>
              <Star size={24} color="var(--accent-gold)" fill="var(--accent-gold)" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{ padding: '14px 16px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
            {[
              { label: '対戦数',   value: String(player.stats.matches),  color: 'var(--text-primary)' },
              { label: '勝率',     value: `${player.stats.winRate}%`,    color: 'var(--accent-green)' },
              { label: 'マスワリ', value: String(player.stats.masWari),  color: 'var(--accent-gold)' },
            ].map((s, i) => (
              <div key={i} className="card" style={{ padding: '12px', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: s.color, lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 3 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="tab-bar" style={{ margin: '16px 0 0' }}>
          {['最近の対戦', '実績'].map((t, i) => (
            <button key={i} className={`tab-item ${tab === i ? 'active' : ''}`} onClick={() => setTab(i)}>{t}</button>
          ))}
        </div>

        {tab === 0 && (
          <div className="card" style={{ margin: '12px 16px 24px', overflow: 'hidden' }}>
            {player.recentMatches.map((m, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                borderBottom: i < player.recentMatches.length - 1 ? '1px solid var(--border)' : 'none',
              }}>
                <div style={{ width: 34, height: 34, borderRadius: 10, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: m.result === 'WIN' ? 'rgba(0,201,107,0.12)' : 'rgba(224,85,85,0.12)',
                  border: `1px solid ${m.result === 'WIN' ? 'rgba(0,201,107,0.25)' : 'rgba(224,85,85,0.25)'}`,
                }}>
                  {m.result === 'WIN' ? <Trophy size={15} color="var(--accent-green)" /> : <Target size={15} color="#e05555" />}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>vs {m.opponent}</p>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{m.game} · {m.date}</p>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, color: m.result === 'WIN' ? 'var(--accent-green)' : '#e05555' }}>{m.score}</span>
              </div>
            ))}
          </div>
        )}

        {tab === 1 && (
          <div style={{ padding: '12px 16px 24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
              {player.achievements.map((a, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: a.locked ? 0.35 : 1, filter: a.locked ? 'grayscale(1)' : 'none' }}>
                  <div style={{ width: 56, height: 56, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26,
                    background: a.locked ? 'var(--bg-elevated)' : 'rgba(0,201,107,0.1)',
                    border: `1px solid ${a.locked ? 'var(--border)' : 'rgba(0,201,107,0.25)'}`,
                  }}>{a.icon}</div>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.3 }}>{a.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>
      <BottomNav />
    </>
  )
}
