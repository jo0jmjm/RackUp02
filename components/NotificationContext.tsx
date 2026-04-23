'use client'
import { createContext, useContext, useState, useCallback } from 'react'

// Static list — IDs must match notifications page
const INITIAL_UNREAD_IDS = [1, 2, 3]
const ALL_IDS            = [1, 2, 3, 4, 5, 6, 7, 8]

interface NotifContext {
  unreadCount: number
  isRead: (id: number) => boolean
  markRead: (id: number) => void
  markAllRead: () => void
}

const Ctx = createContext<NotifContext>({
  unreadCount: INITIAL_UNREAD_IDS.length,
  isRead: () => false,
  markRead: () => {},
  markAllRead: () => {},
})

export function useNotifications() {
  return useContext(Ctx)
}

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  // In-memory only — no localStorage.
  // Badge resets on page refresh, which prevents stale "all read" state
  // from hiding unread notifications on the next visit.
  const [readIds, setReadIds] = useState<Set<number>>(
    // Default: IDs 4-8 are already read, 1-3 are unread
    () => new Set<number>([4, 5, 6, 7, 8])
  )

  const unreadCount = INITIAL_UNREAD_IDS.filter(id => !readIds.has(id)).length
  const isRead = useCallback((id: number) => readIds.has(id), [readIds])

  const markRead = useCallback((id: number) => {
    setReadIds(prev => {
      const next = new Set<number>(Array.from(prev))
      next.add(id)
      return next
    })
  }, [])

  const markAllRead = useCallback(() => {
    setReadIds(new Set<number>(ALL_IDS))
  }, [])

  return (
    <Ctx.Provider value={{ unreadCount, isRead, markRead, markAllRead }}>
      {children}
    </Ctx.Provider>
  )
}
