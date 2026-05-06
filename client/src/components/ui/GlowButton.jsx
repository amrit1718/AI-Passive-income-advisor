import { useRef } from 'react';
import { motion } from 'framer-motion';

export default function GlowButton({ children, onClick, className = '', type = 'button', disabled = false, variant = 'green', size = 'md' }) {
  const btnRef = useRef(null);

  const sizes = { sm: 'px-4 py-2 text-sm', md: 'px-5 py-2.5 text-sm', lg: 'px-6 py-3 text-base' };
  const variants = { green: 'btn-green', outline: 'btn-outline', ghost: 'btn-ghost' };

  const handleClick = (e) => {
    if (disabled) return;
    const btn = btnRef.current;
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const sz = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${sz}px`;
    ripple.style.left = `${e.clientX - rect.left - sz / 2}px`;
    ripple.style.top  = `${e.clientY - rect.top  - sz / 2}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
    onClick?.(e);
  };

  return (
    <motion.button
      ref={btnRef}
      type={type}
      disabled={disabled}
      onClick={handleClick}
      className={`relative overflow-hidden font-semibold transition-all duration-200 ${sizes[size]} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.97 } : {}}
    >
      {children}
    </motion.button>
  );
}
