'use client'
import { useState, useEffect } from 'react'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { SAMPLE_PRODUCTS } from '@/lib/sampleData'
import { SlidersHorizontal, Heart, Star, ShoppingBag } from 'lucide-react'

const TABS = ['すべて', 'ショップ', 'C2C', 'キュー', 'シャフト', 'アクセ']

export default function MarketPage() {
  const [tab, setTab]             = useState(0)
  const [products, setProducts]   = useState<any[]>([])
  const [loading, setLoading]     = useState(true)
  const [likedMap, setLikedMap]   = useState<Record<string, boolean>>({})

  useEffect(() => {
    async function load() {
      let query = supabase.from('products').select('*').order('created_at', { ascending: false })
      const label = TABS[tab]
      if (label === 'ショップ') query = query.eq('tag', 'ショップ')
      else if (label === 'C2C')  query = query.eq('tag', 'C2C')
      else if (label !== 'すべて') query = query.eq('category', label === 'アクセ' ? 'アクセサリー' : label)
      const { data } = await query
      setProducts((data && data.length > 0) ? data : SAMPLE_PRODUCTS)
      setLoading(false)
    }
    load()
  }, [tab])

  return (
    <>
      <AppHeader title="マーケット" />
      <main className="main-content" style={{ paddingTop: 'calc(var(--header-height) + 48px)' }}>
        <div className="tab-bar fixed-tab-bar" style={{ position: 'fixed', top: 'var(--header-height)', left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430, background: 'var(--bg-base)', zIndex: 90, overflowX: 'auto' }}>
          {TABS.map((t, i) => (
            <button key={i} className={`tab-item ${tab === i ? 'active' : ''}`} onClick={() => { setTab(i); setLoading(true) }}>{t}</button>
          ))}
        </div>

        <div style={{ padding: '16px 16px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{products.length}件</span>
          <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13, color: 'var(--text-secondary)', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
            <SlidersHorizontal size={14} /> 絞り込み
          </button>
        </div>

        {loading ? (
          <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>読み込み中…</div>
        ) : products.length === 0 ? (
          <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
            <ShoppingBag size={40} color="var(--text-muted)" style={{ margin: '0 auto 12px', display: 'block' }} />
            <p>商品がありません</p>
          </div>
        ) : (
          <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, padding: '12px 16px 24px' }}>
            {products.map((p: any, i: number) => (
              <Link key={p.id} href={`/market/${p.id}`} style={{ textDecoration: 'none' }}>
                <div className="card animate-fadeUp" style={{ animationDelay: `${i * 0.05}s`, cursor: 'pointer' }}>
                  {/* Image placeholder */}
                  <div style={{ height: 140, background: `linear-gradient(135deg, var(--bg-elevated) 0%, ${p.tag_color}18 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                    <svg width="60" height="60" viewBox="0 0 60 60" opacity="0.4">
                      <rect x="10" y="25" width="40" height="10" rx="5" fill={p.tag_color} />
                      <circle cx="10" cy="30" r="7" fill={p.tag_color} opacity="0.6" />
                      <circle cx="50" cy="30" r="7" fill={p.tag_color} opacity="0.6" />
                    </svg>
                    <button onClick={e => { e.preventDefault(); setLikedMap(prev => ({ ...prev, [p.id]: !prev[p.id] })) }} style={{ position: 'absolute', top: 8, right: 8, width: 30, height: 30, borderRadius: '50%', background: 'rgba(0,0,0,0.5)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                      <Heart size={14} color={likedMap[p.id] ? '#e05555' : '#fff'} fill={likedMap[p.id] ? '#e05555' : 'none'} />
                    </button>
                    <span style={{ position: 'absolute', top: 8, left: 8, fontSize: 10, padding: '2px 7px', borderRadius: 5, background: `${p.tag_color}22`, color: p.tag_color, fontFamily: 'var(--font-mono)', fontWeight: 700, border: `1px solid ${p.tag_color}33` }}>{p.tag}</span>
                  </div>
                  <div style={{ padding: '12px' }}>
                    <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 2 }}>{p.brand}</p>
                    <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 6, lineHeight: 1.3 }}>{p.name}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 8 }}>
                      <Star size={11} color="var(--accent-gold)" fill="var(--accent-gold)" />
                      <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{Number(p.rating).toFixed(1)} ({p.reviews})</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>¥{p.price.toLocaleString()}</span>
                      <span style={{ fontSize: 10, padding: '2px 6px', borderRadius: 4, background: 'var(--bg-elevated)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>{p.condition}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      <BottomNav />
    </>
  )
}
