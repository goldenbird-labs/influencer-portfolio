import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, MessageCircle, RotateCcw } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const SUGGESTIONS = [
  'What collaborations does Sophia do?',
  'How can my brand work with Sophia?',
  'What are her rates?',
  "Tell me about Sophia's audience",
]

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 px-4 py-2">
      <div className="w-7 h-7 rounded-full bg-[#FAF8F5] border border-[#E8E8E4] flex items-center justify-center shrink-0 text-xs font-display font-semibold text-[#C4A265]">
        S
      </div>
      <div className="bg-[#FAF8F5] border border-[#E8E8E4] px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1.5 items-center">
        <div className="typing-dot" />
        <div className="typing-dot" />
        <div className="typing-dot" />
      </div>
    </div>
  )
}

function Message({ msg }) {
  const isUser = msg.role === 'user'
  return (
    <div className={`flex items-end gap-2 px-4 py-1.5 ${isUser ? 'flex-row-reverse' : ''}`}>
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-[#FAF8F5] border border-[#E8E8E4] flex items-center justify-center shrink-0 text-xs font-display font-semibold text-[#C4A265]">
          S
        </div>
      )}
      <div
        className={`max-w-[78%] px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? 'bg-[#0D0D0D] text-white rounded-2xl rounded-br-sm'
            : 'bg-[#FAF8F5] border border-[#E8E8E4] text-[#0D0D0D] rounded-2xl rounded-bl-sm prose-chat'
        } ${msg.isError ? 'bg-red-50 border-red-200 text-red-600' : ''}`}
      >
        {isUser ? msg.content : (
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
        )}
      </div>
    </div>
  )
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [streaming, setStreaming] = useState('')
  const [showBadge, setShowBadge] = useState(false)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    const t = setTimeout(() => setShowBadge(true), 6000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, streaming])

  useEffect(() => {
    if (open && !loading) inputRef.current?.focus()
  }, [open, loading])

  const stripLeadData = text =>
    text.replace(/\nLEAD_DATA:\{.*?\}/s, '').replace(/LEAD_DATA:\{.*?\}/s, '').trim()

  const sendMessage = useCallback(async (content) => {
    if (!content.trim() || loading) return
    const userMsg = { role: 'user', content }
    const updated = [...messages, userMsg]
    setMessages(updated)
    setInput('')
    setLoading(true)
    setStreaming('')

    let full = ''
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updated.map(({ role, content }) => ({ role, content })) }),
      })
      if (!res.ok) throw new Error((await res.json()).error || 'Server error')

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        for (const line of decoder.decode(value).split('\n')) {
          if (!line.startsWith('data: ')) continue
          const payload = line.slice(6)
          if (payload === '[DONE]') break
          try {
            const { content: c, error } = JSON.parse(payload)
            if (error) throw new Error(error)
            full += c
            setStreaming(stripLeadData(full))
          } catch {}
        }
      }
      setStreaming('')
      setMessages(prev => [...prev, { role: 'assistant', content: stripLeadData(full) }])
    } catch (err) {
      setStreaming('')
      setMessages(prev => [...prev, { role: 'assistant', content: `Sorry, something went wrong: ${err.message}`, isError: true }])
    } finally {
      setLoading(false)
    }
  }, [messages, loading])

  const handleKey = e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input) }
  }

  const showWelcome = messages.length === 0 && !streaming

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-3">
      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="chat-panel w-[340px] sm:w-[380px] rounded-2xl overflow-hidden flex flex-col"
            style={{ height: '560px' }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E8E8E4] bg-white">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C4A265] to-[#9E7A40] flex items-center justify-center font-display font-semibold text-white text-sm">
                S
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm text-[#0D0D0D]">Sophia's Assistant</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="text-[11px] text-[#6B6B6B]">Online · Typically replies instantly</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {messages.length > 0 && (
                  <button
                    onClick={() => { setMessages([]); setStreaming('') }}
                    className="text-[#6B6B6B] hover:text-[#C4A265] transition-colors p-1"
                    title="New conversation"
                  >
                    <RotateCcw size={14} />
                  </button>
                )}
                <button onClick={() => setOpen(false)} className="text-[#6B6B6B] hover:text-[#0D0D0D] transition-colors p-1">
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto py-4 bg-white" style={{ scrollbarWidth: 'thin' }}>
              {showWelcome ? (
                <div className="flex flex-col items-center text-center px-6 pt-6 pb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#C4A265] to-[#9E7A40] flex items-center justify-center font-display font-semibold text-white text-2xl mb-4 shadow-lg">
                    S
                  </div>
                  <h3 className="heading-display text-2xl text-[#0D0D0D] mb-2">Hi, I'm Sophia's AI</h3>
                  <p className="text-sm text-[#6B6B6B] leading-relaxed mb-6">
                    Ask me anything about Sophia — collaborations, rates, content style, or how to get in touch.
                  </p>
                  <p className="text-[10px] tracking-[0.15em] uppercase text-[#C4A265] mb-3">Try asking</p>
                  <div className="flex flex-col gap-2 w-full">
                    {SUGGESTIONS.map(s => (
                      <button
                        key={s}
                        onClick={() => sendMessage(s)}
                        className="text-left text-sm px-4 py-3 border border-[#E8E8E4] rounded-xl hover:border-[#C4A265] hover:bg-[#FAF8F5] transition-all duration-200 text-[#0D0D0D]"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col">
                  {messages.map((msg, i) => <Message key={i} msg={msg} />)}
                  {streaming && <Message msg={{ role: 'assistant', content: streaming }} />}
                  {loading && !streaming && <TypingIndicator />}
                  <div ref={bottomRef} />
                </div>
              )}
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-[#E8E8E4] bg-white">
              <div className="flex items-end gap-2 bg-[#FAF8F5] border border-[#E8E8E4] rounded-xl px-4 py-2.5 focus-within:border-[#C4A265] transition-colors">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="Ask anything…"
                  rows={1}
                  disabled={loading}
                  className="flex-1 bg-transparent border-none outline-none resize-none text-sm text-[#0D0D0D] placeholder-[#aaa] font-sans max-h-24"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                />
                <button
                  onClick={() => sendMessage(input)}
                  disabled={!input.trim() || loading}
                  className="w-8 h-8 rounded-lg bg-[#0D0D0D] flex items-center justify-center shrink-0 disabled:bg-[#E8E8E4] disabled:cursor-not-allowed transition-colors hover:bg-[#333]"
                >
                  <Send size={13} className="text-white" />
                </button>
              </div>
              <p className="text-center text-[10px] text-[#aaa] mt-2">Powered by GPT · Enter to send</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating trigger */}
      <motion.button
        onClick={() => { setOpen(o => !o); setShowBadge(false) }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex items-center gap-2.5 px-5 py-3 rounded-full text-white text-sm font-medium shadow-xl transition-all duration-200"
        style={{
          background: 'linear-gradient(135deg, #C4A265 0%, #9E7A40 100%)',
          boxShadow: '0 4px 24px rgba(196,162,101,0.5)',
        }}
      >
        {/* Pulse */}
        {!open && <span className="absolute inset-0 rounded-full animate-ping bg-[#C4A265] opacity-20 pointer-events-none" />}

        {/* Badge */}
        <AnimatePresence>
          {showBadge && !open && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 border-2 border-white text-[9px] font-bold text-white flex items-center justify-center"
            >
              1
            </motion.span>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <X size={18} />
            </motion.span>
          ) : (
            <motion.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }} className="flex items-center gap-2">
              <MessageCircle size={17} />
              Chat with the team
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
