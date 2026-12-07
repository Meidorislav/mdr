import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { flushSync } from 'react-dom';

const scrollToDestination = (url: URL) => {
  const target = document.getElementById(url.hash.slice(1));
  if (target) {
    target.scrollIntoView({ behavior: 'instant' });
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
};

export const usePageTransition = (normalizeLocation: (url: URL) => URL) => {
  const [location, setLocation] = useState(() => normalizeLocation(new URL(window.location.href)));
  const curtainRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<Animation | null>(null);

  useEffect(() => {
    const currentUrl = new URL(window.location.href);
    const canonicalUrl = normalizeLocation(currentUrl);
    if (canonicalUrl.href !== currentUrl.href) {
      window.history.replaceState(window.history.state, '', canonicalUrl);
    }

    const stopAnimation = () => {
      if (curtainRef.current) delete curtainRef.current.dataset.active;
      const animation = animationRef.current;
      animationRef.current = null;
      animation?.cancel();
    };

    const syncHistory = () => {
      const currentUrl = new URL(window.location.href);
      const nextUrl = normalizeLocation(currentUrl);
      const redirected = nextUrl.href !== currentUrl.href;

      stopAnimation();
      if (redirected) window.history.replaceState(window.history.state, '', nextUrl);
      flushSync(() => setLocation(nextUrl));
      if (redirected) scrollToDestination(nextUrl);
    };

    window.addEventListener('popstate', syncHistory);

    return () => {
      window.removeEventListener('popstate', syncHistory);
      stopAnimation();
    };
  }, [normalizeLocation]);

  const handlePageClick = async (event: MouseEvent<HTMLDivElement>) => {
    if (
      event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
    ) return;

    const target = event.target;
    const link = target instanceof Element ? target.closest('a[data-page-link]') : null;
    if (!(link instanceof HTMLAnchorElement) || link.origin !== window.location.origin) return;

    event.preventDefault();
    if (animationRef.current || link.href === window.location.href) return;

    const nextUrl = new URL(link.href);
    const showDestination = () => {
      window.history.pushState(null, '', nextUrl);
      flushSync(() => setLocation(nextUrl));
      document.getElementById('main')?.focus({ preventScroll: true });
      scrollToDestination(nextUrl);
    };

    const curtain = curtainRef.current;
    if (!curtain?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      showDestination();
      return;
    }

    const light = nextUrl.pathname === '/about';
    curtain.dataset.tone = light ? 'light' : 'dark';
    const closing = curtain.animate(
      [
        { transform: light ? 'translateY(-100%)' : 'translateY(100%)' },
        { transform: 'translateY(0)' },
      ],
      { duration: 280, easing: 'cubic-bezier(0.65, 0, 0.3, 1)', fill: 'both' },
    );
    curtain.dataset.active = '';
    animationRef.current = closing;

    await closing.finished.catch(() => undefined);
    if (animationRef.current !== closing) return;

    // Keep the fully opaque frame in place while the destination is committed.
    showDestination();

    const opening = curtain.animate(
      [
        { transform: 'translateY(0)' },
        { transform: light ? 'translateY(100%)' : 'translateY(-100%)' },
      ],
      { duration: 580, easing: 'cubic-bezier(0.65, 0, 0.25, 1)', fill: 'both' },
    );
    animationRef.current = opening;
    closing.cancel();

    await opening.finished.catch(() => undefined);
    if (animationRef.current !== opening) return;

    delete curtain.dataset.active;
    animationRef.current = null;
    opening.cancel();
  };

  return { location, curtainRef, handlePageClick };
};
