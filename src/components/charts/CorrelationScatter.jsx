import React, { useMemo } from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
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

function lossPctToColor(lossPct) {
  if (lossPct <= 10) return 'var(--zone-normal)';
  if (lossPct <= 15) return 'var(--zone-acceptable)';
  if (lossPct <= 25) return 'var(--zone-high)';
  return 'var(--zone-critical)';
}

function CustomTooltip({ active, payload }) {
  const { t } = useTranslation();
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;

  return (
    <div className="rounded-xl px-4 py-3 text-sm" style={TOOLTIP_STYLE}>
      <p className="font-mono text-xs mb-1" style={{ color: '#8888a0' }}>
        {formatMonth(d.month)}
      </p>
      <p className="font-mono" style={{ color: '#f0f0f5' }}>
        {t('tooltip_total')}: <span className="font-bold">{d.x} m³</span>
      </p>
      <p className="font-mono" style={{ color: 'var(--loss-300)' }}>
        {t('tooltip_losses')}: <span className="font-bold">{d.y} m³</span> ({d.lossPct.toFixed(1)}%)
      </p>
    </div>
  );
}

function CorrelationScatter() {
  const { t } = useTranslation();

  const scatterData = useMemo(() => {
    return monthlyData.map((d) => ({
      x: d.total,
      y: d.losses,
      month: d.month,
      lossPct: d.total > 0 ? (d.losses / d.total) * 100 : 0,
    }));
  }, []);

  return (
    <div className="w-full" role="img" aria-label={t('section4_title')}>
      <ScrollChart height={380}>
      <ResponsiveContainer width="100%" height={380}>
        <ScatterChart margin={{ top: 10, right: 20, left: 0, bottom: 30 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={GRID_STROKE}
          />
          <XAxis
            type="number"
            dataKey="x"
            name={t('tooltip_total')}
            unit=" m³"
            tick={AXIS_TICK}
            axisLine={AXIS_LINE}
            tickLine={false}
            label={{
              value: t('chart_total') + ' (m³)',
              position: 'bottom',
              offset: 15,
              style: { fill: '#8888a0', fontSize: 12 },
            }}
          />
          <YAxis
            type="number"
            dataKey="y"
            name={t('tooltip_losses')}
            unit=" m³"
            tick={AXIS_TICK}
            axisLine={false}
            tickLine={false}
            label={{
              value: t('chart_losses') + ' (m³)',
              angle: -90,
              position: 'insideLeft',
              style: { fill: '#8888a0', fontSize: 12 },
            }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3', stroke: '#1a1a2e' }} />
          <Scatter
            data={scatterData}
            animationBegin={0}
            animationDuration={1800}
            animationEasing="ease-in-out"
          >
            {scatterData.map((entry, index) => (
              <Cell
                key={index}
                fill={lossPctToColor(entry.lossPct)}
                fillOpacity={0.8}
                r={5}
              />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
      </ScrollChart>

      {/* R value label */}
      <div className="flex justify-end -mt-6 mr-4">
        <span
          className="font-mono text-sm px-3 py-1 rounded-full border"
          style={{
            backgroundColor: '#12121a',
            borderColor: 'rgba(255,255,255,0.1)',
            color: '#f0f0f5',
          }}
        >
          R = {summaryStats.correlationTotalVsLosses}
        </span>
      </div>
    </div>
  );
}

export default React.memo(CorrelationScatter);
