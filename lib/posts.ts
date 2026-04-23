export interface Post {
  id: string
  user: string
  userId: string
  avatar: string
  time: string
  content: string
  likes: number
  comments: Comment[]
  game: string
  liked: boolean
  images?: string[]
}

export interface Comment {
  id: string
  user: string
  avatar: string
  time: string
  body: string
  likes: number
}

export const POSTS: Post[] = [
  {
    id: '1',
    user: '田中 誠一', userId: 'tanaka', avatar: '田', time: '15分前',
    content: '本日の練習でマスワリ達成！！ブレイクからの流れが完璧にハマった 🎱\n\nいつも意識してるのは手玉の速度管理。今日は全球ポジションが決まってめちゃくちゃ気持ちよかった。みんなもマスワリ狙って練習してみて！',
    likes: 42, game: '9ボール', liked: false,
    comments: [
      { id: 'c1', user: '鈴木 裕子', avatar: '鈴', time: '10分前', body: 'すごい！おめでとうございます🎉 手玉コントロールが大事ですよね', likes: 5 },
      { id: 'c2', user: '山田 健太', avatar: '山', time: '8分前',  body: 'ナイスラン！どのテーブルで？', likes: 3 },
      { id: 'c3', user: '林 大介',   avatar: '林', time: '5分前',  body: 'ブレイクからの配置教えてほしい！', likes: 2 },
    ],
  },
  {
    id: '2',
    user: '池袋ビリヤードサークル', userId: 'ikebukuro-bc', avatar: '池', time: '2時間前',
    content: '毎週土曜19:00からの定例戦、参加者募集中です！初心者大歓迎。今週は9ボール&8ボール混合戦の予定🎱\n\n参加費無料、見学だけでもOKです。お気軽にどうぞ！',
    likes: 31, game: 'イベント', liked: true,
    comments: [
      { id: 'c4', user: '中村 翔', avatar: '中', time: '1時間前', body: '参加します！初心者でも大丈夫ですか？', likes: 1 },
      { id: 'c5', user: '池袋ビリヤードサークル', avatar: '池', time: '55分前', body: 'もちろん大歓迎です！気軽にどうぞ 😊', likes: 2 },
    ],
  },
  {
    id: '3',
    user: 'プロ解説 by 山田健太', userId: 'yamada-pro', avatar: '山', time: '昨日',
    content: 'ポジションプレーで大事なのはスピードコントロール。先玉を入れることに意識を向けすぎてバタバタしてる人が多い。まず手玉の動きをイメージしてからショット。\n\n練習のコツ：テーブルを縦三分割してゾーン別に練習すると効率UP。',
    likes: 118, game: 'テクニック', liked: false,
    comments: [
      { id: 'c6', user: '佐藤 剛',   avatar: '佐', time: '20時間前', body: 'とても参考になります！ゾーン練習試してみます', likes: 8 },
      { id: 'c7', user: '鈴木 裕子', avatar: '鈴', time: '18時間前', body: '手玉のイメージ、大切ですよね。いつも先玉優先になってました', likes: 12 },
      { id: 'c8', user: '田中 誠一', avatar: '田', time: '15時間前', body: '山田プロに直接聞けるのすごい！', likes: 6 },
    ],
  },
  {
    id: '4',
    user: '鈴木 裕子', userId: 'suzuki', avatar: '鈴', time: '2日前',
    content: '大阪の大会で準優勝！決勝は惜しかったけど、また頑張ります💪\n\n応援ありがとうございました！次は全日本を目指します。',
    likes: 86, game: '8ボール', liked: false,
    comments: [
      { id: 'c9', user: '山田 健太', avatar: '山', time: '2日前', body: '準優勝おめでとう！決勝の試合見てたよ、素晴らしかった！', likes: 15 },
      { id: 'c10', user: '田中 誠一', avatar: '田', time: '2日前', body: 'おめでとうございます！全日本頑張って！', likes: 9 },
    ],
  },
]
