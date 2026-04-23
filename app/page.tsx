import Link from 'next/link'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import { supabase } from '@/lib/supabase'
import { SAMPLE_NEWS, SAMPLE_TOURNAMENTS, SAMPLE_PLAYERS } from '@/lib/sampleData'
import { Flame, ChevronRight, Clock, MapPin } from 'lucide-react'

export const dynamic = 'force-dynamic'

async function getData() {
  const [newsRes, tourRes, playersRes] = await Promise.all([
    supabase.from('news').select('*').order('published_at', { ascending: false }).limit(6),
    supabase.from('tournaments').select('*').order('created_at', { ascending: false }).limit(4),
    supabase.from('players').select('id,name,avatar,rating,wins,losses').order('rating', { ascending: false }).limit(6),
  ])
  return {
    news:        (newsRes.data    && newsRes.data.length > 0)    ? newsRes.data    : SAMPLE_NEWS,
    tournaments: (tourRes.data    && tourRes.data.length > 0)    ? tourRes.data    : SAMPLE_TOURNAMENTS,
    players:     (playersRes.data && playersRes.data.length > 0) ? playersRes.data : SAMPLE_PLAYERS,
  }
}

export default async function HomePage() {
  const { news, tournaments, players } = await getData()

  const hotNews = news.find((n: any) => n.hot)
  const ballColors = ['#c9a227', '#00c96b', '#e05555', '#7b5cf0', '#00b8d9', '#ec4899']

  return (
    <>
      <AppHeader showLogo />
      <main className="main-content">

        {/* HOT ticker */}
        {hotNews && (
          <div style={{ background: 'linear-gradient(90deg,var(--accent-green),#00a857)', padding: '8px 20px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Flame size={14} color="#040a06" fill="#040a06" />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#040a06', fontWeight: 700, letterSpacing: '0.04em', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {hotNews.title}
            </span>
          </div>
        )}

        <div style={{ padding: '20px 16px 0' }}>
          <div className="desktop-grid-2">

            {/* Left: News */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span className="section-title">最新情報</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {news.slice(0, 5).map((item: any, i: number) => (
                  <Link key={item.id} href={`/news/${item.id}`} style={{ textDecoration: 'none' }}>
                  <div className="card animate-fadeUp" style={{ animationDelay: `${i * 0.06}s`, padding: '14px', cursor: 'pointer' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                          <span className={`badge ${item.hot ? 'badge-green' : 'badge-gold'}`}>{item.tag}</span>
                          {item.hot && <Flame size={12} color="var(--accent-green)" fill="var(--accent-green)" />}
                        </div>
                        <p style={{ fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.4, fontWeight: 500 }}>{item.title}</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 6 }}>
                          <Clock size={11} color="var(--text-muted)" />
                          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                            {new Date(item.published_at).toLocaleDateString('ja-JP')}
                          </span>
                        </div>
                      </div>
                      <ChevronRight size={16} color="var(--text-muted)" style={{ flexShrink: 0, marginTop: 2 }} />
                    </div>
                  </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right: Tournaments + Rankings */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

              {/* Tournaments */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span className="section-title">近日開催</span>
                  <Link href="/tournament" style={{ display: 'flex', alignItems: 'center', gap: 2, fontSize: 12, color: 'var(--accent-green)', textDecoration: 'none' }}>
                    カレンダー <ChevronRight size={14} />
                  </Link>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {tournaments.slice(0, 4).map((t: any, i: number) => (
                    <Link key={t.id} href={`/tournament/${t.id}`} style={{ textDecoration: 'none' }}>
                      <div className="card animate-fadeUp" style={{ animationDelay: `${i * 0.06}s`, padding: '12px 14px', borderColor: `${t.color}33` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>{t.name}</p>
                          <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 6, background: `${t.color}18`, color: t.color, border: `1px solid ${t.color}30`, fontFamily: 'var(--font-mono)', fontWeight: 700, whiteSpace: 'nowrap', marginLeft: 8 }}>{t.status}</span>
                        </div>
                        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: t.color, fontWeight: 700 }}>{t.date}</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 11, color: 'var(--text-muted)' }}>
                            <MapPin size={10} />{t.location.split('・')[0]}
                          </span>
                          <span className="badge" style={{ background: `${t.color}18`, color: t.color, border: `1px solid ${t.color}30`, fontSize: 10 }}>{t.game_type}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Rankings */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span className="section-title">ランキング</span>
                  <Link href="/players" style={{ display: 'flex', alignItems: 'center', gap: 2, fontSize: 12, color: 'var(--accent-green)', textDecoration: 'none' }}>
                    全表示 <ChevronRight size={14} />
                  </Link>
                </div>
                <div className="card" style={{ overflow: 'hidden' }}>
                  {players.map((r: any, i: number) => {
                    const ball = ballColors[i] || '#7a9980'
                    return (
                      <Link key={r.id} href={`/players/${r.id}`} style={{ textDecoration: 'none', display: 'block' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 14px', borderBottom: i < players.length - 1 ? '1px solid var(--border)' : 'none' }}>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: i === 0 ? 'var(--accent-gold)' : 'var(--text-muted)', width: 20, textAlign: 'center' }}>#{i + 1}</span>
                          <div className="ball-deco" style={{ background: ball, color: '#040a06', fontSize: 11, fontWeight: 700, fontFamily: 'var(--font-mono)' }}>{i + 1}</div>
                          <span style={{ flex: 1, fontSize: 14, color: 'var(--text-primary)', fontWeight: 500 }}>
                            {r.avatar || r.name[0]} {r.name}
                          </span>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-primary)' }}>{r.rating.toLocaleString()}</span>
                        </div>
                      </Link>
                    )
                  })}
                </div>
                <p style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 6, textAlign: 'right' }}>
                  出典: JPBA公式ランキング
                </p>
              </div>

            </div>
          </div>
        </div>
        <div style={{ paddingBottom: 24 }} />
      </main>
      <BottomNav />
    </>
  )
}
