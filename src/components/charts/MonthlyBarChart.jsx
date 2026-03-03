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
} from 'recharts';
import { monthlyData, summaryStats } from '../../data/waterData';
import { formatMonth } from '../../utils/formatters';
import { useTranslation } from '../../i18n/LangContext';
import ScrollChart from './ScrollChart';

const TOOLTIP_STYLE = {
  backgroundColor: '#12121a',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '12px',
};
const LABEL_STYLE = { color: '#f0f0f5' };
const AXIS_TICK = { fill: '#8888a0', fontSize: 11 };
const AXIS_LINE = { stroke: '#1a1a2e' };
const GRID_STROKE = '#1a1a2e';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div
      className="rounded-xl px-4 py-3 text-sm"
      style={TOOLTIP_STYLE}
    >
      <p className="font-mono text-xs mb-1" style={{ color: '#8888a0' }}>
        {label}
      </p>
      <p className="font-mono font-bold" style={LABEL_STYLE}>
        {payload[0].value} m³
      </p>
    </div>
  );
}

function MonthlyBarChart() {
  const { t } = useTranslation();

  const tickFormatter = (value, index) => {
    if (index % 6 === 0) return formatMonth(value);
    return '';
  };

  return (
    <div className="w-full" role="img" aria-label={t('section1_title')}>
      <ScrollChart height={380}>
      <ResponsiveContainer width="100%" height={380}>
        <BarChart
          data={monthlyData}
          margin={{ top: 10, right: 120, left: 0, bottom: 15 }}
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
            angle={0}
            textAnchor="middle"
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
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59,130,246,0.08)' }} />
          <ReferenceLine
            y={summaryStats.avgMonthlyTotal}
            stroke="var(--water-300)"
            strokeDasharray="6 4"
            label={{
              value: `${t('chart_average')}: ${summaryStats.avgMonthlyTotal}`,
              position: 'right',
              style: { fill: 'var(--water-300)', fontSize: 11, fontFamily: 'JetBrains Mono, monospace' },
            }}
          />
          <Bar
            dataKey="total"
            fill="var(--water-500)"
            radius={[4, 4, 0, 0]}
            animationBegin={0}
            animationDuration={1800}
            animationEasing="ease-in-out"
          />
        </BarChart>
      </ResponsiveContainer>
      </ScrollChart>
    </div>
  );
}

export default React.memo(MonthlyBarChart);
