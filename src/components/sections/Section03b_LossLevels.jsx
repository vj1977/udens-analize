import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useTranslation } from '../../i18n/LangContext';
import { lossZones } from '../../data/waterData';
import SectionWrapper from '../layout/SectionWrapper';
import SectionNumber from '../ui/SectionNumber';
import SectionTitle from '../ui/SectionTitle';
import InsightCallout from '../ui/InsightCallout';
import ZoneLevelChart from '../charts/ZoneLevelChart';
import useScrollReveal from '../../hooks/useScrollReveal';

function PieTooltip({ active, payload }) {
  const { t } = useTranslation();
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;

  return (
    <div
      className="rounded-xl px-4 py-3 text-sm"
      style={{
        backgroundColor: '#12121a',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '12px',
      }}
    >
      <p className="font-mono font-bold" style={{ color: d.color }}>
        {d.label}: {d.months} {t('payback_months')} ({d.pct}%)
      </p>
      <p className="font-mono text-xs mt-1" style={{ color: '#8888a0' }}>
        {d.range}
      </p>
    </div>
  );
}

export default function Section03b_LossLevels() {
  const { t } = useTranslation();
  const { ref: pieRef, isVisible: pieVisible } = useScrollReveal(0.15);

  return (
    <SectionWrapper id="loss-levels">
      <SectionNumber>03b</SectionNumber>
      <SectionTitle gradient>{t('section3b_title')}</SectionTitle>
      <p
        className="text-sm md:text-base mb-8 max-w-2xl"
        style={{ color: 'var(--text-secondary)' }}
      >
        {t('section3b_subtitle')}
      </p>

      <ZoneLevelChart />

      {/* Pie donut + Zone legend row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
        {/* Donut chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border p-6"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            borderColor: 'var(--bg-tertiary)',
          }}
        >
          <p
            className="text-sm font-medium mb-4 text-center"
            style={{ color: 'var(--text-secondary)' }}
          >
            {t('label_zone_distribution')}
          </p>
          <div ref={pieRef} style={{ height: 250, minHeight: 200 }} role="img" aria-label={t('label_zone_distribution')}>
            {pieVisible && (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={lossZones}
                  dataKey="months"
                  nameKey="label"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  animationBegin={0}
                  animationDuration={1800}
                  animationEasing="ease-in-out"
                >
                  {lossZones.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            )}
          </div>
        </motion.div>

        {/* Zone legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-2xl border p-6 flex flex-col justify-center gap-4"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            borderColor: 'var(--bg-tertiary)',
          }}
        >
          {lossZones.map((zone) => (
            <div key={zone.zone} className="flex items-center gap-4">
              <div
                className="w-4 h-4 rounded-full flex-shrink-0"
                style={{ backgroundColor: zone.color }}
              />
              <div className="flex-1">
                <div className="flex items-baseline justify-between">
                  <span className="font-medium text-sm" style={{ color: 'var(--text-primary)' }}>
                    {zone.label}
                  </span>
                  <span
                    className="font-mono text-xs"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {zone.range}
                  </span>
                </div>
                <div className="flex items-baseline justify-between mt-1">
                  <div className="flex-1 h-2 rounded-full overflow-hidden mr-3" style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${zone.pct}%`,
                        backgroundColor: zone.color,
                      }}
                    />
                  </div>
                  <span className="font-mono text-sm font-bold" style={{ color: zone.color }}>
                    {zone.months} ({zone.pct}%)
                  </span>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <InsightCallout variant="red">
        {t('insight_3b')}
      </InsightCallout>
    </SectionWrapper>
  );
}
