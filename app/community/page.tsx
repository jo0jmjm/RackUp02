'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import { supabase } from '@/lib/supabase'
import { SAMPLE_POSTS } from '@/lib/sampleData'
import { Heart, MessageCircle, Share2, PlusCircle, Flame, Users, Calendar } from 'lucide-react'

export default function CommunityPage() {
  const [tab, setTab]   = useState(0)
  const [posts, setPosts]       = useState<any[]>([])
  const [loading, setLoading]   = useState(true)
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({})

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from('posts')
        .select('*, comments(count)')
        .order('created_at', { ascending: false })
        .limit(20)
      setPosts((data && data.length > 0) ? data : SAMPLE_POSTS)
      setLoading(false)
    }
    load()
  }, [])

  const toggleLike = (id: string) =>
    setLikedMap(prev => ({ ...prev, [id]: !prev[id] }))

  const badgeColor = (tag: string) =>
    tag === 'イベント' ? 'badge-gold' : tag === 'テクニック' ? 'badge-red' : 'badge-green'

  return (
    <>
      <AppHeader title="コミュニティ" />
      <main className="main-content" style={{ paddingTop: 'calc(var(--header-height) + 48px)' }}>
        <div className="tab-bar fixed-tab-bar" style={{ position: 'fixed', top: 'var(--header-height)', left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430, background: 'var(--bg-base)', zIndex: 90 }}>
          {['フィード', 'サークル', 'イベント'].map((t, i) => (
            <button key={i} className={`tab-item ${tab === i ? 'active' : ''}`} onClick={() => setTab(i)}>{t}</button>
          ))}
        </div>

        {loading && (
          <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>読み込み中…</div>
        )}

        {!loading && tab === 0 && (
          posts.length === 0 ? (
            <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <MessageCircle size={40} color="var(--text-muted)" style={{ margin: '0 auto 12px', display: 'block' }} />
              <p>投稿がありません</p>
            </div>
          ) : posts.map((post: any, i: number) => (
            <div key={post.id} className="animate-fadeUp" style={{ animationDelay: `${i * 0.05}s`, borderBottom: '1px solid var(--border)', padding: '16px' }}>
              <div style={{ display: 'flex', gap: 10, marginBottom: 10, alignItems: 'flex-start' }}>
                <div className="avatar" style={{ width: 38, height: 38, fontSize: 14, fontWeight: 700, background: 'var(--accent-muted)', color: '#040a06' }}>{post.user_avatar || post.user_name[0]}</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{post.user_name}</p>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    {new Date(post.created_at).toLocaleDateString('ja-JP')}
                  </p>
                </div>
                <span className={`badge ${badgeColor(post.game_tag)}`} style={{ fontSize: 10 }}>{post.game_tag}</span>
              </div>

              <Link href={`/community/${post.id}`} style={{ textDecoration: 'none' }}>
                <p style={{ fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.6, marginBottom: 12, cursor: 'pointer' }}>
                  {post.content.slice(0, 140)}{post.content.length > 140 ? '…' : ''}
                </p>
              </Link>

              <div style={{ display: 'flex', gap: 20 }}>
                <button onClick={() => toggleLike(post.id)} style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'none', border: 'none', cursor: 'pointer', color: likedMap[post.id] ? '#e05555' : 'var(--text-muted)', fontSize: 13, fontFamily: 'var(--font-body)' }}>
                  <Heart size={16} fill={likedMap[post.id] ? '#e05555' : 'none'} />
                  {post.likes + (likedMap[post.id] ? 1 : 0)}
                </button>
                <Link href={`/community/${post.id}`} style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text-muted)', fontSize: 13, textDecoration: 'none' }}>
                  <MessageCircle size={16} /> {post.comments?.[0]?.count ?? 0}
                </Link>
                <button style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 13, fontFamily: 'var(--font-body)' }}>
                  <Share2 size={16} /> シェア
                </button>
              </div>
            </div>
          ))
        )}

        {!loading && tab !== 0 && (
          <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
            {tab === 1 ? <Users size={40} color="var(--text-muted)" style={{ margin: '0 auto 12px', display: 'block' }} /> : <Calendar size={40} color="var(--text-muted)" style={{ margin: '0 auto 12px', display: 'block' }} />}
            <p>近日公開</p>
          </div>
        )}
      </main>
      <BottomNav />
    </>
  )
}
