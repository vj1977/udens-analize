import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Legend,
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

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;

  const apartments = payload.find((p) => p.dataKey === 'apartments');
  const losses = payload.find((p) => p.dataKey === 'losses');
  const total = (apartments?.value || 0) + (losses?.value || 0);
  const lossPct = total > 0 ? ((losses?.value || 0) / total * 100).toFixed(1) : '0';

  return (
    <div className="rounded-xl px-4 py-3 text-sm" style={TOOLTIP_STYLE}>
      <p className="font-mono text-xs mb-2" style={{ color: '#8888a0' }}>
        {label}
      </p>
      <p className="font-mono" style={{ color: '#f0f0f5' }}>
        Kopā: <span className="font-bold">{total} m³</span>
      </p>
      <p className="font-mono" style={{ color: 'var(--water-300)' }}>
        Dzīvokļi: <span className="font-bold">{apartments?.value} m³</span>
      </p>
      <p className="font-mono" style={{ color: 'var(--loss-300)' }}>
        Zudumi: <span className="font-bold">{losses?.value} m³</span> ({lossPct}%)
      </p>
    </div>
  );
}

function StackedLossChart() {
  const { t } = useTranslation();

  const tickFormatter = (value, index) => {
    if (index % 4 === 0) return formatMonth(value);
    return '';
  };

  return (
    <div className="w-full" style={{ minHeight: 300 }} role="img" aria-label={t('section3_title')}>
      <ResponsiveContainer width="100%" height={380}>
        <BarChart
          data={monthlyData}
          margin={{ top: 10, right: 120, left: 0, bottom: 30 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke={GRID_STROKE}
          />
          <XAxis
            dataKey="month"
            tickFormatter={tickFormatter}
            tick={AXIS_TICK}
            angle={-45}
            textAnchor="end"
            interval={0}
            axisLine={AXIS_LINE}
            tickLine={false}
          />
          <YAxis
            tick={AXIS_TICK}
            axisLine={false}
            tickLine={false}
            domain={[0, 'auto']}
            label={{
              value: t('chart_m3'),
              angle: -90,
              position: 'insideLeft',
              style: { fill: '#8888a0', fontSize: 12 },
            }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(239,68,68,0.06)' }} />
          <Legend
            wrapperStyle={{ fontSize: 12, color: '#8888a0' }}
            formatter={(value) => {
              if (value === 'apartments') return t('chart_apartment');
              if (value === 'losses') return t('chart_losses');
              return value;
            }}
          />
          <ReferenceLine
            y={summaryStats.avgMonthlyTotal}
            stroke="rgba(255,255,255,0.4)"
            strokeDasharray="6 4"
            label={{
              value: `${t('chart_average')}: ${summaryStats.avgMonthlyTotal}`,
              position: 'right',
              style: { fill: 'rgba(255,255,255,0.6)', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' },
            }}
          />
          <ReferenceLine
            y={summaryStats.avgMonthlyApartments}
            stroke="var(--water-300)"
            strokeDasharray="6 4"
            label={{
              value: `Dz. vid.: ${summaryStats.avgMonthlyApartments}`,
              position: 'right',
              style: { fill: 'var(--water-300)', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' },
            }}
          />
          <Bar
            dataKey="apartments"
            stackId="stack"
            fill="var(--water-500)"
            radius={[0, 0, 0, 0]}
            animationBegin={200}
            animationDuration={1300}
            animationEasing="ease-out"
          />
          <Bar
            dataKey="losses"
            stackId="stack"
            fill="var(--loss-500)"
            radius={[4, 4, 0, 0]}
            animationBegin={400}
            animationDuration={1300}
            animationEasing="ease-out"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default React.memo(StackedLossChart);
