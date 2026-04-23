export interface Product {
  id: string
  name: string
  brand: string
  price: number
  condition: '新品' | '未使用' | '美品' | '良品' | '中古'
  seller: string
  sellerRating: number
  sellerSales: number
  sellerAvatar: string
  rating: number
  reviews: number
  tag: 'C2C' | 'ショップ'
  tagColor: string
  category: string
  description: string
  specs: { label: string; value: string }[]
  liked: boolean
  views: number
  listedDate: string
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'MEZZ EC9-KW',
    brand: 'MEZZ',
    price: 68000,
    condition: '美品',
    seller: 'yamada_k',
    sellerRating: 4.9,
    sellerSales: 12,
    sellerAvatar: '山',
    rating: 4.8,
    reviews: 24,
    tag: 'C2C',
    tagColor: '#00c96b',
    category: 'キュー',
    description: '2023年購入。使用回数は10回程度でほぼ美品です。先角のみ若干使用感あり。専用ケース付き。購入時の保証書も付属しています。個人的に使用しなくなったため出品します。',
    specs: [
      { label: '重量',   value: '19.5oz' },
      { label: '長さ',   value: '145cm' },
      { label: 'ジョイント', value: '3/8×10' },
      { label: 'バット材', value: 'カナディアンメープル' },
      { label: 'ラップ',  value: 'アイリッシュリネン' },
      { label: '付属品',  value: 'ハードケース、保証書' },
    ],
    liked: false,
    views: 142,
    listedDate: '2日前',
  },
  {
    id: '2',
    name: 'Adam X5',
    brand: 'Adam',
    price: 45000,
    condition: '中古',
    seller: 'pool_shop_osaka',
    sellerRating: 4.9,
    sellerSales: 148,
    sellerAvatar: '大',
    rating: 4.9,
    reviews: 142,
    tag: 'ショップ',
    tagColor: '#c9a227',
    category: 'キュー',
    description: '大阪の公認ショップが販売。中古品ですが全体的にきれいな状態です。プロも愛用するアダムの定番モデル。ショップ保証6ヶ月付き。',
    specs: [
      { label: '重量',   value: '19oz' },
      { label: '長さ',   value: '147cm' },
      { label: 'ジョイント', value: '3/8×10' },
      { label: 'バット材', value: 'カナディアンメープル' },
      { label: 'ラップ',  value: 'レザー' },
      { label: '付属品',  value: 'ソフトケース、6ヶ月保証' },
    ],
    liked: true,
    views: 310,
    listedDate: '4日前',
  },
  {
    id: '3',
    name: 'Predator 314³',
    brand: 'Predator',
    price: 22000,
    condition: '未使用',
    seller: 'billiard_pro',
    sellerRating: 5.0,
    sellerSales: 8,
    sellerAvatar: '鈴',
    rating: 5.0,
    reviews: 8,
    tag: 'C2C',
    tagColor: '#00c96b',
    category: 'シャフト',
    description: '購入しましたが使用前に別のシャフトを購入したため未使用のまま出品します。封を開けていない新品同様の状態です。Predator社の最新モデル。',
    specs: [
      { label: '直径',   value: '12.9mm' },
      { label: '長さ',   value: '71cm' },
      { label: 'ジョイント', value: '3/8×10' },
      { label: '素材',   value: '低撓みカーボン繊維複合' },
      { label: 'チップ', value: 'Victory tip' },
      { label: '付属品', value: '純正ケース、未開封' },
    ],
    liked: false,
    views: 89,
    listedDate: '1日前',
  },
  {
    id: '4',
    name: 'Viking A211',
    brand: 'Viking',
    price: 31500,
    condition: '良品',
    seller: 'tokyo_cue',
    sellerRating: 4.7,
    sellerSales: 33,
    sellerAvatar: '東',
    rating: 4.7,
    reviews: 33,
    tag: 'ショップ',
    tagColor: '#c9a227',
    category: 'キュー',
    description: '東京の専門店による出品。細部まで丁寧にメンテナンス済み。ヴァイキングらしい上品なデザインと安定した打感が特徴のモデルです。',
    specs: [
      { label: '重量',   value: '18.5oz' },
      { label: '長さ',   value: '146cm' },
      { label: 'ジョイント', value: '5/16×18' },
      { label: 'バット材', value: 'カナディアンメープル' },
      { label: 'ラップ',  value: 'ベルジアンリネン' },
      { label: '付属品',  value: 'ソフトケース' },
    ],
    liked: false,
    views: 67,
    listedDate: '5日前',
  },
]
