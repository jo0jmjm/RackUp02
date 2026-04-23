'use client'
import { createContext, useContext, useState, useCallback, useRef } from 'react'
import { CheckCircle, AlertCircle, Info, X, Trophy } from 'lucide-react'

type ToastType = 'success' | 'error' | 'info' | 'win'

interface Toast {
  id: number
  message: string
  type: ToastType
  sub?: string
}

interface ToastContextValue {
  toast: (message: string, type?: ToastType, sub?: string) => void
  success: (message: string, sub?: string) => void
  error: (message: string, sub?: string) => void
  info: (message: string, sub?: string) => void
  win: (message: string, sub?: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside ToastProvider')
  return ctx
}

const ICONS = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
  win: Trophy,
}

const COLORS = {
  success: 'var(--accent-green)',
  error: '#e05555',
  info: 'var(--accent-gold)',
  win: 'var(--accent-gold)',
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const counter = useRef(0)

  const dismiss = useCallback((id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const addToast = useCallback((message: string, type: ToastType = 'info', sub?: string) => {
    const id = ++counter.current
    setToasts(prev => [...prev, { id, message, type, sub }])
    setTimeout(() => dismiss(id), 3500)
  }, [dismiss])

  const api: ToastContextValue = {
    toast: addToast,
    success: (m, s) => addToast(m, 'success', s),
    error:   (m, s) => addToast(m, 'error',   s),
    info:    (m, s) => addToast(m, 'info',     s),
    win:     (m, s) => addToast(m, 'win',      s),
  }

  return (
    <ToastContext.Provider value={api}>
      {children}
      {/* Toast container */}
      <div style={{
        position: 'fixed', bottom: 'calc(var(--nav-height) + 12px)',
        left: '50%', transform: 'translateX(-50%)',
        width: '100%', maxWidth: 400,
        display: 'flex', flexDirection: 'column-reverse', gap: 8,
        zIndex: 9999, padding: '0 16px', pointerEvents: 'none',
      }}>
        <style>{`
          @keyframes toastIn {
            from { opacity: 0; transform: translateY(12px) scale(0.95); }
            to   { opacity: 1; transform: translateY(0) scale(1); }
          }
          @keyframes toastOut {
            from { opacity: 1; }
            to   { opacity: 0; transform: translateY(-4px); }
          }
        `}</style>
        {toasts.map(t => {
          const Icon = ICONS[t.type]
          const color = COLORS[t.type]
          return (
            <div key={t.id} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px',
              background: 'var(--bg-elevated)',
              border: `1px solid ${color}40`,
              borderLeft: `3px solid ${color}`,
              borderRadius: 14,
              boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px ${color}15`,
              animation: 'toastIn 0.25s ease',
              backdropFilter: 'blur(16px)',
              pointerEvents: 'all',
            }}>
              <Icon size={18} color={color} style={{ flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.3 }}>{t.message}</p>
                {t.sub && <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{t.sub}</p>}
              </div>
              <button
                onClick={() => dismiss(t.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 2, flexShrink: 0 }}
              >
                <X size={14} />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}
