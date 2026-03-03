import React, { useMemo } from 'react';
import {
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ReferenceArea,
  ResponsiveContainer,
  Cell,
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
const AXIS_TICK = { fill: '#8888a0', fontSize: 11 };
const AXIS_LINE = { stroke: '#1a1a2e' };
const GRID_STROKE = '#1a1a2e';

function getZoneColor(lossPct) {
  if (lossPct <= 10) return 'var(--zone-normal)';
  if (lossPct <= 15) return 'var(--zone-acceptable)';
  if (lossPct <= 25) return 'var(--zone-high)';
  return 'var(--zone-critical)';
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;

  return (
    <div className="rounded-xl px-4 py-3 text-sm" style={TOOLTIP_STYLE}>
      <p className="font-mono text-xs mb-1" style={{ color: '#8888a0' }}>
        {formatMonth(d.month)}
      </p>
      <p className="font-mono font-bold" style={{ color: getZoneColor(d.lossPct) }}>
        {d.lossPct.toFixed(1)}%
      </p>
      <p className="font-mono text-xs mt-1" style={{ color: '#8888a0' }}>
        {d.losses} / {d.total} m³
      </p>
    </div>
  );
}

function ZoneLevelChart() {
  const { t } = useTranslation();

  const lossData = useMemo(() => {
    return monthlyData.map((d) => ({
      ...d,
      lossPct: d.total > 0 ? (d.losses / d.total) * 100 : 0,
    }));
  }, []);

  const maxLoss = useMemo(() => {
    return Math.max(...lossData.map((d) => d.lossPct), 50);
  }, [lossData]);

  const tickFormatter = (value, index) => {
    if (index % 6 === 0) return formatMonth(value);
    return '';
  };

  return (
    <div className="w-full" role="img" aria-label={t('section3b_title')}>
      <ScrollChart height={380}>
      <ResponsiveContainer width="100%" height={380}>
        <ComposedChart
          data={lossData}
          margin={{ top: 10, right: 120, left: 0, bottom: 15 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke={GRID_STROKE}
          />

          {/* Zone background areas */}
          <ReferenceArea y1={0} y2={10} fill="var(--zone-normal)" fillOpacity={0.06} />
          <ReferenceArea y1={10} y2={15} fill="var(--zone-acceptable)" fillOpacity={0.06} />
          <ReferenceArea y1={15} y2={25} fill="var(--zone-high)" fillOpacity={0.06} />
          <ReferenceArea y1={25} y2={maxLoss} fill="var(--zone-critical)" fillOpacity={0.06} />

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
            domain={[0, maxLoss]}
            label={{
              value: t('chart_pct'),
              angle: -90,
              position: 'insideLeft',
              style: { fill: '#8888a0', fontSize: 12 },
            }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(239,68,68,0.06)' }} />

          <ReferenceLine
            y={summaryStats.lossPercentOfTotal}
            stroke="rgba(255,255,255,0.5)"
            strokeDasharray="6 4"
            label={{
              value: `${t('chart_average')}: ${summaryStats.lossPercentOfTotal}%`,
              position: 'right',
              style: { fill: 'rgba(255,255,255,0.6)', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' },
            }}
          />

          <Bar
            dataKey="lossPct"
            radius={[4, 4, 0, 0]}
            animationBegin={0}
            animationDuration={1800}
            animationEasing="ease-in-out"
          >
            {lossData.map((entry, index) => (
              <Cell key={index} fill={getZoneColor(entry.lossPct)} />
            ))}
          </Bar>
        </ComposedChart>
      </ResponsiveContainer>
      </ScrollChart>
    </div>
  );
}

export default React.memo(ZoneLevelChart);
