import useScrollReveal from '../../hooks/useScrollReveal';

export default function ScrollChart({ children, height = 380, threshold = 0.15 }) {
  const { ref, isVisible } = useScrollReveal(threshold);

  return (
    <div ref={ref} style={{ minHeight: height }}>
      {isVisible ? children : null}
    </div>
  );
}
