import Link from 'next/link'
import BottomNav from '@/components/BottomNav'

export default function NotFound() {
  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80dvh', padding: '32px 24px', textAlign: 'center' }}>
        <div style={{ marginBottom: 20 }}>
          <svg width="80" height="80" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="38" fill="#0d2818" stroke="var(--accent-gold)" strokeWidth="1.5"/>
            <circle cx="40" cy="40" r="26" fill="none" stroke="var(--accent-green)" strokeWidth="0.8" opacity="0.3"/>
            <text x="40" y="48" textAnchor="middle" fill="var(--accent-gold)"
              style={{ fontSize: 28, fontFamily: 'var(--font-mono)', fontWeight: 700 }}>?</text>
          </svg>
        </div>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 52, letterSpacing: '0.08em',
          color: 'var(--text-primary)', lineHeight: 1, marginBottom: 8,
        }}>404</h1>
        <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 28, lineHeight: 1.5 }}>
          ページが見つかりませんでした。<br />ポケットに落ちたかも…
        </p>
        <Link href="/" style={{
          display: 'inline-flex', alignItems: 'center', gap: 6, padding: '12px 28px',
          background: 'var(--accent-green)', color: '#040a06', borderRadius: 12, textDecoration: 'none',
          fontWeight: 700, fontSize: 14, fontFamily: 'var(--font-body)',
        }}>
          ホームへ戻る
        </Link>
      </div>
      <BottomNav />
    </>
  )
}
