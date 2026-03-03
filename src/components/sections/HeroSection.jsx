import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from '../../i18n/LangContext';
import { summaryStats } from '../../data/waterData';
import AnimatedCounter from '../ui/AnimatedCounter';

/* ---------- water-drop particles ---------- */
function WaterParticles() {
  const drops = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: 3 + Math.random() * 5,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 6,
      opacity: 0.15 + Math.random() * 0.25,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {drops.map((d) => (
        <div
          key={d.id}
          className="absolute rounded-full"
          style={{
            left: d.left,
            top: '-10vh',
            width: d.size,
            height: d.size,
            backgroundColor: 'var(--water-500)',
            opacity: d.opacity,
            animation: `fall-down ${d.duration}s ${d.delay}s linear infinite`,
            willChange: 'transform',
          }}
        />
      ))}
    </div>
  );
}

/* ---------- stagger animation variants ---------- */
const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

/* ---------- main component ---------- */
export default function HeroSection() {
  const { t } = useTranslation();

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 text-center overflow-hidden"
      style={{ background: 'var(--gradient-hero)' }}
    >
      <WaterParticles />

      {/* radial glow behind main stat */}
      <div
        className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'var(--gradient-glow-red)',
          filter: 'blur(60px)',
        }}
        aria-hidden="true"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-3xl"
      >
        {/* label */}
        <motion.p
          variants={item}
          className="font-mono text-xs md:text-sm tracking-[0.25em] uppercase mb-6"
          style={{ color: 'var(--water-300)' }}
        >
          ŪDENS PATĒRIŅA ANALĪZE
        </motion.p>

        {/* address */}
        <motion.h1
          variants={item}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 font-sans"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('hero_address')}
        </motion.h1>

        {/* period + apartments */}
        <motion.p
          variants={item}
          className="text-sm md:text-base mb-2"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t('hero_period')}
        </motion.p>
        <motion.p
          variants={item}
          className="text-sm md:text-base mb-10"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t('hero_apartments')}
        </motion.p>

        {/* big stat: 201 m3 */}
        <motion.div variants={item} className="mb-3">
          <span
            className="text-4xl md:text-6xl lg:text-8xl font-extrabold font-mono"
            style={{
              color: 'var(--loss-500)',
              textShadow: '0 0 40px var(--loss-glow), 0 0 80px var(--loss-glow)',
            }}
          >
            <AnimatedCounter
              value={summaryStats.avgMonthlyLosses}
              duration={2500}
              suffix="m³"
            />
          </span>
        </motion.div>

        <motion.p
          variants={item}
          className="text-base md:text-lg mb-8"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t('hero_stat_main')}
        </motion.p>

        {/* daily stats */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-12"
        >
          <span className="font-mono text-base sm:text-lg md:text-xl" style={{ color: 'var(--water-300)' }}>
            <AnimatedCounter
              value={summaryStats.dailyLossesLiters}
              duration={2000}
            />{' '}
            {t('hero_stat_daily')}, {t('hero_stat_bathtubs')}
          </span>
        </motion.div>

        {/* prepared date */}
        <motion.p
          variants={item}
          className="text-xs font-mono"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t('hero_prepared')}
        </motion.p>
      </motion.div>

      {/* bouncing arrow */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        style={{ animation: 'bounce-slow 2s ease-in-out infinite' }}
        aria-hidden="true"
      >
        <ChevronDown size={28} style={{ color: 'var(--text-secondary)' }} />
      </div>
    </section>
  );
}
