import { notFound } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { SAMPLE_PLAYERS, SAMPLE_MATCHES } from '@/lib/sampleData'
import PlayerProfile from './PlayerProfile'

export const dynamic = 'force-dynamic'

export default async function PlayerPage({ params }: { params: { id: string } }) {
  const { data: dbPlayer } = await supabase.from('players').select('*').eq('id', params.id).single()
  const p = dbPlayer ?? (SAMPLE_PLAYERS as any[]).find(s => s.id === params.id)
  if (!p) notFound()

  const { data: dbMatches } = await supabase
    .from('matches').select('*')
    .or(`player1_id.eq.${params.id},player2_id.eq.${params.id}`)
    .order('played_at', { ascending: false }).limit(5)

  const rawMatches = (dbMatches && dbMatches.length > 0)
    ? dbMatches
    : (SAMPLE_MATCHES as any[]).filter(m => m.player1_id === params.id || m.player2_id === params.id)

  const recentMatches = rawMatches.map((m: any) => {
    const isP1 = m.player1_id === params.id
    return {
      opponent: isP1 ? m.player2_name : m.player1_name,
      result:   (isP1 ? (m.player1_score > m.player2_score ? 'WIN' : 'LOSE')
                      : (m.player2_score > m.player1_score ? 'WIN' : 'LOSE')) as 'WIN' | 'LOSE',
      score:    isP1 ? `${m.player1_score}–${m.player2_score}` : `${m.player2_score}–${m.player1_score}`,
      game:     m.game_type?.replace('ボール', 'B') ?? '',
      date:     new Date(m.played_at).toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric' }),
    }
  })

  const profile = {
    id: p.id, name: p.name,
    avatar: p.avatar || p.name[0],
    handle: p.handle, location: p.location || '',
    level: p.level, rating: p.rating, rank: p.rank || 0,
    games: p.games || [], bio: p.bio || '', following: false,
    stats: {
      matches:   (p.wins || 0) + (p.losses || 0),
      wins:       p.wins    || 0,
      winRate:    p.wins + p.losses > 0 ? Math.round((p.wins / (p.wins + p.losses)) * 100) : 0,
      avgScore:   0,
      maxStreak:  p.max_streak || 0,
      masWari:    p.mas_wari  || 0,
    },
    recentMatches,
    achievements: [],
  }

  return <PlayerProfile player={profile} />
}
