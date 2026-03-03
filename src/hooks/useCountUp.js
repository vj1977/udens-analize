import { useState, useEffect, useRef } from 'react';

function easeOutQuad(t) {
  return t * (2 - t);
}

export default function useCountUp(end, duration = 2000, trigger = true) {
  const [value, setValue] = useState(0);
  const rafRef = useRef(null);
  const hasTriggered = useRef(false);

  useEffect(() => {
    if (!trigger || hasTriggered.current) {
      return;
    }

    hasTriggered.current = true;
    let startTime = null;

    function animate(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuad(progress);
      setValue(eased * end);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setValue(end);
      }
    }

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [end, duration, trigger]);

  return value;
}
