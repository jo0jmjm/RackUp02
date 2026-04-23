import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import { HelpCircle, MessageCircle, Mail, ExternalLink } from 'lucide-react'

const FAQS = [
  { q: 'スコアはどうやって記録しますか？', a: '下部メニューの「スコア」タブから記録できます。ゲーム種目を選択し、+/−ボタンでスコアを入力してください。' },
  { q: '5-9（ゴーキュー）のスコアの付け方は？', a: 'スコアページでゲーム種目「5-9」を選択すると専用モードになります。点球（5番・9番）をタップしてコーナー/サイドを選択すると自動で得点計算されます。' },
  { q: 'ランキングはどのように計算されますか？', a: '現在のランキングはJPBAランキング（日本プロポケットビリヤード連盟）に基づいています。アプリ内のレーティングは登録されたプレイヤーのレーティングポイントで決まります。' },
  { q: 'プロフィールを編集するには？', a: 'プロフィールページ右上の歯車アイコンから設定ページに移動し、「プロフィール編集」をタップしてください。' },
  { q: '通知が届かない場合は？', a: '設定 → 通知 から各通知のON/OFFを確認してください。スマートフォンのシステム設定でRuck Upの通知が許可されているかもご確認ください。' },
  { q: '商品を出品するには？', a: 'マーケットページの「出品する」ボタンから出品フォームに移動できます。写真・価格・説明を入力して出品してください。' },
]

export default function HelpPage() {
  return (
    <>
      <AppHeader title="ヘルプ・サポート" backHref="/settings" showSearch={false} showBell={false} />
      <main className="main-content">
        <div style={{ padding: '20px 16px 32px' }}>

          {/* Contact */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
            <a href="mailto:support@ruckup.app" style={{ textDecoration: 'none' }}>
              <div className="card" style={{ padding: '16px', textAlign: 'center', borderColor: 'rgba(0,201,107,0.2)' }}>
                <Mail size={24} color="var(--accent-green)" style={{ margin: '0 auto 8px', display: 'block' }} />
                <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>メール</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>support@ruckup.app</p>
              </div>
            </a>
            <a href="https://twitter.com/ruckup_app" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
              <div className="card" style={{ padding: '16px', textAlign: 'center', borderColor: 'rgba(0,184,217,0.2)' }}>
                <MessageCircle size={24} color="#00b8d9" style={{ margin: '0 auto 8px', display: 'block' }} />
                <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>X (Twitter)</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>@ruckup_app</p>
              </div>
            </a>
          </div>

          {/* FAQ */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <HelpCircle size={18} color="var(--accent-green)" />
            <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>よくある質問</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {FAQS.map((faq, i) => (
              <div key={i} className="card" style={{ padding: '14px 16px' }}>
                <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8, display: 'flex', gap: 8 }}>
                  <span style={{ color: 'var(--accent-green)', fontFamily: 'var(--font-mono)' }}>Q.</span>
                  {faq.q}
                </p>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7, marginLeft: 22 }}>{faq.a}</p>
              </div>
            ))}
          </div>

          {/* JPBA link */}
          <div style={{ marginTop: 24 }}>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>外部リンク</p>
            <a href="https://jpba.ne.jp/wp/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
              <div className="card" style={{ padding: '14px', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(0,201,107,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(0,201,107,0.2)' }}>
                  <ExternalLink size={16} color="var(--accent-green)" />
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>JPBA公式サイト</p>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>日本プロポケットビリヤード連盟</p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </main>
      <BottomNav />
    </>
  )
}
