export interface Player {
  id: string
  name: string
  avatar: string
  handle: string
  location: string
  level: number
  rating: number
  rank: number
  games: string[]
  bio: string
  stats: {
    matches: number
    wins: number
    winRate: number
    avgScore: number
    maxStreak: number
    masWari: number
  }
  recentMatches: {
    opponent: string
    result: 'WIN' | 'LOSE'
    score: string
    game: string
    date: string
  }[]
  achievements: { icon: string; label: string; locked: boolean }[]
  following: boolean
}

export const PLAYERS: Player[] = [
  {
    id: 'yamada', name: '山田 健太', avatar: '山', handle: 'yamada_k',
    location: '東京都', level: 28, rating: 2840, rank: 1,
    games: ['9ボール', '8ボール'],
    bio: 'JPBAプロ。9ボールを中心に活動。ブレイクの精度を日々磨き中。\n「ビリヤードは頭と体のスポーツ」',
    stats: { matches: 412, wins: 342, winRate: 83, avgScore: 4.6, maxStreak: 18, masWari: 34 },
    recentMatches: [
      { opponent: 'あなた',   result: 'WIN',  score: '5-3', game: '9B', date: '今日' },
      { opponent: '鈴木 裕子',result: 'WIN',  score: '5-2', game: '9B', date: '昨日' },
      { opponent: '田中 誠一',result: 'WIN',  score: '5-4', game: '8B', date: '3日前' },
    ],
    achievements: [
      { icon: '🏆', label: '全日本優勝',  locked: false },
      { icon: '🎯', label: 'マスワリ30+', locked: false },
      { icon: '🔥', label: '18連勝',      locked: false },
      { icon: '⭐', label: 'レート2500+', locked: false },
      { icon: '👑', label: 'JPBA GP優勝', locked: false },
    ],
    following: false,
  },
  {
    id: 'suzuki', name: '鈴木 裕子', avatar: '鈴', handle: 'suzuki_y',
    location: '大阪府', level: 22, rating: 2715, rank: 2,
    games: ['8ボール', '9ボール'],
    bio: '関西を中心に活動中。守備的なプレースタイルが得意です。\n女性プレイヤーが増えると嬉しいな🎱',
    stats: { matches: 318, wins: 245, winRate: 77, avgScore: 4.1, maxStreak: 11, masWari: 18 },
    recentMatches: [
      { opponent: '田中 誠一', result: 'WIN',  score: '5-3', game: '8B', date: '昨日' },
      { opponent: 'あなた',    result: 'WIN',  score: '5-1', game: '8B', date: '3日前' },
      { opponent: '中村 翔',   result: 'LOSE', score: '4-5', game: '9B', date: '5日前' },
    ],
    achievements: [
      { icon: '🏆', label: '大会優勝',   locked: false },
      { icon: '🎯', label: 'マスワリ',   locked: false },
      { icon: '🔥', label: '10連勝',     locked: false },
      { icon: '⭐', label: 'レート2500', locked: true  },
    ],
    following: true,
  },
  {
    id: 'tanaka', name: '田中 誠一', avatar: '田', handle: 'tanaka_s',
    location: '群馬県', level: 18, rating: 2698, rank: 3,
    games: ['9ボール'],
    bio: '高崎在住。週4でビリヤード場に通ってます。\n最近マスワリ達成できました🎱',
    stats: { matches: 248, wins: 178, winRate: 72, avgScore: 3.9, maxStreak: 8, masWari: 6 },
    recentMatches: [
      { opponent: 'あなた',    result: 'LOSE', score: '3-5', game: '9B', date: '今日' },
      { opponent: '鈴木 裕子', result: 'LOSE', score: '3-5', game: '8B', date: '昨日' },
      { opponent: '松本 健',   result: 'WIN',  score: '5-2', game: '9B', date: '3日前' },
    ],
    achievements: [
      { icon: '🎯', label: 'マスワリ',  locked: false },
      { icon: '🔥', label: '8連勝',     locked: false },
      { icon: '⭐', label: 'レート2000',locked: false },
      { icon: '🏆', label: '大会優勝',  locked: true  },
    ],
    following: false,
  },
]
