'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, BookOpen, ShoppingBag, Users, Plus, Trophy } from 'lucide-react'

const navItems = [
  { href: '/',           icon: Home,       label: 'ホーム' },
  { href: '/knowledge',  icon: BookOpen,   label: 'ナレッジ' },
  { href: '/score',      icon: null,       label: 'スコア', isFAB: true },
  { href: '/market',     icon: ShoppingBag, label: 'マーケット' },
  { href: '/community',  icon: Users,      label: 'コミュニティ' },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => {
        if (item.isFAB) {
          return (
            <Link key={item.href} href={item.href} className="nav-fab">
              <div className="nav-fab-inner pulse-glow">
                <Plus size={22} color="#040a06" strokeWidth={2.5} />
              </div>
              <span>{item.label}</span>
            </Link>
          )
        }
        const Icon = item.icon!
        const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
        return (
          <Link key={item.href} href={item.href} className={`nav-item ${active ? 'active' : ''}`}>
            <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
            <span>{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
