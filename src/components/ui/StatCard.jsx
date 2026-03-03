import { motion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';

export default function StatCard({
  label,
  value,
  unit = '',
  color = 'var(--water-500)',
  delay = 0,
  decimals = 0,
  prefix = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      className="rounded-2xl p-5 border border-white/5"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        willChange: 'transform, opacity',
      }}
    >
      <p
        className="text-xs uppercase tracking-wider mb-2 font-medium"
        style={{ color: 'var(--text-secondary)' }}
      >
        {label}
      </p>
      <p className="text-xl sm:text-2xl md:text-3xl font-bold font-mono whitespace-nowrap" style={{ color }}>
        <AnimatedCounter
          value={value}
          prefix={prefix}
          suffix={unit || ''}
          decimals={decimals}
        />
      </p>
    </motion.div>
  );
}
