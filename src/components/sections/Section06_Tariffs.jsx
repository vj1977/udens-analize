import { motion } from 'framer-motion';
import { useTranslation } from '../../i18n/LangContext';
import { tariffHistory, summaryStats } from '../../data/waterData';
import SectionWrapper from '../layout/SectionWrapper';
import SectionNumber from '../ui/SectionNumber';
import SectionTitle from '../ui/SectionTitle';
import InsightCallout from '../ui/InsightCallout';
import TariffStepChart from '../charts/TariffStepChart';

const rowVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: 'easeOut' },
  }),
};

export default function Section06_Tariffs() {
  const { t } = useTranslation();

  // Cost impact calculation
  const avgLosses = summaryStats.avgMonthlyLosses; // 201
  const tariff2019 = 1.92;
  const tariff2026 = 3.23;
  const cost2019 = Math.round(avgLosses * tariff2019);
  const cost2026 = Math.round(avgLosses * tariff2026);
  const costIncreasePct = Math.round(((cost2026 - cost2019) / cost2019) * 100);

  return (
    <SectionWrapper id="tariffs">
      <SectionNumber>06</SectionNumber>
      <SectionTitle gradient>{t('section6_title')}</SectionTitle>
      <p
        className="text-sm md:text-base mb-8 max-w-2xl"
        style={{ color: 'var(--text-secondary)' }}
      >
        {t('section6_subtitle')}
      </p>

      <TariffStepChart />

      {/* Tariff history table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.2 }}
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
                Datums
              </th>
              <th className="text-right px-5 py-3 font-mono font-medium" style={{ color: 'var(--text-secondary)' }}>
                {t('chart_tariff')}
              </th>
              <th className="text-right px-5 py-3 font-mono font-medium" style={{ color: 'var(--text-secondary)' }}>
                Izmaiņa
              </th>
              <th className="text-right px-5 py-3 font-medium hidden sm:table-cell" style={{ color: 'var(--text-secondary)' }}>
                Avots
              </th>
            </tr>
          </thead>
          <tbody>
            {tariffHistory.map((row, i) => (
              <motion.tr
                key={row.date}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={rowVariants}
                className="border-t"
                style={{
                  borderColor: 'var(--bg-tertiary)',
                  backgroundColor: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)',
                }}
              >
                <td className="px-5 py-3 font-mono text-xs" style={{ color: 'var(--text-primary)' }}>
                  {row.date}
                </td>
                <td className="px-5 py-3 text-right font-mono font-bold" style={{ color: 'var(--water-300)' }}>
                  {row.tariffInclVat.toFixed(2)} EUR
                </td>
                <td className="px-5 py-3 text-right font-mono" style={{
                  color: row.change === null ? 'var(--text-secondary)' :
                    row.change > 0 ? 'var(--loss-300)' : 'var(--save-300)',
                }}>
                  {row.change === null ? '—' : `${row.change > 0 ? '+' : ''}${row.change.toFixed(1)}%`}
                </td>
                <td className="px-5 py-3 text-right text-xs hidden sm:table-cell" style={{ color: 'var(--text-secondary)' }}>
                  {row.source}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        </div>
      </motion.div>

      {/* Cost impact comparison */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="rounded-xl border p-6 my-8"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          borderColor: 'var(--bg-tertiary)',
        }}
      >
        <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
          Zudumu izmaksas pieaugums
        </h3>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
          {/* 2019 */}
          <div className="text-center">
            <p className="text-xs mb-1" style={{ color: 'var(--text-secondary)' }}>2019</p>
            <p className="font-mono text-lg" style={{ color: 'var(--text-primary)' }}>
              <span style={{ color: 'var(--text-secondary)' }}>{avgLosses} x </span>
              <span style={{ color: 'var(--water-300)' }}>{tariff2019.toFixed(2)}</span>
              <span style={{ color: 'var(--text-secondary)' }}> = </span>
              <span className="font-bold text-xl" style={{ color: 'var(--text-primary)' }}>{cost2019} EUR</span>
            </p>
          </div>

          {/* Arrow */}
          <div className="text-2xl" style={{ color: 'var(--text-secondary)' }}>
            →
          </div>

          {/* 2026 */}
          <div className="text-center">
            <p className="text-xs mb-1" style={{ color: 'var(--text-secondary)' }}>2026</p>
            <p className="font-mono text-lg" style={{ color: 'var(--text-primary)' }}>
              <span style={{ color: 'var(--text-secondary)' }}>{avgLosses} x </span>
              <span style={{ color: 'var(--water-300)' }}>{tariff2026.toFixed(2)}</span>
              <span style={{ color: 'var(--text-secondary)' }}> = </span>
              <span className="font-bold text-xl" style={{ color: 'var(--loss-300)' }}>{cost2026} EUR</span>
            </p>
          </div>

          {/* Badge */}
          <motion.span
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.5 }}
            className="inline-flex items-center px-4 py-2 rounded-full font-mono font-bold text-lg"
            style={{
              backgroundColor: 'rgba(239, 68, 68, 0.15)',
              color: 'var(--loss-300)',
              border: '1px solid var(--loss-500)',
            }}
          >
            +{costIncreasePct}%
          </motion.span>
        </div>
      </motion.div>

      <InsightCallout variant="red">
        {t('insight_6')}
      </InsightCallout>
    </SectionWrapper>
  );
}
