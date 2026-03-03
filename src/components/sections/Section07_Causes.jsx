import { motion } from 'framer-motion';
import { useTranslation } from '../../i18n/LangContext';
import { lossCauses } from '../../data/waterData';
import SectionWrapper from '../layout/SectionWrapper';
import SectionNumber from '../ui/SectionNumber';
import SectionTitle from '../ui/SectionTitle';
import InsightCallout from '../ui/InsightCallout';
import useScrollReveal from '../../hooks/useScrollReveal';

const RING_SIZE = 90;
const STROKE_WIDTH = 8;
const RADIUS = (RING_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function ProgressRing({ weight, color, isVisible }) {
  const offset = CIRCUMFERENCE - (weight / 100) * CIRCUMFERENCE;

  return (
    <svg width={RING_SIZE} height={RING_SIZE} className="flex-shrink-0" role="img" aria-label={`${weight}%`}>
      <circle
        cx={RING_SIZE / 2}
        cy={RING_SIZE / 2}
        r={RADIUS}
        stroke="var(--bg-tertiary)"
        strokeWidth={STROKE_WIDTH}
        fill="none"
      />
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
      <text
        x={RING_SIZE / 2}
        y={RING_SIZE / 2}
        textAnchor="middle"
        dominantBaseline="central"
        style={{
          fill: 'var(--text-primary)',
          fontSize: '16px',
          fontFamily: 'JetBrains Mono, monospace',
          fontWeight: 700,
        }}
      >
        {weight}%
      </text>
    </svg>
  );
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: 'easeOut' },
  }),
};

export default function Section07_Causes() {
  const { t } = useTranslation();
  const { ref, isVisible } = useScrollReveal(0.15);

  return (
    <SectionWrapper id="causes">
      <SectionNumber>07</SectionNumber>
      <SectionTitle gradient>{t('section7_title')}</SectionTitle>
      <p
        className="text-sm md:text-base mb-8 max-w-2xl"
        style={{ color: 'var(--text-secondary)' }}
      >
        {t('section7_subtitle')}
      </p>

      <div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 my-8"
      >
        {lossCauses.map((cause, i) => {
          const isMain = cause.id === 'meters';
          const ringColor =
            cause.weight >= 50
              ? 'var(--loss-500)'
              : cause.weight >= 20
              ? 'var(--warn-500)'
              : cause.weight >= 10
              ? 'var(--water-500)'
              : 'var(--text-secondary)';

          return (
            <motion.div
              key={cause.id}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={cardVariants}
              className="rounded-2xl p-5 border border-white/5 flex flex-col items-center text-center transition-shadow duration-300 hover:shadow-lg"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderColor: isMain ? 'var(--loss-500)' : undefined,
                boxShadow: isMain ? '0 0 20px var(--loss-glow), 0 0 40px rgba(239, 68, 68, 0.1)' : 'none',
                willChange: 'transform, opacity',
              }}
            >
              <span className="text-3xl mb-3" aria-hidden="true">{cause.icon}</span>
              <h3
                className="font-bold text-base mb-3 font-sans"
                style={{ color: isMain ? 'var(--loss-300)' : 'var(--text-primary)' }}
              >
                {t(cause.titleKey)}
              </h3>
              <ProgressRing
                weight={cause.weight}
                color={ringColor}
                isVisible={isVisible}
              />
              <p
                className="text-xs mt-3 leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {t(cause.descriptionKey)}
              </p>
            </motion.div>
          );
        })}
      </div>

      <InsightCallout variant="red">
        {t('insight_7')}
      </InsightCallout>
    </SectionWrapper>
  );
}
