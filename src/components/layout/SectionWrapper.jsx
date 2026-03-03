import { motion } from 'framer-motion';

export default function SectionWrapper({ id, className = '', children }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`relative min-h-screen py-16 md:py-20 px-4 sm:px-6 md:px-12 lg:px-20 max-w-6xl mx-auto ${className}`}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.section>
  );
}
