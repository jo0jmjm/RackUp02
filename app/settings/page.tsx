'use client'
import { useState } from 'react'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import Link from 'next/link'
import { useToast } from '@/components/Toast'
import {
  User, Bell, Shield, Moon, Globe, HelpCircle, LogOut,
  ChevronRight, Check, Smartphone, Volume2, Trophy, MessageCircle,
  Eye, EyeOff, Lock, Camera, Trash2, Download, AlertTriangle,
  Wifi, RefreshCw, Star, Hash, MapPin, Edit3,
} from 'lucide-react'

/* ─── Toggle switch ──────────────────────────── */
function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button onClick={onToggle} style={{
      width: 46, height: 26, borderRadius: 13, border: 'none', cursor: 'pointer',
      background: on ? 'var(--accent-green)' : 'var(--bg-elevated)',
      position: 'relative', transition: 'background 0.2s',
      flexShrink: 0, boxShadow: on ? '0 0 8px rgba(0,201,107,0.3)' : 'none',
    }}>
      <span style={{
        position: 'absolute', top: 3, left: on ? 23 : 3,
        width: 20, height: 20, borderRadius: '50%',
        background: on ? '#040a06' : 'var(--text-muted)',
        transition: 'left 0.2s',
      }} />
    </button>
  )
}

/* ─── Settings row ───────────────────────────── */
function Row({
  icon: Icon, color = 'var(--accent-green)', label, sub, toggle, value, onToggle, href, danger, onClick, badge,
}: {
  icon: any; color?: string; label: string; sub?: string
  toggle?: boolean; value?: boolean; onToggle?: () => void
  href?: string; danger?: boolean; onClick?: () => void; badge?: string
}) {
  const inner = (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '13px 16px',
      cursor: href || onToggle || onClick ? 'pointer' : 'default',
      transition: 'background 0.1s',
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 11, flexShrink: 0,
        background: danger ? 'rgba(224,85,85,0.1)' : `${color}12`,
        border: `1px solid ${danger ? 'rgba(224,85,85,0.2)' : color + '22'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon size={17} color={danger ? '#e05555' : color} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: 14, color: danger ? '#e05555' : 'var(--text-primary)', fontWeight: 500, lineHeight: 1.2 }}>{label}</p>
        {sub && <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{sub}</p>}
      </div>
      {badge && (
        <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, background: 'rgba(0,201,107,0.12)', color: 'var(--accent-green)', border: '1px solid rgba(0,201,107,0.2)', fontFamily: 'var(--font-mono)' }}>{badge}</span>
      )}
      {toggle !== undefined
        ? <Toggle on={value!} onToggle={onToggle!} />
        : <ChevronRight size={16} color="var(--text-muted)" />
      }
    </div>
  )

  if (href) return <Link href={href} style={{ textDecoration: 'none', display: 'block' }}>{inner}</Link>
  // When it's a toggle, only the Toggle button itself fires — don't double-wrap with onClick
  if (toggle !== undefined) return <div>{inner}</div>
  return <div onClick={onClick}>{inner}</div>
}

/* ─── Section wrapper ────────────────────────── */
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <p style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.09em', padding: '0 16px', marginBottom: 6, fontWeight: 600 }}>{title}</p>
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 16, overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  )
}

function Divider() {
  return <div style={{ height: 1, background: 'var(--border)', margin: '0 16px' }} />
}

/* ─── Password change modal ──────────────────── */
function PasswordModal({ onClose }: { onClose: () => void }) {
  const { success, error } = useToast()
  const [current, setCurrent] = useState('')
  const [next, setNext]       = useState('')
  const [confirm, setConfirm] = useState('')
  const [showCur, setShowCur] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [saving, setSaving]   = useState(false)

  const handleSave = async () => {
    if (!current) { error('現在のパスワードを入力してください'); return }
    if (next.length < 8) { error('新しいパスワードは8文字以上にしてください'); return }
    if (next !== confirm) { error('パスワードが一致しません'); return }
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    setSaving(false)
    success('パスワードを変更しました')
    onClose()
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(5,10,7,0.85)', backdropFilter: 'blur(8px)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-strong)', borderRadius: 20, width: '100%', maxWidth: 400, animation: 'slideUp 0.2s ease' }}>
        <style>{`@keyframes slideUp { from { opacity:0; transform:translateY(12px) } to { opacity:1; transform:translateY(0) } }`}</style>
        <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: 16, fontWeight: 700 }}>パスワード変更</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>✕</button>
        </div>
        <div style={{ padding: '20px' }}>
          {[
            { label: '現在のパスワード', val: current, set: setCurrent, show: showCur, toggle: () => setShowCur(s => !s) },
            { label: '新しいパスワード', val: next, set: setNext, show: showNew, toggle: () => setShowNew(s => !s) },
            { label: '新しいパスワード（確認）', val: confirm, set: setConfirm, show: showNew, toggle: () => setShowNew(s => !s) },
          ].map((f, i) => (
            <div key={i} style={{ marginBottom: 14 }}>
              <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{f.label}</p>
              <div style={{ position: 'relative' }}>
                <input type={f.show ? 'text' : 'password'} value={f.val} onChange={e => f.set(e.target.value)}
                  style={{ width: '100%', padding: '10px 40px 10px 12px', background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 11, color: 'var(--text-primary)', fontSize: 14, fontFamily: 'var(--font-body)', outline: 'none' }} />
                <button onClick={f.toggle} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                  {f.show ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
          ))}
          {next && next.length < 8 && <p style={{ fontSize: 11, color: '#e05555', marginBottom: 10 }}>8文字以上必要です</p>}
          {next && confirm && next !== confirm && <p style={{ fontSize: 11, color: '#e05555', marginBottom: 10 }}>パスワードが一致しません</p>}
        </div>
        <div style={{ padding: '0 20px 20px', display: 'flex', gap: 10 }}>
          <button onClick={onClose} className="btn-outline" style={{ flex: 1 }}>キャンセル</button>
          <button onClick={handleSave} disabled={saving} className="btn-primary" style={{ flex: 2, justifyContent: 'center' }}>
            {saving ? '変更中…' : <><Lock size={14} /> 変更する</>}
          </button>
        </div>
      </div>
    </div>
  )
}

/* ─── Delete account confirm ─────────────────── */
function DeleteModal({ onClose }: { onClose: () => void }) {
  const [input, setInput] = useState('')
  const confirmWord = 'DELETE'
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(5,10,7,0.88)', backdropFilter: 'blur(8px)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(224,85,85,0.3)', borderRadius: 20, width: '100%', maxWidth: 380, padding: 24 }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 20 }}>
          <div style={{ width: 44, height: 44, borderRadius: 14, background: 'rgba(224,85,85,0.1)', border: '1px solid rgba(224,85,85,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <AlertTriangle size={22} color="#e05555" />
          </div>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: '#e05555', marginBottom: 6 }}>アカウントを削除</h3>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>
              この操作は取り消せません。すべての対戦履歴・投稿・設定が完全に削除されます。
            </p>
          </div>
        </div>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>確認のため <strong style={{ color: '#e05555' }}>{confirmWord}</strong> と入力してください</p>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="DELETE"
          style={{ width: '100%', padding: '10px 12px', background: 'var(--bg-elevated)', border: '1px solid rgba(224,85,85,0.3)', borderRadius: 10, color: 'var(--text-primary)', fontSize: 14, fontFamily: 'var(--font-body)', outline: 'none', marginBottom: 16 }} />
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={onClose} className="btn-outline" style={{ flex: 1 }}>キャンセル</button>
          <button disabled={input !== confirmWord} style={{
            flex: 2, padding: '11px', borderRadius: 12, border: 'none', cursor: input === confirmWord ? 'pointer' : 'not-allowed',
            background: input === confirmWord ? '#e05555' : 'var(--bg-elevated)',
            color: input === confirmWord ? '#fff' : 'var(--text-muted)', fontWeight: 700, fontSize: 14, fontFamily: 'var(--font-body)',
            transition: 'all 0.2s',
          }}>
            <Trash2 size={14} style={{ display: 'inline', marginRight: 6 }} />削除する
          </button>
        </div>
      </div>
    </div>
  )
}

/* ─── Main page ──────────────────────────────── */
export default function SettingsPage() {
  const { success } = useToast()

  // Notification toggles
  const [notifMatch,   setNotifMatch]   = useState(true)
  const [notifRank,    setNotifRank]    = useState(true)
  const [notifEvent,   setNotifEvent]   = useState(true)
  const [notifComment, setNotifComment] = useState(false)
  const [notifFollow,  setNotifFollow]  = useState(true)
  const [notifMarket,  setNotifMarket]  = useState(false)
  const [notifSound,   setNotifSound]   = useState(true)
  const [notifVibrate, setNotifVibrate] = useState(true)
  const [notifEmail,   setNotifEmail]   = useState(false)

  // Privacy toggles
  const [publicProfile, setPublicProfile] = useState(true)
  const [showRating,    setShowRating]    = useState(true)
  const [showRecord,    setShowRecord]    = useState(true)
  const [showLocation,  setShowLocation]  = useState(false)
  const [allowMessage,  setAllowMessage]  = useState(true)
  const [indexSearch,   setIndexSearch]   = useState(true)

  // Display toggles
  const [darkMode,   setDarkMode]   = useState(true)
  const [haptics,    setHaptics]    = useState(true)
  const [animation,  setAnimation]  = useState(true)
  const [compactView,setCompactView]= useState(false)

  // Modals
  const [showPwModal,  setShowPwModal]  = useState(false)
  const [showDelModal, setShowDelModal] = useState(false)

  const tog = (setter: any, val: boolean, label: string, key?: string) => {
    const next = !val
    setter(next)
    // Real dark mode implementation
    if (key === 'darkMode') {
      document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light')
    }
    success(next ? `${label} をオンにしました` : `${label} をオフにしました`)
  }

  return (
    <>
      <AppHeader title="設定" backHref="/profile" showSearch={false} showBell={false} />
      <main className="main-content">
        <div style={{ padding: '16px 16px 40px' }}>

          {/* Profile card */}
          <Link href="/profile/edit" style={{ textDecoration: 'none', display: 'block', marginBottom: 24 }}>
            <div className="card animate-fadeUp" style={{ padding: '16px', display: 'flex', gap: 14, alignItems: 'center' }}>
              <div className="avatar" style={{ width: 58, height: 58, fontSize: 22, fontWeight: 800, background: 'linear-gradient(135deg,var(--accent-muted),var(--accent-green))', color: '#040a06' }}>Y</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>山田 一郎</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>@yamada_ichiro · Level 12 · レート 2340</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--accent-green)' }}>
                <Edit3 size={14} /> 編集
              </div>
            </div>
          </Link>

          {/* Account */}
          <Section title="アカウント">
            <Row icon={User}   color="var(--accent-green)" label="プロフィール編集"    sub="名前・アバター・自己紹介・活動エリア" href="/profile/edit" />
            <Divider />
            <Row icon={Lock}   color="#c9a227"             label="パスワード変更"      sub="最終更新: 2ヶ月前" onClick={() => setShowPwModal(true)} />
            <Divider />
            <Row icon={Hash}   color="#7b5cf0"             label="ユーザーID変更"      sub="@yamada_ichiro" href="/profile/edit" />
            <Divider />
            <Row icon={Globe}  color="#00b8d9"             label="言語 / Language"     sub="日本語" href="/help" />
          </Section>

          {/* Notifications */}
          <Section title="通知">
            <Row icon={Trophy}         color="#c9a227" label="対戦リクエスト"     sub="試合の挑戦を受けたとき"        toggle value={notifMatch}   onToggle={() => tog(setNotifMatch,   notifMatch,   '対戦リクエスト通知')} />
            <Divider />
            <Row icon={Star}           color="var(--accent-green)" label="ランキング更新" sub="順位が変動したとき"           toggle value={notifRank}    onToggle={() => tog(setNotifRank,    notifRank,    'ランキング通知')} />
            <Divider />
            <Row icon={Trophy}         color="#e05555" label="大会・イベント"     sub="エントリー締切や開催前"       toggle value={notifEvent}   onToggle={() => tog(setNotifEvent,   notifEvent,   'イベント通知')} />
            <Divider />
            <Row icon={MessageCircle}  color="#7b5cf0" label="コメント・いいね"   sub="投稿に反応があったとき"       toggle value={notifComment} onToggle={() => tog(setNotifComment, notifComment, 'コメント通知')} />
            <Divider />
            <Row icon={User}           color="#00b8d9" label="フォロー通知"       sub="新しいフォロワーがついたとき" toggle value={notifFollow}  onToggle={() => tog(setNotifFollow,  notifFollow,  'フォロー通知')} />
            <Divider />
            <Row icon={HelpCircle}     color="#7a9980" label="マーケット通知"     sub="お気に入り商品の価格変動"     toggle value={notifMarket}  onToggle={() => tog(setNotifMarket,  notifMarket,  'マーケット通知')} />
            <Divider />
            <Row icon={Volume2}        color="#7a9980" label="通知音"                                                toggle value={notifSound}   onToggle={() => tog(setNotifSound,   notifSound,   '通知音')} />
            <Divider />
            <Row icon={Smartphone}     color="#7a9980" label="バイブレーション"                                     toggle value={notifVibrate} onToggle={() => tog(setNotifVibrate, notifVibrate, 'バイブ')} />
            <Divider />
            <Row icon={Globe}          color="#7a9980" label="メール通知"         sub="重要なお知らせをメールで受信" toggle value={notifEmail}   onToggle={() => tog(setNotifEmail,   notifEmail,   'メール通知')} />
          </Section>

          {/* Privacy */}
          <Section title="プライバシー">
            <Row icon={Eye}         color="var(--accent-green)" label="プロフィール公開"    sub="他ユーザーがプロフィールを閲覧できる" toggle value={publicProfile} onToggle={() => tog(setPublicProfile, publicProfile, 'プロフィール公開')} />
            <Divider />
            <Row icon={Star}        color="#c9a227" label="レーティング公開"   sub="ランキングに表示される"               toggle value={showRating}    onToggle={() => tog(setShowRating,    showRating,    'レーティング公開')} />
            <Divider />
            <Row icon={Trophy}      color="#7b5cf0" label="対戦履歴公開"       sub="戦績を他ユーザーが見られる"           toggle value={showRecord}    onToggle={() => tog(setShowRecord,    showRecord,    '対戦履歴公開')} />
            <Divider />
            <Row icon={MapPin}      color="#e05555" label="活動エリア公開"     sub="プロフィールに地域を表示"             toggle value={showLocation}  onToggle={() => tog(setShowLocation,  showLocation,  '地域公開')} />
            <Divider />
            <Row icon={MessageCircle} color="#00b8d9" label="DM/メッセージ受信" sub="フォロー外からのメッセージを許可"    toggle value={allowMessage}  onToggle={() => tog(setAllowMessage,  allowMessage,  'メッセージ受信')} />
            <Divider />
            <Row icon={Globe}       color="#7a9980" label="検索インデックス"   sub="検索結果にプロフィールを表示"        toggle value={indexSearch}   onToggle={() => tog(setIndexSearch,   indexSearch,   '検索インデックス')} />
          </Section>

          {/* Display */}
          <Section title="表示・操作">
            <Row icon={Moon}       color="#7b5cf0" label="ダークモード"           sub="現在: ダーク"             toggle value={darkMode}    onToggle={() => tog(setDarkMode,    darkMode,    'ダークモード', 'darkMode')} />
            <Divider />
            <Row icon={Smartphone} color="#7a9980" label="触覚フィードバック"     sub="ボタン操作時の振動"        toggle value={haptics}     onToggle={() => tog(setHaptics,     haptics,     'ハプティクス')} />
            <Divider />
            <Row icon={RefreshCw}  color="#00b8d9" label="アニメーション"         sub="画面遷移エフェクト"        toggle value={animation}   onToggle={() => tog(setAnimation,   animation,   'アニメーション')} />
            <Divider />
            <Row icon={Eye}        color="#c9a227" label="コンパクト表示"         sub="情報を圧縮して一覧表示"    toggle value={compactView} onToggle={() => tog(setCompactView, compactView, 'コンパクト表示')} />
          </Section>

          {/* Data */}
          <Section title="データ管理">
            <Row icon={Download}  color="var(--accent-green)" label="データをエクスポート"  sub="対戦履歴・設定をダウンロード" onClick={() => success('データのエクスポートを開始しました')} />
            <Divider />
            <Row icon={Wifi}      color="#7a9980"             label="キャッシュをクリア"    sub="アプリの一時データを削除"     onClick={() => success('キャッシュをクリアしました')} />
          </Section>

          {/* App info */}
          <Section title="アプリ情報">
            <Row icon={HelpCircle} color="#7a9980" label="ヘルプ・サポート"   sub="よくある質問・お問い合わせ" href="/privacy" />
            <Divider />
            <Row icon={Shield}     color="#7a9980" label="プライバシーポリシー" href="/terms" />
            <Divider />
            <Row icon={Globe}      color="#7a9980" label="利用規約"             href="#" />
            <Divider />
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 16px' }}>
              <div style={{ width: 36, height: 36, borderRadius: 11, background: 'var(--bg-elevated)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="18" height="18" viewBox="0 0 28 28">
                  <circle cx="14" cy="14" r="13" fill="#0d2818" stroke="var(--accent-gold)" strokeWidth="1.5"/>
                  <text x="14" y="18" textAnchor="middle" fill="var(--accent-gold)" style={{ fontSize: 9, fontFamily: 'monospace', fontWeight: 700 }}>8</text>
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, color: 'var(--text-primary)', fontWeight: 500 }}>Ruck Up</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>バージョン 2.4.0</p>
              </div>
              <span className="badge badge-green" style={{ fontSize: 10 }}>最新</span>
            </div>
          </Section>

          {/* Danger zone */}
          <Section title="アカウント操作">
            <Row icon={LogOut}  label="ログアウト"         danger />
            <Divider />
            <Row icon={Trash2}  label="アカウントを削除"   sub="すべてのデータが削除されます" danger onClick={() => setShowDelModal(true)} />
          </Section>

        </div>
      </main>

      {showPwModal  && <PasswordModal onClose={() => setShowPwModal(false)} />}
      {showDelModal && <DeleteModal   onClose={() => setShowDelModal(false)} />}

      <BottomNav />
    </>
  )
}
