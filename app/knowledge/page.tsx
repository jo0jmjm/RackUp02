import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import Link from 'next/link'
import { BookOpen, ChevronRight, Zap, Target, Shield, Layers } from 'lucide-react'
import { GAME_RULES } from '@/lib/rules'

const categories = [
  { icon: Shield,  label: 'ルール',       count: GAME_RULES.length, color: '#00c96b', href: '/knowledge/rules',    desc: '種目別の公式ルールを解説', items: ['9ボール', '8ボール', '10ボール', '5-9'] },
  { icon: BookOpen,label: '用語集',        count: 80,  color: '#c9a227', href: '/knowledge/glossary', desc: 'あ行〜わ行・A〜Z 全用語',    items: ['マスワリ', 'セーフティ', 'ヒネリ', 'ブリッジ'] },
  { icon: Zap,     label: 'テクニック',    count: 67,  color: '#e05555', href: '/knowledge/glossary', desc: 'プロが教える上達ガイド',       items: ['ブレイク', 'ポジション', 'デフェンス'] },
  { icon: Target,  label: '練習メニュー',  count: 28,  color: '#7b5cf0', href: '/knowledge/glossary', desc: 'レベル別練習プログラム',       items: ['初心者', '中級者', '上級者'] },
  { icon: Layers,  label: '戦術',          count: 33,  color: '#00b8d9', href: '/knowledge/glossary', desc: 'セーフティ・取り切りの極意',   items: ['9B戦術', '8B戦術'] },
]

const featured = [
  { title: 'ブレイクショットの完全解説',              type: '動画', level: '中級', views: '4.2k', href: '/knowledge/break-shot' },
  { title: 'マスワリ達成への道 — ポジション理論',     type: '記事', level: '上級', views: '2.8k', href: '/knowledge/masuwari' },
  { title: '初心者が最初に覚えるべき10のこと',        type: '動画', level: '初級', views: '9.1k', href: '/knowledge/glossary' },
  { title: 'デフェンス技術：セーフティを完全マスター', type: '記事', level: '中級', views: '3.5k', href: '/knowledge/glossary' },
]

const LEVEL_COLOR: Record<string, string> = {
  '初級': 'var(--accent-green)',
  '中級': 'var(--accent-gold)',
  '上級': '#e05555',
}

export default function KnowledgePage() {
  return (
    <>
      <AppHeader title="ナレッジ" />
      <main className="main-content">

        {/* Search */}
        <div style={{ padding: '16px 16px 0' }}>
          <Link href="/knowledge/glossary" style={{ textDecoration: 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12 }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>ルール・用語・テクニックを検索…</span>
            </div>
          </Link>
        </div>

        {/* Desktop: 3-area layout: categories | rules | featured */}
        <div style={{ padding: '20px 16px 32px' }}>

          {/* Category chips — full width on both mobile and desktop */}
          <div style={{ marginBottom: 24 }}>
            <span className="section-title" style={{ display: 'block', marginBottom: 12 }}>カテゴリ</span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
              {categories.map((cat, i) => {
                const Icon = cat.icon
                return (
                  <Link key={i} href={cat.href} style={{ textDecoration: 'none' }}>
                    <div className="card animate-fadeUp" style={{ animationDelay: `${i * 0.05}s`, padding: '14px 16px', borderColor: `${cat.color}22`, display: 'flex', gap: 12, alignItems: 'center' }}>
                      <div style={{ width: 40, height: 40, borderRadius: 12, background: `${cat.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${cat.color}30`, flexShrink: 0 }}>
                        <Icon size={18} color={cat.color} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                          <p style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)' }}>{cat.label}</p>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: cat.color, background: `${cat.color}15`, padding: '1px 6px', borderRadius: 5 }}>{cat.count}件</span>
                        </div>
                        <p style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.3 }}>{cat.desc}</p>
                      </div>
                      <ChevronRight size={14} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Bottom section: rules list + featured side by side on desktop */}
          <div className="desktop-grid-2">

            {/* Rules list */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span className="section-title" style={{ fontSize: 20 }}>種目別ルール</span>
                <Link href="/knowledge/rules" style={{ fontSize: 12, color: 'var(--accent-green)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 2 }}>
                  全種目 <ChevronRight size={13} />
                </Link>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {GAME_RULES.map((rule) => (
                  <Link key={rule.slug} href={`/knowledge/rules/${rule.slug}`} style={{ textDecoration: 'none' }}>
                    <div className="card" style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10, borderColor: `${rule.color}22`, transition: 'border-color 0.15s' }}>
                      <span style={{ fontSize: 18, flexShrink: 0 }}>{rule.emoji}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{rule.name}</p>
                        <p style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 1 }}>{rule.players} · {rule.tags[0]}</p>
                      </div>
                      <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 5, background: `${LEVEL_COLOR[rule.level]}12`, color: LEVEL_COLOR[rule.level], border: `1px solid ${LEVEL_COLOR[rule.level]}25`, fontFamily: 'var(--font-mono)', flexShrink: 0 }}>
                        {rule.level}
                      </span>
                      <ChevronRight size={13} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Featured content */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span className="section-title" style={{ fontSize: 20 }}>おすすめコンテンツ</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {featured.map((f, i) => (
                  <Link key={i} href={f.href} style={{ textDecoration: 'none' }}>
                    <div className="card animate-fadeUp" style={{ animationDelay: `${i * 0.06}s`, padding: '14px' }}>
                      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                        <div style={{
                          width: 44, height: 44, borderRadius: 10, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                          background: f.type === '動画' ? 'rgba(0,201,107,0.12)' : 'rgba(201,162,39,0.12)',
                          border: `1px solid ${f.type === '動画' ? 'rgba(0,201,107,0.2)' : 'rgba(201,162,39,0.2)'}`,
                        }}>
                          {f.type === '動画'
                            ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-green)" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                            : <BookOpen size={18} color="var(--accent-gold)" />
                          }
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 6, lineHeight: 1.4 }}>{f.title}</p>
                          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                            <span className={`badge ${f.type === '動画' ? 'badge-green' : 'badge-gold'}`} style={{ fontSize: 10 }}>{f.type}</span>
                            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{f.level} · {f.views}回</span>
                          </div>
                        </div>
                        <ChevronRight size={15} color="var(--text-muted)" style={{ flexShrink: 0, marginTop: 2 }} />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Glossary CTA */}
              <Link href="/knowledge/glossary" style={{ textDecoration: 'none', display: 'block', marginTop: 12 }}>
                <div className="card" style={{ padding: '16px', borderColor: 'rgba(201,162,39,0.25)', background: 'rgba(201,162,39,0.04)', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(201,162,39,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(201,162,39,0.25)', flexShrink: 0 }}>
                    <BookOpen size={20} color="var(--accent-gold)" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>用語集を見る</p>
                    <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>80語以上 · あ行〜わ行・A-Z で検索</p>
                  </div>
                  <ChevronRight size={16} color="var(--accent-gold)" />
                </div>
              </Link>
            </div>

          </div>
        </div>
      </main>
      <BottomNav />
    </>
  )
}
