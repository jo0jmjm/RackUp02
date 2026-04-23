import { notFound } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { SAMPLE_PRODUCTS } from '@/lib/sampleData'
import ProductDetail from './ProductDetail'

export const dynamic = 'force-dynamic'

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const { data: p } = await supabase.from('products').select('*').eq('id', params.id).single()
  const product = p ?? SAMPLE_PRODUCTS.find((s: any) => s.id === params.id)
  if (!product) notFound()
  return <ProductDetail product={product} />
}
