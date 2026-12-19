import { useEffect, useState } from 'react';
import './ScrollProgress.css';

/** Thin gold/emerald bar under the nav showing read progress, with a rolling ball. */
export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span style={{ transform: `scaleX(${progress})` }} />
      {/* A ball dribbled along the bar: one full turn per ~17% of the page. */}
      <i
        className="scroll-ball"
        style={{
          left: `${progress * 100}%`,
          rotate: `${progress * 2160}deg`,
          opacity: progress > 0.004 ? 1 : 0,
        }}
      />
    </div>
  );
}
