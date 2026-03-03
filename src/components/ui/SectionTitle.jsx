export default function SectionTitle({ children, gradient = false }) {
  if (gradient) {
    return (
      <h2
        className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 bg-clip-text text-transparent"
        style={{
          backgroundImage:
            'linear-gradient(135deg, var(--water-300), var(--water-500))',
        }}
      >
        {children}
      </h2>
    );
  }

  return (
    <h2
      className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4"
      style={{ color: 'var(--text-primary)' }}
    >
      {children}
    </h2>
  );
}
