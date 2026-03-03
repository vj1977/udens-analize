import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { monthlyData } from '../../data/waterData';
import { formatMonth } from '../../utils/formatters';
import { useTranslation } from '../../i18n/LangContext';
import ScrollChart from './ScrollChart';

const TOOLTIP_STYLE = {
  backgroundColor: '#12121a',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '12px',
};
const AXIS_TICK = { fill: '#8888a0', fontSize: 11 };
const AXIS_LINE = { stroke: '#1a1a2e' };
const GRID_STROKE = '#1a1a2e';

function getBarColor(pctChange) {
  if (pctChange > 20) return 'var(--loss-500)';
  if (pctChange >= 0) return 'var(--warn-500)';
  if (pctChange >= -20) return 'var(--water-500)';
  return 'var(--save-500)';
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;

  return (
    <div className="rounded-xl px-4 py-3 text-sm" style={TOOLTIP_STYLE}>
      <p className="font-mono text-xs mb-1" style={{ color: '#8888a0' }}>
        {d.from} → {d.to}
      </p>
      <p className="font-mono font-bold" style={{ color: getBarColor(d.pctChange) }}>
        {d.pctChange > 0 ? '+' : ''}
        {d.pctChange.toFixed(1)}%
      </p>
      <p className="font-mono text-xs mt-1" style={{ color: '#8888a0' }}>
        {d.fromVal} → {d.toVal} m³
      </p>
    </div>
  );
}

function VariationBarChart() {
  const { t } = useTranslation();

  const variationData = useMemo(() => {
    const result = [];
    for (let i = 1; i < monthlyData.length; i++) {
      const prev = monthlyData[i - 1];
      const curr = monthlyData[i];
      const pctChange = ((curr.total - prev.total) / prev.total) * 100;
      result.push({
        month: curr.month,
        from: prev.month,
        to: curr.month,
        fromVal: prev.total,
        toVal: curr.total,
        pctChange: Math.round(pctChange * 10) / 10,
      });
    }
    return result;
  }, []);

  const tickFormatter = (value, index) => {
    if (index % 6 === 0) return formatMonth(value);
    return '';
  };

  return (
    <div className="w-full" role="img" aria-label={t('section2_title')}>
      <ScrollChart height={380}>
      <ResponsiveContainer width="100%" height={380}>
        <BarChart
          data={variationData}
          margin={{ top: 10, right: 50, left: 0, bottom: 15 }}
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
            label={{
              value: t('chart_pct'),
              angle: -90,
              position: 'insideLeft',
              style: { fill: '#8888a0', fontSize: 12 },
            }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59,130,246,0.08)' }} />
          <ReferenceLine
            y={20}
            stroke="var(--loss-300)"
            strokeDasharray="6 4"
            label={{
              value: '+20%',
              position: 'right',
              style: { fill: 'var(--loss-300)', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' },
            }}
          />
          <ReferenceLine
            y={-20}
            stroke="var(--save-300)"
            strokeDasharray="6 4"
            label={{
              value: '-20%',
              position: 'right',
              style: { fill: 'var(--save-300)', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' },
            }}
          />
          <Bar
            dataKey="pctChange"
            radius={[4, 4, 0, 0]}
            animationBegin={0}
            animationDuration={1800}
            animationEasing="ease-in-out"
          >
            {variationData.map((entry, index) => (
              <Cell key={index} fill={getBarColor(entry.pctChange)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      </ScrollChart>
    </div>
  );
}

export default React.memo(VariationBarChart);
