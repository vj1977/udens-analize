import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ReferenceArea,
  ResponsiveContainer,
} from 'recharts';
import { monthlyData, summaryStats } from '../../data/waterData';
import { formatMonth } from '../../utils/formatters';
import { useTranslation } from '../../i18n/LangContext';

const TOOLTIP_STYLE = {
  backgroundColor: '#12121a',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '12px',
};
const AXIS_TICK = { fill: '#8888a0', fontSize: 11 };
const AXIS_LINE = { stroke: '#1a1a2e' };
const GRID_STROKE = '#1a1a2e';

function ApartmentTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="rounded-xl px-4 py-3 text-sm" style={TOOLTIP_STYLE}>
      <p className="font-mono text-xs mb-1" style={{ color: '#8888a0' }}>
        {label}
      </p>
      <p className="font-mono font-bold" style={{ color: '#f0f0f5' }}>
        {payload[0].value} m³
      </p>
    </div>
  );
}

function LossTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;
  const lossPct = d.total > 0 ? ((d.losses / d.total) * 100).toFixed(1) : '0';

  return (
    <div className="rounded-xl px-4 py-3 text-sm" style={TOOLTIP_STYLE}>
      <p className="font-mono text-xs mb-1" style={{ color: '#8888a0' }}>
        {label}
      </p>
      <p className="font-mono font-bold" style={{ color: '#f0f0f5' }}>
        {payload[0].value} m³ ({lossPct}%)
      </p>
    </div>
  );
}

function DualLineChart() {
  const { t } = useTranslation();

  const tickFormatter = (value, index) => {
    if (index % 4 === 0) return formatMonth(value);
    return '';
  };

  return (
    <div className="w-full space-y-6">
      {/* Top chart: Apartment consumption */}
      <div>
        <p
          className="text-xs uppercase tracking-wider mb-2 font-medium"
          style={{ color: 'var(--water-300)' }}
        >
          {t('chart_apartment')}
        </p>
        <div style={{ minHeight: 200 }} role="img" aria-label={t('chart_apartment')}>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart
              data={monthlyData}
              margin={{ top: 10, right: 120, left: 0, bottom: 20 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke={GRID_STROKE}
              />
              <XAxis
                dataKey="month"
                tickFormatter={tickFormatter}
                tick={{ ...AXIS_TICK, fontSize: 9 }}
                angle={-45}
                textAnchor="end"
                interval={0}
                axisLine={AXIS_LINE}
                tickLine={false}
              />
              <YAxis
                tick={{ ...AXIS_TICK, fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                domain={[400, 900]}
                label={{
                  value: 'm³',
                  angle: -90,
                  position: 'insideLeft',
                  style: { fill: '#8888a0', fontSize: 11 },
                }}
              />
              <Tooltip content={<ApartmentTooltip />} cursor={{ stroke: '#1a1a2e' }} />
              <ReferenceLine
                y={summaryStats.avgMonthlyApartments}
                stroke="var(--water-300)"
                strokeDasharray="6 4"
                label={{
                  value: `${t('chart_average')}: ${summaryStats.avgMonthlyApartments}`,
                  position: 'right',
                  style: { fill: 'var(--water-300)', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' },
                }}
              />
              <Line
                type="monotone"
                dataKey="apartments"
                stroke="var(--water-500)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: 'var(--water-300)' }}
                animationBegin={200}
                animationDuration={1500}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom chart: Losses */}
      <div>
        <p
          className="text-xs uppercase tracking-wider mb-2 font-medium"
          style={{ color: 'var(--loss-300)' }}
        >
          {t('chart_losses')}
        </p>
        <div style={{ minHeight: 200 }} role="img" aria-label={t('chart_losses')}>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart
              data={monthlyData}
              margin={{ top: 10, right: 10, left: 0, bottom: 20 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke={GRID_STROKE}
              />
              {/* Norm zone 5-10% of avgTotal (43-86 m³) */}
              <ReferenceArea
                y1={43}
                y2={86}
                fill="var(--save-500)"
                fillOpacity={0.08}
                label={{
                  value: t('chart_norm_5_10'),
                  position: 'insideTopRight',
                  style: { fill: 'var(--save-300)', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' },
                }}
              />
              <XAxis
                dataKey="month"
                tickFormatter={tickFormatter}
                tick={{ ...AXIS_TICK, fontSize: 9 }}
                angle={-45}
                textAnchor="end"
                interval={0}
                axisLine={AXIS_LINE}
                tickLine={false}
              />
              <YAxis
                tick={{ ...AXIS_TICK, fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                domain={[0, 'auto']}
                label={{
                  value: 'm³',
                  angle: -90,
                  position: 'insideLeft',
                  style: { fill: '#8888a0', fontSize: 11 },
                }}
              />
              <Tooltip content={<LossTooltip />} cursor={{ stroke: '#1a1a2e' }} />
              <Line
                type="monotone"
                dataKey="losses"
                stroke="var(--loss-500)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: 'var(--loss-300)' }}
                animationBegin={400}
                animationDuration={1500}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default React.memo(DualLineChart);
