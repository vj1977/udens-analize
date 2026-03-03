import { motion } from 'framer-motion';
import { useTranslation } from '../../i18n/LangContext';
import { vendors, tcoComparison, paybackScenarios } from '../../data/waterData';
import SectionWrapper from '../layout/SectionWrapper';
import SectionNumber from '../ui/SectionNumber';
import SectionTitle from '../ui/SectionTitle';
import InsightCallout from '../ui/InsightCallout';
import TCOComparisonChart from '../charts/TCOComparisonChart';

function VendorCard({ vendor, accentColor, glowColor, delay = 0 }) {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      className="rounded-2xl p-6 border flex-1 min-w-0 transition-shadow duration-300 hover:shadow-lg"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: accentColor,
        boxShadow: `0 0 20px ${glowColor}`,
        willChange: 'transform, opacity',
      }}
    >
      <h3
        className="text-xl font-bold mb-1 font-sans"
        style={{ color: accentColor }}
      >
        {vendor.name}
      </h3>
      <p className="text-sm font-mono mb-4" style={{ color: 'var(--text-secondary)' }}>
        {vendor.product}
      </p>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span style={{ color: 'var(--text-secondary)' }}>{t('cmp_technology')}</span>
          <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{vendor.technology}</span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: 'var(--text-secondary)' }}>{t('cmp_manufacturer')}</span>
          <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{vendor.manufacturer}</span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: 'var(--text-secondary)' }}>{t('cmp_battery')}</span>
          <span className="font-mono" style={{ color: 'var(--text-primary)' }}>{vendor.batteryYears} gadi</span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: 'var(--text-secondary)' }}>{t('cmp_warranty')}</span>
          <span className="font-mono" style={{ color: 'var(--text-primary)' }}>
            {vendor.warranty || t('cmp_not_specified')}
          </span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: 'var(--text-secondary)' }}>{t('cmp_monitoring')}</span>
          <span style={{ color: vendor.monitoring247 ? 'var(--save-300)' : 'var(--text-secondary)' }}>
            {vendor.monitoring247 ? t('cmp_yes') : t('cmp_no')}
          </span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: 'var(--text-secondary)' }}>{t('cmp_alerts')}</span>
          <span style={{ color: vendor.alerts ? 'var(--save-300)' : 'var(--text-secondary)' }}>
            {vendor.alerts ? t('cmp_yes') : t('cmp_no')}
          </span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: 'var(--text-secondary)' }}>{t('cmp_reading')}</span>
          <span className="text-xs text-right" style={{ color: 'var(--text-primary)' }}>
            {vendor.readingFrequency || 'LoRaWAN'}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Section08_Comparison() {
  const { t } = useTranslation();

  const comparisonRows = [
    {
      label: t('cmp_technology'),
      sano: vendors.sano.technology,
      rnp: vendors.rnp.technology,
      rnpBetter: true,
    },
    {
      label: t('cmp_warranty'),
      sano: vendors.sano.warranty || t('cmp_not_specified'),
      rnp: vendors.rnp.warranty,
      rnpBetter: true,
    },
    {
      label: t('cmp_monitoring'),
      sano: t('cmp_no'),
      rnp: t('cmp_yes'),
      rnpBetter: true,
    },
    {
      label: t('cmp_alerts'),
      sano: t('cmp_no'),
      rnp: t('cmp_yes'),
      rnpBetter: true,
    },
    {
      label: `${t('cmp_investment')} (2 sk.)`,
      sano: `${vendors.sano.pricing.twoMeters.totalInclVat.toFixed(2)} EUR`,
      rnp: `${(vendors.rnp.pricing.twoMeters.totalInclVat + vendors.rnp.pricing.twoMeters.networkSharePerApt).toFixed(2)} EUR`,
      sanoBetter: true,
    },
    {
      label: t('cmp_monthly_fee'),
      sano: `${vendors.sano.pricing.twoMeters.monthlyDataFee.toFixed(2)} EUR`,
      rnp: '0 EUR',
      rnpBetter: true,
    },
    {
      label: `${t('cmp_investment')} (${t('cmp_whole_house')})`,
      sano: `${vendors.sano.wholeHouse.totalInvestment.toLocaleString('lv-LV')} EUR`,
      rnp: `${vendors.rnp.wholeHouse.totalInvestment.toLocaleString('lv-LV')} EUR`,
      sanoBetter: true,
    },
  ];

  return (
    <SectionWrapper id="comparison">
      <SectionNumber>08</SectionNumber>
      <SectionTitle gradient>{t('section8_title')}</SectionTitle>
      <p
        className="text-sm md:text-base mb-8 max-w-2xl"
        style={{ color: 'var(--text-secondary)' }}
      >
        {t('section8_subtitle')}
      </p>

      {/* Two vendor cards — stack on mobile, side by side on md+ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
        <VendorCard
          vendor={vendors.sano}
          accentColor="var(--water-500)"
          glowColor="rgba(59, 130, 246, 0.1)"
          delay={0}
        />
        <VendorCard
          vendor={vendors.rnp}
          accentColor="var(--save-500)"
          glowColor="rgba(16, 185, 129, 0.1)"
          delay={0.15}
        />
      </div>

      {/* Technical comparison table */}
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
                  Parametrs
                </th>
                <th className="text-center px-5 py-3 font-medium" style={{ color: 'var(--water-300)' }}>
                  SANO Baltic
                </th>
                <th className="text-center px-5 py-3 font-medium" style={{ color: 'var(--save-300)' }}>
                  RNP
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, i) => (
                <tr
                  key={i}
                  className="border-t"
                  style={{
                    borderColor: 'var(--bg-tertiary)',
                    backgroundColor: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)',
                  }}
                >
                  <td className="px-5 py-3 font-medium" style={{ color: 'var(--text-primary)' }}>
                    {row.label}
                  </td>
                  <td
                    className="px-5 py-3 text-center font-mono text-xs"
                    style={{
                      color: row.sanoBetter ? 'var(--save-300)' : 'var(--text-primary)',
                    }}
                  >
                    {row.sano}
                  </td>
                  <td
                    className="px-5 py-3 text-center font-mono text-xs"
                    style={{
                      color: row.rnpBetter ? 'var(--save-300)' : 'var(--text-primary)',
                    }}
                  >
                    {row.rnp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Price comparison */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="rounded-2xl border p-6 my-8"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          borderColor: 'var(--bg-tertiary)',
        }}
      >
        <h3 className="text-lg font-bold mb-4 font-sans" style={{ color: 'var(--text-primary)' }}>
          TCO — {t('cmp_per_apartment')} (2 sk.)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[400px]">
            <thead>
              <tr>
                <th className="text-left px-3 py-2 font-medium" style={{ color: 'var(--text-secondary)' }}>
                  Periods
                </th>
                <th className="text-right px-3 py-2 font-mono" style={{ color: 'var(--water-300)' }}>
                  SANO
                </th>
                <th className="text-right px-3 py-2 font-mono" style={{ color: 'var(--save-300)' }}>
                  RNP
                </th>
                <th className="text-right px-3 py-2 font-mono" style={{ color: 'var(--text-secondary)' }}>
                  Starpība
                </th>
              </tr>
            </thead>
            <tbody>
              {tcoComparison.twoMeters.map((row, i) => {
                const diff = row.sano - row.rnp;
                return (
                  <tr
                    key={row.years}
                    className="border-t"
                    style={{ borderColor: 'var(--bg-tertiary)' }}
                  >
                    <td className="px-3 py-2" style={{ color: 'var(--text-primary)' }}>
                      {row.years} gadi
                    </td>
                    <td className="px-3 py-2 text-right font-mono font-bold" style={{ color: 'var(--water-300)' }}>
                      {row.sano.toFixed(2)}
                    </td>
                    <td className="px-3 py-2 text-right font-mono font-bold" style={{ color: 'var(--save-300)' }}>
                      {row.rnp.toFixed(2)}
                    </td>
                    <td className="px-3 py-2 text-right font-mono" style={{
                      color: diff > 0 ? 'var(--loss-300)' : 'var(--save-300)',
                    }}>
                      {diff > 0 ? '+' : ''}{diff.toFixed(2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* TCO Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <p
          className="text-xs uppercase tracking-wider mb-2 font-medium"
          style={{ color: 'var(--text-secondary)' }}
        >
          Kopējas izmaksas laika gaita (2 sk. dz.)
        </p>
        <TCOComparisonChart />
      </motion.div>

      <InsightCallout variant="green">
        {t('insight_8')}
      </InsightCallout>
    </SectionWrapper>
  );
}
