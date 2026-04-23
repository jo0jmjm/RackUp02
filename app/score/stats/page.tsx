'use client'
import { useState } from 'react'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import MatchStatsCard, { MatchStats, EMPTY_STATS } from '@/components/MatchStatsCard'
import { useToast } from '@/components/Toast'
import { Check, RotateCcw, Eye, Edit3 } from 'lucide-react'

const GAME_TYPES = ['9ボール', '8ボール', '10ボール', 'ストレートプール', 'ローテーション', '5-9']

type StatKey = keyof MatchStats

interface FieldDef {
  key:   StatKey
  label: string
  unit?: string
  hint:  string
}

const FIELDS: FieldDef[] = [
  { key: 'masWari',          label: 'マスワリ',          hint: 'ブレイクから取り切った回数' },
  { key: 'breakAndRun',      label: 'ブレイクランアウト', hint: 'ブレイク後一度もターンを渡さず勝った数' },
  { key: 'avgBallsOnBreak',  label: 'ブレイク平均入球数', hint: '全ラックのブレイクで入った球数の平均' },
  { key: 'breakAndWinRack',  label: 'ブレイクラック勝',  hint: 'ブレイクしてそのラックを取った数' },
  { key: 'breakAndLoseRack', label: 'ブレイクラック負',  hint: 'ブレイクしてそのラックを落とした数' },
  { key: 'ballsPotted',      label: '入球総数',           hint: '試合全体でポケットした球の合計数' },
  { key: 'missedPots',       label: 'ミスショット数',     hint: '狙って外した球の数' },
  { key: 'potSuccess',       label: '入球成功率',  unit: '%', hint: '入球数 ÷ (入球数+ミス) × 100' },
  { key: 'longPotSuccess',   label: 'ロングショット成功率', unit: '%', hint: '遠距離ショットの成功率' },
  { key: 'safetyPlayed',     label: 'セーフティ回数',    hint: 'セーフティを行った回数' },
  { key: 'safetyErrors',     label: 'セーフティミス',     hint: 'セーフティが失敗した回数' },
  { key: 'fouls',            label: 'ファウル数',          hint: 'ゲーム中のファウル回数' },
]

function StatInput({ field, value, onChange }: { field: FieldDef; value: number; onChange: (v: number) => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 1 }}>{field.label}</p>
        <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>{field.hint}</p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <button onClick={() => onChange(Math.max(0, value - 1))} style={{ width: 30, height: 30, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: 16, lineHeight: 1 }}>−</button>
        <div style={{ position: 'relative' }}>
          <input
            type="number" min={0} max={field.unit === '%' ? 100 : 999}
            value={value}
            onChange={e => onChange(Math.max(0, Number(e.target.value)))}
            style={{ width: 58, padding: '6px 4px', textAlign: 'center', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 9, color: 'var(--text-primary)', fontSize: 15, fontFamily: 'var(--font-mono)', fontWeight: 700, outline: 'none' }}
          />
          {field.unit && <span style={{ position: 'absolute', right: 4, top: '50%', transform: 'translateY(-50%)', fontSize: 10, color: 'var(--text-muted)', pointerEvents: 'none' }}>{field.unit}</span>}
        </div>
        <button onClick={() => onChange(Math.min(field.unit === '%' ? 100 : 999, value + 1))} style={{ width: 30, height: 30, borderRadius: 8, border: 'none', background: 'var(--accent-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#040a06', fontSize: 16, fontWeight: 700, lineHeight: 1 }}>+</button>
      </div>
    </div>
  )
}

export default function MatchStatsPage() {
  const { success } = useToast()
  const [gameType, setGameType] = useState('9ボール')
  const [player1, setPlayer1] = useState('あなた')
  const [player2, setPlayer2] = useState('')
  const [score1,  setScore1]  = useState(5)
  const [score2,  setScore2]  = useState(3)
  const [stats1,  setStats1]  = useState<MatchStats>({ ...EMPTY_STATS })
  const [stats2,  setStats2]  = useState<MatchStats>({ ...EMPTY_STATS })
  const [mode,    setMode]    = useState<'edit' | 'preview'>('edit')
  const [activePlayer, setActivePlayer] = useState<1 | 2>(1)

  const set1 = (key: StatKey, v: number) => setStats1(s => ({ ...s, [key]: v }))
  const set2 = (key: StatKey, v: number) => setStats2(s => ({ ...s, [key]: v }))

  const handleSave = () => {
    success('スタッツを保存しました', `${player1} vs ${player2 || '相手'} ${score1}–${score2}`)
  }

  return (
    <>
      <AppHeader title="試合スタッツ" backHref="/score" showSearch={false} showBell={false} />
      <main className="main-content">
        <div style={{ padding: '16px 16px 0' }}>

          {/* Mode toggle */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            {([['edit', <Edit3 size={14} key="e" />, '入力'], ['preview', <Eye size={14} key="p" />, 'プレビュー']] as const).map(([m, icon, label]) => (
              <button key={m} onClick={() => setMode(m as 'edit' | 'preview')} style={{
                flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                padding: '10px', borderRadius: 12, border: 'none', cursor: 'pointer',
                background: mode === m ? 'var(--accent-green)' : 'var(--bg-card)',
                color: mode === m ? '#040a06' : 'var(--text-secondary)',
                fontSize: 13, fontWeight: 600, fontFamily: 'var(--font-body)',
                borderLeft: mode !== m ? '1px solid var(--border)' : 'none',
                borderTop: mode !== m ? '1px solid var(--border)' : 'none',
                borderRight: mode !== m ? '1px solid var(--border)' : 'none',
                borderBottom: mode !== m ? '1px solid var(--border)' : 'none',
              }}>
                {icon} {label}
              </button>
            ))}
          </div>

          {/* EDIT MODE */}
          {mode === 'edit' && (
            <>
              {/* Game setup */}
              <div className="card" style={{ padding: '16px', marginBottom: 16 }}>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>試合情報</p>

                <div style={{ display: 'flex', gap: 8, marginBottom: 12, overflowX: 'auto' }}>
                  {GAME_TYPES.map(g => (
                    <button key={g} onClick={() => setGameType(g)} style={{
                      padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap',
                      background: gameType === g ? 'var(--accent-green)' : 'var(--bg-elevated)',
                      color: gameType === g ? '#040a06' : 'var(--text-secondary)',
                      border: gameType === g ? 'none' : '1px solid var(--border)',
                      cursor: 'pointer', fontFamily: 'var(--font-body)',
                    }}>{g}</button>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px 1fr', gap: 8, alignItems: 'end' }}>
                  <div>
                    <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>プレイヤー1</p>
                    <input value={player1} onChange={e => setPlayer1(e.target.value)} style={{ width: '100%', padding: '9px 11px', background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text-primary)', fontSize: 14, fontFamily: 'var(--font-body)', outline: 'none' }} />
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>スコア</p>
                    <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                      <input type="number" min={0} value={score1} onChange={e => setScore1(Number(e.target.value))} style={{ width: '100%', padding: '9px 4px', textAlign: 'center', background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--accent-green)', fontSize: 16, fontFamily: 'var(--font-mono)', fontWeight: 800, outline: 'none' }} />
                      <span style={{ color: 'var(--text-muted)', fontWeight: 700, fontSize: 14 }}>–</span>
                      <input type="number" min={0} value={score2} onChange={e => setScore2(Number(e.target.value))} style={{ width: '100%', padding: '9px 4px', textAlign: 'center', background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 10, color: '#e05555', fontSize: 16, fontFamily: 'var(--font-mono)', fontWeight: 800, outline: 'none' }} />
                    </div>
                  </div>
                  <div>
                    <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>プレイヤー2</p>
                    <input value={player2} onChange={e => setPlayer2(e.target.value)} placeholder="相手の名前" style={{ width: '100%', padding: '9px 11px', background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text-primary)', fontSize: 14, fontFamily: 'var(--font-body)', outline: 'none' }} />
                  </div>
                </div>
              </div>

              {/* Player selector */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                {[1, 2].map(n => (
                  <button key={n} onClick={() => setActivePlayer(n as 1 | 2)} style={{
                    flex: 1, padding: '10px', borderRadius: 12, cursor: 'pointer',
                    background: activePlayer === n ? (n === 1 ? 'rgba(0,201,107,0.15)' : 'rgba(224,85,85,0.15)') : 'var(--bg-card)',
                    color: activePlayer === n ? (n === 1 ? 'var(--accent-green)' : '#e05555') : 'var(--text-secondary)',
                    fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-body)',
                    border: `1px solid ${activePlayer === n ? (n === 1 ? 'rgba(0,201,107,0.3)' : 'rgba(224,85,85,0.3)') : 'var(--border)'}`,
                  }}>
                    {n === 1 ? (player1 || 'P1') : (player2 || 'P2')} のスタッツ
                  </button>
                ))}
              </div>

              {/* Stats inputs */}
              <div className="card" style={{ padding: '8px 16px' }}>
                {FIELDS.map(f => (
                  <StatInput
                    key={f.key}
                    field={f}
                    value={activePlayer === 1 ? stats1[f.key] : stats2[f.key]}
                    onChange={v => activePlayer === 1 ? set1(f.key, v) : set2(f.key, v)}
                  />
                ))}
              </div>

              {/* Reset */}
              <button
                onClick={() => { setStats1({ ...EMPTY_STATS }); setStats2({ ...EMPTY_STATS }) }}
                style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', margin: '12px auto 0', fontFamily: 'var(--font-body)' }}
              >
                <RotateCcw size={13} /> スタッツをリセット
              </button>
            </>
          )}

          {/* PREVIEW MODE */}
          {mode === 'preview' && (
            <MatchStatsCard
              player1={player1 || 'P1'}
              player2={player2 || 'P2'}
              score1={score1}
              score2={score2}
              stats1={stats1}
              stats2={stats2}
              gameType={gameType}
              color1="var(--accent-green)"
              color2="#e05555"
            />
          )}

          {/* Save */}
          <div style={{ padding: '16px 0 32px', display: 'flex', gap: 10 }}>
            <button onClick={() => setMode(mode === 'edit' ? 'preview' : 'edit')} className="btn-outline" style={{ flex: 1, justifyContent: 'center' }}>
              {mode === 'edit' ? <><Eye size={14} /> プレビュー</> : <><Edit3 size={14} /> 編集</>}
            </button>
            <button onClick={handleSave} className="btn-primary" style={{ flex: 2, justifyContent: 'center' }}>
              <Check size={15} strokeWidth={2.5} /> 保存する
            </button>
          </div>
        </div>
      </main>
      <BottomNav />
    </>
  )
}
