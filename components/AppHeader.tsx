'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Bell, Search } from 'lucide-react'
import SearchModal from '@/components/SearchModal'
import { useNotifications } from '@/components/NotificationContext'

interface AppHeaderProps {
  title?: string
  showLogo?: boolean
  showSearch?: boolean
  showBell?: boolean
  backHref?: string
}

export default function AppHeader({
  title,
  showLogo = false,
  showSearch = true,
  showBell = true,
  backHref,
}: AppHeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false)
  const { unreadCount } = useNotifications()

  return (
    <>
      <header className="app-header">
        {/* Left side */}
        {backHref ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
            <Link href={backHref} style={{
              width: 34, height: 34, borderRadius: 10, border: '1px solid var(--border)',
              background: 'var(--bg-card)', display: 'flex', alignItems: 'center',
              justifyContent: 'center', color: 'var(--text-secondary)', flexShrink: 0,
              textDecoration: 'none',
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M19 12H5M12 5l-7 7 7 7"/>
              </svg>
            </Link>
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: 19,
              letterSpacing: '0.08em', color: 'var(--text-primary)',
            }}>{title}</span>
          </div>
        ) : showLogo ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
            <BallIcon />
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: 26,
              letterSpacing: '0.1em', color: 'var(--accent-green)',
              textShadow: '0 0 16px rgba(0,201,107,0.4)',
            }}>RUCK UP</span>
          </div>
        ) : (
          <div style={{ flex: 1 }}>
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: 22,
              letterSpacing: '0.08em', color: 'var(--text-primary)',
            }}>{title}</span>
          </div>
        )}

        {/* Right actions */}
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          {showSearch && (
            <button
              onClick={() => setSearchOpen(true)}
              style={{
                width: 38, height: 38, borderRadius: 12, border: '1px solid var(--border)',
                background: 'var(--bg-card)', display: 'flex', alignItems: 'center',
                justifyContent: 'center', cursor: 'pointer', color: 'var(--text-secondary)',
                transition: 'border-color 0.2s, color 0.2s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent-green)'; (e.currentTarget as HTMLElement).style.color = 'var(--accent-green)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)' }}
            >
              <Search size={17} />
            </button>
          )}
          {showBell && (
            <Link href="/notifications" style={{
              position: 'relative', width: 38, height: 38, borderRadius: 12,
              border: '1px solid var(--border)', background: 'var(--bg-card)', display: 'flex',
              alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
              color: 'var(--text-secondary)', textDecoration: 'none',
            }}>
              <Bell size={17} />
              <span style={{
                position: 'absolute', top: 6, right: 6, width: 8, height: 8,
                borderRadius: '50%', background: 'var(--accent-green)',
                border: '1.5px solid var(--bg-base)',
              }} />
            </Link>
          )}
          <Link href="/profile" className="avatar" style={{
            width: 36, height: 36, fontSize: 13,
            background: 'linear-gradient(135deg,var(--accent-muted),var(--accent-green))',
            color: '#040a06', fontWeight: 700,
            cursor: 'pointer', textDecoration: 'none',
          }}>Y</Link>
        </div>
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}

function BallIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28">
      <circle cx="14" cy="14" r="13" fill="#0d2818" stroke="var(--accent-gold)" strokeWidth="1.5"/>
      <circle cx="14" cy="14" r="9" fill="none" stroke="var(--accent-green)" strokeWidth="0.8" opacity="0.4"/>
      <text x="14" y="18" textAnchor="middle" fill="var(--accent-gold)"
        style={{ fontSize: 10, fontFamily: 'var(--font-mono)', fontWeight: 700 }}>8</text>
    </svg>
  )
}
