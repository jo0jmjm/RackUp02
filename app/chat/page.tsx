'use client'
import { useState } from 'react'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import Link from 'next/link'
import { Edit2, Search, X } from 'lucide-react'

interface Conversation {
  id: string
  name: string
  avatar: string
  lastMsg: string
  time: string
  unread: number
  online: boolean
}

const INITIAL_CONVOS: Conversation[] = [
  { id: 'c1', name: '土方 隼斗',   avatar: '🏆', lastMsg: 'ありがとうございました！またよろしくお願いします。',   time: '3分前',  unread: 2, online: true  },
  { id: 'c2', name: '羅 立文',     avatar: '⭐', lastMsg: '次の関東オープン一緒にエントリーしませんか？',         time: '1時間前', unread: 0, online: true  },
  { id: 'c3', name: '田中 誠一',   avatar: 'T',  lastMsg: '了解です！当日よろしくお願いします。',                 time: '昨日',    unread: 0, online: false },
  { id: 'c4', name: '鈴木 裕子',   avatar: 'S',  lastMsg: '先5の対戦お願いします！',                             time: '昨日',    unread: 1, online: false },
  { id: 'c5', name: '栗林 達',     avatar: '🎯', lastMsg: 'ブレイクのコツ、ありがとうございました！参考になります', time: '2日前',   unread: 0, online: false },
  { id: 'c6', name: '山田 健太',   avatar: '山', lastMsg: 'MEZZ EC9のシャフト、気に入ってもらえましたか？',       time: '3日前',   unread: 0, online: false },
]

export default function ChatPage() {
  const [convos, setConvos]   = useState<Conversation[]>(INITIAL_CONVOS)
  const [q, setQ]             = useState('')
  const [showNew, setShowNew] = useState(false)

  const filtered = q ? convos.filter(c => c.name.includes(q)) : convos
  const totalUnread = convos.reduce((s, c) => s + c.unread, 0)

  return (
    <>
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 'var(--header-height)', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px' }}>
        <h1 style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)' }}>メッセージ</h1>
        <button onClick={() => setShowNew(true)} style={{ width: 36, height: 36, borderRadius: 11, border: '1px solid var(--border)', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--accent-green)' }}>
          <Edit2 size={16} />
        </button>
      </div>
      <main className="main-content">
        {/* Search */}
        <div style={{ padding: '12px 16px 0', position: 'relative' }}>
          <Search size={14} color="var(--text-muted)" style={{ position: 'absolute', left: 28, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
          <input
            value={q} onChange={e => setQ(e.target.value)}
            placeholder="名前で検索…"
            style={{ width: '100%', padding: '9px 9px 9px 30px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, color: 'var(--text-primary)', fontSize: 13, fontFamily: 'var(--font-body)', outline: 'none' }}
          />
        </div>

        {/* Unread badge */}
        {totalUnread > 0 && (
          <div style={{ padding: '10px 16px 0', display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>未読</span>
            <span style={{ background: 'var(--accent-green)', color: '#040a06', fontSize: 11, fontFamily: 'var(--font-mono)', fontWeight: 800, padding: '1px 7px', borderRadius: 10 }}>{totalUnread}</span>
          </div>
        )}

        {/* Conversation list */}
        <div style={{ padding: '8px 16px 32px' }}>
          {filtered.length === 0 ? (
            <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
              {q ? `「${q}」に一致するユーザーがいません` : 'メッセージがありません'}
            </div>
          ) : filtered.map((c, i) => (
            <Link key={c.id} href={`/chat/${c.id}`} style={{ textDecoration: 'none', display: 'block' }}
              onClick={() => setConvos(prev => prev.map(cv => cv.id === c.id ? { ...cv, unread: 0 } : cv))}>
              <div className="animate-fadeUp" style={{ animationDelay: `${i * 0.04}s`, display: 'flex', alignItems: 'center', gap: 12, padding: '13px 0', borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none', transition: 'opacity 0.1s' }}>
                {/* Avatar */}
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <div className="avatar" style={{ width: 48, height: 48, fontSize: typeof c.avatar === 'string' && c.avatar.length <= 2 ? 15 : 22, fontWeight: 700, background: 'linear-gradient(135deg,var(--accent-muted),var(--bg-elevated))', color: 'var(--text-primary)' }}>
                    {c.avatar}
                  </div>
                  {c.online && (
                    <div style={{ position: 'absolute', bottom: 2, right: 2, width: 11, height: 11, borderRadius: '50%', background: 'var(--accent-green)', border: '2px solid var(--bg-base)' }} />
                  )}
                </div>

                {/* Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 3 }}>
                    <p style={{ fontSize: 14, fontWeight: c.unread > 0 ? 700 : 600, color: 'var(--text-primary)' }}>{c.name}</p>
                    <span style={{ fontSize: 11, color: c.unread > 0 ? 'var(--accent-green)' : 'var(--text-muted)', fontWeight: c.unread > 0 ? 600 : 400, flexShrink: 0, marginLeft: 8 }}>{c.time}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p style={{ fontSize: 13, color: c.unread > 0 ? 'var(--text-secondary)' : 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
                      {c.lastMsg}
                    </p>
                    {c.unread > 0 && (
                      <span style={{ marginLeft: 8, background: 'var(--accent-green)', color: '#040a06', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 800, padding: '2px 6px', borderRadius: 10, flexShrink: 0 }}>{c.unread}</span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* New message modal */}
        {showNew && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(5,10,7,0.85)', backdropFilter: 'blur(8px)', zIndex: 200, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}
            onClick={e => { if (e.target === e.currentTarget) setShowNew(false) }}>
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-strong)', borderRadius: '20px 20px 0 0', width: '100%', maxWidth: 430, padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700 }}>新しいメッセージ</h3>
                <button onClick={() => setShowNew(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={18} /></button>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14 }}>メッセージを送るユーザーを選択</p>
              {INITIAL_CONVOS.slice(0, 4).map(u => (
                <Link key={u.id} href={`/chat/${u.id}`} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--border)' }} onClick={() => setShowNew(false)}>
                  <div className="avatar" style={{ width: 38, height: 38, fontSize: typeof u.avatar === 'string' && u.avatar.length <= 2 ? 13 : 18, fontWeight: 700, background: 'var(--bg-elevated)', color: 'var(--text-primary)' }}>{u.avatar}</div>
                  <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{u.name}</span>
                  {u.online && <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--accent-green)' }}>オンライン</span>}
                </Link>
              ))}
              <div style={{ height: 20 }} />
            </div>
          </div>
        )}
      </main>
      <BottomNav />
    </>
  )
}
