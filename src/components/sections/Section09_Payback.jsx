import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from '../../i18n/LangContext';
import { paybackScenarios, vendors } from '../../data/waterData';
import SectionWrapper from '../layout/SectionWrapper';
import SectionNumber from '../ui/SectionNumber';
import SectionTitle from '../ui/SectionTitle';
import InsightCallout from '../ui/InsightCallout';
import PaybackFlowChart from '../charts/PaybackFlowChart';

const VARIANTS = [
  { key: 'sano2', labelKey: 'payback_variant_sano2', color: 'var(--water-500)' },
  { key: 'sano4', labelKey: 'payback_variant_sano4', color: 'var(--water-300)' },
  { key: 'rnp2', labelKey: 'payback_variant_rnp2', color: 'var(--save-500)' },
  { key: 'rnp4', labelKey: 'payback_variant_rnp4', color: 'var(--save-300)' },
];

const VARIANT_DATA = {
  sano2: {
    investment: vendors.sano.pricing.twoMeters.totalInclVat,
    paybackMonths: paybackScenarios.paybackMonths.sano2sk,
    fiveYear: paybackScenarios.netSavings.sano2sk.fiveYear,
    tenYear: paybackScenarios.netSavings.sano2sk.tenYear,
  },
  sano4: {
    investment: vendors.sano.pricing.fourMeters.totalInclVat,
    paybackMonths: paybackScenarios.paybackMonths.sano4sk,
    fiveYear: paybackScenarios.netSavings.sano4sk.fiveYear,
    tenYear: paybackScenarios.netSavings.sano4sk.tenYear,
  },
  rnp2: {
    investment: vendors.rnp.pricing.twoMeters.totalInclVat + vendors.rnp.pricing.twoMeters.networkSharePerApt,
    paybackMonths: paybackScenarios.paybackMonths.rnp2sk,
    fiveYear: paybackScenarios.netSavings.rnp2sk.fiveYear,
    tenYear: paybackScenarios.netSavings.rnp2sk.tenYear,
  },
  rnp4: {
    investment: vendors.rnp.pricing.fourMeters.totalInclVat + vendors.rnp.pricing.fourMeters.networkSharePerApt,
    paybackMonths: paybackScenarios.paybackMonths.rnp4sk,
    fiveYear: paybackScenarios.netSavings.rnp4sk.fiveYear,
    tenYear: paybackScenarios.netSavings.rnp4sk.tenYear,
  },
};

export default function Section09_Payback() {
  const { t } = useTranslation();
  const [activeVariant, setActiveVariant] = useState('sano2');

  const stats = VARIANT_DATA[activeVariant];

  return (
    <SectionWrapper id="payback">
      <SectionNumber>09</SectionNumber>
      <SectionTitle gradient>{t('section9_title')}</SectionTitle>
      <p
        className="text-sm md:text-base mb-8 max-w-2xl"
        style={{ color: 'var(--text-secondary)' }}
      >
        {t('section9_subtitle')}
      </p>

      {/* Variant toggle buttons — wraps on mobile */}
      <div className="flex flex-wrap gap-3 mb-6" role="group" aria-label="Payback scenario selection">
        {VARIANTS.map((v) => (
          <button
            key={v.key}
            onClick={() => setActiveVariant(v.key)}
            aria-pressed={activeVariant === v.key}
            aria-label={t(v.labelKey)}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer hover:opacity-90"
            style={{
              backgroundColor: activeVariant === v.key ? v.color : 'var(--bg-tertiary)',
              color: activeVariant === v.key ? '#fff' : 'var(--text-secondary)',
              border: `1px solid ${activeVariant === v.key ? v.color : 'var(--bg-tertiary)'}`,
              boxShadow: activeVariant === v.key ? `0 0 12px ${v.color}40` : 'none',
            }}
          >
            {t(v.labelKey)}
          </button>
        ))}
      </div>

      {/* PaybackFlowChart */}
      <PaybackFlowChart variant={activeVariant} />

      {/* Dynamic stats */}
      <motion.div
        key={activeVariant}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-8"
      >
        <div
          className="rounded-2xl p-4 border text-center"
          style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--bg-tertiary)' }}
        >
          <p className="text-xs uppercase tracking-wider mb-1" style={{ color: 'var(--text-secondary)' }}>
            {t('payback_investment')}
          </p>
          <p className="text-xl font-bold font-mono" style={{ color: 'var(--text-primary)' }}>
            {stats.investment.toFixed(2)}
          </p>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>EUR</p>
        </div>
        <div
          className="rounded-2xl p-4 border text-center"
          style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--bg-tertiary)' }}
        >
          <p className="text-xs uppercase tracking-wider mb-1" style={{ color: 'var(--text-secondary)' }}>
            {t('payback_period')}
          </p>
          <p className="text-xl font-bold font-mono" style={{ color: 'var(--warn-500)' }}>
            {stats.paybackMonths}
          </p>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{t('payback_months')}</p>
        </div>
        <div
          className="rounded-2xl p-4 border text-center"
          style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--bg-tertiary)' }}
        >
          <p className="text-xs uppercase tracking-wider mb-1" style={{ color: 'var(--text-secondary)' }}>
            {t('cmp_5year_savings')}
          </p>
          <p className="text-xl font-bold font-mono" style={{ color: 'var(--save-300)' }}>
            {stats.fiveYear.toFixed(0)}
          </p>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>EUR</p>
        </div>
        <div
          className="rounded-2xl p-4 border text-center"
          style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--bg-tertiary)' }}
        >
          <p className="text-xs uppercase tracking-wider mb-1" style={{ color: 'var(--text-secondary)' }}>
            {t('cmp_10year_savings')}
          </p>
          <p className="text-xl font-bold font-mono" style={{ color: 'var(--save-500)' }}>
            {stats.tenYear.toFixed(0)}
          </p>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>EUR</p>
        </div>
      </motion.div>

      {/* Scenarios table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="rounded-xl border overflow-hidden my-8"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          borderColor: 'var(--bg-tertiary)',
        }}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[560px]">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                <th className="text-left px-5 py-3 font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {t('label_scenario')}
                </th>
                <th className="text-right px-5 py-3 font-mono font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {t('label_now')}
                </th>
                <th className="text-right px-5 py-3 font-mono font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {t('label_after')}
                </th>
                <th className="text-right px-5 py-3 font-mono font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {t('label_savings_m3_year')}
                </th>
                <th className="text-right px-5 py-3 font-mono font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {t('label_savings_eur_year')}
                </th>
              </tr>
            </thead>
            <tbody>
              {paybackScenarios.scenarios.map((s, i) => (
                <tr
                  key={s.id}
                  className="border-t"
                  style={{
                    borderColor: 'var(--bg-tertiary)',
                    backgroundColor: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)',
                  }}
                >
                  <td className="px-5 py-3 font-medium" style={{
                    color: s.id === 'realistic' ? 'var(--save-300)' : 'var(--text-primary)',
                  }}>
                    {t(s.labelKey)}
                  </td>
                  <td className="px-5 py-3 text-right font-mono" style={{ color: 'var(--loss-300)' }}>
                    {s.currentM3} m³ ({s.currentPct}%)
                  </td>
                  <td className="px-5 py-3 text-right font-mono" style={{ color: 'var(--save-300)' }}>
                    {s.afterM3} m³ ({s.afterPct}%)
                  </td>
                  <td className="px-5 py-3 text-right font-mono font-bold" style={{ color: 'var(--text-primary)' }}>
                    {s.savingsM3Year.toLocaleString('lv-LV')}
                  </td>
                  <td className="px-5 py-3 text-right font-mono font-bold" style={{ color: 'var(--save-300)' }}>
                    {s.savingsEurYear.toLocaleString('lv-LV')} EUR
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      <InsightCallout variant="green">
        {t('insight_9')}
      </InsightCallout>
    </SectionWrapper>
  );
}
