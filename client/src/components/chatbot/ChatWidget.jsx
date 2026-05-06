import { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Mic, MicOff, Trash2 } from 'lucide-react';
import useStore from '../../store/useStore';
import { useChat } from '../../hooks/useAI';
import { useVoice } from '../../hooks/useVoice';
import TypingIndicator from './TypingIndicator';
import ChatBubble from './ChatBubble';

const QUICK_REPLIES = [
  'Best strategy for ₹10K/month?',
  'Explain REITs simply',
  'Low risk options for beginners',
  'How to start investing today?',
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const { chatHistory, clearChat } = useStore();
  const { sendMessage, streaming } = useChat();
  const { listening, supported, startListening, stopListening } = useVoice(t => setInput(t));

  useEffect(() => {
    if (open) messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, open]);

  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);

  const handleSend = async text => {
    const msg = (text || input).trim();
    if (!msg) return;
    setInput('');
    await sendMessage(msg);
  };

  const showTyping = streaming && chatHistory[chatHistory.length - 1]?.content === '';

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="absolute bottom-20 right-0 flex flex-col rounded-2xl overflow-hidden"
            style={{
              width: 360, height: 520,
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              boxShadow: '0 12px 40px rgba(0,0,0,0.12)',
            }}>

            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ background: '#16A34A' }}>W</div>
                <div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">Wealth AI</div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] text-[var(--text-secondary)]">Online · Grok AI</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-1">
                <button onClick={clearChat} title="Clear chat"
                  className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] transition-all">
                  <Trash2 size={13} />
                </button>
                <button onClick={() => setOpen(false)}
                  className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] transition-all">
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
              {chatHistory.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-center px-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-xl font-bold mb-3"
                    style={{ background: '#16A34A' }}>W</div>
                  <p className="font-semibold text-sm text-[var(--text-primary)] mb-1">Hi! I'm Wealth AI</p>
                  <p className="text-xs text-[var(--text-secondary)] mb-5">Your personal passive income advisor. Ask me anything!</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {QUICK_REPLIES.map(q => (
                      <button key={q} onClick={() => handleSend(q)}
                        className="text-xs px-3 py-1.5 rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:border-[#16A34A] hover:text-[#16A34A] hover:bg-[#F0FDF4] transition-all">
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {chatHistory.map((msg, i) => (
                msg.content === '' && streaming
                  ? <TypingIndicator key={i} />
                  : <ChatBubble key={i} role={msg.role} content={msg.content} />
              ))}
              {showTyping && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies when messages exist */}
            {chatHistory.length > 0 && !streaming && (
              <div className="px-3 pb-2 flex gap-2 overflow-x-auto">
                {QUICK_REPLIES.slice(0, 3).map(q => (
                  <button key={q} onClick={() => handleSend(q)}
                    className="text-[10px] whitespace-nowrap px-2.5 py-1 rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:text-[#16A34A] hover:border-[#16A34A] transition-all flex-shrink-0">
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-[var(--border)]">
              <form onSubmit={e => { e.preventDefault(); handleSend(); }} className="flex gap-2">
                <input ref={inputRef} type="text" value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Ask about passive income…"
                  disabled={streaming}
                  className="input-field flex-1 py-2 text-sm" />
                {supported && (
                  <button type="button" onClick={listening ? stopListening : startListening}
                    className="p-2 rounded-xl border transition-all"
                    style={listening
                      ? { borderColor:'#DC2626', color:'#DC2626', background:'#FEF2F2' }
                      : { borderColor:'var(--border)', color:'var(--text-secondary)' }}>
                    {listening ? <MicOff size={15} /> : <Mic size={15} />}
                  </button>
                )}
                <button type="submit" disabled={!input.trim() || streaming}
                  className="p-2 rounded-xl text-white transition-all disabled:opacity-40"
                  style={{ background: '#16A34A' }}>
                  <Send size={15} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <motion.button onClick={() => setOpen(o => !o)}
        className="relative w-13 h-13 rounded-full flex items-center justify-center text-white shadow-green"
        style={{ width: 52, height: 52, background: '#16A34A' }}
        whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}>
        {!open && <div className="chat-fab-ring" />}
        <AnimatePresence mode="wait">
          <motion.div key={open ? 'x' : 'chat'}
            initial={{ rotate: -80, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 80, opacity: 0 }}
            transition={{ duration: 0.18 }}>
            {open ? <X size={20} /> : <MessageCircle size={20} />}
          </motion.div>
        </AnimatePresence>
        {chatHistory.length > 0 && !open && (
          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 flex items-center justify-center">
            <span className="text-[8px] font-bold text-white">{Math.min(chatHistory.length, 9)}</span>
          </div>
        )}
      </motion.button>
    </div>
  );
}
