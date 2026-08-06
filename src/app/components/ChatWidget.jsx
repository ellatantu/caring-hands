'use client'

import { useState, useRef, useEffect } from 'react'

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [showCallbackForm, setShowCallbackForm] = useState(false)
  const [callbackForm, setCallbackForm] = useState({ name: '', phone: '' })
  const [callbackStatus, setCallbackStatus] = useState('idle')
  const [fieldErrors, setFieldErrors] = useState({ name: false, phone: false })
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hi there! I'm Hannah with Caring Hands Caregiver. How can I help you or your loved one today?" }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = input
    setMessages((prev) => [...prev, { role: 'user', text: userMessage }])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage })
      })
      const data = await res.json()
      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }])
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', text: "Something went wrong. Please call us at (703) 395-1701." }])
    } finally {
      setLoading(false)
    }
  }

  const submitCallback = async (e) => {
    e.preventDefault()

    const nameEmpty = !callbackForm.name.trim()
    const phoneEmpty = !callbackForm.phone.trim()

    if (nameEmpty || phoneEmpty) {
      setFieldErrors({ name: nameEmpty, phone: phoneEmpty })
      return
    }

    setFieldErrors({ name: false, phone: false })
    setCallbackStatus('loading')

    try {
      const res = await fetch('/api/send-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: callbackForm.name,
          email: 'chatwidget@caringhandscaregiver.com',
          phone: callbackForm.phone,
          message: 'This person requested a callback via the website chat widget.'
        })
      })

      if (res.ok) {
        setCallbackStatus('success')
        setMessages((prev) => [...prev, { role: 'assistant', text: `Thanks ${callbackForm.name}! Our team will call you at ${callbackForm.phone} soon.` }])
        setShowCallbackForm(false)
        setCallbackForm({ name: '', phone: '' })
      } else {
        setCallbackStatus('error')
      }
    } catch {
      setCallbackStatus('error')
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-2xl transition"
        aria-label="Chat with us"
      >
        {open ? '✕' : '💬'}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 max-w-[90vw] bg-white rounded-2xl shadow-2xl border flex flex-col h-[28rem]">
          <div className="bg-[var(--accent)] text-white p-4 rounded-t-2xl">
            <p className="font-semibold">Caring Hands Assistant</p>
            <p className="text-xs text-blue-100">General questions only — call us for anything urgent</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            {messages.map((msg, i) => (
              <div key={i} className={`max-w-[85%] p-3 rounded-xl text-sm ${
                msg.role === 'user'
                  ? 'bg-[var(--accent)] text-white self-end'
                  : 'bg-gray-100 text-gray-800 self-start'
              }`}>
                {msg.text}
              </div>
            ))}
            {loading && <div className="text-gray-400 text-sm self-start">Typing...</div>}
            <div ref={endRef}></div>
          </div>

          {showCallbackForm ? (
            <form onSubmit={submitCallback} className="p-3 border-t flex flex-col gap-2">
              {callbackStatus === 'error' && (
                <p className="text-red-600 text-xs font-medium">
                  Please fill in the highlighted field(s) below before submitting.
                </p>
              )}

              <div>
                <input
                  placeholder="Your Name *"
                  value={callbackForm.name}
                  onChange={(e) => {
                    setCallbackForm({ ...callbackForm, name: e.target.value })
                    if (fieldErrors.name && e.target.value.trim()) setFieldErrors({ ...fieldErrors, name: false })
                  }}
                  className={`w-full border rounded-lg px-3 py-2 text-sm transition ${
                    fieldErrors.name ? 'border-red-500 bg-red-50 placeholder-red-400' : 'border-gray-300'
                  }`}
                />
                {fieldErrors.name && <p className="text-red-500 text-xs mt-1">Name is required</p>}
              </div>

              <div>
                <input
                  placeholder="Your Phone Number *"
                  value={callbackForm.phone}
                  onChange={(e) => {
                    setCallbackForm({ ...callbackForm, phone: e.target.value })
                    if (fieldErrors.phone && e.target.value.trim()) setFieldErrors({ ...fieldErrors, phone: false })
                  }}
                  className={`w-full border rounded-lg px-3 py-2 text-sm transition ${
                    fieldErrors.phone ? 'border-red-500 bg-red-50 placeholder-red-400' : 'border-gray-300'
                  }`}
                />
                {fieldErrors.phone && <p className="text-red-500 text-xs mt-1">Phone number is required</p>}
              </div>

              <div className="flex gap-2 mt-1">
                <button
                  type="button"
                  onClick={() => { setShowCallbackForm(false); setFieldErrors({ name: false, phone: false }) }}
                  className="flex-1 border rounded-lg py-2 text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={callbackStatus === 'loading'}
                  className="flex-1 bg-[var(--accent)] text-white rounded-lg py-2 text-sm font-semibold disabled:opacity-50"
                >
                  {callbackStatus === 'loading' ? 'Sending...' : 'Submit'}
                </button>
              </div>
            </form>
          ) : (
            <>
              <button
                onClick={() => setShowCallbackForm(true)}
                className="mx-3 mb-2 bg-gradient-to-r from-[var(--accent)] to-[var(--accent-hover)] text-white text-sm font-semibold py-2.5 rounded-lg hover:shadow-md hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
              >
                🙋 Yes, Call Me Back!
              </button>
              <form onSubmit={sendMessage} className="p-3 border-t flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 border rounded-lg px-3 py-2 text-sm"
                />
                <button type="submit" disabled={loading} className="bg-[var(--accent)] text-white px-4 py-2 rounded-lg text-sm font-semibold disabled:opacity-50">
                  Send
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </>
  )
}