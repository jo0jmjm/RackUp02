import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import Link from 'next/link'
import { ChevronRight, Users } from 'lucide-react'
import { GAME_RULES } from '@/lib/rules'

const LEVEL_COLOR: Record<string, string> = {
  '初級': 'var(--accent-green)',
  '中級': 'var(--accent-gold)',
  '上級': '#e05555',
}

export default function RulesIndexPage() {
  return (
    <>
      <AppHeader title="種目別ルール" backHref="/knowledge" showSearch={false} />
      <main className="main-content">
        <div style={{ padding: '20px 16px 32px' }}>

          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 20, lineHeight: 1.7 }}>
            各ビリヤード種目の公式ルールをわかりやすく解説しています。初心者の方はまず9ボールか8ボールから始めるのがおすすめです。
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {GAME_RULES.map((rule, i) => (
              <Link key={rule.slug} href={`/knowledge/rules/${rule.slug}`} style={{ textDecoration: 'none' }}>
                <div className="card animate-fadeUp" style={{ animationDelay: `${i * 0.05}s`, padding: '16px', borderColor: `${rule.color}25`, cursor: 'pointer' }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    {/* Color indicator */}
                    <div style={{ width: 48, height: 48, borderRadius: 14, background: `${rule.color}18`, border: `1px solid ${rule.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>
                      {rule.emoji}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <p style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{rule.name}</p>
                        <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 5, background: `${LEVEL_COLOR[rule.level]}15`, color: LEVEL_COLOR[rule.level], border: `1px solid ${LEVEL_COLOR[rule.level]}30`, fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{rule.level}</span>
                      </div>
                      <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: 8, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                        {rule.summary}
                      </p>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 11, color: 'var(--text-muted)' }}>
                          <Users size={11} /> {rule.players}
                        </span>
                        {rule.tags.slice(0, 2).map((t, ti) => (
                          <span key={ti} style={{ fontSize: 10, padding: '1px 6px', borderRadius: 4, background: 'var(--bg-elevated)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>{t}</span>
                        ))}
                      </div>
                    </div>
                    <ChevronRight size={16} color="var(--text-muted)" style={{ flexShrink: 0, marginTop: 4 }} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <BottomNav />
    </>
  )
}
