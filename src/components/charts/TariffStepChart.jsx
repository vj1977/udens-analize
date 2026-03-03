import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
} from 'recharts';
import { tariffHistory, tariffForecast } from '../../data/waterData';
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

function TariffTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0]?.payload;

  return (
    <div className="rounded-xl px-4 py-3 text-sm" style={TOOLTIP_STYLE}>
      <p className="font-mono text-xs mb-1" style={{ color: '#8888a0' }}>
        {d?.date || d?.year}
      </p>
      <p className="font-mono font-bold" style={{ color: '#f0f0f5' }}>
        {d?.tariff?.toFixed(2)} EUR/m³
      </p>
      {d?.source && (
        <p className="text-xs mt-1" style={{ color: '#8888a0' }}>
          {d.source}
        </p>
      )}
    </div>
  );
}

function TariffStepChart() {
  const { t } = useTranslation();

  // Build combined data: historical as step data + forecast as dashed continuation
  const historicalData = tariffHistory.map((h) => ({
    date: h.date,
    tariff: h.tariffInclVat,
    source: h.source,
  }));

  // Forecast starts from 2028 onwards (2026 and 2027 are already in tariffHistory)
  const forecastData = tariffForecast
    .filter((f) => f.year >= 2028)
    .map((f) => ({
      date: `${f.year}-01`,
      tariff: f.tariffInclVat,
      source: f.source,
    }));

  // Combined timeline for the full chart
  const lastHistorical = historicalData[historicalData.length - 1];
  const combinedData = [
    ...historicalData.map((d) => ({ ...d, historical: d.tariff, forecast: null })),
    // Bridge point: last historical is also start of forecast
    ...[{ ...lastHistorical, historical: lastHistorical.tariff, forecast: lastHistorical.tariff, isBridge: true }].filter(
      () => forecastData.length > 0
    ),
    ...forecastData.map((d) => ({ ...d, historical: null, forecast: d.tariff })),
  ];

  // Remove duplicate bridge point if date matches
  const dedupedData = combinedData.filter((d, i, arr) => {
    if (d.isBridge && i > 0 && arr[i - 1].date === d.date) {
      arr[i - 1].forecast = d.forecast;
      return false;
    }
    return true;
  });

  // Key data points to label
  const keyPoints = [
    { date: '2019-02', label: '1.92' },
    { date: '2022-11', label: '2.92' },
    { date: '2026-01', label: '3.23' },
  ];

  return (
    <div className="w-full" role="img" aria-label={t('section6_title')}>
      <ScrollChart height={380}>
      <ResponsiveContainer width="100%" height={380}>
        <AreaChart
          data={dedupedData}
          margin={{ top: 20, right: 30, left: 0, bottom: 30 }}
        >
          <defs>
            <linearGradient id="tariffHistGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--water-500)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--water-500)" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="tariffForecastGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--water-300)" stopOpacity={0.15} />
              <stop offset="95%" stopColor="var(--water-300)" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke={GRID_STROKE}
          />
          <XAxis
            dataKey="date"
            tick={{ ...AXIS_TICK, fontSize: 10 }}
            angle={-45}
            textAnchor="end"
            axisLine={AXIS_LINE}
            tickLine={false}
            interval={0}
            tickFormatter={(v) => {
              if (!v) return '';
              return v.slice(0, 4);
            }}
          />
          <YAxis
            tick={AXIS_TICK}
            axisLine={false}
            tickLine={false}
            domain={[1.5, 5]}
            label={{
              value: 'EUR/m³',
              angle: -90,
              position: 'insideLeft',
              style: { fill: '#8888a0', fontSize: 12 },
            }}
          />
          <Tooltip content={<TariffTooltip />} />
          {/* Historical area */}
          <Area
            type="stepAfter"
            dataKey="historical"
            stroke="var(--water-500)"
            strokeWidth={2}
            fill="url(#tariffHistGrad)"
            dot={false}
            activeDot={{ r: 5, fill: 'var(--water-300)', stroke: 'var(--water-500)', strokeWidth: 2 }}
            connectNulls={false}
            animationBegin={0}
            animationDuration={1800}
            animationEasing="ease-in-out"
          />
          {/* Forecast area */}
          <Area
            type="stepAfter"
            dataKey="forecast"
            stroke="var(--water-300)"
            strokeWidth={2}
            strokeDasharray="6 4"
            fill="url(#tariffForecastGrad)"
            dot={false}
            activeDot={{ r: 5, fill: 'var(--water-100)', stroke: 'var(--water-300)', strokeWidth: 2 }}
            connectNulls={false}
            animationBegin={300}
            animationDuration={1800}
            animationEasing="ease-in-out"
          />
          {/* Key data point labels */}
          {keyPoints.map((kp) => {
            const matchIdx = dedupedData.findIndex((d) => d.date === kp.date);
            if (matchIdx < 0) return null;
            const match = dedupedData[matchIdx];
            return (
              <ReferenceDot
                key={kp.date}
                x={kp.date}
                y={match.historical || match.forecast}
                r={4}
                fill="var(--water-300)"
                stroke="var(--water-500)"
                strokeWidth={2}
                label={{
                  value: kp.label,
                  position: 'top',
                  style: {
                    fill: '#f0f0f5',
                    fontSize: 11,
                    fontFamily: 'JetBrains Mono, monospace',
                    fontWeight: 700,
                  },
                  offset: 10,
                }}
              />
            );
          })}
        </AreaChart>
      </ResponsiveContainer>
      </ScrollChart>
    </div>
  );
}

export default React.memo(TariffStepChart);
