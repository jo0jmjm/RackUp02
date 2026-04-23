import Link from 'next/link'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import { Settings, Trophy, TrendingUp, Star, ChevronRight, Award, Target } from 'lucide-react'
import ActivityGraph from '@/components/ActivityGraph'

const recentMatches = [
  { opponent: '田中誠一', result: 'WIN', score: '5-3', game: '9B', date: '今日' },
  { opponent: '山田健太', result: 'LOSE', score: '3-5', game: '9B', date: '昨日' },
  { opponent: '鈴木裕子', result: 'WIN', score: '5-1', game: '8B', date: '3日前' },
  { opponent: '佐藤剛', result: 'WIN', score: '5-4', game: '9B', date: '4日前' },
]

// Mini contribution-style graph
const weekData = [
  [2, 1, 3, 0, 2, 1, 0],
  [1, 0, 2, 3, 1, 2, 1],
  [3, 2, 1, 2, 0, 3, 2],
  [0, 1, 2, 1, 3, 2, 1],
]

export default function ProfilePage() {
  return (
    <>
      <AppHeader title="マイページ" showBell={false} />
      <main className="main-content">

        {/* Profile header */}
        <div style={{ padding: '20px 16px 0' }}>
          <div className="card animate-fadeUp" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 16 }}>
              <div className="avatar" style={{
                width: 68, height: 68, fontSize: 24, fontWeight: 700,
                background: 'linear-gradient(135deg, var(--accent-muted), var(--accent-green))',
                color: '#040a06',
              }}>Y</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>山田 一郎</h2>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>@yamada_ichiro</p>
                  </div>
                  <Link href="/settings" style={{
                    width: 36, height: 36, borderRadius: 10, border: '1px solid var(--border)',
                    background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', cursor: 'pointer', color: 'var(--text-secondary)',
                    textDecoration: 'none', transition: 'border-color 0.15s, color 0.15s',
                  }}>
                    <Settings size={16} />
                  </Link>
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                  <span className="badge badge-gold">Level 12</span>
                  <span className="badge badge-green">群馬</span>
                  <span className="badge" style={{ background: 'rgba(123,92,240,0.15)', color: '#a78bfa', border: '1px solid rgba(123,92,240,0.25)' }}>
                    9ボール
                  </span>
                </div>
              </div>
            </div>

            {/* Stats row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
              {[
                { label: '対戦数', value: '248', color: 'var(--text-primary)' },
                { label: '勝率', value: '67%', color: 'var(--accent-green)' },
                { label: 'レート', value: '2340', color: 'var(--accent-gold)' },
                { label: 'MVP', value: '8', color: '#e05555' },
              ].map((s, i) => (
                <div key={i} className="stat-block" style={{
                  background: 'var(--bg-elevated)', padding: '10px 8px', borderRadius: 10,
                }}>
                  <div className="value" style={{ fontSize: 20, color: s.color }}>{s.value}</div>
                  <div className="label" style={{ fontSize: 9 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Activity graph — GitHub style */}
        <section style={{ padding: '20px 16px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span className="section-title">対戦アクティビティ</span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>過去16週間</span>
          </div>
          <div className="card" style={{ padding: '16px', overflowX: 'auto' }}>
            <ActivityGraph weeks={16} />
          </div>
        </section>

        {/* Recent matches */}
        <section style={{ padding: '20px 16px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span className="section-title">最近の対戦</span>
            <Link href="/score/history" style={{ display: 'flex', alignItems: 'center', gap: 2, fontSize: 12, color: 'var(--accent-green)', textDecoration: 'none' }}>
              すべて <ChevronRight size={14} />
            </Link>
          </div>

          <div className="card" style={{ overflow: 'hidden' }}>
            {recentMatches.map((m, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                borderBottom: i < recentMatches.length - 1 ? '1px solid var(--border)' : 'none',
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: m.result === 'WIN' ? 'rgba(0,201,107,0.12)' : 'rgba(224,85,85,0.12)',
                  border: `1px solid ${m.result === 'WIN' ? 'rgba(0,201,107,0.25)' : 'rgba(224,85,85,0.25)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {m.result === 'WIN'
                    ? <Trophy size={16} color="var(--accent-green)" />
                    : <Target size={16} color="#e05555" />
                  }
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, color: 'var(--text-primary)', fontWeight: 500 }}>{m.opponent}</p>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{m.game} · {m.date}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700,
                    color: m.result === 'WIN' ? 'var(--accent-green)' : '#e05555',
                  }}>{m.score}</span>
                  <p style={{ fontSize: 10, color: m.result === 'WIN' ? 'var(--accent-green)' : '#e05555', fontWeight: 600 }}>
                    {m.result}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section style={{ padding: '20px 16px 24px' }}>
          <span className="section-title" style={{ display: 'block', marginBottom: 12 }}>実績</span>
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4 }}>
            {[
              { icon: '🏆', label: '大会優勝', locked: false },
              { icon: '🎯', label: 'マスワリ', locked: false },
              { icon: '🔥', label: '10連勝', locked: false },
              { icon: '⭐', label: 'レート2000', locked: false },
              { icon: '🌟', label: 'レート2500', locked: true },
              { icon: '👑', label: 'グランプリ優勝', locked: true },
            ].map((a, i) => (
              <div key={i} style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, minWidth: 64,
                opacity: a.locked ? 0.35 : 1, filter: a.locked ? 'grayscale(1)' : 'none',
              }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: a.locked ? 'var(--bg-elevated)' : 'rgba(0,201,107,0.1)',
                  border: `1px solid ${a.locked ? 'var(--border)' : 'rgba(0,201,107,0.25)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24,
                }}>{a.icon}</div>
                <span style={{ fontSize: 10, color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.3 }}>{a.label}</span>
              </div>
            ))}
          </div>
        </section>

      </main>
      <BottomNav />
    </>
  )
}
