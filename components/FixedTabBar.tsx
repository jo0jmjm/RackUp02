interface FixedTabBarProps {
  tabs: string[]
  active: number
  onChange: (i: number) => void
  action?: React.ReactNode
}

export default function FixedTabBar({ tabs, active, onChange, action }: FixedTabBarProps) {
  return (
    <div
      className="tab-bar fixed-tab-bar"
      style={{
        position: 'fixed',
        top: 'var(--header-height)',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 430,
        background: 'var(--bg-base)',
        zIndex: 90,
      }}
    >
      {tabs.map((t, i) => (
        <button key={i} className={`tab-item ${active === i ? 'active' : ''}`} onClick={() => onChange(i)}>
          {t}
        </button>
      ))}
      {action}
    </div>
  )
}
