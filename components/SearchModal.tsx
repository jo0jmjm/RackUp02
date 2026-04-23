'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Search, X, Clock, TrendingUp, BookOpen, ShoppingBag, Users, Trophy } from 'lucide-react'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

const recentSearches = ['ブレイクショット', '9ボール ルール', 'MEZZ キュー', '山田健太']
const trending = ['全日本選手権', 'マスワリ', 'Predator 314', '10ボール戦略']

const results = [
  { type: 'knowledge', icon: BookOpen,    color: '#c9a227', title: 'ブレイクショット完全ガイド',       href: '/knowledge/break-shot',   sub: 'テクニック' },
  { type: 'market',   icon: ShoppingBag,  color: '#00c96b', title: 'MEZZ EC9-KW シャフト付き',       href: '/market/1',               sub: '¥68,000 · C2C' },
  { type: 'player',   icon: Users,        color: '#7b5cf0', title: '山田 健太',                       href: '/profile',                sub: 'レーティング 2840' },
  { type: 'tourney',  icon: Trophy,       color: '#e05555', title: 'JPBAグランプリ 第2戦',            href: '/tournament',             sub: '4月12日 · 東京' },
  { type: 'knowledge',icon: BookOpen,     color: '#c9a227', title: '9ボール公式ルール 2025年版',      href: '/knowledge/9ball-rules',  sub: 'ルール' },
  { type: 'market',   icon: ShoppingBag,  color: '#00c96b', title: 'Adam X5 バット',                  href: '/market/2',               sub: '¥45,000 · ショップ' },
]

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      setQuery('')
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        if (!isOpen) {
          // parent will handle opening; this handles closing
        }
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose, isOpen])

  if (!isOpen) return null

  const filtered = query.length > 0
    ? results.filter(r => r.title.toLowerCase().includes(query.toLowerCase()))
    : []

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(5, 14, 9, 0.88)',
        backdropFilter: 'blur(12px)',
        display: 'flex', flexDirection: 'column',
        animation: 'fadeIn 0.15s ease',
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <style>{`@keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
        @keyframes slideDown { from { opacity:0; transform:translateY(-8px) } to { opacity:1; transform:translateY(0) } }`}
      </style>

      <div style={{
        maxWidth: 640, width: '100%', margin: '0 auto',
        padding: '12px 16px',
        animation: 'slideDown 0.2s ease',
      }}>
        {/* Input bar */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          background: 'var(--bg-elevated)', border: '1px solid var(--border-strong)',
          borderRadius: 14, padding: '10px 14px', marginTop: 8,
        }}>
          <Search size={17} color="var(--accent-green)" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="ルール、選手、キュー、大会を検索…"
            style={{
              flex: 1, background: 'none', border: 'none', outline: 'none',
              fontSize: 15, color: 'var(--text-primary)', fontFamily: 'var(--font-body)',
            }}
          />
          {query && (
            <button onClick={() => setQuery('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 2 }}>
              <X size={15} />
            </button>
          )}
          <button onClick={onClose} style={{
            background: 'none', border: '1px solid var(--border)', borderRadius: 8,
            cursor: 'pointer', color: 'var(--text-muted)', padding: '3px 8px',
            fontSize: 12, fontFamily: 'var(--font-body)',
          }}>ESC</button>
        </div>

        {/* Content */}
        <div style={{ marginTop: 16, overflowY: 'auto', maxHeight: 'calc(100dvh - 100px)' }}>
          {query === '' ? (
            <>
              {/* Recent searches */}
              <div style={{ marginBottom: 20 }}>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10, padding: '0 2px' }}>最近の検索</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {recentSearches.map((s, i) => (
                    <button key={i} onClick={() => setQuery(s)} style={{
                      display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px',
                      background: 'var(--bg-card)', border: '1px solid var(--border)',
                      borderRadius: 20, fontSize: 13, color: 'var(--text-secondary)',
                      cursor: 'pointer', fontFamily: 'var(--font-body)', transition: 'border-color 0.15s',
                    }}>
                      <Clock size={12} color="var(--text-muted)" />
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Trending */}
              <div>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10, padding: '0 2px' }}>トレンド</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {trending.map((s, i) => (
                    <button key={i} onClick={() => setQuery(s)} style={{
                      display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px',
                      background: 'rgba(0,201,107,0.07)', border: '1px solid rgba(0,201,107,0.2)',
                      borderRadius: 20, fontSize: 13, color: 'var(--accent-green)',
                      cursor: 'pointer', fontFamily: 'var(--font-body)',
                    }}>
                      <TrendingUp size={12} />
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : filtered.length > 0 ? (
            <div>
              <p style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10, padding: '0 2px' }}>
                検索結果 {filtered.length}件
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {filtered.map((r, i) => {
                  const Icon = r.icon
                  return (
                    <Link key={i} href={r.href} onClick={onClose} style={{
                      display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                      background: 'var(--bg-card)', borderRadius: 12, border: '1px solid var(--border)',
                      textDecoration: 'none', transition: 'border-color 0.15s',
                    }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                        background: `${r.color}18`, border: `1px solid ${r.color}30`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Icon size={16} color={r.color} />
                      </div>
                      <div>
                        <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>{r.title}</p>
                        <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{r.sub}</p>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '48px 0' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>「{query}」に一致する結果がありません</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
