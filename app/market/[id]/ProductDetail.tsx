'use client'
import { useState } from 'react'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import { useToast } from '@/components/Toast'
import { Star, Shield, Eye, Heart, MessageCircle, CheckCircle } from 'lucide-react'

export default function ProductDetail({ product: p }: { product: any }) {
  const { success, error } = useToast()
  const [liked, setLiked]     = useState(false)
  const [bought, setBought]   = useState(false)
  const [inquired, setInquired] = useState(false)
  const [loading, setLoading] = useState(false)

  const specs: any[] = Array.isArray(p.specs) ? p.specs : (typeof p.specs === 'string' ? JSON.parse(p.specs || '[]') : [])

  const handleBuy = async () => {
    if (bought) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 700))
    setLoading(false)
    setBought(true)
    success('購入手続きを開始しました', p.name)
  }

  const handleInquiry = async () => {
    if (inquired) return
    await new Promise(r => setTimeout(r, 300))
    setInquired(true)
    success('問い合わせを送信しました', `${p.seller_name} に連絡しました`)
  }

  return (
    <>
      <AppHeader title={p.name} backHref="/market" showSearch={false} />
      <main className="main-content">
        {/* Hero image */}
        <div style={{ height: 220, background: `linear-gradient(135deg, var(--bg-elevated), ${p.tag_color}20)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <svg width="80" height="80" viewBox="0 0 60 60" opacity="0.5">
            <rect x="10" y="25" width="40" height="10" rx="5" fill={p.tag_color} />
            <circle cx="10" cy="30" r="7" fill={p.tag_color} opacity="0.6" />
            <circle cx="50" cy="30" r="7" fill={p.tag_color} opacity="0.6" />
          </svg>
          <button onClick={() => { setLiked(l => !l); if (!liked) success('お気に入りに追加しました', p.name) }}
            style={{ position: 'absolute', top: 14, right: 14, width: 40, height: 40, borderRadius: '50%', background: 'rgba(0,0,0,0.5)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <Heart size={18} color={liked ? '#e05555' : '#fff'} fill={liked ? '#e05555' : 'none'} />
          </button>
        </div>

        <div style={{ padding: '20px 16px' }}>
          {/* Tags */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 6, background: `${p.tag_color}18`, color: p.tag_color, border: `1px solid ${p.tag_color}30`, fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{p.tag}</span>
            <span className="badge badge-gray">{p.condition}</span>
            <span className="badge badge-gray">{p.category}</span>
          </div>

          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>{p.brand}</p>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 8, lineHeight: 1.2 }}>{p.name}</h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Star size={14} color="var(--accent-gold)" fill="var(--accent-gold)" />
            <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600 }}>{Number(p.rating).toFixed(1)}</span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>({p.reviews}件のレビュー)</span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Eye size={12} /> {p.views}回閲覧
            </span>
          </div>

          {/* Price */}
          <div style={{ padding: '16px', background: 'var(--bg-card)', borderRadius: 14, border: '1px solid var(--border)', marginBottom: 16 }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 32, fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>¥{Number(p.price).toLocaleString()}</p>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>税込・送料別</p>
          </div>

          {/* Description */}
          {p.description && (
            <div style={{ marginBottom: 16 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>商品説明</p>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{p.description}</p>
            </div>
          )}

          {/* Specs */}
          {specs.length > 0 && (
            <div style={{ marginBottom: 20 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>スペック</p>
              <div className="card" style={{ overflow: 'hidden' }}>
                {specs.map((s: any, i: number) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', borderBottom: i < specs.length - 1 ? '1px solid var(--border)' : 'none' }}>
                    <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{s.label}</span>
                    <span style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 600 }}>{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Seller */}
          <div style={{ padding: '14px', background: 'var(--bg-card)', borderRadius: 12, border: '1px solid var(--border)', marginBottom: 100 }}>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>出品者</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="avatar" style={{ width: 38, height: 38, fontSize: 14, fontWeight: 700, background: 'var(--accent-muted)', color: '#040a06' }}>{p.seller_avatar || p.seller_name?.[0] || '?'}</div>
              <div>
                <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{p.seller_name}</p>
                <div style={{ display: 'flex', gap: 8, marginTop: 2 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 12, color: 'var(--accent-gold)' }}>
                    <Star size={11} fill="var(--accent-gold)" /> {Number(p.seller_rating).toFixed(1)}
                  </span>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{p.seller_sales}件の取引</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 12, color: 'var(--accent-green)' }}>
                    <Shield size={11} /> 本人確認済
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action bar */}
        <div style={{ position: 'fixed', bottom: 'var(--nav-height)', left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430, padding: '12px 16px', background: 'var(--bg-surface)', borderTop: '1px solid var(--border)', zIndex: 80, display: 'flex', gap: 10 }}>
          {inquired ? (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '11px', borderRadius: 12, background: 'rgba(0,201,107,0.1)', border: '1px solid rgba(0,201,107,0.25)' }}>
              <CheckCircle size={15} color="var(--accent-green)" />
              <span style={{ fontSize: 13, color: 'var(--accent-green)', fontWeight: 600 }}>送信済み</span>
            </div>
          ) : (
            <button onClick={handleInquiry} className="btn-outline" style={{ flex: 1, justifyContent: 'center', gap: 6 }}>
              <MessageCircle size={14} /> 問い合わせ
            </button>
          )}
          {bought ? (
            <div style={{ flex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '11px', borderRadius: 12, background: 'rgba(0,201,107,0.12)', border: '1px solid rgba(0,201,107,0.3)' }}>
              <CheckCircle size={16} color="var(--accent-green)" />
              <span style={{ fontSize: 14, color: 'var(--accent-green)', fontWeight: 700 }}>手続き完了</span>
            </div>
          ) : (
            <button onClick={handleBuy} disabled={loading} className="btn-primary" style={{ flex: 2, justifyContent: 'center', fontSize: 15 }}>
              {loading ? '処理中…' : `¥${Number(p.price).toLocaleString()} で購入`}
            </button>
          )}
        </div>
      </main>
      <BottomNav />
    </>
  )
}
