'use client'
import { useState } from 'react'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import Link from 'next/link'
import { useToast } from '@/components/Toast'
import { MapPin, Calendar, Clock, CheckCircle, Users, Trophy } from 'lucide-react'

export default function TournamentDetail({ tournament: t, entrants }: { tournament: any; entrants: any[] }) {
  const { success, error } = useToast()
  const [entered, setEntered] = useState(false)
  const [loading, setLoading] = useState(false)

  const schedule: any[] = Array.isArray(t.schedule) ? t.schedule : (typeof t.schedule === 'string' ? JSON.parse(t.schedule || '[]') : [])
  const rules: string[]   = Array.isArray(t.rules)   ? t.rules   : []

  const handleEntry = async () => {
    if (entered) { error('すでにエントリー済みです'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    setLoading(false)
    setEntered(true)
    success('エントリーしました！', t.name)
  }

  return (
    <>
      <AppHeader title="大会詳細" backHref="/tournament" showSearch={false} />
      <main className="main-content">
        <div style={{ height: 3, background: `linear-gradient(90deg, ${t.color}, transparent)` }} />
        <div style={{ padding: '16px' }}>
          <div className="desktop-grid-2">

            {/* Left */}
            <div>
              <div className="card animate-fadeUp" style={{ padding: '18px', marginBottom: 14 }}>
                {t.subtitle && <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>{t.subtitle}</p>}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 24, letterSpacing: '0.06em', color: 'var(--text-primary)', lineHeight: 1.1 }}>{t.name}</h1>
                  <span style={{ fontSize: 10, padding: '3px 10px', borderRadius: 6, background: `${t.color}18`, color: t.color, border: `1px solid ${t.color}30`, fontFamily: 'var(--font-mono)', fontWeight: 700, whiteSpace: 'nowrap', marginLeft: 8 }}>{t.status}</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
                  {[
                    { icon: Calendar, text: `${t.date}${t.time ? ' ' + t.time : ''}` },
                    { icon: MapPin,   text: t.location },
                  ].map((row, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 30, height: 30, borderRadius: 8, background: `${t.color}14`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <row.icon size={14} color={t.color} />
                      </div>
                      <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{row.text}</span>
                    </div>
                  ))}
                </div>

                {t.description && <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: 14 }}>{t.description}</p>}

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
                  {t.prize && (
                    <div style={{ padding: '12px', background: 'var(--bg-elevated)', borderRadius: 10, border: '1px solid var(--border)', textAlign: 'center' }}>
                      <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>優勝賞金</p>
                      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 18, fontWeight: 700, color: 'var(--accent-gold)' }}>{t.prize}</p>
                    </div>
                  )}
                  {t.entry_fee && (
                    <div style={{ padding: '12px', background: 'var(--bg-elevated)', borderRadius: 10, border: '1px solid var(--border)', textAlign: 'center' }}>
                      <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>参加費</p>
                      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>{t.entry_fee}</p>
                    </div>
                  )}
                </div>

                {/* Entry progress */}
                <div style={{ height: 6, background: 'var(--bg-elevated)', borderRadius: 3, marginBottom: 6 }}>
                  <div style={{ height: '100%', borderRadius: 3, width: `${Math.min(100, Math.round((entrants.length / t.max_participants) * 100))}%`, background: t.color, transition: 'width 0.6s' }} />
                </div>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 16 }}>エントリー {entrants.length}/{t.max_participants}人</p>

                {/* Entry button */}
                {entered ? (
                  <div style={{ width: '100%', padding: '13px', borderRadius: 13, background: 'rgba(0,201,107,0.12)', border: '1px solid rgba(0,201,107,0.3)', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                    <CheckCircle size={18} color="var(--accent-green)" />
                    <span style={{ color: 'var(--accent-green)', fontWeight: 700, fontSize: 15, fontFamily: 'var(--font-body)' }}>エントリー済み</span>
                  </div>
                ) : (
                  <button
                    onClick={handleEntry}
                    disabled={loading || t.status === '締め切り' || t.status === '終了'}
                    style={{ width: '100%', padding: '13px', borderRadius: 13, border: 'none', background: (loading || t.status === '締め切り' || t.status === '終了') ? 'var(--bg-elevated)' : `linear-gradient(90deg, ${t.color}ee, ${t.color}99)`, color: (loading || t.status === '締め切り' || t.status === '終了') ? 'var(--text-muted)' : '#040a06', fontWeight: 800, fontSize: 15, cursor: (loading || t.status === '締め切り' || t.status === '終了') ? 'not-allowed' : 'pointer', fontFamily: 'var(--font-body)', transition: 'all 0.2s' }}>
                    {loading ? '処理中…' : t.status === '終了' ? '大会終了' : t.status === '締め切り' ? '受付終了' : 'エントリーする →'}
                  </button>
                )}
              </div>

              {/* Rules */}
              {rules.length > 0 && (
                <div className="card animate-fadeUp" style={{ padding: '16px', marginBottom: 14, animationDelay: '0.1s' }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: '0.06em', marginBottom: 12 }}>ルール</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {rules.map((r: string, i: number) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <CheckCircle size={14} color={t.color} style={{ flexShrink: 0 }} />
                        <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{r}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right */}
            <div>
              {/* Schedule */}
              {schedule.length > 0 && (
                <div className="card animate-fadeUp" style={{ padding: '16px', marginBottom: 14, animationDelay: '0.15s' }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: '0.06em', marginBottom: 14 }}>タイムテーブル</p>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', left: 15, top: 8, bottom: 8, width: 1, background: 'var(--border)' }} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                      {schedule.map((s: any, i: number) => (
                        <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                          <div style={{ width: 30, height: 30, borderRadius: '50%', background: i === 0 ? t.color : 'var(--bg-elevated)', border: `1px solid ${i === 0 ? t.color : 'var(--border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, zIndex: 1 }}>
                            <Clock size={13} color={i === 0 ? '#040a06' : 'var(--text-muted)'} />
                          </div>
                          <div>
                            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: t.color, fontWeight: 700, marginBottom: 1 }}>{s.time}</p>
                            <p style={{ fontSize: 13, color: 'var(--text-primary)' }}>{s.label}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Entrants */}
              {entrants.length > 0 && (
                <div className="card animate-fadeUp" style={{ overflow: 'hidden', animationDelay: '0.2s' }}>
                  <div style={{ padding: '14px 16px 10px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: '0.06em' }}>エントリー選手</p>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Users size={12} /> {entrants.length}名
                    </span>
                  </div>
                  {entrants.map((e: any, i: number) => (
                    <Link key={e.id} href={`/players/${e.player_id}`} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12, padding: '11px 16px', borderBottom: i < entrants.length - 1 ? '1px solid var(--border)' : 'none' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: i < 3 ? 'var(--accent-gold)' : 'var(--text-muted)', width: 22, textAlign: 'center' }}>#{i + 1}</span>
                      <div className="avatar" style={{ width: 32, height: 32, fontSize: 12, fontWeight: 700, background: 'var(--accent-muted)', color: '#040a06' }}>
                        {e.players?.avatar || e.player_name?.[0] || '?'}
                      </div>
                      <span style={{ flex: 1, fontSize: 13, color: 'var(--text-primary)', fontWeight: 600 }}>{e.player_name}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>{e.player_rating?.toLocaleString()}</span>
                    </Link>
                  ))}
                </div>
              )}

              {/* No entrants yet */}
              {entrants.length === 0 && (
                <div className="card" style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <Trophy size={36} color="var(--text-muted)" style={{ margin: '0 auto 12px', display: 'block' }} />
                  <p style={{ fontSize: 13 }}>エントリー受付中</p>
                  <p style={{ fontSize: 11, marginTop: 4 }}>最初のエントリーをお待ちしています</p>
                </div>
              )}
            </div>
          </div>
        </div>
        <div style={{ paddingBottom: 24 }} />
      </main>
      <BottomNav />
    </>
  )
}
