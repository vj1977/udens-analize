import React from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';

const RING_SIZE = 80;
const STROKE_WIDTH = 8;
const RADIUS = (RING_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function ProgressRing({ weight, color, isVisible }) {
  const offset = CIRCUMFERENCE - (weight / 100) * CIRCUMFERENCE;

  return (
    <svg width={RING_SIZE} height={RING_SIZE} className="flex-shrink-0" role="img" aria-label={`${weight}%`}>
      {/* Background ring */}
      <circle
        cx={RING_SIZE / 2}
        cy={RING_SIZE / 2}
        r={RADIUS}
        stroke="var(--bg-tertiary)"
        strokeWidth={STROKE_WIDTH}
        fill="none"
      />
      {/* Animated progress ring */}
      <circle
        cx={RING_SIZE / 2}
        cy={RING_SIZE / 2}
        r={RADIUS}
        stroke={color}
        strokeWidth={STROKE_WIDTH}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={CIRCUMFERENCE}
        strokeDashoffset={isVisible ? offset : CIRCUMFERENCE}
        transform={`rotate(-90 ${RING_SIZE / 2} ${RING_SIZE / 2})`}
        style={{
          transition: 'stroke-dashoffset 1.5s ease-out',
        }}
      />
      {/* Center text */}
      <text
        x={RING_SIZE / 2}
        y={RING_SIZE / 2}
        textAnchor="middle"
        dominantBaseline="central"
        style={{
          fill: 'var(--text-primary)',
          fontSize: '14px',
          fontFamily: 'JetBrains Mono, monospace',
          fontWeight: 700,
        }}
      >
        {weight}%
      </text>
    </svg>
  );
}

function CauseRingsChart({ causes }) {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <div ref={ref} className="flex flex-wrap justify-center gap-8 my-8">
      {causes.map((cause) => {
        const color =
          cause.weight >= 50
            ? 'var(--loss-500)'
            : cause.weight >= 20
            ? 'var(--warn-500)'
            : cause.weight >= 10
            ? 'var(--water-500)'
            : 'var(--text-secondary)';

        return (
          <div key={cause.id} className="flex flex-col items-center gap-2">
            <ProgressRing
              weight={cause.weight}
              color={color}
              isVisible={isVisible}
            />
          </div>
        );
      })}
    </div>
  );
}

export default React.memo(CauseRingsChart);
