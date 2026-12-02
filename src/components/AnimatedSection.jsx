import React from 'react';
import { useInView } from 'react-intersection-observer';

function AnimatedSection({ children, direction = 'up', className = '', threshold = 0.14 }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold,
  });

  const dirClass =
    direction === 'left'
      ? 'reveal-from-left'
      : direction === 'right'
        ? 'reveal-from-right'
        : 'reveal-up';

  return (
    <div
      ref={ref}
      className={`reveal-item ${dirClass} ${inView ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  );
}

export default AnimatedSection;
