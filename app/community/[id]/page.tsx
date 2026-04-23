import { notFound } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { SAMPLE_POSTS } from '@/lib/sampleData'
import PostDetail from './PostDetail'

export const dynamic = 'force-dynamic'

export default async function PostDetailPage({ params }: { params: { id: string } }) {
  const { data: post } = await supabase
    .from('posts')
    .select('*, comments(*)')
    .eq('id', params.id)
    .single()

  const rawPost = post ?? SAMPLE_POSTS.find((s: any) => s.id === params.id)
  if (!rawPost) notFound()
  const postData = rawPost

  // Shape data for PostDetail component
  const shaped = {
    id:       post.id,
    user:     post.user_name,
    userId:   post.player_id ?? post.id,
    avatar:   post.user_avatar || post.user_name[0],
    time:     new Date(post.created_at).toLocaleDateString('ja-JP'),
    content:  post.content,
    likes:    post.likes ?? 0,
    game:     post.game_tag,
    liked:    false,
    comments: (post.comments ?? []).map((c: any) => ({
      id:     c.id,
      user:   c.user_name,
      avatar: c.user_avatar || c.user_name[0],
      time:   new Date(c.created_at).toLocaleDateString('ja-JP'),
      body:   c.body,
      likes:  c.likes ?? 0,
    })),
  }

  return <PostDetail post={shaped} />
}
