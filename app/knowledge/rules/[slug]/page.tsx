import { notFound } from 'next/navigation'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import Link from 'next/link'
import { Users, ChevronRight, CheckCircle, Lightbulb } from 'lucide-react'
import { GAME_RULES, getRuleBySlug } from '@/lib/rules'

export function generateStaticParams() {
  return GAME_RULES.map(r => ({ slug: r.slug }))
}

const LEVEL_COLOR: Record<string, string> = {
  '初級': 'var(--accent-green)',
  '中級': 'var(--accent-gold)',
  '上級': '#e05555',
}

export default function RuleDetailPage({ params }: { params: { slug: string } }) {
  const rule = getRuleBySlug(params.slug)
  if (!rule) notFound()

  // Next/prev navigation
  const idx   = GAME_RULES.findIndex(r => r.slug === rule.slug)
  const prev  = GAME_RULES[idx - 1]
  const next  = GAME_RULES[idx + 1]

  return (
    <>
      <AppHeader title={rule.name} backHref="/knowledge/rules" showSearch={false} />
      <main className="main-content">

        {/* Hero */}
        <div style={{ background: `linear-gradient(135deg, var(--bg-elevated) 0%, ${rule.color}20 100%)`, padding: '24px 16px 20px' }}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <div style={{ width: 64, height: 64, borderRadius: 18, background: `${rule.color}20`, border: `1px solid ${rule.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, flexShrink: 0, boxShadow: `0 0 20px ${rule.color}30` }}>
              {rule.emoji}
            </div>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 6, lineHeight: 1.2 }}>{rule.name}</h1>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                <span style={{ fontSize: 11, padding: '3px 9px', borderRadius: 20, background: `${LEVEL_COLOR[rule.level]}18`, color: LEVEL_COLOR[rule.level], border: `1px solid ${LEVEL_COLOR[rule.level]}30`, fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{rule.level}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-muted)' }}>
                  <Users size={12} /> {rule.players}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {rule.tags.map((t, i) => (
                  <span key={i} style={{ fontSize: 10, padding: '2px 7px', borderRadius: 4, background: 'var(--bg-card)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ padding: '20px 16px 32px' }}>

          {/* Summary */}
          <div style={{ padding: '14px 16px', background: `${rule.color}0c`, borderRadius: 14, border: `1px solid ${rule.color}25`, marginBottom: 24 }}>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{rule.summary}</p>
          </div>

          {/* Sections */}
          {rule.sections.map((section, si) => (
            <div key={si} className="animate-fadeUp" style={{ animationDelay: `${si * 0.07}s`, marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <div style={{ width: 4, height: 20, borderRadius: 2, background: rule.color, flexShrink: 0 }} />
                <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>{section.heading}</h2>
              </div>
              <div className="card" style={{ padding: '16px', borderColor: `${rule.color}15` }}>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.75 }}>{section.body}</p>
                {section.tips && section.tips.length > 0 && (
                  <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {section.tips.map((tip, ti) => (
                      <div key={ti} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', padding: '8px 12px', background: `${rule.color}08`, borderRadius: 10, border: `1px solid ${rule.color}20` }}>
                        <Lightbulb size={13} color={rule.color} style={{ flexShrink: 0, marginTop: 2 }} />
                        <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{tip}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Related rules nav */}
          <div style={{ display: 'flex', gap: 10, marginTop: 28 }}>
            {prev && (
              <Link href={`/knowledge/rules/${prev.slug}`} style={{ textDecoration: 'none', flex: 1 }}>
                <div className="card" style={{ padding: '12px 14px', display: 'flex', gap: 8, alignItems: 'center', borderColor: `${prev.color}25` }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
                  <div>
                    <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>前の種目</p>
                    <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{prev.name}</p>
                  </div>
                </div>
              </Link>
            )}
            {next && (
              <Link href={`/knowledge/rules/${next.slug}`} style={{ textDecoration: 'none', flex: 1 }}>
                <div className="card" style={{ padding: '12px 14px', display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'flex-end', borderColor: `${next.color}25` }}>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>次の種目</p>
                    <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{next.name}</p>
                  </div>
                  <ChevronRight size={16} color="var(--text-muted)" />
                </div>
              </Link>
            )}
          </div>

          {/* Back to list */}
          <div style={{ textAlign: 'center', marginTop: 20 }}>
            <Link href="/knowledge/rules" style={{ fontSize: 13, color: 'var(--accent-green)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              ← 種目一覧に戻る
            </Link>
          </div>
        </div>
      </main>
      <BottomNav />
    </>
  )
}
