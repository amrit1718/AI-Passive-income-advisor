const variants = {
  low:           { bg: '#F0FDF4', text: '#16A34A', border: '#BBF7D0', label: 'Low Risk' },
  medium:        { bg: '#FFFBEB', text: '#D97706', border: '#FDE68A', label: 'Med Risk' },
  high:          { bg: '#FEF2F2', text: '#DC2626', border: '#FECACA', label: 'High Risk' },
  passive:       { bg: '#EFF6FF', text: '#2563EB', border: '#BFDBFE', label: 'Passive' },
  'semi-passive':{ bg: '#FFF7ED', text: '#EA580C', border: '#FED7AA', label: 'Semi-Passive' },
  active:        { bg: '#FDF4FF', text: '#9333EA', border: '#E9D5FF', label: 'Active' },
  new:           { bg: '#F0FDF4', text: '#16A34A', border: '#BBF7D0', label: 'New' },
  green:         { bg: '#F0FDF4', text: '#16A34A', border: '#BBF7D0', label: '' },
};

export default function Badge({ variant = 'green', children, className = '' }) {
  const s = variants[variant] || variants.green;
  return (
    <span className={`badge ${className}`}
      style={{ backgroundColor: s.bg, color: s.text, border: `1px solid ${s.border}` }}>
      {children || s.label}
    </span>
  );
}
