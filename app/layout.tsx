import type { Metadata } from 'next'
import './globals.css'
import Sidebar from '@/components/Sidebar'
import { ToastProvider } from '@/components/Toast'
import { NotificationProvider } from '@/components/NotificationContext'

export const metadata: Metadata = {
  title: 'Ruck Up — ビリヤード総合プラットフォーム',
  description: 'ビリヤードプレイヤーのためのオールインワンアプリ',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="felt-texture">
        <NotificationProvider>
        <ToastProvider>
          <Sidebar />
          <div className="app-shell">
            <div className="content-column">
              {children}
            </div>
          </div>
        </ToastProvider>
        </NotificationProvider>
      </body>
    </html>
  )
}
