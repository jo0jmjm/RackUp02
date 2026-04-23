'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import { useToast } from '@/components/Toast'
import { Camera, Check, ChevronDown } from 'lucide-react'

const GAME_OPTIONS = ['9ボール', '8ボール', '10ボール', 'ストレートプール', 'ローテーション', '5-9', 'ジャパン', 'ワンポケット']
const LEVEL_OPTIONS = ['初心者', '初級者', '中級者', '上級者', 'プロ']
const AVATAR_OPTIONS = ['🎱', '🏆', '⭐', '🎯', '💎', '🔥', '⚡', '🌟', '👑', '🎪']

const STORAGE_KEY = 'ruckup_profile'

function getProfile() {
  if (typeof window === 'undefined') return defaultProfile
  try {
    const s = localStorage.getItem(STORAGE_KEY)
    return s ? JSON.parse(s) : defaultProfile
  } catch { return defaultProfile }
}

const defaultProfile = {
  name: '山田 一郎',
  handle: 'yamada_ichiro',
  bio: '高崎在住のビリヤードプレイヤー。9ボールメイン。',
  location: '群馬県',
  games: ['9ボール'],
  level: '上級者',
  avatar: 'Y',
}

export default function ProfileEditPage() {
  const router = useRouter()
  const { success, error } = useToast()
  const [form, setForm]   = useState(defaultProfile)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setForm(getProfile())
  }, [])

  const set = (k: string, v: any) => setForm(prev => ({ ...prev, [k]: v }))
  const toggleGame = (g: string) => set('games', form.games.includes(g) ? form.games.filter((x: string) => x !== g) : [...form.games, g])

  const handleSave = async () => {
    if (!form.name.trim()) { error('名前を入力してください'); return }
    if (!form.handle.trim()) { error('ユーザーIDを入力してください'); return }
    setSaving(true)
    await new Promise(r => setTimeout(r, 700))
    localStorage.setItem(STORAGE_KEY, JSON.stringify(form))
    // Dispatch event so Sidebar and Profile page can react
    window.dispatchEvent(new CustomEvent('profileUpdated', { detail: form }))
    setSaving(false)
    success('プロフィールを更新しました', form.name)
    router.push('/profile')
  }

  return (
    <>
      <AppHeader title="プロフィール編集" backHref="/profile" showSearch={false} showBell={false} />
      <main className="main-content">
        <div style={{ padding: '20px 16px 100px' }}>

          {/* Avatar selector */}
          <div style={{ marginBottom: 24 }}>
            <p className="form-label">アバター</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {AVATAR_OPTIONS.map(av => (
                <button key={av} onClick={() => set('avatar', av)} style={{
                  width: 48, height: 48, borderRadius: '50%', border: form.avatar === av ? '2px solid var(--accent-green)' : '1px solid var(--border)',
                  background: form.avatar === av ? 'rgba(0,201,107,0.15)' : 'var(--bg-elevated)',
                  fontSize: 22, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: form.avatar === av ? '0 0 10px rgba(0,201,107,0.3)' : 'none',
                  transition: 'all 0.15s',
                }}>{av}</button>
              ))}
              {/* Text initial option */}
              {[form.name[0] || 'Y'].map(av => (
                <div key="initial" className="avatar" style={{ width: 48, height: 48, fontSize: 18, fontWeight: 800, background: 'linear-gradient(135deg,var(--accent-muted),var(--accent-green))', color: '#040a06', cursor: 'pointer', border: '1px solid rgba(0,201,107,0.3)', flexShrink: 0 }} onClick={() => set('avatar', form.name[0] || 'Y')}>{form.name[0] || 'Y'}</div>
              ))}
            </div>
          </div>

          {/* Name */}
          <div className="form-group">
            <label className="form-label">表示名 <span style={{ color: '#e05555' }}>*</span></label>
            <input className="form-input" value={form.name} onChange={e => set('name', e.target.value)} placeholder="例: 山田 一郎" />
          </div>

          {/* Handle */}
          <div className="form-group">
            <label className="form-label">ユーザーID <span style={{ color: '#e05555' }}>*</span></label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontSize: 14 }}>@</span>
              <input className="form-input" style={{ paddingLeft: 26 }} value={form.handle} onChange={e => set('handle', e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))} placeholder="yamada_ichiro" />
            </div>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>英数字・アンダースコアのみ</p>
          </div>

          {/* Location */}
          <div className="form-group">
            <label className="form-label">活動エリア</label>
            <input className="form-input" value={form.location} onChange={e => set('location', e.target.value)} placeholder="例: 東京都・群馬県" />
          </div>

          {/* Level */}
          <div className="form-group">
            <label className="form-label">レベル</label>
            <div style={{ position: 'relative' }}>
              <select className="form-input" value={form.level} onChange={e => set('level', e.target.value)} style={{ appearance: 'none' }}>
                {LEVEL_OPTIONS.map(l => <option key={l}>{l}</option>)}
              </select>
              <ChevronDown size={14} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-muted)' }} />
            </div>
          </div>

          {/* Games */}
          <div className="form-group">
            <label className="form-label">得意ゲーム</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {GAME_OPTIONS.map(g => (
                <button key={g} type="button" onClick={() => toggleGame(g)} style={{
                  padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                  background: form.games.includes(g) ? 'rgba(0,201,107,0.15)' : 'var(--bg-elevated)',
                  color: form.games.includes(g) ? 'var(--accent-green)' : 'var(--text-secondary)',
                  border: form.games.includes(g) ? '1px solid rgba(0,201,107,0.35)' : '1px solid var(--border)',
                  fontFamily: 'var(--font-body)', transition: 'all 0.12s',
                }}>{g}</button>
              ))}
            </div>
          </div>

          {/* Bio */}
          <div className="form-group">
            <label className="form-label">自己紹介</label>
            <textarea className="form-input" rows={4} value={form.bio} onChange={e => set('bio', e.target.value)} placeholder="プレースタイルや経歴など" />
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4, textAlign: 'right' }}>{form.bio.length} 文字</p>
          </div>

        </div>
      </main>

      {/* Save bar */}
      <div style={{ position: 'fixed', bottom: 'var(--nav-height)', left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430, padding: '12px 16px', background: 'var(--bg-surface)', borderTop: '1px solid var(--border)', zIndex: 80, display: 'flex', gap: 10 }}>
        <button onClick={() => router.back()} className="btn-outline" style={{ flex: 1, justifyContent: 'center' }}>キャンセル</button>
        <button onClick={handleSave} disabled={saving} className="btn-primary" style={{ flex: 2, justifyContent: 'center', fontSize: 15 }}>
          {saving ? '保存中…' : <><Check size={15} strokeWidth={2.5} /> 保存する</>}
        </button>
      </div>
      <BottomNav />
    </>
  )
}
