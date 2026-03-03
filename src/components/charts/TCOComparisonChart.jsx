import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceDot,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { vendors, tcoComparison } from '../../data/waterData';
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

  const sano = payload.find((p) => p.dataKey === 'sano');
  const rnp = payload.find((p) => p.dataKey === 'rnp');

  return (
    <div className="rounded-xl px-4 py-3 text-sm" style={TOOLTIP_STYLE}>
      <p className="font-mono text-xs mb-2" style={{ color: '#8888a0' }}>
        {label}. mēnesis
      </p>
      {sano && (
        <p className="font-mono" style={{ color: 'var(--water-300)' }}>
          SANO: <span className="font-bold">{sano.value.toFixed(2)} EUR</span>
        </p>
      )}
      {rnp && (
        <p className="font-mono" style={{ color: 'var(--save-300)' }}>
          RNP: <span className="font-bold">{rnp.value.toFixed(2)} EUR</span>
        </p>
      )}
    </div>
  );
}

function TCOComparisonChart() {
  const { t } = useTranslation();

  // Generate cumulative TCO data for 2-meter apartment (per-apartment)
  const sanoInvestment = vendors.sano.pricing.twoMeters.totalInclVat;
  const sanoMonthly = vendors.sano.pricing.twoMeters.monthlyDataFee;
  const rnpInvestment = vendors.rnp.pricing.twoMeters.totalInclVat + vendors.rnp.pricing.twoMeters.networkSharePerApt;

  const data = [];
  for (let m = 0; m <= 192; m += 3) {
    const month = m === 0 ? 1 : m;
    data.push({
      month: month,
      sano: Math.round((sanoInvestment + sanoMonthly * month) * 100) / 100,
      rnp: Math.round(rnpInvestment * 100) / 100,
    });
  }

  // Find crossover point
  const crossoverMonth = tcoComparison.breakeven2sk.months;

  return (
    <div className="w-full" style={{ minHeight: 300 }} role="img" aria-label="TCO Comparison">
      <ResponsiveContainer width="100%" height={380}>
        <LineChart
          data={data}
          margin={{ top: 20, right: 30, left: 10, bottom: 20 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke={GRID_STROKE}
          />
          <XAxis
            dataKey="month"
            tick={AXIS_TICK}
            axisLine={AXIS_LINE}
            tickLine={false}
            label={{
              value: 'mēnesis',
              position: 'insideBottomRight',
              offset: -5,
              style: { fill: '#8888a0', fontSize: 11 },
            }}
          />
          <YAxis
            tick={AXIS_TICK}
            axisLine={false}
            tickLine={false}
            domain={[100, 'auto']}
            label={{
              value: 'EUR',
              angle: -90,
              position: 'insideLeft',
              style: { fill: '#8888a0', fontSize: 12 },
            }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ color: '#8888a0', fontSize: 12 }} />
          {/* SANO line (blue, goes up) */}
          <Line
            type="monotone"
            dataKey="sano"
            name="SANO Baltic"
            stroke="var(--water-500)"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: 'var(--water-300)' }}
            animationBegin={200}
            animationDuration={1500}
          />
          {/* RNP line (green, flat) */}
          <Line
            type="monotone"
            dataKey="rnp"
            name="RNP"
            stroke="var(--save-500)"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: 'var(--save-300)' }}
            animationBegin={400}
            animationDuration={1500}
          />
          {/* Crossover marker */}
          <ReferenceDot
            x={crossoverMonth}
            y={rnpInvestment}
            r={7}
            fill="var(--warn-500)"
            stroke="var(--warn-300)"
            strokeWidth={2}
            label={{
              value: `~${crossoverMonth} men.`,
              position: 'top',
              style: {
                fill: 'var(--warn-300)',
                fontSize: 11,
                fontFamily: 'JetBrains Mono, monospace',
                fontWeight: 700,
              },
              offset: 12,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default React.memo(TCOComparisonChart);
