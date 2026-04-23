'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AppHeader from '@/components/AppHeader'
import BottomNav from '@/components/BottomNav'
import { useToast } from '@/components/Toast'
import { Camera, Plus, Check, X } from 'lucide-react'

const CATEGORIES = ['キュー', 'シャフト', 'ケース', 'チョーク', 'グローブ', 'アクセサリー', 'その他']
const CONDITIONS = ['新品', '未使用', '美品', '良品', '中古']

export default function SellPage() {
  const router = useRouter()
  const { success, error } = useToast()
  const [form, setForm] = useState({
    name: '', brand: '', price: '', category: 'キュー', condition: '良品',
    description: '', seller_name: '',
  })
  const [saving, setSaving] = useState(false)
  const set = (k: string, v: string) => setForm(prev => ({ ...prev, [k]: v }))

  const handleSubmit = async () => {
    if (!form.name || !form.price || !form.seller_name) {
      error('商品名・価格・出品者名は必須です')
      return
    }
    if (isNaN(Number(form.price)) || Number(form.price) <= 0) {
      error('価格を正しく入力してください')
      return
    }
    setSaving(true)
    await new Promise(r => setTimeout(r, 900))
    setSaving(false)
    success('出品しました！', form.name)
    router.push('/market')
  }

  const Field = ({ label, name, placeholder = '', type = 'text' }: { label: string; name: string; placeholder?: string; type?: string }) => (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <input type={type} className="form-input" placeholder={placeholder} value={(form as any)[name]} onChange={e => set(name, e.target.value)} />
    </div>
  )

  return (
    <>
      <AppHeader title="商品を出品" backHref="/market" showSearch={false} showBell={false} />
      <main className="main-content">
        <div style={{ padding: '16px 16px 120px' }}>

          {/* Photo upload area */}
          <div style={{ marginBottom: 20 }}>
            <p className="form-label">写真</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <div style={{ width: 90, height: 90, borderRadius: 14, border: '2px dashed var(--border)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', background: 'var(--bg-card)', gap: 6 }}
                onClick={() => error('写真アップロードはSupabase Storageと連携後に有効化されます')}>
                <Camera size={22} color="var(--text-muted)" />
                <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>追加</span>
              </div>
              <div style={{ flex: 1, padding: '10px 14px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6, display: 'flex', alignItems: 'center' }}>
                写真を追加すると購入者に見てもらいやすくなります（最大10枚）
              </div>
            </div>
          </div>

          <Field label="商品名 *"   name="name"        placeholder="例: MEZZ EC9-KW シャフト付き" />
          <Field label="ブランド"   name="brand"       placeholder="例: MEZZ, ADAM JAPAN" />
          <Field label="価格 (円) *" name="price"      placeholder="例: 85000" type="number" />

          <div className="form-group">
            <label className="form-label">カテゴリ</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {CATEGORIES.map(c => (
                <button key={c} type="button" onClick={() => set('category', c)} style={{ padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: form.category === c ? 'var(--accent-green)' : 'var(--bg-elevated)', color: form.category === c ? '#040a06' : 'var(--text-secondary)', border: form.category === c ? 'none' : '1px solid var(--border)', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>{c}</button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">状態</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {CONDITIONS.map(c => (
                <button key={c} type="button" onClick={() => set('condition', c)} style={{ padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: form.condition === c ? 'var(--accent-gold)' : 'var(--bg-elevated)', color: form.condition === c ? '#040a06' : 'var(--text-secondary)', border: form.condition === c ? 'none' : '1px solid var(--border)', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>{c}</button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">商品説明</label>
            <textarea className="form-input" rows={5} placeholder="商品の状態・特徴・付属品など詳しく書くと売れやすくなります" value={form.description} onChange={e => set('description', e.target.value)} />
          </div>

          <Field label="出品者名 *" name="seller_name" placeholder="表示される名前" />

          {/* Tips */}
          <div style={{ padding: '12px 14px', background: 'rgba(0,201,107,0.06)', border: '1px solid rgba(0,201,107,0.2)', borderRadius: 12, marginTop: 4 }}>
            <p style={{ fontSize: 12, color: 'var(--accent-green)', fontWeight: 700, marginBottom: 6 }}>出品のコツ</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {['写真を多く追加すると早く売れます', '状態を正確に記載すると信頼度UP', '送料・発送方法も説明に書くと親切'].map((tip, i) => (
                <p key={i} style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', gap: 6 }}>
                  <span style={{ color: 'var(--accent-green)' }}>✓</span>{tip}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Submit bar */}
        <div style={{ position: 'fixed', bottom: 'var(--nav-height)', left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430, padding: '12px 16px', background: 'var(--bg-surface)', borderTop: '1px solid var(--border)', zIndex: 80, display: 'flex', gap: 10 }}>
          <button onClick={() => router.back()} className="btn-outline" style={{ flex: 1, justifyContent: 'center' }}>
            <X size={15} /> キャンセル
          </button>
          <button onClick={handleSubmit} disabled={saving} className="btn-primary" style={{ flex: 2, justifyContent: 'center', fontSize: 15 }}>
            {saving ? '出品中…' : <><Check size={15} strokeWidth={2.5} /> 出品する</>}
          </button>
        </div>
      </main>
      <BottomNav />
    </>
  )
}
