'use client'
import { useState } from 'react'
import Link from 'next/link'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import { useToast } from '@/components/Toast'
import { Check, RotateCcw, Minus, Plus, History, Info, BarChart2 } from 'lucide-react'

/* ─── Game config ─────────────────────────────── */
type GameId =
  | '9ball' | '8ball' | '10ball' | 'straight'
  | 'rotation' | '14-1' | '1pocket' | 'banknine'
  | 'japan' | '59'

interface GameConfig {
  label:   string
  short:   string
  color:   string
  mode:    'race' | 'points' | 'japan59'
  target:  number
  desc:    string
}

const GAMES: Record<GameId, GameConfig> = {
  '9ball':    { label: '9ボール',           short: '9B',  color: '#00c96b', mode: 'race',    target: 5,  desc: '先取ラック数制 — 9番を入れれば勝ち' },
  '8ball':    { label: '8ボール',           short: '8B',  color: '#c9a227', mode: 'race',    target: 8,  desc: '自分のグループを全部入れてから8番を落とす' },
  '10ball':   { label: '10ボール',          short: '10B', color: '#7b5cf0', mode: 'race',    target: 7,  desc: '10番ボールを合法的にポケットすれば勝ち' },
  'straight': { label: 'ストレートプール',  short: 'SP',  color: '#00b8d9', mode: 'race',    target: 50, desc: '規定点数 (ポケットした的球数) を先に取る' },
  'rotation': { label: 'ローテーション',   short: 'ROT', color: '#e05555', mode: 'points',  target: 61, desc: '的球の番号が点数。先に61点取った方が勝ち' },
  '14-1':     { label: '14-1コンティニュード', short: '14', color: '#f97316', mode: 'race', target: 100, desc: '14球を入れながら残り1球をブレイク用に残す' },
  '1pocket':  { label: 'ワンポケット',      short: '1P',  color: '#84cc16', mode: 'race',   target: 8,  desc: '自分専用ポケットに8球先に入れた方が勝ち' },
  'banknine': { label: 'バンクプール',      short: 'BNK', color: '#f59e0b', mode: 'race',   target: 5,  desc: 'クッション経由でのみ的球をポケットできる' },
  'japan':    { label: 'ジャパン (3579)',   short: 'JPN', color: '#ec4899', mode: 'japan59', target: 10, desc: '3・5・7・9番が点球。コーナー1/2点、サイド2/4点' },
  '59':       { label: '5-9 (ゴーキュー)', short: '5-9', color: '#a855f7', mode: 'japan59', target: 10, desc: '5・9番が点球。コーナー1/2点、サイド2/4点' },
}

const GAME_ORDER: GameId[] = [
  '9ball', '8ball', '10ball', 'straight',
  'rotation', '14-1', '1pocket', 'banknine',
  'japan', '59',
]

/* ─── 5-9 / Japan scoring ──────────────────────── */
// Scoring balls and their points
function getScoringBalls(gameId: GameId) {
  if (gameId === 'japan') return [3, 5, 7, 9]
  if (gameId === '59')    return [5, 9]
  return []
}
function getBallPoints(ball: number, pocket: 'corner' | 'side', gameId: GameId) {
  // 9 (or 5-9's 9): corner=2, side=4
  // others (3,5,7 or just 5 in 59): corner=1, side=2
  if (ball === 9) return pocket === 'corner' ? 2 : 4
  return pocket === 'corner' ? 1 : 2
}

type Japan59Entry = { rack: number; player: number; ball: number; pocket: 'corner' | 'side'; points: number }

/* ─── Japan/59 UI ─────────────────────────────── */
function Japan59Mode({
  gameId, players, racks, onSave,
}: {
  gameId: GameId
  players: string[]
  racks: number
  onSave: (entries: Japan59Entry[]) => void
}) {
  const cfg = GAMES[gameId]
  const scoringBalls = getScoringBalls(gameId)
  const [currentRack, setCurrentRack]   = useState(1)
  const [entries, setEntries]           = useState<Japan59Entry[]>([])
  const [pendingBall, setPendingBall]   = useState<number | null>(null)
  const [pendingPlayer, setPendingPlayer] = useState<number>(0)

  // Running totals per player
  const totals = players.map((_, pi) =>
    entries.filter(e => e.player === pi).reduce((s, e) => s + e.points, 0)
  )

  // Points in current rack per player
  const rackTotals = players.map((_, pi) =>
    entries.filter(e => e.rack === currentRack && e.player === pi).reduce((s, e) => s + e.points, 0)
  )

  const addEntry = (ball: number, pocket: 'corner' | 'side') => {
    const pts = getBallPoints(ball, pocket, gameId)
    const earned = pts * (players.length - 1)
    const e: Japan59Entry = { rack: currentRack, player: pendingPlayer, ball, pocket, points: earned }
    setEntries(prev => [...prev, e])
    setPendingBall(null)
  }

  const nextRack = () => {
    if (currentRack < racks) setCurrentRack(r => r + 1)
  }

  const removeLastEntry = () => setEntries(prev => prev.slice(0, -1))

  return (
    <div style={{ padding: '0 16px 16px' }}>
      {/* Header: rack progress */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
          ラック <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: cfg.color, fontSize: 16 }}>{currentRack}</span> / {racks}
        </span>
        <div style={{ display: 'flex', gap: 6 }}>
          <button onClick={removeLastEntry} className="btn-outline" style={{ padding: '6px 12px', fontSize: 12 }}>← 取消</button>
          {currentRack < racks
            ? <button onClick={nextRack} className="btn-primary" style={{ padding: '6px 14px', fontSize: 12, background: cfg.color }}>次のラック →</button>
            : <button onClick={() => onSave(entries)} className="btn-primary" style={{ padding: '6px 14px', fontSize: 12 }}><Check size={13} /> 保存</button>
          }
        </div>
      </div>

      {/* Rack bar */}
      <div style={{ display: 'flex', gap: 3, marginBottom: 16 }}>
        {Array.from({ length: racks }).map((_, i) => (
          <div key={i} style={{
            flex: 1, height: 5, borderRadius: 3,
            background: i < currentRack - 1 ? cfg.color : i === currentRack - 1 ? `${cfg.color}88` : 'var(--bg-elevated)',
          }} />
        ))}
      </div>

      {/* Score totals */}
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${players.length}, 1fr)`, gap: 8, marginBottom: 16 }}>
        {players.map((name, pi) => (
          <div key={pi} className="card" style={{
            padding: '12px 10px', textAlign: 'center',
            borderColor: pendingPlayer === pi ? cfg.color : 'var(--border)',
            background: pendingPlayer === pi ? `${cfg.color}08` : 'var(--bg-card)',
            cursor: 'pointer',
          }} onClick={() => setPendingPlayer(pi)}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
              {pendingPlayer === pi && <span style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.color, display: 'inline-block' }} />}
              {name || `P${pi + 1}`}
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: pendingPlayer === pi ? cfg.color : 'var(--text-primary)', lineHeight: 1 }}>{totals[pi]}</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>
              このラック +{rackTotals[pi]}
            </div>
          </div>
        ))}
      </div>

      {/* Active player indicator */}
      <div style={{ padding: '10px 14px', background: `${cfg.color}12`, borderRadius: 12, border: `1px solid ${cfg.color}30`, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 13, color: cfg.color, fontWeight: 600 }}>
          記録中: {players[pendingPlayer] || `プレイヤー${pendingPlayer + 1}`}
        </span>
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>← タップで変更</span>
      </div>

      {/* Ball + pocket selector */}
      {pendingBall === null ? (
        <div>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            入った点球を選択
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            {scoringBalls.map(ball => (
              <button key={ball} onClick={() => setPendingBall(ball)} style={{
                flex: 1, aspectRatio: '1', borderRadius: '50%', border: 'none', cursor: 'pointer',
                background: ball === 9 ? 'linear-gradient(135deg,#c9a227,#a07010)'
                  : ball === 5 ? 'linear-gradient(135deg,#e05555,#c03030)'
                  : ball === 7 ? 'linear-gradient(135deg,#7b2fbf,#5a1fa0)'
                  : 'linear-gradient(135deg,#e08040,#c06020)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 800, color: '#fff',
                boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                transition: 'transform 0.1s',
              }}>
                {ball}
              </button>
            ))}
          </div>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 12, textAlign: 'center' }}>
            入っていない場合はそのまま「次のラック」へ
          </p>
        </div>
      ) : (
        <div>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            {pendingBall}番 — どのポケットに入りましたか？
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <button onClick={() => addEntry(pendingBall, 'corner')} style={{
              padding: '20px', borderRadius: 14, border: `1px solid ${cfg.color}40`,
              background: `${cfg.color}10`, cursor: 'pointer', textAlign: 'center',
            }}>
              <div style={{ fontSize: 28, marginBottom: 6 }}>⬡</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: cfg.color }}>コーナー</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 20, color: 'var(--text-primary)', marginTop: 4 }}>
                +{getBallPoints(pendingBall, 'corner', gameId) * (players.length - 1)}pt
              </div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>
                ({getBallPoints(pendingBall, 'corner', gameId)}pt × {players.length - 1}人)
              </div>
            </button>
            <button onClick={() => addEntry(pendingBall, 'side')} style={{
              padding: '20px', borderRadius: 14, border: `1px solid ${cfg.color}40`,
              background: `${cfg.color}10`, cursor: 'pointer', textAlign: 'center',
            }}>
              <div style={{ fontSize: 28, marginBottom: 6 }}>⬡</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: cfg.color }}>サイド</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 20, color: 'var(--text-primary)', marginTop: 4 }}>
                +{getBallPoints(pendingBall, 'side', gameId) * (players.length - 1)}pt
              </div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>
                ({getBallPoints(pendingBall, 'side', gameId)}pt × {players.length - 1}人)
              </div>
            </button>
          </div>
          <button onClick={() => setPendingBall(null)} className="btn-outline" style={{ width: '100%', marginTop: 10, justifyContent: 'center' }}>
            ← 戻る
          </button>
        </div>
      )}

      {/* History for this game */}
      {entries.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>記録</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxHeight: 160, overflowY: 'auto' }}>
            {[...entries].reverse().map((e, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', background: 'var(--bg-elevated)', borderRadius: 8, fontSize: 12 }}>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', fontSize: 10 }}>R{e.rack}</span>
                <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{players[e.player] || `P${e.player + 1}`}</span>
                <span style={{ color: 'var(--text-muted)' }}>{e.ball}番 {e.pocket === 'corner' ? 'コーナー' : 'サイド'}</span>
                <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', color: cfg.color, fontWeight: 700 }}>+{e.points}pt</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/* ─── Standard race/points score mode ─────────── */
function StandardMode({
  gameId, opponent, onSave,
}: {
  gameId: GameId
  opponent: string
  onSave: (my: number, opp: number) => void
}) {
  const cfg = GAMES[gameId]
  const [myScore,     setMyScore]     = useState(0)
  const [oppScore,    setOppScore]    = useState(0)
  const [customTarget, setCustomTarget] = useState(cfg.target)
  const [editingTarget, setEditingTarget] = useState(false)
  const [inputVal, setInputVal]       = useState(String(cfg.target))

  // Reset when game type changes
  const target   = customTarget
  const isPoints = cfg.mode === 'points'
  const myWon  = isPoints ? myScore > oppScore : myScore  >= target
  const oppWon = isPoints ? oppScore > myScore : oppScore >= target

  const QUICK_TARGETS: Record<string, number[]> = {
    '9ball':    [3, 5, 7, 9, 11],
    '8ball':    [3, 5, 7, 9, 11],
    '10ball':   [5, 7, 9, 11, 13],
    'straight': [25, 50, 75, 100, 125],
    'rotation': [31, 41, 61, 91],
    '14-1':     [50, 75, 100, 125, 150],
    '1pocket':  [5, 6, 7, 8, 10],
    'banknine': [3, 5, 7, 9, 11],
  }
  const quickOptions = QUICK_TARGETS[gameId] ?? [3, 5, 7, 9, 11]

  const commitTarget = (val: string) => {
    const n = parseInt(val, 10)
    if (!isNaN(n) && n >= 1 && n <= 999) setCustomTarget(n)
    else setInputVal(String(customTarget))
    setEditingTarget(false)
  }

  return (
    <>
      {/* Score board */}
      <div style={{ padding: '0 16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px 1fr', gap: 8, alignItems: 'center' }}>

          {/* My score */}
          <div className="card" style={{ padding: '18px 14px', textAlign: 'center', borderColor: myWon ? cfg.color : 'var(--border)', background: myWon ? `${cfg.color}0a` : 'var(--bg-card)', transition: 'all 0.2s' }}>
            <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>あなた</p>
            <div className="score-num" style={{ fontSize: 68, color: myWon ? cfg.color : 'var(--text-primary)', transition: 'color 0.2s', textShadow: myWon ? `0 0 30px ${cfg.color}60` : 'none' }}>
              {myScore}
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 12 }}>
              <button onClick={() => setMyScore(s => Math.max(0, s - 1))} style={{ width: 42, height: 42, borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-secondary)' }}><Minus size={17} /></button>
              <button onClick={() => setMyScore(s => s + 1)} style={{ width: 42, height: 42, borderRadius: 12, border: 'none', background: cfg.color, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#040a06', boxShadow: `0 0 12px ${cfg.color}60` }}><Plus size={17} strokeWidth={2.5} /></button>
            </div>
          </div>

          {/* VS + editable target */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: 6 }}>VS</div>
            {editingTarget ? (
              <input
                autoFocus
                type="number"
                min={1}
                max={999}
                value={inputVal}
                onChange={e => setInputVal(e.target.value)}
                onBlur={() => commitTarget(inputVal)}
                onKeyDown={e => { if (e.key === 'Enter') commitTarget(inputVal); if (e.key === 'Escape') { setInputVal(String(customTarget)); setEditingTarget(false) } }}
                style={{
                  width: 64, padding: '6px 4px', textAlign: 'center',
                  background: 'var(--bg-card)', border: `1px solid ${cfg.color}`,
                  borderRadius: 10, color: cfg.color,
                  fontSize: 16, fontFamily: 'var(--font-mono)', fontWeight: 800,
                  outline: 'none', boxShadow: `0 0 8px ${cfg.color}40`,
                }}
              />
            ) : (
              <button
                onClick={() => { setInputVal(String(customTarget)); setEditingTarget(true) }}
                title="タップして変更"
                style={{
                  background: `${cfg.color}14`,
                  border: `1px solid ${cfg.color}35`,
                  borderRadius: 10, cursor: 'pointer',
                  padding: '5px 10px',
                  fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700,
                  color: cfg.color, lineHeight: 1.2,
                  transition: 'background 0.15s',
                }}
              >
                {isPoints ? `${target}pt` : `先 ${target}`}
                <div style={{ fontSize: 8, color: `${cfg.color}99`, marginTop: 1 }}>タップで変更</div>
              </button>
            )}
          </div>

          {/* Opp score */}
          <div className="card" style={{ padding: '18px 14px', textAlign: 'center', borderColor: oppWon ? '#e05555' : 'var(--border)', background: oppWon ? 'rgba(224,85,85,0.06)' : 'var(--bg-card)', transition: 'all 0.2s' }}>
            <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {opponent || '相手'}
            </p>
            <div className="score-num" style={{ fontSize: 68, color: oppWon ? '#e05555' : 'var(--text-primary)', transition: 'color 0.2s', textShadow: oppWon ? '0 0 30px rgba(224,85,85,0.5)' : 'none' }}>
              {oppScore}
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 12 }}>
              <button onClick={() => setOppScore(s => Math.max(0, s - 1))} style={{ width: 42, height: 42, borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-secondary)' }}><Minus size={17} /></button>
              <button onClick={() => setOppScore(s => s + 1)} style={{ width: 42, height: 42, borderRadius: 12, border: 'none', background: '#e05555', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}><Plus size={17} strokeWidth={2.5} /></button>
            </div>
          </div>
        </div>

        {/* Quick target presets */}
        {!isPoints && !editingTarget && (
          <div style={{ display: 'flex', gap: 5, justifyContent: 'center', marginTop: 10 }}>
            {quickOptions.map(n => (
              <button key={n} onClick={() => { setCustomTarget(n); setInputVal(String(n)) }} style={{
                padding: '4px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600,
                fontFamily: 'var(--font-mono)', cursor: 'pointer',
                background: customTarget === n ? cfg.color : 'var(--bg-elevated)',
                color: customTarget === n ? '#040a06' : 'var(--text-muted)',
                border: customTarget === n ? 'none' : '1px solid var(--border)',
                transition: 'all 0.12s',
              }}>先{n}</button>
            ))}
          </div>
        )}

        {/* Progress pips (for race mode only) */}
        {!isPoints && (
          <div style={{ marginTop: 10 }}>
            <div style={{ display: 'flex', gap: 2 }}>
              {Array.from({ length: Math.min(target, 50) }).map((_, i) => (
                <div key={i} style={{ flex: 1, height: 5, borderRadius: 3, background: i < myScore ? cfg.color : i < oppScore ? '#e05555' : 'var(--bg-elevated)', transition: 'background 0.15s' }} />
              ))}
              {target > 50 && <div style={{ width: 8, height: 5, borderRadius: 2, background: 'var(--text-muted)', opacity: 0.4 }} title={`先${target}のため省略`} />}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
              <span style={{ fontSize: 10, color: cfg.color, fontFamily: 'var(--font-mono)' }}>{myScore}/{target}</span>
              <span style={{ fontSize: 10, color: '#e05555', fontFamily: 'var(--font-mono)' }}>{oppScore}/{target}</span>
            </div>
          </div>
        )}

        {/* Win banner */}
        {(myWon || oppWon) && (
          <div style={{ marginTop: 14, padding: '16px', borderRadius: 14, textAlign: 'center', border: `1px solid ${myWon ? cfg.color : '#e05555'}40`, background: myWon ? `${cfg.color}08` : 'rgba(224,85,85,0.08)' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, letterSpacing: '0.1em', color: myWon ? cfg.color : '#e05555', textShadow: `0 0 30px ${myWon ? cfg.color : '#e05555'}60` }}>
              {myWon ? '🏆 WIN!' : '💀 LOSE'}
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div style={{ padding: '14px 16px 0', display: 'flex', gap: 10 }}>
        <button onClick={() => { setMyScore(0); setOppScore(0) }} className="btn-outline" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <RotateCcw size={14} /> リセット
        </button>
        <button onClick={() => onSave(myScore, oppScore)} className="btn-primary" style={{ flex: 2, justifyContent: 'center', background: cfg.color }}>
          <Check size={15} strokeWidth={2.5} /> 結果を保存
        </button>
      </div>
    </>
  )
}

/* ─── Main page ─────────────────────────────────── */
export default function ScorePage() {
  const { success, error } = useToast()
  const [gameId, setGameId]     = useState<GameId>('9ball')
  const [opponent, setOpponent] = useState('')
  const [numPlayers, setNumPlayers] = useState(2)
  const [playerNames, setPlayerNames] = useState(['あなた', '相手'])
  const [racksTarget, setRacksTarget] = useState(10)
  const [saving, setSaving]     = useState(false)

  const cfg = GAMES[gameId]
  const isJapan59 = cfg.mode === 'japan59'

  const handleSave = async (my: number, opp: number) => {
    if (!opponent.trim() && !isJapan59) { error('相手の名前を入力してください'); return }
    setSaving(true)
    await new Promise(r => setTimeout(r, 700))
    setSaving(false)
    success('結果を保存しました！', `vs ${opponent} — ${my}–${opp}`)
  }

  const handleJapanSave = async (entries: Japan59Entry[]) => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 700))
    setSaving(false)
    success('ゲームを記録しました！', `${racksTarget}ラック終了`)
  }

  return (
    <>
      <AppHeader title="スコア入力" showSearch={false} showBell={false} />
      <main className="main-content">

        {/* Game selector grid */}
        <div style={{ padding: '16px 16px 0' }}>
          <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.1em' }}>ゲーム種目</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
            {GAME_ORDER.map(id => {
              const g = GAMES[id]
              const active = gameId === id
              return (
                <button key={id} onClick={() => setGameId(id)} style={{
                  padding: '8px 4px', borderRadius: 10, fontSize: 11, fontWeight: 700,
                  background: active ? g.color : 'var(--bg-card)',
                  color: active ? '#040a06' : 'var(--text-secondary)',
                  border: active ? 'none' : '1px solid var(--border)',
                  cursor: 'pointer', fontFamily: 'var(--font-body)',
                  boxShadow: active ? `0 0 10px ${g.color}50` : 'none',
                  transition: 'all 0.15s',
                  lineHeight: 1.2, textAlign: 'center',
                }}>
                  <div style={{ fontSize: 13, fontFamily: 'var(--font-mono)' }}>{g.short}</div>
                  <div style={{ fontSize: 9, marginTop: 2, opacity: 0.8 }}>{g.label.split(' ')[0]}</div>
                </button>
              )
            })}
          </div>

          {/* Game description */}
          <div style={{ marginTop: 10, padding: '8px 12px', background: `${cfg.color}0e`, borderRadius: 10, border: `1px solid ${cfg.color}25`, display: 'flex', gap: 6, alignItems: 'flex-start' }}>
            <Info size={13} color={cfg.color} style={{ flexShrink: 0, marginTop: 1 }} />
            <p style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{cfg.desc}</p>
          </div>
        </div>

        {/* Japan/59 extra settings */}
        {isJapan59 && (
          <div style={{ padding: '14px 16px 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div>
                <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.08em' }}>プレイヤー数</p>
                <div style={{ display: 'flex', gap: 6 }}>
                  {[2, 3, 4].map(n => (
                    <button key={n} onClick={() => {
                      setNumPlayers(n)
                      setPlayerNames(prev => {
                        const next = [...prev]
                        while (next.length < n) next.push(`P${next.length + 1}`)
                        return next.slice(0, n)
                      })
                    }} style={{
                      flex: 1, padding: '8px 4px', borderRadius: 9, fontSize: 14, fontWeight: 700,
                      background: numPlayers === n ? cfg.color : 'var(--bg-card)',
                      color: numPlayers === n ? '#040a06' : 'var(--text-secondary)',
                      border: numPlayers === n ? 'none' : '1px solid var(--border)',
                      cursor: 'pointer', fontFamily: 'var(--font-body)',
                    }}>{n}人</button>
                  ))}
                </div>
              </div>
              <div>
                <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.08em' }}>ラック数</p>
                <div style={{ display: 'flex', gap: 6 }}>
                  {[5, 10, 20, 30].map(n => (
                    <button key={n} onClick={() => setRacksTarget(n)} style={{
                      flex: 1, padding: '8px 4px', borderRadius: 9, fontSize: 12, fontWeight: 700,
                      background: racksTarget === n ? cfg.color : 'var(--bg-card)',
                      color: racksTarget === n ? '#040a06' : 'var(--text-secondary)',
                      border: racksTarget === n ? 'none' : '1px solid var(--border)',
                      cursor: 'pointer', fontFamily: 'var(--font-body)',
                    }}>{n}</button>
                  ))}
                </div>
              </div>
            </div>
            {/* Player names */}
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${numPlayers}, 1fr)`, gap: 8, marginTop: 10 }}>
              {playerNames.slice(0, numPlayers).map((name, i) => (
                <div key={i}>
                  <p style={{ fontSize: 9, color: 'var(--text-muted)', marginBottom: 4 }}>P{i + 1}</p>
                  <input
                    value={name}
                    onChange={e => {
                      const n = [...playerNames]
                      n[i] = e.target.value
                      setPlayerNames(n)
                    }}
                    style={{ width: '100%', padding: '8px 10px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text-primary)', fontSize: 13, fontFamily: 'var(--font-body)', outline: 'none' }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Opponent input (standard mode only) */}
        {!isJapan59 && (
          <div style={{ padding: '14px 16px 0' }}>
            <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.1em' }}>対戦相手</p>
            <input type="text" value={opponent} onChange={e => setOpponent(e.target.value)}
              placeholder="相手の名前を入力…"
              style={{ width: '100%', padding: '11px 14px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, color: 'var(--text-primary)', fontSize: 15, fontFamily: 'var(--font-body)', outline: 'none' }}
            />
          </div>
        )}

        {/* Score area */}
        <div style={{ marginTop: 16 }}>
          {isJapan59
            ? <Japan59Mode gameId={gameId} players={playerNames.slice(0, numPlayers)} racks={racksTarget} onSave={handleJapanSave} />
            : <StandardMode gameId={gameId} opponent={opponent} onSave={handleSave} />
          }
        </div>

        {/* History / Stats links */}
        <div style={{ padding: '16px 16px 32px', display: 'flex', justifyContent: 'center', gap: 24 }}>
          <Link href="/score/history" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--accent-green)', textDecoration: 'none' }}>
            <History size={15} /> 対戦履歴
          </Link>
          <Link href="/score/stats" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--accent-gold)', textDecoration: 'none' }}>
            <BarChart2 size={15} /> 試合スタッツ記録
          </Link>
        </div>

      </main>
      <BottomNav />
    </>
  )
}
