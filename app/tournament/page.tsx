'use client'
import { useState, useEffect } from 'react'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { SAMPLE_TOURNAMENTS, SAMPLE_PLAYERS } from '@/lib/sampleData'
import { MapPin, Calendar, Trophy, Users, Star } from 'lucide-react'

export default function TournamentPage() {
  const [tab, setTab]                 = useState(0)
  const [tournaments, setTournaments] = useState<any[]>([])
  const [players, setPlayers]         = useState<any[]>([])
  const [loading, setLoading]         = useState(true)

  useEffect(() => {
    async function load() {
      const [tRes, pRes] = await Promise.all([
        supabase.from('tournaments').select('*').order('created_at', { ascending: false }),
        supabase.from('players').select('id,name,avatar,rating,wins,losses').order('rating', { ascending: false }).limit(8),
      ])
      setTournaments((tRes.data && tRes.data.length > 0) ? tRes.data : SAMPLE_TOURNAMENTS)
      setPlayers((pRes.data && pRes.data.length > 0) ? pRes.data : SAMPLE_PLAYERS)
      setLoading(false)
    }
    load()
  }, [])

  return (
    <>
      <AppHeader title="トーナメント" />
      <main className="main-content" style={{ paddingTop: 'calc(var(--header-height) + 48px)' }}>

        {/* Tabs */}
        <div className="tab-bar fixed-tab-bar" style={{ position: 'fixed', top: 'var(--header-height)', left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430, background: 'var(--bg-base)', zIndex: 90 }}>
          {['大会カレンダー', 'ランキング'].map((t, i) => (
            <button key={i} className={`tab-item ${tab === i ? 'active' : ''}`} onClick={() => setTab(i)}>{t}</button>
          ))}
        </div>

        {loading && (
          <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>読み込み中…</div>
        )}

        {/* Calendar tab */}
        {!loading && tab === 0 && (
          <div style={{ padding: '16px' }}>
            {tournaments.length === 0 ? (
              <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
                <Trophy size={40} color="var(--text-muted)" style={{ margin: '0 auto 12px', display: 'block' }} />
                <p>大会情報がありません</p>
              </div>
            ) : tournaments.map((t: any, i: number) => (
              <div key={t.id} className="card animate-fadeUp" style={{ marginBottom: 12, borderColor: `${t.color}30`, animationDelay: `${i * 0.06}s` }}>
                <div style={{ height: 3, background: `linear-gradient(90deg, ${t.color}, transparent)` }} />
                <div style={{ padding: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                    <div>
                      <p style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)', marginBottom: 4, lineHeight: 1.3 }}>{t.name}</p>
                      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-muted)' }}>
                          <Calendar size={11} />{t.date}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-muted)' }}>
                          <MapPin size={11} />{t.location}
                        </span>
                      </div>
                    </div>
                    <span style={{ fontSize: 10, padding: '3px 8px', borderRadius: 6, background: `${t.color}18`, color: t.color, border: `1px solid ${t.color}30`, fontFamily: 'var(--font-mono)', fontWeight: 700, whiteSpace: 'nowrap' }}>{t.status}</span>
                  </div>
                  {t.description && <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12, lineHeight: 1.5 }}>{t.description}</p>}
                  <div style={{ display: 'flex', gap: 16, marginBottom: 12, flexWrap: 'wrap' }}>
                    {t.prize && <div><p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 1 }}>賞金</p><p style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--accent-gold)', fontWeight: 700 }}>{t.prize}</p></div>}
                    <div><p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 1 }}>種目</p><p style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 600 }}>{t.game_type}</p></div>
                    <div><p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 1 }}>定員</p><p style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 600 }}>{t.max_participants}人</p></div>
                  </div>
                  <Link href={`/tournament/${t.id}`} style={{ display: 'block', textDecoration: 'none' }}>
                    <button style={{ width: '100%', padding: '11px', borderRadius: 12, border: 'none', background: `linear-gradient(90deg, ${t.color}ee, ${t.color}99)`, color: '#040a06', fontWeight: 700, fontSize: 14, cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
                      詳細・エントリー →
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Rankings tab */}
        {!loading && tab === 1 && (
          <div style={{ padding: '16px 16px 32px' }}>
            {players.length === 0 ? (
              <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
                <Users size={40} color="var(--text-muted)" style={{ margin: '0 auto 12px', display: 'block' }} />
                <p>ランキングデータがありません</p>
              </div>
            ) : (
              <div className="card" style={{ overflow: 'hidden' }}>
                <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)', display: 'grid', gridTemplateColumns: '32px 1fr 50px 50px 70px' }}>
                  {['#', '選手名', '勝', '負', 'レート'].map((h, i) => (
                    <span key={i} style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', textAlign: i > 1 ? 'right' : 'left' }}>{h}</span>
                  ))}
                </div>
                {players.map((p: any, i: number) => (
                  <Link key={p.id} href={`/players/${p.id}`} style={{ textDecoration: 'none', display: 'grid', gridTemplateColumns: '32px 1fr 50px 50px 70px', padding: '11px 14px', alignItems: 'center', borderBottom: i < players.length - 1 ? '1px solid var(--border)' : 'none' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: i < 3 ? 'var(--accent-gold)' : 'var(--text-muted)', fontWeight: i < 3 ? 700 : 400 }}>{i + 1}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="avatar" style={{ width: 26, height: 26, fontSize: 11, fontWeight: 700, background: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}>{p.avatar || p.name[0]}</div>
                      <span style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 600 }}>{p.name}</span>
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--accent-green)', textAlign: 'right' }}>{p.wins}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: '#e05555', textAlign: 'right' }}>{p.losses}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-primary)', fontWeight: 700, textAlign: 'right' }}>{p.rating.toLocaleString()}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

      </main>
      <BottomNav />
    </>
  )
}
