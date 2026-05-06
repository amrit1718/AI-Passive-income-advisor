import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '', hover = true, onClick, id }) {
  return (
    <motion.div
      id={id}
      className={`card ${hover ? 'card-lift' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}
