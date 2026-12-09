import { ArrowUpRight } from 'lucide-react';
import lab from '../assets/vcl-lab-free-mode.png';
import hobby from '../assets/hoppy-community.png';

export function HeroSection() {
  return (
    <section id="top" className="portfolio-intro editorial-hero" aria-labelledby="hero-title">
      <div className="hero-color-field" aria-hidden="true"/>
      <div className="section-shell editorial-hero-grid">
        <div className="editorial-hero-copy">
          <h1 id="hero-title"><span className="hero-line">使う人から考え、</span><span className="hero-line"><em>動くもの</em>をつくる。</span></h1>
          <p>HAL大阪でWeb開発を学んでいます。<br/>企画・設計・開発・検証を通じて、<br/>アイデアを実際に動くプロダクトへ。</p>
          <a className="editorial-hero-action" href="#works">Worksを見る <ArrowUpRight aria-hidden="true"/></a>
        </div>
        <div className="editorial-hero-visual" aria-label="制作したWebアプリの実際の画面">
          <figure className="hero-laptop">
            <div className="hero-laptop-screen"><img src={lab} alt="VCLの3D化学実験画面" fetchPriority="high"/></div>
            <div className="hero-laptop-base" aria-hidden="true"/>
          </figure>
          <figure className="hero-tablet"><img src={hobby} alt="Hoppyのコミュニティ画面" fetchPriority="high"/></figure>
        </div>
      </div>
    </section>
  );
}
