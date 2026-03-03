import { motion } from 'framer-motion';
import { useTranslation } from '../../i18n/LangContext';
import { conclusionPoints, paybackScenarios, summaryStats } from '../../data/waterData';
import SectionWrapper from '../layout/SectionWrapper';
import SectionNumber from '../ui/SectionNumber';
import SectionTitle from '../ui/SectionTitle';
import AnimatedCounter from '../ui/AnimatedCounter';

const pointVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
  }),
};

const highlightColorMap = {
  red: 'var(--loss-300)',
  blue: 'var(--water-300)',
  green: 'var(--save-300)',
};

export default function Section10_Conclusion() {
  const { t } = useTranslation();

  const wholeHouse = paybackScenarios.wholeHouse;

  return (
    <SectionWrapper id="conclusion">
      <SectionNumber>10</SectionNumber>
      <SectionTitle gradient>{t('section10_title')}</SectionTitle>
      <p
        className="text-sm md:text-base mb-10 max-w-2xl"
        style={{ color: 'var(--text-secondary)' }}
      >
        {t('section10_subtitle')}
      </p>

      {/* 7 key takeaways */}
      <div className="space-y-4 my-8 max-w-3xl">
        {conclusionPoints.map((point, i) => (
          <motion.div
            key={point.number}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={pointVariants}
            className="flex items-start gap-4 p-4 rounded-2xl border border-white/5"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              willChange: 'transform, opacity',
            }}
          >
            {/* Number badge */}
            <div
              className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-mono font-bold text-sm"
              style={{
                backgroundColor: point.highlightColor
                  ? `${highlightColorMap[point.highlightColor]}20`
                  : 'var(--bg-tertiary)',
                color: point.highlightColor
                  ? highlightColorMap[point.highlightColor]
                  : 'var(--text-primary)',
                border: `1px solid ${point.highlightColor ? highlightColorMap[point.highlightColor] : 'var(--bg-tertiary)'}`,
              }}
            >
              {point.number}
            </div>

            {/* Content */}
            <div className="flex-1">
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                {t(point.key)}
              </p>
              {point.highlight && (
                <span
                  className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-mono font-bold"
                  style={{
                    backgroundColor: `${highlightColorMap[point.highlightColor] || 'var(--text-secondary)'}15`,
                    color: highlightColorMap[point.highlightColor] || 'var(--text-secondary)',
                    border: `1px solid ${highlightColorMap[point.highlightColor] || 'var(--bg-tertiary)'}`,
                  }}
                >
                  {point.highlight}
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Big summary comparison -- two glowing cards */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12"
      >
        {/* SANO card */}
        <div
          className="rounded-2xl p-6 border text-center"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            borderColor: 'var(--water-500)',
            boxShadow: '0 0 30px rgba(59, 130, 246, 0.15), 0 0 60px rgba(59, 130, 246, 0.05)',
          }}
        >
          <h3 className="text-lg font-bold mb-1 font-sans" style={{ color: 'var(--water-300)' }}>
            SANO Baltic
          </h3>
          <p className="text-xs mb-4" style={{ color: 'var(--text-secondary)' }}>
            {t('cmp_whole_house')}
          </p>
          <div className="space-y-2">
            <div>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{t('cmp_investment')}</p>
              <p className="text-2xl font-bold font-mono" style={{ color: 'var(--text-primary)' }}>
                {wholeHouse.sano.investment.toLocaleString('lv-LV')} EUR
              </p>
            </div>
            <div className="text-lg" style={{ color: 'var(--text-secondary)' }} aria-hidden="true">→</div>
            <div>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{t('cmp_10year_savings')}</p>
              <p className="text-3xl font-extrabold font-mono" style={{ color: 'var(--save-300)' }}>
                {wholeHouse.sano.tenYearSavings.toLocaleString('lv-LV')} EUR
              </p>
            </div>
          </div>
        </div>

        {/* RNP card */}
        <div
          className="rounded-2xl p-6 border text-center"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            borderColor: 'var(--save-500)',
            boxShadow: '0 0 30px rgba(16, 185, 129, 0.15), 0 0 60px rgba(16, 185, 129, 0.05)',
          }}
        >
          <h3 className="text-lg font-bold mb-1 font-sans" style={{ color: 'var(--save-300)' }}>
            Rīgas namu pārvaldnieks
          </h3>
          <p className="text-xs mb-4" style={{ color: 'var(--text-secondary)' }}>
            {t('cmp_whole_house')}
          </p>
          <div className="space-y-2">
            <div>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{t('cmp_investment')}</p>
              <p className="text-2xl font-bold font-mono" style={{ color: 'var(--text-primary)' }}>
                {wholeHouse.rnp.investment.toLocaleString('lv-LV')} EUR
              </p>
            </div>
            <div className="text-lg" style={{ color: 'var(--text-secondary)' }} aria-hidden="true">→</div>
            <div>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{t('cmp_10year_savings')}</p>
              <p className="text-3xl font-extrabold font-mono" style={{ color: 'var(--save-300)' }}>
                {wholeHouse.rnp.tenYearSavings.toLocaleString('lv-LV')} EUR
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Emotional CTA */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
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
            <AnimatedCounter value={21} suffix=" EUR" />
          </p>

          <p
            className="text-base md:text-lg font-mono"
            style={{ color: 'var(--text-secondary)' }}
          >
            {t('insight_10_daily_water')}
          </p>
        </div>
      </motion.div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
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
