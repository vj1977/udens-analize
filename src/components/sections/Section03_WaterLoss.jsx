import { motion } from 'framer-motion';
import { useTranslation } from '../../i18n/LangContext';
import { summaryStats } from '../../data/waterData';
import SectionWrapper from '../layout/SectionWrapper';
import SectionNumber from '../ui/SectionNumber';
import SectionTitle from '../ui/SectionTitle';
import InsightCallout from '../ui/InsightCallout';
import AnimatedCounter from '../ui/AnimatedCounter';
import StackedLossChart from '../charts/StackedLossChart';

export default function Section03_WaterLoss() {
  const { t } = useTranslation();

  return (
    <SectionWrapper id="losses">
      {/* Subtle red radial glow background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'var(--gradient-glow-red)',
          opacity: 0.5,
        }}
        aria-hidden="true"
      />

      <div className="relative">
        <SectionNumber>03</SectionNumber>
        <h2
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 bg-clip-text text-transparent font-sans"
          style={{
            backgroundImage: 'linear-gradient(135deg, var(--loss-300), var(--loss-500))',
          }}
        >
          {t('section3_title')}
        </h2>
        <p
          className="text-sm md:text-base mb-8 max-w-2xl"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t('section3_subtitle')}
        </p>

        <StackedLossChart />

        {/* BIG animated counter row — stacks on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row flex-wrap items-center sm:items-baseline justify-center gap-6 md:gap-8 my-10 py-8 px-4 rounded-2xl border"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            borderColor: 'var(--bg-tertiary)',
            willChange: 'transform, opacity',
          }}
        >
          <div className="text-center">
            <p
              className="text-4xl sm:text-5xl md:text-7xl font-extrabold font-mono"
              style={{
                color: 'var(--loss-500)',
                textShadow: '0 0 40px var(--loss-glow)',
              }}
            >
              <AnimatedCounter value={summaryStats.avgMonthlyLosses} suffix="m³" />
            </p>
            <p className="text-xs mt-2" style={{ color: 'var(--text-secondary)' }}>
              {t('stat_losses')} / {t('unit_m3_month').split('/')[1]}
            </p>
          </div>

          <div className="text-center">
            <p
              className="text-2xl sm:text-3xl md:text-5xl font-extrabold font-mono"
              style={{ color: 'var(--warn-500)' }}
            >
              <AnimatedCounter value={summaryStats.lossPercentOfTotal} suffix="%" />
            </p>
            <p className="text-xs mt-2" style={{ color: 'var(--text-secondary)' }}>
              {t('label_of_total')}
            </p>
          </div>

          <div className="text-center">
            <p
              className="text-2xl sm:text-3xl md:text-5xl font-extrabold font-mono"
              style={{ color: 'var(--water-300)' }}
            >
              <AnimatedCounter value={6619} suffix={t('unit_l_day')} />
            </p>
            <p className="text-xs mt-2" style={{ color: 'var(--text-secondary)' }}>
              {t('stat_daily_losses')}
            </p>
          </div>

          <div className="text-center">
            <p
              className="text-lg sm:text-xl md:text-3xl font-extrabold font-mono"
              style={{ color: 'var(--text-primary)' }}
            >
              <span className="font-mono">{'\u2248'}{summaryStats.dailyBathtubs} {t('label_bathtubs')}</span>
            </p>
            <p className="text-xs mt-2" style={{ color: 'var(--text-secondary)' }}>
              {t('stat_bathtubs')}
            </p>
          </div>
        </motion.div>

        {/* Comparison table — with horizontal scroll on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="rounded-xl border overflow-hidden my-8"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            borderColor: 'var(--bg-tertiary)',
          }}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[480px]">
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                  <th className="text-left px-5 py-3 font-medium" style={{ color: 'var(--text-secondary)' }}>
                    {t('label_indicator')}
                  </th>
                  <th className="text-right px-5 py-3 font-mono font-medium" style={{ color: 'var(--text-secondary)' }}>
                    {t('label_m3_month')}
                  </th>
                  <th className="text-right px-5 py-3 font-mono font-medium" style={{ color: 'var(--text-secondary)' }}>
                    CV%
                  </th>
                  <th className="text-right px-5 py-3 font-medium" style={{ color: 'var(--text-secondary)' }}>
                    {t('stat_role')}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t" style={{ borderColor: 'var(--bg-tertiary)' }}>
                  <td className="px-5 py-3 font-medium" style={{ color: 'var(--text-primary)' }}>
                    {t('stat_total_house')}
                  </td>
                  <td className="px-5 py-3 text-right font-mono font-bold" style={{ color: 'var(--text-primary)' }}>
                    {summaryStats.avgMonthlyTotal}
                  </td>
                  <td className="px-5 py-3 text-right font-mono" style={{ color: 'var(--warn-500)' }}>
                    {summaryStats.cvTotal}%
                  </td>
                  <td className="px-5 py-3 text-right text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {t('stat_role_total')}
                  </td>
                </tr>
                <tr className="border-t" style={{ borderColor: 'var(--bg-tertiary)' }}>
                  <td className="px-5 py-3 font-medium" style={{ color: 'var(--water-300)' }}>
                    {t('stat_apartments')}
                  </td>
                  <td className="px-5 py-3 text-right font-mono font-bold" style={{ color: 'var(--water-300)' }}>
                    {summaryStats.avgMonthlyApartments}
                  </td>
                  <td className="px-5 py-3 text-right font-mono" style={{ color: 'var(--save-500)' }}>
                    {summaryStats.cvApartments}%
                  </td>
                  <td className="px-5 py-3 text-right text-xs" style={{ color: 'var(--save-500)' }}>
                    {t('stat_stable')} — {t('stat_role_minimal')}
                  </td>
                </tr>
                <tr className="border-t" style={{ borderColor: 'var(--bg-tertiary)' }}>
                  <td className="px-5 py-3 font-medium" style={{ color: 'var(--loss-300)' }}>
                    {t('stat_losses')}
                  </td>
                  <td className="px-5 py-3 text-right font-mono font-bold" style={{ color: 'var(--loss-300)' }}>
                    {summaryStats.avgMonthlyLosses}
                  </td>
                  <td className="px-5 py-3 text-right font-mono" style={{ color: 'var(--loss-500)' }}>
                    {summaryStats.cvLosses}%
                  </td>
                  <td className="px-5 py-3 text-right text-xs" style={{ color: 'var(--loss-500)' }}>
                    {t('stat_chaotic')} — {t('stat_role_main')}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>

        <InsightCallout variant="red">
          {t('insight_3')}
        </InsightCallout>
      </div>
    </SectionWrapper>
  );
}
