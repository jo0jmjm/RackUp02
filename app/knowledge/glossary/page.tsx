'use client'
import { useState, useMemo } from 'react'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import { Search, X } from 'lucide-react'
import { GLOSSARY, type GlossaryTerm } from '@/lib/glossary'

const KANA_ROWS = [
  { key: 'あ', label: 'あ' }, { key: 'か', label: 'か' }, { key: 'さ', label: 'さ' },
  { key: 'た', label: 'た' }, { key: 'な', label: 'な' }, { key: 'は', label: 'は' },
  { key: 'ま', label: 'ま' }, { key: 'や', label: 'や' }, { key: 'ら', label: 'ら' },
  { key: 'わ', label: 'わ' }, { key: 'A', label: 'A-Z' },
]

const KANA_RANGES: Record<string, string[]> = {
  'あ': ['あ','い','う','え','お'],
  'か': ['か','き','く','け','こ','が','ぎ','ぐ','げ','ご'],
  'さ': ['さ','し','す','せ','そ','ざ','じ','ず','ぜ','ぞ'],
  'た': ['た','ち','つ','て','と','だ','ぢ','づ','で','ど'],
  'な': ['な','に','ぬ','ね','の'],
  'は': ['は','ひ','ふ','へ','ほ','ば','び','ぶ','べ','ぼ','ぱ','ぴ','ぷ','ぺ','ぽ'],
  'ま': ['ま','み','む','め','も'],
  'や': ['や','ゆ','よ'],
  'ら': ['ら','り','る','れ','ろ'],
  'わ': ['わ','を','ん'],
  'A': [],
}

const CATEGORY_COLORS: Record<string, string> = {
  'ショット':   '#00c96b',
  '道具':       '#c9a227',
  'ルール':     '#e05555',
  'テーブル':   '#00b8d9',
  'テクニック': '#7b5cf0',
  '大会':       '#f97316',
  'ポジション': '#84cc16',
}

function TermCard({ term }: { term: GlossaryTerm }) {
  const [open, setOpen] = useState(false)
  const color = CATEGORY_COLORS[term.category] ?? 'var(--text-muted)'

  return (
    <div onClick={() => setOpen(o => !o)} className="card" style={{ padding: '13px 16px', cursor: 'pointer', borderColor: open ? `${color}30` : 'var(--border)', background: open ? `${color}05` : 'var(--bg-card)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{term.term}</p>
            {term.en && <p style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{term.en}</p>}
          </div>
          {!open && <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{term.definition.slice(0, 50)}…</p>}
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 4, background: `${color}15`, color, border: `1px solid ${color}25`, fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap' }}>{term.category}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }}>
            <path d="M6 9l6 6 6-6"/>
          </svg>
        </div>
      </div>
      {open && (
        <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border)' }}>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{term.definition}</p>
          {term.related && term.related.length > 0 && (
            <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>関連:</span>
              {term.related.map((r, i) => (
                <span key={i} style={{ fontSize: 11, padding: '2px 8px', borderRadius: 4, background: 'var(--bg-elevated)', color: 'var(--accent-green)', border: '1px solid rgba(0,201,107,0.2)' }}>{r}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default function GlossaryPage() {
  const [q, setQ]       = useState('')
  const [row, setRow]   = useState<string | null>(null)
  const [catFilter, setCatFilter] = useState<string | null>(null)

  const filtered = useMemo(() => {
    let terms = GLOSSARY
    if (q.trim()) {
      const lower = q.toLowerCase()
      terms = terms.filter(t =>
        t.term.includes(q) ||
        t.reading.includes(lower) ||
        t.definition.includes(q) ||
        (t.en?.toLowerCase().includes(lower))
      )
    }
    if (row) {
      const ranges = KANA_RANGES[row]
      if (ranges && ranges.length > 0) {
        terms = terms.filter(t => ranges.some(r => t.reading.startsWith(r)))
      } else if (row === 'A') {
        terms = terms.filter(t => /^[a-zA-Z0-9A-Ｚ]/.test(t.reading) || /^[A-Z]/.test(t.term))
      }
    }
    if (catFilter) {
      terms = terms.filter(t => t.category === catFilter)
    }
    return terms
  }, [q, row, catFilter])

  // Group filtered results by section
  const grouped = useMemo(() => {
    if (q.trim() || catFilter) return { '検索結果': filtered }
    const result: Record<string, GlossaryTerm[]> = {}
    for (const term of filtered) {
      const firstChar = term.reading[0]
      const section = KANA_ROWS.find(kr => {
        const ranges = KANA_RANGES[kr.key]
        if (ranges && ranges.length > 0) return ranges.some(r => firstChar.startsWith(r))
        if (kr.key === 'A') return /^[a-zA-Z]/.test(term.reading) || /^[A-Z0-9]/.test(term.term)
        return false
      })
      const key = section ? `${section.key}行` : '他'
      if (!result[key]) result[key] = []
      result[key].push(term)
    }
    return result
  }, [filtered, q, catFilter])

  const categories = Array.from(new Set(GLOSSARY.map(t => t.category)))

  return (
    <>
      <AppHeader title="用語集" backHref="/knowledge" showSearch={false} />
      <main className="main-content">

        {/* Search */}
        <div style={{ padding: '16px 16px 0' }}>
          <div style={{ position: 'relative' }}>
            <Search size={15} color="var(--text-muted)" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
            <input
              value={q} onChange={e => setQ(e.target.value)}
              placeholder="用語を検索（日本語・英語）…"
              style={{ width: '100%', padding: '11px 36px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, color: 'var(--text-primary)', fontSize: 14, fontFamily: 'var(--font-body)', outline: 'none' }}
            />
            {q && (
              <button onClick={() => setQ('')} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Kana row filter */}
        {!q && (
          <div style={{ padding: '12px 16px 0', overflowX: 'auto' }}>
            <div style={{ display: 'flex', gap: 6, minWidth: 'max-content' }}>
              <button onClick={() => setRow(null)} style={{ padding: '6px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: row === null ? 'var(--accent-green)' : 'var(--bg-card)', color: row === null ? '#040a06' : 'var(--text-secondary)', border: row === null ? 'none' : '1px solid var(--border)', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
                すべて
              </button>
              {KANA_ROWS.map(kr => (
                <button key={kr.key} onClick={() => setRow(row === kr.key ? null : kr.key)} style={{ padding: '6px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: row === kr.key ? 'var(--accent-green)' : 'var(--bg-card)', color: row === kr.key ? '#040a06' : 'var(--text-secondary)', border: row === kr.key ? 'none' : '1px solid var(--border)', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
                  {kr.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Category filter chips */}
        <div style={{ padding: '10px 16px 0', overflowX: 'auto' }}>
          <div style={{ display: 'flex', gap: 6, minWidth: 'max-content' }}>
            <button onClick={() => setCatFilter(null)} style={{ padding: '4px 10px', borderRadius: 20, fontSize: 11, background: catFilter === null ? 'rgba(0,201,107,0.15)' : 'var(--bg-elevated)', color: catFilter === null ? 'var(--accent-green)' : 'var(--text-muted)', border: catFilter === null ? '1px solid rgba(0,201,107,0.3)' : '1px solid var(--border)', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
              すべて
            </button>
            {categories.map(cat => {
              const color = CATEGORY_COLORS[cat] ?? 'var(--text-muted)'
              const active = catFilter === cat
              return (
                <button key={cat} onClick={() => setCatFilter(active ? null : cat)} style={{ padding: '4px 10px', borderRadius: 20, fontSize: 11, background: active ? `${color}18` : 'var(--bg-elevated)', color: active ? color : 'var(--text-muted)', border: active ? `1px solid ${color}30` : '1px solid var(--border)', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Result count */}
        <div style={{ padding: '10px 16px 0' }}>
          <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{filtered.length}件</p>
        </div>

        {/* Glossary list */}
        <div style={{ padding: '10px 16px 32px' }}>
          {Object.entries(grouped).map(([section, terms]) => (
            <div key={section} style={{ marginBottom: 24 }}>
              {!q.trim() && !catFilter && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <div style={{ height: 1, flex: 1, background: 'var(--border)' }} />
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', padding: '0 8px', fontFamily: 'var(--font-mono)' }}>{section}</span>
                  <div style={{ height: 1, flex: 1, background: 'var(--border)' }} />
                </div>
              )}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {terms.map(term => <TermCard key={term.term} term={term} />)}
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <p style={{ fontSize: 14 }}>「{q}」に一致する用語が見つかりません</p>
            </div>
          )}
        </div>
      </main>
      <BottomNav />
    </>
  )
}
