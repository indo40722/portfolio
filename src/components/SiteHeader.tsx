import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navigationItems, profileLinks } from '../content/portfolio';

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState(window.location.hash);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    let scheduledFrame = 0;

    function updateActiveSection() {
      const hash = window.location.hash;
      if (hash.startsWith('#/works/')) {
        setActiveHash(hash);
        return;
      }

      const headerHeight = document.getElementById('site-header')?.getBoundingClientRect().height ?? 0;
      const activationLine = headerHeight + 24;
      let currentHash = '';

      for (const item of navigationItems) {
        const section = document.getElementById(item.href.slice(1));
        if (section && section.getBoundingClientRect().top <= activationLine) {
          currentHash = item.href;
        }
      }

      setActiveHash(currentHash);
    }

    function scheduleActiveSectionUpdate() {
      if (scheduledFrame) return;
      scheduledFrame = window.requestAnimationFrame(() => {
        scheduledFrame = 0;
        updateActiveSection();
      });
    }

    function handleHashChange() {
      setIsMenuOpen(false);
      if (window.location.hash.startsWith('#/works/')) {
        setActiveHash(window.location.hash);
      } else {
        scheduleActiveSectionUpdate();
      }
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        if (document.activeElement?.closest('#site-navigation')) {
          document.getElementById('menu-toggle')?.focus();
        }
      }
    }

    window.addEventListener('scroll', scheduleActiveSectionUpdate, { passive: true });
    window.addEventListener('resize', scheduleActiveSectionUpdate);
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('keydown', handleKey);

    const main = document.getElementById('main-content');
    const resizeObserver = main && typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(scheduleActiveSectionUpdate)
      : null;
    if (main) resizeObserver?.observe(main);

    updateActiveSection();

    return () => {
      window.removeEventListener('scroll', scheduleActiveSectionUpdate);
      window.removeEventListener('resize', scheduleActiveSectionUpdate);
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('keydown', handleKey);
      resizeObserver?.disconnect();
      if (scheduledFrame) window.cancelAnimationFrame(scheduledFrame);
    };
  }, []);

  return (
    <header id="site-header" className="portfolio-header">
      <div className="header-shell">
        <a id="site-brand" href="#top" aria-label="印藤旭弘のポートフォリオ：トップへ戻る" onClick={closeMenu}>
          <span className="brand-symbol" aria-hidden="true"><i/><i/></span>
          <span className="brand-text"><strong>印藤旭弘</strong><small>PORTFOLIO 2026</small></span>
        </a>
        <button id="menu-toggle" type="button" aria-label={isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'} aria-controls="site-navigation" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(v => !v)}>
          {isMenuOpen ? <X aria-hidden="true"/> : <Menu aria-hidden="true"/>}
        </button>
        <nav id="site-navigation" aria-label="主要ナビゲーション">
          {navigationItems.map(item => {
            const isCurrent = activeHash === item.href || (item.href === '#works' && activeHash.startsWith('#/works/'));
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={isCurrent ? 'nav-current' : undefined}
                aria-current={isCurrent ? 'location' : undefined}
              >
                {item.label === '受賞' ? '受賞・実績' : item.label === '資格' ? '資格・検定' : item.label}
              </a>
            );
          })}
          <a className="header-github" href={profileLinks.github} target="_blank" rel="noreferrer" onClick={closeMenu}>GitHub <ArrowUpRight aria-hidden="true"/></a>
        </nav>
      </div>
    </header>
  );
}
