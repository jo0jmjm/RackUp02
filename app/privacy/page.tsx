import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'

export default function PrivacyPage() {
  return (
    <>
      <AppHeader title="プライバシーポリシー" backHref="/settings" showSearch={false} showBell={false} />
      <main className="main-content">
        <div style={{ padding: '20px 16px 40px' }}>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 20 }}>最終更新日: 2026年4月1日</p>
          {[
            { title: '1. 収集する情報', body: 'Ruck Upは、アカウント登録時の氏名・メールアドレス、プレイ記録（試合スコア・レーティング）、ユーザーが投稿したコンテンツ（コミュニティ投稿・コメント）を収集します。' },
            { title: '2. 情報の利用目的', body: '収集した情報は、サービスの提供・改善、ランキング計算、コミュニティ機能の提供、重要なお知らせの通知に使用します。第三者への販売は行いません。' },
            { title: '3. 情報の共有', body: '法令に基づく開示要求がある場合を除き、ユーザーの個人情報を第三者と共有しません。統計情報として個人を特定できない形で利用する場合があります。' },
            { title: '4. セキュリティ', body: 'ユーザーデータはSupabase（SOC2認定）によって安全に管理されます。通信はすべてTLS暗号化されています。' },
            { title: '5. Cookieの使用', body: 'ログイン状態の維持とセッション管理にCookieを使用します。ブラウザの設定でCookieを無効にするとサービスが正常に動作しない場合があります。' },
            { title: '6. ユーザーの権利', body: '保存されている個人情報の開示・訂正・削除を求めることができます。アカウント削除は設定ページから実行できます。お問い合わせはsupport@ruckup.appまで。' },
          ].map((s, i) => (
            <div key={i} style={{ marginBottom: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>{s.title}</h3>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.75 }}>{s.body}</p>
            </div>
          ))}
        </div>
      </main>
      <BottomNav />
    </>
  )
}
