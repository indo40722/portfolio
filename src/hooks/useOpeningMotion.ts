import { useEffect, useState } from 'react';

const key = 'portfolio-opening-v1';
let playedInPage = false;
function shouldOpen() {
  if (playedInPage || (window.location.hash && window.location.hash !== '#top') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try { return sessionStorage.getItem(key) !== '1'; } catch { return true; }
}

/** One non-blocking intro per tab. Strict Mode-safe: persist inside the effect. */
export function useOpeningMotion() {
  const [opening, setOpening] = useState(shouldOpen);
  useEffect(() => {
    if (!opening) return;
    playedInPage = true;
    try { sessionStorage.setItem(key, '1'); } catch { /* storage may be unavailable */ }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finish = () => setOpening(false);
    const onPreference = () => { if (reduced.matches) finish(); };
    const onScroll = () => { if (window.scrollY > 24) finish(); };
    const onVisibility = () => { if (document.hidden) finish(); };
    const timeout = window.setTimeout(finish, 1240);
    window.addEventListener('hashchange', finish);
    window.addEventListener('wheel', finish, { passive: true });
    window.addEventListener('touchstart', finish, { passive: true });
    window.addEventListener('keydown', finish);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    reduced.addEventListener('change', onPreference);
    onPreference();
    onScroll();
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('hashchange', finish);
      window.removeEventListener('wheel', finish);
      window.removeEventListener('touchstart', finish);
      window.removeEventListener('keydown', finish);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      reduced.removeEventListener('change', onPreference);
    };
  }, [opening]);
  return opening;
}
