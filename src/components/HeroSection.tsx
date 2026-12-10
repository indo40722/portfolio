import { useOpeningMotion } from '../hooks/useOpeningMotion';
import lab from '../assets/vcl-lab-free-mode.png';
import hobby from '../assets/hoppy-community.png';

export function HeroSection() {
  const opening = useOpeningMotion();
  return (
    <section id="top" className={'portfolio-intro editorial-hero' + (opening ? ' opening-active' : '')} aria-labelledby="hero-title">
      <div className="hero-color-field" aria-hidden="true"/>
      <div className="section-shell editorial-hero-grid">
        <div className="editorial-hero-copy">
          <p className="hero-career-label">印藤旭弘 ／ 2028年卒 ／ Webエンジニア志望</p>
          <h1 id="hero-title"><span className="hero-line">使う人から考え、</span><span className="hero-line"><em>動くもの</em>をつくる。</span></h1>
          <p>HAL大阪でWeb開発を学んでいます。<br/>企画・設計・開発・検証を通じて、<br/>アイデアを実際に動くプロダクトへ。</p>

        </div>
        <div className="editorial-hero-visual" aria-label="制作したWebアプリの実際の画面">
          {opening && <div className="opening-signature" aria-hidden="true"><div className="opening-mark"><i/><i/></div><div className="opening-word">PORTFOLIO<span>.</span><small>2026</small></div></div>}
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
