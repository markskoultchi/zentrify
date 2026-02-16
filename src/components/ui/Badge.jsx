const colorMap = {
  sage: 'bg-sage/10 text-sage',
  gold: 'bg-gold/10 text-gold-dark',
  sand: 'bg-sand/30 text-charcoal',
  default: 'bg-sage/10 text-sage',
};

export default function Badge({ children, color = 'default', className = '' }) {
  return (
    <span
      className={`inline-block px-3 py-1 text-xs font-body font-semibold rounded-full ${colorMap[color] || colorMap.default} ${className}`}
    >
      {children}
    </span>
  );
}
