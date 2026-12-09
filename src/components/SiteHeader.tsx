import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navigationItems, profileLinks } from '../content/portfolio';

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState(window.location.hash);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    function handleHashChange() {
      setActiveHash(window.location.hash);
      setIsMenuOpen(false);
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        if (document.activeElement?.closest('#site-navigation')) {
          document.getElementById('menu-toggle')?.focus();
        }
      }
    }
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  return (
    <header id="site-header" className="portfolio-header">
      <div className="header-shell">
        <a id="site-brand" href="#top" aria-label="トップへ戻る" onClick={closeMenu}>
          <span className="brand-symbol" aria-hidden="true"><i/><i/></span>
          <span className="brand-text"><strong>PORTFOLIO<span>.</span></strong><small>WEB DEVELOPER / 2026</small></span>
        </a>
        <button id="menu-toggle" type="button" aria-label={isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'} aria-controls="site-navigation" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(v => !v)}>
          {isMenuOpen ? <X aria-hidden="true"/> : <Menu aria-hidden="true"/>}
        </button>
        <nav id="site-navigation" aria-label="主要ナビゲーション">
          {navigationItems.map(item => <a key={item.href} href={item.href} onClick={closeMenu} className={(activeHash === item.href || (item.href === '#works' && activeHash.startsWith('#/works/'))) ? 'nav-current' : undefined}>{item.label === '受賞' ? '受賞・実績' : item.label === '資格' ? '資格・検定' : item.label}</a>)}
          <a className="header-github" href={profileLinks.github} target="_blank" rel="noreferrer" onClick={closeMenu}>GitHub <ArrowUpRight aria-hidden="true"/></a>
        </nav>
      </div>
    </header>
  );
}
