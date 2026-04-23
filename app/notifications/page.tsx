'use client'
import { useState } from 'react'
import { useNotifications } from '@/components/NotificationContext'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import { Trophy, MessageCircle, Star, Swords, Bell, Users, ShoppingBag, CheckCheck } from 'lucide-react'

type NotifType = 'match' | 'rank' | 'comment' | 'event' | 'follow' | 'market' | 'system'

interface Notif {
  id: number
  type: NotifType
  title: string
  body: string
  time: string
  read: boolean
  color: string
}

const initialNotifs: Notif[] = [
  { id: 1,  type: 'match',   title: '対戦リクエスト',           body: '田中 誠一さんから対戦リクエストが届いています',     time: '3分前',   read: false, color: '#00c96b' },
  { id: 2,  type: 'rank',    title: 'レーティングアップ！',      body: 'レーティングが2340→2365に上昇しました 🎉',       time: '1時間前',  read: false, color: '#c9a227' },
  { id: 3,  type: 'event',   title: '大会エントリー締切まで3日', body: 'JPBAグランプリ 第2戦のエントリーを忘れずに',     time: '2時間前',  read: false, color: '#e05555' },
  { id: 4,  type: 'comment', title: '投稿へのコメント',          body: '鈴木 裕子さんがあなたの投稿にコメントしました',    time: '4時間前',  read: true,  color: '#7b5cf0' },
  { id: 5,  type: 'follow',  title: '新しいフォロワー',          body: '山田 健太さんがフォローしました',                  time: '昨日',     read: true,  color: '#00c96b' },
  { id: 6,  type: 'market',  title: '価格変更のお知らせ',        body: 'お気に入りの「MEZZ EC9-KW」の価格が変わりました', time: '昨日',     read: true,  color: '#c9a227' },
  { id: 7,  type: 'rank',    title: 'ランキング更新',            body: '月間ランキングで5位に入りました！',                 time: '2日前',    read: true,  color: '#c9a227' },
  { id: 8,  type: 'system',  title: 'アプリ更新',               body: 'Ruck Up v2.4.0 — 新機能: ビデオ投稿に対応',       time: '3日前',    read: true,  color: '#7a9980' },
]

const iconMap: Record<NotifType, any> = {
  match:  Swords,
  rank:   Trophy,
  comment: MessageCircle,
  event:  Bell,
  follow: Users,
  market: ShoppingBag,
  system: Star,
}

export default function NotificationsPage() {
  const { isRead, markRead: ctxMarkRead, markAllRead: ctxMarkAll } = useNotifications()
  // Init from context's isRead so read state survives page navigation
  // Safe because context is in-memory only (no localStorage), resets on refresh
  const [notifs, setNotifs] = useState<Notif[]>(() =>
    initialNotifs.map(n => ({ ...n, read: isRead(n.id) }))
  )
  const unreadCount = notifs.filter(n => !n.read).length

  const markAllRead = () => { setNotifs(prev => prev.map(n => ({ ...n, read: true }))); ctxMarkAll() }
  const markRead = (id: number) => { setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n)); ctxMarkRead(id) }

  const unread = notifs.filter(n => !n.read)
  const read   = notifs.filter(n => n.read)

  return (
    <>
      <AppHeader title="通知" backHref="/" showSearch={false} showBell={false} />
      <main className="main-content">
        <div style={{ padding: '16px' }}>

          {/* Top action bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>未読</span>
              {unreadCount > 0 && (
                <span style={{
                  background: 'var(--accent-green)', color: '#040a06', fontFamily: 'var(--font-mono)',
                  fontSize: 11, fontWeight: 700, padding: '1px 7px', borderRadius: 20,
                }}>{unreadCount}</span>
              )}
            </div>
            {unreadCount > 0 && (
              <button onClick={markAllRead} style={{
                display: 'flex', alignItems: 'center', gap: 5, fontSize: 12,
                color: 'var(--accent-green)', background: 'none', border: 'none', cursor: 'pointer',
                fontFamily: 'var(--font-body)',
              }}>
                <CheckCheck size={14} /> すべて既読にする
              </button>
            )}
          </div>

          {/* Unread section */}
          {unread.length > 0 && (
            <div style={{ marginBottom: 20 }}>
              <p style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>未読</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {unread.map((n, i) => {
                  const Icon = iconMap[n.type]
                  return (
                    <div
                      key={n.id}
                      className="card animate-fadeUp"
                      onClick={() => markRead(n.id)}
                      style={{
                        animationDelay: `${i * 0.06}s`, padding: '14px', cursor: 'pointer',
                        borderColor: `${n.color}30`,
                        background: `var(--bg-card)`,
                      }}
                    >
                      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                        <div style={{
                          width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                          background: `${n.color}18`, border: `1px solid ${n.color}30`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <Icon size={18} color={n.color} />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                            <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 3 }}>{n.title}</p>
                            <span style={{ fontSize: 10, color: 'var(--text-muted)', whiteSpace: 'nowrap', flexShrink: 0 }}>{n.time}</span>
                          </div>
                          <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.4 }}>{n.body}</p>
                        </div>
                        {/* Unread dot */}
                        <div style={{ width: 8, height: 8, borderRadius: '50%', background: n.color, flexShrink: 0, marginTop: 4 }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Read section */}
          {read.length > 0 && (
            <div>
              <p style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>既読</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {read.map((n, i) => {
                  const Icon = iconMap[n.type]
                  return (
                    <div key={n.id} className="card animate-fadeUp" style={{
                      animationDelay: `${i * 0.05}s`, padding: '12px', opacity: 0.65,
                    }}>
                      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                        <div style={{
                          width: 34, height: 34, borderRadius: 10, flexShrink: 0,
                          background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <Icon size={15} color="var(--text-muted)" />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 2 }}>{n.title}</p>
                            <span style={{ fontSize: 10, color: 'var(--text-muted)', whiteSpace: 'nowrap', flexShrink: 0 }}>{n.time}</span>
                          </div>
                          <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.4 }}>{n.body}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {unreadCount === 0 && read.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <Bell size={40} color="var(--text-muted)" style={{ margin: '0 auto 12px', display: 'block' }} />
              <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>通知はありません</p>
            </div>
          )}
        </div>
      </main>
      <BottomNav />
    </>
  )
}
