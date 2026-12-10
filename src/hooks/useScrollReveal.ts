import { useEffect } from 'react';

const targets = [
  '.gallery-heading', '.gallery-project',
  '.recognition-intro', '.recognition-row', '.exhibit-title', '.exhibit-grid > a',
  '.origin-headline', '.profile-section .section-heading', '.profile-card', '.credential-card', '.technology-card',
  '.contact-inner > div',
  '.case-overview > div', '.case-facts > div', '.case-heading', '.case-gallery',
  '.case-process-card', '.case-award-list > article', '.case-tag-list', '.case-related iframe',
  '.case-footer > .section-shell',
].join(', ');

// Animate on first entry, without hiding any content before JavaScript runs.
export function useScrollReveal(pageKey: string) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;
    const main = document.getElementById('main-content');
    if (!main) return;

    const elements = Array.from(main.querySelectorAll<HTMLElement>(targets));
    const observed = new Set<HTMLElement>();
    const animations = new Set<HTMLElement>();

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        observed.delete(element);
        if (reduced.matches || element.matches(':focus-within')) continue;
        element.classList.add('scroll-reveal-enter');
        animations.add(element);
      }
    }, { threshold: 0, rootMargin: '0px 0px -18px 0px' });

    function removeAnimation(element: HTMLElement) {
      element.classList.remove('scroll-reveal-enter');
      element.style.removeProperty('--reveal-delay');
      animations.delete(element);
    }

    // Do not replay entrance effects on content already visible at mount.
    for (const element of elements) {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight || rect.height === 0) continue;
      const siblings = Array.from(element.parentElement?.children ?? []);
      const index = Math.max(0, siblings.indexOf(element));
      element.style.setProperty('--reveal-delay', String((index % 3) * 55) + 'ms');
      observed.add(element);
      observer.observe(element);
    }

    const onAnimationEnd = (event: AnimationEvent) => {
      if (event.animationName !== 'portfolio-scroll-enter') return;
      if (event.target instanceof HTMLElement && animations.has(event.target)) {
        removeAnimation(event.target);
      }
    };
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      for (const element of animations) {
        if (element.contains(event.target)) removeAnimation(element);
      }
    };
    const onPreference = () => {
      if (!reduced.matches) return;
      observer.disconnect();
      for (const element of animations) removeAnimation(element);
      for (const element of observed) element.style.removeProperty('--reveal-delay');
      observed.clear();
    };
    main.addEventListener('animationend', onAnimationEnd);
    main.addEventListener('focusin', onFocus);
    reduced.addEventListener('change', onPreference);

    return () => {
      observer.disconnect();
      main.removeEventListener('animationend', onAnimationEnd);
      main.removeEventListener('focusin', onFocus);
      reduced.removeEventListener('change', onPreference);
      for (const element of elements) removeAnimation(element);
    };
  }, [pageKey]);
}
