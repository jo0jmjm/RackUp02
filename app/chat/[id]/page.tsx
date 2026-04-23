'use client'
import { useState, useRef, useEffect } from 'react'
import AppHeader from '@/components/AppHeader'
import { useToast } from '@/components/Toast'
import { Send, Phone, Video, ChevronDown, Image, Swords } from 'lucide-react'
import Link from 'next/link'

const CONVERSATIONS: Record<string, { name: string; avatar: string; online: boolean; messages: Msg[] }> = {
  c1: {
    name: '土方 隼斗', avatar: '🏆', online: true,
    messages: [
      { id: 1, from: 'them', text: 'お疲れ様でした！昨日の試合は接戦でしたね。', time: '昨日 14:30' },
      { id: 2, from: 'me',   text: 'ありがとうございます！土方さんのブレイクが本当に素晴らしくて参考になりました。', time: '昨日 14:32' },
      { id: 3, from: 'them', text: 'ありがとうございます！次の関東オープンも頑張りましょう！', time: '昨日 14:33' },
      { id: 4, from: 'me',   text: 'はい！エントリーしました。またよろしくお願いします！', time: '昨日 14:35' },
      { id: 5, from: 'them', text: 'ありがとうございました！またよろしくお願いします。', time: '3分前' },
    ],
  },
  c2: {
    name: '羅 立文', avatar: '⭐', online: true,
    messages: [
      { id: 1, from: 'them', text: '先週の大会お疲れ様でした！', time: '2日前 10:00' },
      { id: 2, from: 'me',   text: 'お疲れ様でした！羅さんの試合も見てました。素晴らしいランアウトでしたね。', time: '2日前 10:05' },
      { id: 3, from: 'them', text: '次の関東オープン一緒にエントリーしませんか？', time: '1時間前' },
    ],
  },
  c3: {
    name: '田中 誠一', avatar: 'T', online: false,
    messages: [
      { id: 1, from: 'me',   text: 'こんにちは！先5でお手合わせお願いします。', time: '2日前 16:00' },
      { id: 2, from: 'them', text: 'もちろんです！いつ空いてますか？', time: '2日前 16:10' },
      { id: 3, from: 'me',   text: '今週末の土曜日はいかがでしょうか？', time: '2日前 16:12' },
      { id: 4, from: 'them', text: '了解です！当日よろしくお願いします。', time: '昨日 09:00' },
    ],
  },
}

interface Msg { id: number; from: 'me' | 'them'; text: string; time: string; }

export default function ChatConversationPage({ params }: { params: { id: string } }) {
  const { success } = useToast()
  const convo = CONVERSATIONS[params.id] ?? {
    name: 'ユーザー', avatar: '?', online: false,
    messages: [{ id: 1, from: 'them' as const, text: 'こんにちは！', time: 'たった今' }],
  }

  const [messages, setMessages] = useState<Msg[]>(convo.messages)
  const [input, setInput]       = useState('')
  const [sending, setSending]   = useState(false)
  const bottomRef               = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async () => {
    const text = input.trim()
    if (!text) return
    setSending(true)
    const newMsg: Msg = { id: Date.now(), from: 'me', text, time: 'たった今' }
    setMessages(prev => [...prev, newMsg])
    setInput('')
    setSending(false)

    // Simulate reply
    setTimeout(() => {
      const replies: Record<string, string[]> = {
        c1: ['なるほど！', 'ありがとうございます！', 'また練習しましょう！'],
        c2: ['いいですね！', 'ぜひ！', '楽しみにしています'],
        c3: ['了解です！', 'ありがとうございます！', 'よろしくお願いします'],
      }
      const pool = replies[params.id] || ['わかりました！']
      const reply: Msg = { id: Date.now() + 1, from: 'them', text: pool[Math.floor(Math.random() * pool.length)], time: 'たった今' }
      setMessages(prev => [...prev, reply])
    }, 1200)
  }

  const isSameDay = (a: Msg, b: Msg) => a.time.split(' ')[0] === b.time.split(' ')[0]

  return (
    <>
      {/* Custom header with opponent info */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 'var(--header-height)', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)', zIndex: 100, display: 'flex', alignItems: 'center', padding: '0 16px', gap: 12 }}>
        <Link href="/chat" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg-elevated)', textDecoration: 'none', color: 'var(--text-secondary)', flexShrink: 0 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
          <div style={{ position: 'relative' }}>
            <div className="avatar" style={{ width: 36, height: 36, fontSize: typeof convo.avatar === 'string' && convo.avatar.length <= 2 ? 13 : 18, fontWeight: 700, background: 'linear-gradient(135deg,var(--accent-muted),var(--bg-elevated))', color: 'var(--text-primary)' }}>
              {convo.avatar}
            </div>
            {convo.online && <div style={{ position: 'absolute', bottom: 0, right: 0, width: 9, height: 9, borderRadius: '50%', background: 'var(--accent-green)', border: '2px solid var(--bg-surface)' }} />}
          </div>
          <div>
            <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>{convo.name}</p>
            <p style={{ fontSize: 11, color: convo.online ? 'var(--accent-green)' : 'var(--text-muted)' }}>
              {convo.online ? 'オンライン' : 'オフライン'}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          <button onClick={() => success('音声通話は準備中です')} style={{ width: 34, height: 34, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-secondary)' }}>
            <Phone size={15} />
          </button>
          <button onClick={() => success('ビデオ通話は準備中です')} style={{ width: 34, height: 34, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-secondary)' }}>
            <Video size={15} />
          </button>
        </div>
      </div>

      {/* Message list */}
      <div style={{ paddingTop: 'var(--header-height)', paddingBottom: 80, minHeight: '100dvh', background: 'var(--bg-base)' }}>
        {/* Challenge button */}
        <div style={{ padding: '12px 16px', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
          <button onClick={() => success('対戦リクエストを送りました！', convo.name)} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 16px', borderRadius: 20, border: '1px solid rgba(0,201,107,0.3)', background: 'rgba(0,201,107,0.08)', color: 'var(--accent-green)', fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
            <Swords size={13} /> 対戦リクエストを送る
          </button>
        </div>

        <div style={{ padding: '16px' }}>
          {messages.map((msg, i) => {
            const isMe = msg.from === 'me'
            const showDate = i === 0 || !isSameDay(messages[i - 1], msg)
            return (
              <div key={msg.id}>
                {showDate && (
                  <div style={{ textAlign: 'center', marginBottom: 12, marginTop: i > 0 ? 8 : 0 }}>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)', background: 'var(--bg-elevated)', padding: '3px 10px', borderRadius: 10 }}>{msg.time.includes(' ') ? msg.time.split(' ')[0] : ''}</span>
                  </div>
                )}
                <div className="animate-fadeUp" style={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start', marginBottom: 8, gap: 8, alignItems: 'flex-end' }}>
                  {!isMe && (
                    <div className="avatar" style={{ width: 30, height: 30, fontSize: 12, fontWeight: 700, background: 'var(--bg-elevated)', color: 'var(--text-primary)', flexShrink: 0 }}>{convo.avatar}</div>
                  )}
                  <div style={{ maxWidth: '72%' }}>
                    <div style={{
                      padding: '10px 14px', borderRadius: isMe ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                      background: isMe ? 'var(--accent-green)' : 'var(--bg-card)',
                      color: isMe ? '#040a06' : 'var(--text-primary)',
                      fontSize: 14, lineHeight: 1.5,
                      border: isMe ? 'none' : '1px solid var(--border)',
                      boxShadow: isMe ? '0 0 12px rgba(0,201,107,0.25)' : 'none',
                    }}>
                      {msg.text}
                    </div>
                    <p style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4, textAlign: isMe ? 'right' : 'left', padding: '0 4px' }}>
                      {msg.time.includes(' ') ? msg.time.split(' ')[1] : msg.time}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input bar */}
      <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430, padding: '10px 12px', background: 'var(--bg-surface)', borderTop: '1px solid var(--border)', zIndex: 100, display: 'flex', gap: 8, alignItems: 'flex-end' }}>
        <button onClick={() => success('画像送信は準備中です')} style={{ width: 38, height: 38, borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-muted)', flexShrink: 0 }}>
          <Image size={16} />
        </button>
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }}
          placeholder="メッセージを入力…"
          rows={1}
          style={{ flex: 1, padding: '9px 12px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, color: 'var(--text-primary)', fontSize: 14, fontFamily: 'var(--font-body)', outline: 'none', resize: 'none', lineHeight: 1.5, maxHeight: 100, overflowY: 'auto' }}
        />
        <button onClick={handleSend} disabled={!input.trim() || sending} style={{ width: 38, height: 38, borderRadius: 12, border: 'none', background: input.trim() ? 'var(--accent-green)' : 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: input.trim() ? 'pointer' : 'not-allowed', color: input.trim() ? '#040a06' : 'var(--text-muted)', flexShrink: 0, transition: 'all 0.15s', boxShadow: input.trim() ? '0 0 10px rgba(0,201,107,0.3)' : 'none' }}>
          <Send size={16} strokeWidth={2.5} />
        </button>
      </div>
    </>
  )
}
