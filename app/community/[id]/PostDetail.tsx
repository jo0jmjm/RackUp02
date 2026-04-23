'use client'
import { useState } from 'react'
import Link from 'next/link'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import { Heart, MessageCircle, Share2, Send } from 'lucide-react'
import type { Post } from '@/lib/posts'

export default function PostDetail({ post }: { post: Post }) {
  const [liked,      setLiked]      = useState(post.liked)
  const [likeCount,  setLikeCount]  = useState(post.likes)
  const [newComment, setNewComment] = useState('')
  const [comments,   setComments]   = useState(post.comments)

  const handleLike = () => {
    setLiked(prev => !prev)
    setLikeCount(prev => prev + (liked ? -1 : 1))
  }

  const handleAddComment = () => {
    if (!newComment.trim()) return
    setComments(prev => [...prev, {
      id: `new-${Date.now()}`, user: 'あなた', avatar: 'Y',
      time: 'たった今', body: newComment.trim(), likes: 0,
    }])
    setNewComment('')
  }

  const badgeColor = post.game === 'イベント' ? 'badge-gold'
    : post.game === 'テクニック' ? 'badge-red' : 'badge-green'

  return (
    <>
      <AppHeader title="投稿" backHref="/community" showSearch={false} />
      <main className="main-content">

        <article style={{ padding: '20px 16px 0' }}>
          <div className="card animate-fadeUp" style={{ padding: '18px' }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 14 }}>
              <Link href={`/players/${post.userId}`}>
                <div className="avatar" style={{ width: 46, height: 46, fontSize: 17, fontWeight: 700,
                  background: 'linear-gradient(135deg,var(--accent-muted),var(--accent-green))', color: '#040a06', cursor: 'pointer',
                }}>{post.avatar}</div>
              </Link>
              <div style={{ flex: 1 }}>
                <Link href={`/players/${post.userId}`} style={{ textDecoration: 'none' }}>
                  <p style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>{post.user}</p>
                </Link>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{post.time}</p>
              </div>
              <span className={`badge ${badgeColor}`}>{post.game}</span>
            </div>

            <div style={{ fontSize: 15, color: 'var(--text-primary)', lineHeight: 1.75, whiteSpace: 'pre-wrap', marginBottom: 18 }}>
              {post.content}
            </div>

            <div style={{ height: 1, background: 'var(--border)', margin: '0 -2px 14px' }} />

            <div style={{ display: 'flex', gap: 20, marginBottom: 14 }}>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{likeCount}</span> いいね
              </span>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{comments.length}</span> コメント
              </span>
            </div>

            <div style={{ display: 'flex', borderTop: '1px solid var(--border)', paddingTop: 12, gap: 4 }}>
              {[
                { icon: Heart, label: 'いいね', active: liked, color: '#e05555', fill: liked, onClick: handleLike },
                { icon: MessageCircle, label: 'コメント', active: false, color: 'var(--text-muted)', fill: false, onClick: () => {} },
                { icon: Share2, label: 'シェア', active: false, color: 'var(--text-muted)', fill: false, onClick: () => {} },
              ].map((btn, i) => {
                const Icon = btn.icon
                return (
                  <button key={i} onClick={btn.onClick} style={{
                    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    gap: 6, padding: '8px', background: 'none', border: 'none', cursor: 'pointer',
                    color: btn.active ? btn.color : 'var(--text-muted)', fontSize: 13,
                    fontFamily: 'var(--font-body)', borderRadius: 8, transition: 'all 0.15s',
                  }}>
                    <Icon size={17} fill={btn.fill ? btn.color : 'none'} />
                    {btn.label}
                  </button>
                )
              })}
            </div>
          </div>
        </article>

        <section style={{ padding: '20px 16px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span className="section-title" style={{ fontSize: 18 }}>コメント</span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{comments.length}件</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {comments.map((c, i) => (
              <div key={c.id} className="card animate-fadeUp" style={{ animationDelay: `${i * 0.05}s`, padding: '14px' }}>
                <div style={{ display: 'flex', gap: 10, marginBottom: 8 }}>
                  <div className="avatar" style={{ width: 34, height: 34, fontSize: 13, fontWeight: 700,
                    background: 'var(--bg-elevated)', color: 'var(--text-secondary)', flexShrink: 0 }}>{c.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{c.user}</span>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.time}</span>
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4, lineHeight: 1.5 }}>{c.body}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none',
                    cursor: 'pointer', color: 'var(--text-muted)', fontSize: 12, fontFamily: 'var(--font-body)' }}>
                    <Heart size={12} /> {c.likes}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div style={{ height: 80 }} />
      </main>

      {/* Comment input sticky bar */}
      <div style={{
        position: 'fixed', bottom: 'var(--nav-height)', left: '50%', transform: 'translateX(-50%)',
        width: '100%', maxWidth: 430, padding: '10px 16px', background: 'var(--bg-surface)',
        borderTop: '1px solid var(--border)', zIndex: 80,
        display: 'flex', gap: 8, alignItems: 'center',
      }}>
        <div className="avatar" style={{ width: 32, height: 32, fontSize: 12, fontWeight: 700,
          background: 'linear-gradient(135deg,var(--accent-muted),var(--accent-green))', color: '#040a06', flexShrink: 0 }}>Y</div>
        <input
          type="text" value={newComment} onChange={e => setNewComment(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAddComment()}
          placeholder="コメントを入力…"
          style={{ flex: 1, padding: '9px 12px', background: 'var(--bg-elevated)', border: '1px solid var(--border)',
            borderRadius: 20, color: 'var(--text-primary)', fontSize: 14, fontFamily: 'var(--font-body)', outline: 'none' }}
        />
        <button onClick={handleAddComment} style={{
          width: 36, height: 36, borderRadius: '50%', border: 'none',
          background: newComment.trim() ? 'var(--accent-green)' : 'var(--bg-elevated)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: newComment.trim() ? 'pointer' : 'default', transition: 'all 0.2s', flexShrink: 0,
        }}>
          <Send size={16} color={newComment.trim() ? '#040a06' : 'var(--text-muted)'} strokeWidth={2.5} />
        </button>
      </div>

      <BottomNav />
    </>
  )
}
