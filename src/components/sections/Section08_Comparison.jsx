import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '../../i18n/LangContext';
import { vendors, tcoComparison, paybackScenarios } from '../../data/waterData';
import SectionWrapper from '../layout/SectionWrapper';
import SectionNumber from '../ui/SectionNumber';
import SectionTitle from '../ui/SectionTitle';
import InsightCallout from '../ui/InsightCallout';
import TCOComparisonChart from '../charts/TCOComparisonChart';

const VENDOR_KEYS = {
  sano: { tech: 'label_tech_sano', mfr: 'label_mfr_sano' },
  rnp: { tech: 'label_tech_rnp', mfr: 'label_mfr_rnp' },
};

function ImageLightbox({ src, alt, onClose }) {
  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-6"
      style={{ backgroundColor: 'rgba(0,0,0,0.9)' }}
      onClick={onClose}
    >
      <motion.img
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.3 }}
        src={src}
        alt={alt}
        className="max-w-full max-h-[80vh] object-contain rounded-2xl"
        style={{ boxShadow: '0 0 60px rgba(255,255,255,0.1)' }}
        onClick={(e) => e.stopPropagation()}
      />
      <button
        onClick={onClose}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold transition-all hover:scale-110"
        style={{
          backgroundColor: 'rgba(255,255,255,0.15)',
          color: '#fff',
          border: '2px solid rgba(255,255,255,0.4)',
          backdropFilter: 'blur(8px)',
        }}
        aria-label="Close"
      >
        ×
      </button>
    </motion.div>,
    document.body,
  );
}

function VendorCard({ vendor, vendorKey, accentColor, glowColor, image, delay = 0, onImageClick }) {
  const { t } = useTranslation();
  const vk = VENDOR_KEYS[vendorKey] || {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      className="rounded-2xl p-6 border flex-1 min-w-0 transition-shadow duration-300 hover:shadow-lg"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: accentColor,
        boxShadow: `0 0 20px ${glowColor}`,
        willChange: 'transform, opacity',
      }}
    >
      {image && (
        <div className="flex justify-center mb-4">
          <button
            onClick={() => onImageClick?.(image, vendor.product)}
            className="w-28 h-28 rounded-2xl flex items-center justify-center overflow-hidden cursor-zoom-in transition-transform duration-200 hover:scale-110"
            style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
            aria-label={`View ${vendor.product} full size`}
          >
            <img
              src={image}
              alt={vendor.product}
              className="w-24 h-24 object-contain"
              loading="lazy"
            />
          </button>
        </div>
      )}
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
          <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{vk.tech ? t(vk.tech) : vendor.technology}</span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: 'var(--text-secondary)' }}>{t('cmp_manufacturer')}</span>
          <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{vk.mfr ? t(vk.mfr) : vendor.manufacturer}</span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: 'var(--text-secondary)' }}>{t('cmp_battery')}</span>
          <span className="font-mono" style={{ color: 'var(--text-primary)' }}>{vendor.batteryYears} {t('label_years')}</span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: 'var(--text-secondary)' }}>{t('cmp_warranty')}</span>
          <span className="font-mono" style={{ color: 'var(--text-primary)' }}>
            {vendor.warranty ? t('label_warranty_5y') : t('cmp_not_specified')}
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
            {vendor.readingFrequency ? t('label_reading_freq') : 'LoRaWAN'}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Section08_Comparison() {
  const { t, lang } = useTranslation();
  const [lightbox, setLightbox] = useState(null);

  const reportLang = lang === 'ru' ? 'ru' : lang === 'en' ? 'en' : 'lv';

  const comparisonRows = [
    {
      label: t('cmp_technology'),
      sano: t('label_tech_sano'),
      rnp: t('label_tech_rnp'),
      rnpBetter: true,
    },
    {
      label: t('cmp_warranty'),
      sano: t('label_warranty_5y'),
      rnp: t('label_warranty_5y'),
    },
    {
      label: t('cmp_monitoring'),
      sano: t('cmp_yes'),
      rnp: t('cmp_yes'),
    },
    {
      label: t('cmp_alerts'),
      sano: t('cmp_yes'),
      rnp: t('cmp_yes'),
    },
    {
      label: `${t('cmp_investment')} (${t('label_2_meters')})`,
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

  const handleImageClick = (src, alt) => setLightbox({ src, alt });

  return (
    <SectionWrapper id="comparison">
      <AnimatePresence>
        {lightbox && (
          <ImageLightbox
            src={lightbox.src}
            alt={lightbox.alt}
            onClose={() => setLightbox(null)}
          />
        )}
      </AnimatePresence>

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
          vendorKey="sano"
          accentColor="var(--water-500)"
          glowColor="rgba(59, 130, 246, 0.1)"
          image="/images/superaqua-1.png"
          delay={0}
          onImageClick={handleImageClick}
        />
        <VendorCard
          vendor={vendors.rnp}
          vendorKey="rnp"
          accentColor="var(--save-500)"
          glowColor="rgba(16, 185, 129, 0.1)"
          image="/images/ultrimis-neo.jpg"
          delay={0.15}
          onImageClick={handleImageClick}
        />
      </div>

      {/* Technical comparison table */}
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
          <table className="w-full text-sm min-w-[480px]">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                <th className="text-left px-5 py-3 font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {t('label_parameter')}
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
        viewport={{ margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="rounded-2xl border p-6 my-8"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          borderColor: 'var(--bg-tertiary)',
        }}
      >
        <h3 className="text-lg font-bold mb-4 font-sans" style={{ color: 'var(--text-primary)' }}>
          TCO — {t('cmp_per_apartment')} ({t('label_2_meters')})
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[400px]">
            <thead>
              <tr>
                <th className="text-left px-3 py-2 font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {t('label_period')}
                </th>
                <th className="text-right px-3 py-2 font-mono" style={{ color: 'var(--water-300)' }}>
                  SANO
                </th>
                <th className="text-right px-3 py-2 font-mono" style={{ color: 'var(--save-300)' }}>
                  RNP
                </th>
                <th className="text-right px-3 py-2 font-mono" style={{ color: 'var(--text-secondary)' }}>
                  {t('label_difference')}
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
                      {row.years} {t('label_years')}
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
        viewport={{ margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <p
          className="text-xs uppercase tracking-wider mb-2 font-medium"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t('label_tco_title')}
        </p>
        <TCOComparisonChart />
      </motion.div>

      {/* Full comparison report download */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ margin: "-100px" }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex flex-wrap gap-3 justify-center my-8"
      >
        <a
          href={`/reports/meter-comparison-${reportLang}.pdf`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105"
          style={{
            backgroundColor: 'var(--bg-tertiary)',
            color: 'var(--text-primary)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <span className="text-base">📄</span>
          {t('label_full_report')} (PDF)
        </a>
        <a
          href={`/reports/meter-comparison-${reportLang}.md`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105"
          style={{
            backgroundColor: 'var(--bg-tertiary)',
            color: 'var(--text-secondary)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <span className="text-base">📋</span>
          Markdown
        </a>
        <a
          href="/reports/Superaqua1_vs_UltrimisNEO_LV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105"
          style={{
            backgroundColor: 'var(--bg-tertiary)',
            color: 'var(--text-primary)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <span className="text-base">📄</span>
          Superaqua 1 vs Ultrimis NEO (LV)
        </a>
        <a
          href="/reports/Superaqua1_vs_UltrimisNEO_RU.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105"
          style={{
            backgroundColor: 'var(--bg-tertiary)',
            color: 'var(--text-primary)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <span className="text-base">📄</span>
          Superaqua 1 vs Ultrimis NEO (RU)
        </a>
      </motion.div>

      {/* Methodology document block */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="rounded-2xl border p-6 my-8 max-w-2xl mx-auto text-center"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          borderColor: 'var(--water-500)',
          boxShadow: '0 0 20px rgba(59, 130, 246, 0.1)',
        }}
      >
        <h3
          className="text-lg font-bold mb-4 font-sans"
          style={{ color: 'var(--water-300)' }}
        >
          {t('label_methodology')}
        </h3>
        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href={lang === 'ru' ? '/reports/Metodika__RU.pdf' : '/reports/Udens_uzskaites_metodika_LV.pdf'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105"
            style={{
              backgroundColor: 'var(--bg-tertiary)',
              color: 'var(--text-primary)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <span className="text-base">📑</span>
            PDF ({lang === 'ru' ? 'RU' : 'LV'})
          </a>
          {lang === 'ru' && (
            <a
              href="/reports/Udens_uzskaites_metodika_LV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105"
              style={{
                backgroundColor: 'var(--bg-tertiary)',
                color: 'var(--text-secondary)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <span className="text-base">📑</span>
              PDF (LV)
            </a>
          )}
        </div>
      </motion.div>

      <InsightCallout variant="green">
        {t('insight_8')}
      </InsightCallout>
    </SectionWrapper>
  );
}
