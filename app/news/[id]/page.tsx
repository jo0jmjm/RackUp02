'use client'
import { useEffect, useState } from 'react'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import { supabase } from '@/lib/supabase'
import { SAMPLE_NEWS } from '@/lib/sampleData'
import { Clock, Flame, ChevronLeft, Share2, Bookmark } from 'lucide-react'
import Link from 'next/link'
import { useToast } from '@/components/Toast'

export default function NewsDetailPage({ params }: { params: { id: string } }) {
  const { success } = useToast()
  const [item, setItem]         = useState<any>(null)
  const [related, setRelated]   = useState<any[]>([])
  const [saved, setSaved]       = useState(false)

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('news').select('*').eq('id', params.id).single()
      if (data) {
        setItem(data)
        const { data: rel } = await supabase.from('news').select('*').neq('id', params.id).limit(3)
        setRelated(rel ?? [])
      } else {
        const found = (SAMPLE_NEWS as any[]).find(n => n.id === params.id)
        setItem(found ?? null)
        setRelated((SAMPLE_NEWS as any[]).filter(n => n.id !== params.id).slice(0, 3))
      }
    }
    load()
  }, [params.id])

  if (!item) {
    return (
      <>
        <AppHeader title="ニュース" backHref="/" showSearch={false} />
        <main className="main-content">
          <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>読み込み中…</div>
        </main>
        <BottomNav />
      </>
    )
  }

  return (
    <>
      <AppHeader title="ニュース" backHref="/" showSearch={false} />
      <main className="main-content">
        <div style={{ padding: '20px 16px 40px' }}>

          {/* Article header */}
          <div className="animate-fadeUp">
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <span className={`badge ${item.hot ? 'badge-green' : 'badge-gold'}`}>{item.tag}</span>
              {item.hot && <Flame size={13} color="var(--accent-green)" fill="var(--accent-green)" />}
            </div>
            <h1 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.4, marginBottom: 12 }}>
              {item.title}
            </h1>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid var(--border)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--text-muted)' }}>
                <Clock size={12} />
                {new Date(item.published_at).toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => { setSaved(s => !s); success(saved ? 'ブックマーク解除' : 'ブックマークしました', item.title.slice(0, 20) + '…') }}
                  style={{ width: 36, height: 36, borderRadius: 10, border: '1px solid var(--border)', background: saved ? 'rgba(0,201,107,0.1)' : 'var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <Bookmark size={16} color={saved ? 'var(--accent-green)' : 'var(--text-muted)'} fill={saved ? 'var(--accent-green)' : 'none'} />
                </button>
                <button onClick={() => { navigator.share?.({ title: item.title, url: window.location.href }).catch(() => {}); success('リンクをコピーしました') }}
                  style={{ width: 36, height: 36, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <Share2 size={16} color="var(--text-muted)" />
                </button>
              </div>
            </div>
          </div>

          {/* Article body */}
          <div className="animate-fadeUp" style={{ animationDelay: '0.06s' }}>
            {/* Hero image placeholder */}
            <div style={{ height: 180, background: `linear-gradient(135deg, var(--bg-elevated), ${item.hot ? 'rgba(0,201,107,0.15)' : 'rgba(201,162,39,0.15)'})`, borderRadius: 14, marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 48, opacity: 0.3 }}>🎱</span>
            </div>

            {/* Content */}
            <div style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.85 }}>
              {item.content
                ? item.content.split('\n').map((para: string, i: number) => (
                    <p key={i} style={{ marginBottom: 14 }}>{para}</p>
                  ))
                : <p>詳細情報は準備中です。最新情報はJPBA公式サイトをご確認ください。</p>
              }
            </div>

            {/* Source link */}
            <div style={{ marginTop: 24, padding: '12px 16px', background: 'var(--bg-card)', borderRadius: 12, border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 2 }}>情報元</p>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>JPBA / Web CUE'S / On the Hill</p>
              </div>
              <a href="https://jpba.ne.jp/wp/" target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: 'var(--accent-green)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 3 }}>
                公式サイト →
              </a>
            </div>
          </div>

          {/* Related articles */}
          {related.length > 0 && (
            <div style={{ marginTop: 32 }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 12 }}>関連ニュース</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {related.map((r: any) => (
                  <Link key={r.id} href={`/news/${r.id}`} style={{ textDecoration: 'none' }}>
                    <div className="card" style={{ padding: '12px 14px', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <span className={`badge ${r.hot ? 'badge-green' : 'badge-gold'}`} style={{ flexShrink: 0, fontSize: 10 }}>{r.tag}</span>
                      <p style={{ fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.4 }}>{r.title}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <BottomNav />
    </>
  )
}
