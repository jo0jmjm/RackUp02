'use client'
import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  Home, BookOpen, ShoppingBag, Users, Plus,
  Trophy, Bell, Settings, TrendingUp, Search, MessageSquare,
} from 'lucide-react'
import SearchModal from '@/components/SearchModal'
import { useNotifications } from '@/components/NotificationContext'

const mainNav = [
  { href: '/',           icon: Home,        label: 'ホーム' },
  { href: '/knowledge',  icon: BookOpen,    label: 'ナレッジ' },
  { href: '/tournament', icon: Trophy,      label: 'トーナメント' },
  { href: '/market',     icon: ShoppingBag, label: 'マーケット' },
  { href: '/community',  icon: Users,       label: 'コミュニティ' },
]


function ProfileFooter() {
  const [profile, setProfile] = useState<any>({ name: '山田 一郎', avatar: 'Y' })

  useEffect(() => {
    function load() {
      try {
        const s = localStorage.getItem('ruckup_profile')
        if (s) setProfile(JSON.parse(s))
      } catch {}
    }
    load()
    window.addEventListener('profileUpdated', load as any)
    return () => window.removeEventListener('profileUpdated', load as any)
  }, [])

  return (
    <Link href="/settings" className="sidebar-profile" style={{ textDecoration: 'none' }}>
      <div className="avatar" style={{ width: 36, height: 36, fontSize: typeof profile.avatar === 'string' && profile.avatar.length <= 2 ? 14 : 18, fontWeight: 700, background: 'linear-gradient(135deg,var(--accent-muted),var(--accent-green))', color: '#040a06' }}>
        {profile.avatar || (profile.name?.[0] ?? 'Y')}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{profile.name || '山田 一郎'}</p>
        <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>レート 2340 · Level 12</p>
      </div>
      <Settings size={15} color="var(--text-muted)" />
    </Link>
  )
}
export default function Sidebar() {
  const pathname = usePathname()
  const router   = useRouter()
  const [searchOpen, setSearchOpen] = useState(false)
  const { unreadCount } = useNotifications()

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen(prev => !prev)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {})
    router.push('/login')
  }

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  const secondaryNav = [
    { href: '/players',       icon: Users,         label: 'プレイヤー',   badge: 0 },
    { href: '/chat',          icon: MessageSquare, label: 'メッセージ',   badge: 3 },
    { href: '/score/history', icon: TrendingUp,    label: '戦績分析',     badge: 0 },
    { href: '/notifications', icon: Bell,          label: '通知',         badge: unreadCount },
  ]

  return (
    <>
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <aside className="admin-sidebar" style={{
        width: 'var(--sidebar-width)', minHeight: '100dvh', position: 'fixed',
        top: 0, left: 0, background: 'var(--bg-surface)', borderRight: '1px solid var(--border)',
        display: 'none', flexDirection: 'column', zIndex: 200, overflow: 'hidden',
      }}>
        <style>{`@media (min-width: 768px) { .ruckup-sidebar { display: flex !important; } }`}</style>

        {/* The actual sidebar uses plain CSS class from globals */}
      </aside>

      <aside className="sidebar">
        {/* Logo */}
        <div style={{ padding: '18px 20px 14px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <svg width="26" height="26" viewBox="0 0 28 28">
              <circle cx="14" cy="14" r="13" fill="#0d2818" stroke="var(--accent-gold)" strokeWidth="1.5"/>
              <text x="14" y="18" textAnchor="middle" fill="var(--accent-gold)"
                style={{ fontSize: 10, fontFamily: 'monospace', fontWeight: 700 }}>8</text>
            </svg>
            <span style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent-green)', letterSpacing: '0.08em', fontFamily: 'var(--font-display)' }}>RUCK UP</span>
          </div>
        </div>

        {/* Score FAB */}
        <Link href="/score" className="sidebar-fab">
          <Plus size={18} strokeWidth={2.5} />
          スコア入力
        </Link>

        {/* Main nav */}
        <nav style={{ flex: 1, padding: '12px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div className="sidebar-section-label">メインメニュー</div>
          {mainNav.map(item => {
            const Icon = item.icon
            const active = isActive(item.href)
            return (
              <Link key={item.href} href={item.href} className={`sidebar-item ${active ? 'active' : ''}`}>
                <Icon size={16} strokeWidth={active ? 2.5 : 1.8} />
                {item.label}
              </Link>
            )
          })}

          {/* Search button */}
          <button onClick={() => setSearchOpen(true)} style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
            borderRadius: 12, cursor: 'pointer', transition: 'all 0.15s',
            color: 'var(--text-secondary)', fontSize: 13.5, fontWeight: 500,
            border: '1px solid var(--border)', background: 'var(--bg-elevated)',
            width: '100%', fontFamily: 'var(--font-body)', marginTop: 4,
          }}>
            <Search size={16} />
            <span style={{ flex: 1, textAlign: 'left' }}>検索</span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', background: 'var(--bg-base)', padding: '1px 6px', borderRadius: 5, border: '1px solid var(--border)', fontFamily: 'var(--font-mono)' }}>⌘K</span>
          </button>

          <div className="sidebar-section-label" style={{ marginTop: 8 }}>その他</div>
          {secondaryNav.map(item => {
            const Icon = item.icon
            const active = isActive(item.href)
            return (
              <Link key={item.href} href={item.href} className={`sidebar-item ${active ? 'active' : ''}`}>
                <Icon size={16} strokeWidth={active ? 2.5 : 1.8} />
                <span style={{ flex: 1 }}>{item.label}</span>
                {item.badge > 0 && (
                  <span style={{
                    background: 'var(--accent-green)', color: '#040a06',
                    fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 800,
                    padding: '1px 6px', borderRadius: 10, minWidth: 18, textAlign: 'center',
                  }}>{item.badge}</span>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Profile footer */}
        <ProfileFooter />
      </aside>
    </>
  )
}
