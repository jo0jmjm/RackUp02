import { notFound } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { SAMPLE_TOURNAMENTS } from '@/lib/sampleData'
import TournamentDetail from './TournamentDetail'

export const dynamic = 'force-dynamic'

export default async function TournamentDetailPage({ params }: { params: { id: string } }) {
  const { data: t } = await supabase.from('tournaments').select('*').eq('id', params.id).single()

  // Fall back to sample data if Supabase empty
  const tournament = t ?? SAMPLE_TOURNAMENTS.find((s: any) => s.id === params.id)
  if (!tournament) notFound()

  const { data: entrants } = await supabase
    .from('tournament_entrants')
    .select('*, players(id, name, avatar, rating)')
    .eq('tournament_id', params.id)
    .order('player_rating', { ascending: false })

  return <TournamentDetail tournament={tournament} entrants={entrants ?? []} />
}
