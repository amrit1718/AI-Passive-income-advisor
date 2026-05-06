import { motion } from 'framer-motion';

export default function ChatBubble({ role, content }) {
  const isUser = role === 'user';
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[82%] px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap rounded-2xl ${
        isUser ? 'rounded-br-sm text-white font-medium' : 'rounded-tl-sm text-[var(--text-primary)]'
      }`}
        style={isUser
          ? { background: '#16A34A' }
          : { background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
        {content}
      </div>
    </motion.div>
  );
}
