import { motion } from 'framer-motion';
import { useTranslation } from '../../i18n/LangContext';
import { conclusionPoints } from '../../data/waterData';
import SectionWrapper from '../layout/SectionWrapper';
import SectionNumber from '../ui/SectionNumber';
import SectionTitle from '../ui/SectionTitle';
import AnimatedCounter from '../ui/AnimatedCounter';

const highlightColorMap = {
  red: 'var(--loss-300)',
  blue: 'var(--water-300)',
  green: 'var(--save-300)',
};

const glowColorMap = {
  red: 'var(--loss-glow)',
  blue: 'rgba(59, 130, 246, 0.15)',
  green: 'rgba(16, 185, 129, 0.15)',
};

function ConclusionBlock({ point, index }) {
  const { t } = useTranslation();
  const accentColor = highlightColorMap[point.highlightColor] || 'var(--text-primary)';
  const glowColor = glowColorMap[point.highlightColor] || 'transparent';

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ margin: "-100px" }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="rounded-2xl p-6 md:p-8 border"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: accentColor,
        boxShadow: `0 0 30px ${glowColor}`,
      }}
    >
      <div className="flex items-start gap-5">
        <div className="flex-shrink-0">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
            style={{
              backgroundColor: `${accentColor}15`,
              border: `1px solid ${accentColor}`,
            }}
          >
            {point.icon}
          </div>
        </div>
        <div className="flex-1">
          <div
            className="flex items-center gap-3 mb-3"
          >
            <span
              className="w-8 h-8 rounded-full flex items-center justify-center font-mono font-bold text-sm"
              style={{
                backgroundColor: `${accentColor}20`,
                color: accentColor,
              }}
            >
              {point.number}
            </span>
          </div>
          <p
            className="text-base md:text-lg leading-relaxed"
            style={{ color: 'var(--text-primary)' }}
          >
            {t(point.key)}
          </p>
          {point.highlight && (
            <span
              className="inline-block mt-3 px-4 py-1.5 rounded-full text-sm font-mono font-bold"
              style={{
                backgroundColor: `${accentColor}15`,
                color: accentColor,
                border: `1px solid ${accentColor}`,
              }}
            >
              {point.highlight}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function StrengthCard({ title, items, accentColor, glowColor, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      className="rounded-2xl p-6 border flex-1"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: accentColor,
        boxShadow: `0 0 20px ${glowColor}`,
      }}
    >
      <h3
        className="text-lg font-bold mb-4 font-sans"
        style={{ color: accentColor }}
      >
        {title}
      </h3>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3">
            <span
              className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
              style={{
                backgroundColor: `${accentColor}20`,
                color: accentColor,
                border: `1px solid ${accentColor}`,
              }}
            >
              {i + 1}
            </span>
            <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
              {item}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Section10_Conclusion() {
  const { t } = useTranslation();

  return (
    <SectionWrapper id="conclusion">
      <SectionNumber>10</SectionNumber>
      <SectionTitle gradient>{t('section10_title')}</SectionTitle>
      <p
        className="text-sm md:text-base mb-10 max-w-2xl mx-auto"
        style={{ color: 'var(--text-secondary)' }}
      >
        {t('section10_subtitle')}
      </p>

      {/* 3 big conclusion blocks */}
      <div className="space-y-6 my-8 max-w-3xl mx-auto">
        {conclusionPoints.map((point, i) => (
          <ConclusionBlock key={point.number} point={point} index={i} />
        ))}
      </div>

      {/* Vendor strengths cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12 max-w-4xl mx-auto">
        <StrengthCard
          title={t('concl_sano_title')}
          items={[
            t('concl_sano_1'),
            t('concl_sano_2'),
            t('concl_sano_3'),
            t('concl_sano_4'),
          ]}
          accentColor="var(--water-300)"
          glowColor="rgba(59, 130, 246, 0.1)"
          delay={0}
        />
        <StrengthCard
          title={t('concl_rnp_title')}
          items={[
            t('concl_rnp_1'),
            t('concl_rnp_2'),
            t('concl_rnp_3'),
            t('concl_rnp_4'),
          ]}
          accentColor="var(--save-300)"
          glowColor="rgba(16, 185, 129, 0.1)"
          delay={0.15}
        />
      </div>

      {/* Emotional CTA — red pulsing */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative rounded-2xl p-8 md:p-12 my-12 text-center overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--loss-700)',
        }}
      >
        {/* Red pulse background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'var(--gradient-glow-red)',
            animation: 'pulse-glow 3s ease-in-out infinite',
          }}
          aria-hidden="true"
        />

        <div className="relative">
          <p
            className="text-lg md:text-xl font-bold mb-6 font-sans"
            style={{ color: 'var(--loss-300)' }}
          >
            {t('insight_10_daily')}
          </p>

          <p
            className="text-4xl sm:text-6xl md:text-8xl font-extrabold font-mono mb-2"
            style={{
              color: 'var(--loss-500)',
              textShadow: '0 0 60px var(--loss-glow), 0 0 120px rgba(239, 68, 68, 0.2)',
            }}
          >
            <AnimatedCounter value={21} suffix={` EUR ${t('unit_per_day')}`} />
          </p>

          <p
            className="text-base md:text-lg font-mono"
            style={{ color: 'var(--text-secondary)' }}
          >
            {t('insight_10_daily_water')}
          </p>
        </div>
      </motion.div>

      {/* Neutral closing paragraph */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="rounded-2xl border p-6 my-8 max-w-3xl mx-auto"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          borderColor: 'var(--bg-tertiary)',
        }}
      >
        <p
          className="text-sm md:text-base leading-relaxed text-center"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t('concl_closing')}
        </p>
      </motion.div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{}}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-center py-8 mt-12 border-t"
        style={{ borderColor: 'var(--bg-tertiary)' }}
      >
        <p className="text-sm font-medium font-sans" style={{ color: 'var(--text-primary)' }}>
          {t('hero_address')}
        </p>
        <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
          {t('hero_apartments')} | {t('hero_period')}
        </p>
        <p className="text-xs mt-2" style={{ color: 'var(--text-secondary)' }}>
          {t('hero_prepared')}
        </p>
      </motion.footer>
    </SectionWrapper>
  );
}
