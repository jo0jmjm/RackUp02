import { notFound } from 'next/navigation'
import Link from 'next/link'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import { BookOpen, Clock, Eye, Heart, Share2, ChevronRight, CheckCircle } from 'lucide-react'

// Article data store
const ARTICLES: Record<string, {
  slug: string; title: string; subtitle: string; category: string; level: string;
  readTime: string; views: string; author: string; date: string; color: string;
  tags: string[]; sections: { heading: string; body: string; tips?: string[] }[];
}> = {
  'break-shot': {
    slug: 'break-shot',
    title: 'ブレイクショット完全ガイド',
    subtitle: 'プロが教える完璧なブレイクを習得する7つのステップ',
    category: 'テクニック', level: '中級', readTime: '12分', views: '4,280',
    author: '山田 健太 プロ', date: '2026年3月10日', color: '#00c96b',
    tags: ['ブレイク', '9ボール', 'パワー', 'コントロール'],
    sections: [
      {
        heading: '1. ブレイクとは何か',
        body: 'ブレイクショットはゲームの最初に行われる最も重要なショットのひとつです。強力で正確なブレイクは、相手に大きなプレッシャーを与え、試合の主導権を握る鍵となります。単にパワーだけでなく、ボールの展開と手玉のコントロールが求められます。',
      },
      {
        heading: '2. スタンスと構え',
        body: '安定したブレイクのためには、しっかりとしたスタンスが不可欠です。利き足を後ろに引き、肩幅よりやや広く足を開きます。重心は前傾気味にし、体全体のバネを活かせる姿勢を取りましょう。',
        tips: [
          'テーブルとの距離は少し遠めに立つ',
          '後ろ足に体重を乗せ、スイング時に前方へ移動させる',
          '上半身はリラックスした状態を保つ',
        ],
      },
      {
        heading: '3. グリップとストローク',
        body: '強いブレイクには、正しいグリップとスムーズなストロークが必要です。グリップは力まず、スイング中に自然に締まる感覚を意識してください。テイクバックを大きく取り、インパクト直前まで加速させるイメージで打ちましょう。',
        tips: [
          'グリップは卵を握るような力加減で',
          'テイクバックは通常ショットの2〜3倍の距離',
          'フォロースルーはキューを水平に保つ',
        ],
      },
      {
        heading: '4. ヘッドボールへの当て方',
        body: '9ボールでは1番ボールを正確にヒットすることが絶対条件です。ヘッドボールの中心を正確に捉えることで、最大限のエネルギーをラック全体に伝えられます。わずかでも外れると展開が大きく変わってしまいます。',
      },
      {
        heading: '5. 手玉のポジション',
        body: '理想的なブレイクでは、手玉がテーブル中央付近に止まります。これにより最初のショットで最も多くの選択肢を持てます。手玉が端に寄ってしまうと次のショットが難しくなるため、常にセンターエリアへの帰還を意識しましょう。',
      },
      {
        heading: '6. 練習法',
        body: 'ブレイクの上達には反復練習が欠かせません。最初はパワーよりも正確性を優先し、徐々にスピードを上げていくアプローチが効果的です。週に100本以上のブレイク練習を目標にしてください。',
        tips: [
          '最初は50%のパワーで正確性を確認',
          'テーブルの対角線をイメージしてストロークを一定に',
          '動画撮影でフォームをセルフチェック',
        ],
      },
      {
        heading: '7. よくあるミスと修正方法',
        body: 'ブレイクでよく見られるミスとして、手玉のコントロールを失うケース、ヘッドボールへの当たりが浅いケース、力みによるフォームの崩れなどがあります。各ミスには明確な原因があり、意識的に修正することで改善できます。',
      },
    ],
  },
  '9ball-rules': {
    slug: '9ball-rules',
    title: '9ボール公式ルール 2025年版',
    subtitle: 'WPA公認の最新ルールを詳しく解説',
    category: 'ルール', level: '初級', readTime: '8分', views: '2,140',
    author: '編集部', date: '2025年12月1日', color: '#c9a227',
    tags: ['9ボール', 'WPA', '公式', 'ルール'],
    sections: [
      {
        heading: 'ゲームの目的',
        body: '9ボールは1番から9番までの的玉9個を使用します。各ショットでは必ず最小番号の的玉を先に手玉で当てなければなりません。9番ボールを合法的にポケットしたプレイヤーが勝者となります。',
      },
      {
        heading: 'ブレイクショット',
        body: 'ブレイクショットは1番ボールをヘッドボールとして、フットスポットに配置されたラックを崩します。ブレイクで9番ボールが入った場合、ブレイクプレイヤーの勝利となります（特定のルールセットによる）。',
        tips: [
          '手玉はヘッドストリングの後方に自由配置',
          '最低4個の的玉がクッションに当たるか的玉が入らなければファウル',
        ],
      },
      {
        heading: 'プッシュアウト',
        body: 'ブレイク後、ブレイクプレイヤーはプッシュアウトを宣言できます。プッシュアウトではファウル以外のどんな位置にも手玉を打つことができます。次のプレイヤーはショットするかパスするかを選べます。',
      },
    ],
  },
}

export function generateStaticParams() {
  return Object.keys(ARTICLES).map(slug => ({ slug }))
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = ARTICLES[params.slug]
  if (!article) notFound()

  return (
    <>
      <AppHeader title={article.category} backHref="/knowledge" showSearch={false} />
      <main className="main-content">

        {/* Hero */}
        <div style={{
          padding: '20px 16px 16px',
          borderBottom: '1px solid var(--border)',
          background: `linear-gradient(180deg, ${article.color}08 0%, transparent 100%)`,
        }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
            <span className="badge" style={{ background: `${article.color}18`, color: article.color, border: `1px solid ${article.color}30` }}>{article.category}</span>
            <span className="badge badge-gold">{article.level}</span>
          </div>

          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, letterSpacing: '0.05em', color: 'var(--text-primary)', lineHeight: 1.2, marginBottom: 10 }}>
            {article.title}
          </h1>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: 14 }}>{article.subtitle}</p>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 14 }}>
            {[
              { icon: Clock, text: article.readTime },
              { icon: Eye,   text: `${article.views}回` },
            ].map(({ icon: Icon, text }, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--text-muted)' }}>
                <Icon size={13} />{text}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div className="avatar" style={{ width: 32, height: 32, fontSize: 13, fontWeight: 700, background: 'var(--accent-muted)', color: '#040a06' }}>
                {article.author[0]}
              </div>
              <div>
                <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{article.author}</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{article.date}</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {[Heart, Share2].map((Icon, i) => (
                <button key={i} style={{ width: 34, height: 34, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-muted)' }}>
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Article body */}
        <div style={{ padding: '20px 16px' }}>
          {article.sections.map((section, i) => (
            <div key={i} className="animate-fadeUp" style={{ animationDelay: `${i * 0.05}s`, marginBottom: 28 }}>
              <h2 style={{
                fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: '0.06em',
                color: article.color, marginBottom: 10, lineHeight: 1.3,
              }}>{section.heading}</h2>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: section.tips ? 12 : 0 }}>
                {section.body}
              </p>
              {section.tips && (
                <div style={{ background: `${article.color}08`, border: `1px solid ${article.color}25`, borderRadius: 12, padding: '12px 14px' }}>
                  <p style={{ fontSize: 11, color: article.color, fontWeight: 700, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>TIPS</p>
                  {section.tips.map((tip, j) => (
                    <div key={j} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: j < section.tips!.length - 1 ? 8 : 0 }}>
                      <CheckCircle size={14} color={article.color} style={{ marginTop: 2, flexShrink: 0 }} />
                      <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{tip}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Tags */}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16, marginBottom: 20 }}>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>タグ</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {article.tags.map(tag => (
                <span key={tag} style={{ padding: '5px 12px', borderRadius: 20, fontSize: 12, background: 'var(--bg-elevated)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>#{tag}</span>
              ))}
            </div>
          </div>
        </div>

      </main>
      <BottomNav />
    </>
  )
}
