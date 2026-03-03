import { Lightbulb } from 'lucide-react';

const VARIANTS = {
  blue: {
    border: 'var(--water-500)',
    bg: 'rgba(59, 130, 246, 0.08)',
    icon: 'var(--water-300)',
  },
  red: {
    border: 'var(--loss-500)',
    bg: 'rgba(239, 68, 68, 0.08)',
    icon: 'var(--loss-300)',
  },
  green: {
    border: 'var(--save-500)',
    bg: 'rgba(16, 185, 129, 0.08)',
    icon: 'var(--save-300)',
  },
};

export default function InsightCallout({ children, variant = 'blue' }) {
  const v = VARIANTS[variant] || VARIANTS.blue;

  return (
    <div
      className="rounded-lg p-5 my-6 flex items-start gap-3"
      style={{
        borderLeft: `4px solid ${v.border}`,
        backgroundColor: v.bg,
      }}
    >
      <Lightbulb
        size={20}
        className="mt-0.5 flex-shrink-0"
        style={{ color: v.icon }}
      />
      <p
        className="text-sm md:text-base leading-relaxed"
        style={{ color: 'var(--text-primary)' }}
      >
        {children}
      </p>
    </div>
  );
}
