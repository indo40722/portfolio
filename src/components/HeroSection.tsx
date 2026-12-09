import { ArrowDown, ArrowUpRight } from 'lucide-react';
import lab from '../assets/vcl-lab-free-mode.png';
import stage from '../assets/stage-real-3d.png';
import omoi from '../assets/omoi-preview.png';

export function HeroSection() {
  return (
    <section id="top" className="portfolio-intro" aria-labelledby="hero-title">
      <div className="section-shell">
        <div className="intro-meta"><span>WEB DEVELOPMENT / OSAKA</span><span>PORTFOLIO / 2026</span></div>
        <div className="intro-grid">
          <div className="intro-copy">
            <h1 id="hero-title">使う人から考え、<br/><span>動くものをつくる。</span></h1>
            <p>HAL大阪でWeb開発を学んでいます。<br/>企画・設計・開発・検証を通じて、<br className="intro-desktop-break"/>アイデアを実際に動くプロダクトへ。</p>
            <a href="#works" className="intro-action">作品を見る <ArrowDown aria-hidden="true"/></a>
          </div>
          <div className="intro-preview" aria-label="制作したプロダクト">
            <a className="intro-tile intro-tile-lab" href="#/works/vcl">
              <div className="intro-tile-label"><div><small>INTERACTIVE LEARNING</small><strong>VCL</strong></div><ArrowUpRight aria-hidden="true"/></div>
              <div className="intro-image"><img src={lab} alt="VCLの3D化学実験画面" fetchPriority="high"/></div>
            </a>
            <a className="intro-tile intro-tile-stage" href="#/works/stage-builder">
              <div className="intro-tile-label"><div><small>3D DESIGN TOOL</small><strong>舞台模型ビルダー</strong></div><ArrowUpRight aria-hidden="true"/></div>
              <div className="intro-image"><img src={stage} alt="舞台模型ビルダーの3D配置画面" fetchPriority="high"/></div>
            </a>
            <a className="intro-tile intro-tile-omoi" href="#/works/omoi">
              <div className="intro-tile-label"><div><small>AI × PHYSICAL OUTPUT</small><strong>omoi</strong></div><ArrowUpRight aria-hidden="true"/></div>
              <div className="intro-image"><img src={omoi} alt="omoiのレイヤーアート3Dプレビュー画面"/></div>
            </a>
          </div>
        </div>
        <div className="intro-foot"><span>DESIGN / DEVELOPMENT / RESEARCH</span><a href="#works">SELECTED WORKS <ArrowDown aria-hidden="true"/></a></div>
      </div>
    </section>
  );
}
