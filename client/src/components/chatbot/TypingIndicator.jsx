export default function TypingIndicator() {
  return (
    <div className="flex gap-1.5 items-center px-4 py-3 rounded-2xl rounded-tl-sm self-start"
      style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', maxWidth: '70px' }}>
      <div className="typing-dot" />
      <div className="typing-dot" />
      <div className="typing-dot" />
    </div>
  );
}
