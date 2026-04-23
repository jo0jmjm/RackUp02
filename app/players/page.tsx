import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { SAMPLE_PLAYERS } from '@/lib/sampleData'
import { Users, MapPin } from 'lucide-react'

export const dynamic = 'force-dynamic'

const MEDALS = ['🥇', '🥈', '🥉']

export default async function PlayersPage() {
  const { data: players } = await supabase
    .from('players')
    .select('id,name,avatar,handle,location,level,rating,wins,losses,games')
    .order('rating', { ascending: false })

  const all = (players && players.length > 0) ? players : SAMPLE_PLAYERS
  const top3 = all.slice(0, 3)
  const rest = all.slice(3)

  return (
    <>
      <AppHeader title="プレイヤー" />
      <main className="main-content">
        <div style={{ padding: '20px 16px 32px' }}>

          {all.length === 0 ? (
            <div style={{ padding: '64px 16px', textAlign: 'center' }}>
              <Users size={48} color="var(--text-muted)" style={{ margin: '0 auto 16px', display: 'block' }} />
              <p style={{ fontSize: 15, color: 'var(--text-muted)' }}>プレイヤーがいません</p>
            </div>
          ) : (
            <>
              {/* Top-3 podium */}
              {top3.length >= 2 && (
                <div style={{ display: 'flex', gap: 10, justifyContent: 'center', alignItems: 'flex-end', marginBottom: 24 }}>
                  {/* 2nd */}
                  {top3[1] && (
                    <Link href={`/players/${top3[1].id}`} style={{ textDecoration: 'none', flex: 1, textAlign: 'center' }}>
                      <div style={{ marginBottom: 8 }}>
                        <div className="avatar" style={{ width: 52, height: 52, fontSize: 18, fontWeight: 800, background: 'linear-gradient(135deg,#b0b0b0,#888)', color: '#fff', margin: '0 auto 6px', boxShadow: '0 0 16px rgba(180,180,180,0.3)' }}>{top3[1].avatar || top3[1].name[0]}</div>
                        <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)' }}>{top3[1].name}</p>
                        <p style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{top3[1].rating.toLocaleString()}</p>
                      </div>
                      <div style={{ background: 'rgba(180,180,180,0.15)', border: '1px solid rgba(180,180,180,0.25)', borderRadius: '10px 10px 0 0', padding: '10px 4px 6px' }}>
                        <span style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: '#c0c0c0' }}>2</span>
                      </div>
                    </Link>
                  )}
                  {/* 1st */}
                  <Link href={`/players/${top3[0].id}`} style={{ textDecoration: 'none', flex: 1, textAlign: 'center' }}>
                    <div style={{ marginBottom: 8 }}>
                      <div style={{ fontSize: 18, marginBottom: 4 }}>👑</div>
                      <div className="avatar" style={{ width: 64, height: 64, fontSize: 22, fontWeight: 800, background: 'linear-gradient(135deg,var(--accent-muted),var(--accent-gold))', color: '#040a06', margin: '0 auto 6px', boxShadow: '0 0 24px rgba(201,162,39,0.5)' }}>{top3[0].avatar || top3[0].name[0]}</div>
                      <p style={{ fontSize: 13, fontWeight: 800, color: 'var(--text-primary)' }}>{top3[0].name}</p>
                      <p style={{ fontSize: 11, color: 'var(--accent-gold)', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>{top3[0].rating.toLocaleString()}</p>
                    </div>
                    <div style={{ background: 'rgba(201,162,39,0.15)', border: '1px solid rgba(201,162,39,0.3)', borderRadius: '10px 10px 0 0', padding: '16px 4px 6px' }}>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: 36, color: 'var(--accent-gold)' }}>1</span>
                    </div>
                  </Link>
                  {/* 3rd */}
                  {top3[2] && (
                    <Link href={`/players/${top3[2].id}`} style={{ textDecoration: 'none', flex: 1, textAlign: 'center' }}>
                      <div style={{ marginBottom: 8 }}>
                        <div className="avatar" style={{ width: 48, height: 48, fontSize: 16, fontWeight: 800, background: 'linear-gradient(135deg,#cd7f32,#a06020)', color: '#fff', margin: '0 auto 6px' }}>{top3[2].avatar || top3[2].name[0]}</div>
                        <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)' }}>{top3[2].name}</p>
                        <p style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{top3[2].rating.toLocaleString()}</p>
                      </div>
                      <div style={{ background: 'rgba(205,127,50,0.12)', border: '1px solid rgba(205,127,50,0.25)', borderRadius: '10px 10px 0 0', padding: '7px 4px 6px' }}>
                        <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: '#cd7f32' }}>3</span>
                      </div>
                    </Link>
                  )}
                </div>
              )}

              {/* Full ranking list */}
              <span className="section-title" style={{ display: 'block', marginBottom: 12 }}>全選手</span>
              <div className="card" style={{ overflow: 'hidden' }}>
                {all.map((p: any, i: number) => (
                  <Link key={p.id} href={`/players/${p.id}`} style={{ textDecoration: 'none', display: 'block' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 16px', borderBottom: i < all.length - 1 ? '1px solid var(--border)' : 'none', transition: 'background 0.1s' }}>
                      <span style={{ width: 24, textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 13, color: i < 3 ? 'var(--accent-gold)' : 'var(--text-muted)', fontWeight: i < 3 ? 700 : 400 }}>
                        {i < 3 ? MEDALS[i] : `#${i + 1}`}
                      </span>
                      <div className="avatar" style={{ width: 42, height: 42, fontSize: 15, fontWeight: 700, background: i === 0 ? 'linear-gradient(135deg,var(--accent-muted),var(--accent-gold))' : 'var(--bg-elevated)', color: i === 0 ? '#040a06' : 'var(--text-secondary)' }}>
                        {p.avatar || p.name[0]}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>{p.name}</p>
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                          {p.location && <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 11, color: 'var(--text-muted)' }}><MapPin size={10} />{p.location}</span>}
                          {(p.games || []).slice(0, 1).map((g: string) => (
                            <span key={g} style={{ fontSize: 10, padding: '1px 6px', borderRadius: 4, background: 'var(--bg-elevated)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>{g}</span>
                          ))}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1 }}>{p.rating.toLocaleString()}</p>
                        <p style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 3 }}>{p.wins}勝 {p.losses}敗</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </main>
      <BottomNav />
    </>
  )
}
