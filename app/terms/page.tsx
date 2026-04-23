import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'

export default function TermsPage() {
  return (
    <>
      <AppHeader title="利用規約" backHref="/settings" showSearch={false} showBell={false} />
      <main className="main-content">
        <div style={{ padding: '20px 16px 40px' }}>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 20 }}>最終更新日: 2026年4月1日</p>
          {[
            { title: '第1条（適用）', body: 'この利用規約は、Ruck Up（以下「本サービス」）の利用条件を定めるものです。ユーザーは本規約に同意の上、本サービスを利用してください。' },
            { title: '第2条（禁止事項）', body: '法令違反・他者への迷惑行為・虚偽情報の投稿・スパム・不正アクセス・商業目的での無断利用は禁止します。違反した場合はアカウントを削除する場合があります。' },
            { title: '第3条（コンテンツ）', body: 'ユーザーが投稿したコンテンツの著作権はユーザーに帰属します。ただし、本サービスの運営・改善に必要な範囲で利用することに同意するものとします。' },
            { title: '第4条（免責事項）', body: '本サービスは現状有姿で提供されます。サービスの中断・停止によって生じた損害について、当社は責任を負いません。ランキングデータ（JPBAより参照）の正確性については保証しかねます。' },
            { title: '第5条（変更）', body: '本規約は予告なく変更される場合があります。変更後もサービスを利用し続けることで、変更後の規約に同意したものとみなします。' },
            { title: '第6条（準拠法）', body: '本規約の解釈は日本法に従います。本サービスに関する紛争は、東京地方裁判所を専属的合意管轄裁判所とします。' },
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
