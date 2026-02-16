import { motion } from 'framer-motion';

export default function Card({ icon, heading, children, className = '', hover = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className={`bg-white rounded-2xl p-6 shadow-sm ${hover ? 'hover:shadow-md transition-shadow duration-300' : ''} ${className}`}
    >
      {icon && (
        <div className="w-12 h-12 rounded-xl bg-sage/10 flex items-center justify-center text-sage mb-4">
          {icon}
        </div>
      )}
      {heading && (
        <h3 className="font-display text-xl text-charcoal mb-2">{heading}</h3>
      )}
      <div className="text-warmgray font-body leading-relaxed">{children}</div>
    </motion.div>
  );
}
