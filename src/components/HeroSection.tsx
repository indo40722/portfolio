import { ArrowDown, ArrowUpRight } from 'lucide-react';
import heroIllustration from '../assets/creator-hero.png';

export function HeroSection() {
  return (
    <section id="top" className="editorial-hero illustrated-hero" aria-labelledby="hero-title">
      <div className="illustrated-stage">
        <picture className="illustrated-art">
          <img src={heroIllustration} alt="さまざまな制作テーマに囲まれ、パソコンに向かうクリエイターのイメージイラスト" fetchPriority="high" />
        </picture>
        <div id="hero-content" className="illustrated-copy">
          <p className="eyebrow">PORTFOLIO / WEB DEVELOPMENT</p>
          <h1 id="hero-title">
            <span className="hero-word"><span>つくる、</span></span>
            <span className="hero-word"><span>試す、</span></span>
            <span className="hero-word hero-highlight"><span>もっとよくする。</span></span>
          </h1>
          <p id="hero-copy">使う人が迷わない、Webをつくる。<br />HAL大阪でWebアプリを学び、チームでアイデアを形にしています。</p>
          <div className="hero-actions">
            <a className="hero-main-action" href="#works">作品を見る <ArrowDown aria-hidden="true" /></a>
            <a className="hero-sub-action" href="#strengths">大切にしていること <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
        <div className="hero-side-note" aria-hidden="true">IDEA → PROTOTYPE → EXPERIENCE</div><div className="hero-orbit" aria-hidden="true"><i /><i /><i /></div>
        <a href="#works" className="hero-scroll" aria-label="作品紹介へスクロール">SCROLL <span /></a>
      </div>
      <div className="hero-wave" aria-hidden="true" />
    </section>
  );
}
