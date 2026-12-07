import { useEffect, useRef } from 'react';
import type { MouseEvent } from 'react';

type CurtainTone = 'dark' | 'light';

export const usePageTransition = (tone: CurtainTone) => {
  const curtainRef = useRef<HTMLDivElement>(null);
  const leavingAnimation = useRef<Animation | null>(null);

  useEffect(() => {
    const restorePage = (event: PageTransitionEvent) => {
      if (!event.persisted) return;

      leavingAnimation.current?.cancel();
      leavingAnimation.current = null;

      const curtain = curtainRef.current;
      if (curtain) {
        curtain.dataset.tone = tone;
        delete curtain.dataset.leaving;
      }
    };

    window.addEventListener('pageshow', restorePage);
    return () => {
      window.removeEventListener('pageshow', restorePage);
      leavingAnimation.current?.cancel();
      leavingAnimation.current = null;
    };
  }, [tone]);

  const handlePageClick = async (event: MouseEvent<HTMLDivElement>) => {
    if (
      event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return;

    const target = event.target;
    const link = target instanceof Element ? target.closest('a[data-page-link]') : null;
    const curtain = curtainRef.current;
    if (!(link instanceof HTMLAnchorElement) || !curtain?.animate) return;

    event.preventDefault();
    if (leavingAnimation.current) return;

    const nextTone = link.pathname === '/about' ? 'light' : 'dark';
    curtain.dataset.tone = nextTone;
    curtain.dataset.leaving = '';

    const animation = curtain.animate(
      [
        { transform: nextTone === 'light' ? 'translateY(-100%)' : 'translateY(100%)' },
        { transform: 'translateY(0)' },
      ],
      { duration: 280, easing: 'cubic-bezier(0.65, 0, 0.3, 1)', fill: 'both' },
    );
    leavingAnimation.current = animation;
    await animation.finished.catch(() => undefined);

    if (leavingAnimation.current === animation) window.location.assign(link.href);
  };

  return { curtainRef, handlePageClick };
};
