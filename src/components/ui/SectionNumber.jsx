export default function SectionNumber({ children }) {
  return (
    <span
      className="font-mono text-xs tracking-widest uppercase mb-2 inline-block"
      style={{ color: 'var(--text-secondary)' }}
    >
      {children}
    </span>
  );
}
