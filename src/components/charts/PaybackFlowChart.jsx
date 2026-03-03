import React, { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';
import { generatePaybackCashflow } from '../../data/waterData';
import { useTranslation } from '../../i18n/LangContext';

const TOOLTIP_STYLE = {
  backgroundColor: '#12121a',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '12px',
};
const AXIS_TICK = { fill: '#8888a0', fontSize: 11 };
const AXIS_LINE = { stroke: '#1a1a2e' };
const GRID_STROKE = '#1a1a2e';

function PaybackTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0]?.payload;

  return (
    <div className="rounded-xl px-4 py-3 text-sm" style={TOOLTIP_STYLE}>
      <p className="font-mono text-xs mb-2" style={{ color: '#8888a0' }}>
        {label}. mēnesis
      </p>
      <p className="font-mono" style={{ color: 'var(--save-300)' }}>
        Ietaupījums: <span className="font-bold">{d?.saving?.toFixed(2)} EUR</span>
      </p>
      <p className="font-mono" style={{ color: 'var(--loss-300)' }}>
        Izmaksas: <span className="font-bold">{d?.cost?.toFixed(2)} EUR</span>
      </p>
      <p className="font-mono" style={{ color: '#f0f0f5' }}>
        Neto: <span className="font-bold">{d?.net?.toFixed(2)} EUR</span>
      </p>
      <p className="font-mono mt-1" style={{
        color: d?.cumulative >= 0 ? 'var(--save-300)' : 'var(--loss-300)',
        fontWeight: 700,
      }}>
        Kumulatīvi: {d?.cumulative?.toFixed(2)} EUR
      </p>
    </div>
  );
}

function PaybackFlowChart({ variant = 'sano2' }) {
  const { t } = useTranslation();

  const data = useMemo(() => generatePaybackCashflow(variant), [variant]);

  // Split cumulative into positive and negative for dual-colored area
  const chartData = useMemo(() => {
    return data.map((d) => ({
      ...d,
      positive: d.cumulative >= 0 ? d.cumulative : 0,
      negative: d.cumulative < 0 ? d.cumulative : 0,
    }));
  }, [data]);

  // Find breakeven month
  const breakevenMonth = useMemo(() => {
    const idx = data.findIndex((d) => d.cumulative >= 0);
    return idx >= 0 ? data[idx].month : null;
  }, [data]);

  return (
    <div className="w-full" style={{ minHeight: 300 }} role="img" aria-label={t('section9_title')}>
      <ResponsiveContainer width="100%" height={380}>
        <AreaChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 10, bottom: 20 }}
        >
          <defs>
            <linearGradient id="posGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--save-500)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--save-500)" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="negGrad" x1="0" y1="1" x2="0" y2="0">
              <stop offset="5%" stopColor="var(--loss-500)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--loss-500)" stopOpacity={0.02} />
            </linearGradient>
          </defs>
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
            label={{
              value: 'EUR',
              angle: -90,
              position: 'insideLeft',
              style: { fill: '#8888a0', fontSize: 12 },
            }}
          />
          <Tooltip content={<PaybackTooltip />} />
          {/* Zero reference line */}
          <ReferenceLine
            y={0}
            stroke="rgba(255,255,255,0.3)"
            strokeDasharray="6 4"
          />
          {/* Breakeven vertical line */}
          {breakevenMonth && (
            <ReferenceLine
              x={breakevenMonth}
              stroke="var(--warn-500)"
              strokeDasharray="6 4"
              label={{
                value: `${t('payback_breakeven')}: ${breakevenMonth} men.`,
                position: 'top',
                style: {
                  fill: 'var(--warn-300)',
                  fontSize: 11,
                  fontFamily: 'JetBrains Mono, monospace',
                  fontWeight: 700,
                },
              }}
            />
          )}
          {/* Cumulative line */}
          <Area
            type="monotone"
            dataKey="cumulative"
            stroke="var(--text-primary)"
            strokeWidth={2}
            fill="none"
            dot={false}
            activeDot={{ r: 4 }}
          />
          {/* Positive area (green) */}
          <Area
            type="monotone"
            dataKey="positive"
            stroke="none"
            fill="url(#posGrad)"
            dot={false}
            activeDot={false}
            animationBegin={300}
            animationDuration={1300}
          />
          {/* Negative area (red) */}
          <Area
            type="monotone"
            dataKey="negative"
            stroke="none"
            fill="url(#negGrad)"
            dot={false}
            activeDot={false}
            animationBegin={200}
            animationDuration={1300}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default React.memo(PaybackFlowChart);
