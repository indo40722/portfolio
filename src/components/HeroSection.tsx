import { ArrowDown, ArrowUpRight } from 'lucide-react';
import lab from '../assets/vcl-lab-free-mode.png';
import stage from '../assets/stage-real-3d.png';
import hobby from '../assets/hoppy-community.png';

export function HeroSection() {
  return (
    <section id="top" className="folio-hero" aria-labelledby="hero-title">
      <div className="folio-hero-inner">
        <div className="folio-meta"><span>WEB DEVELOPMENT / OSAKA</span><span>PORTFOLIO 2026</span></div>
        <div className="folio-scene">
          <div className="folio-copy">
            <h1 id="hero-title"><span>アイデアを、</span><span>動くものに。</span></h1>
            <p>HAL大阪でWeb開発を学んでいます。<br />使う人を考え、つくって、試す。</p>
            <a className="folio-cta" href="#works">制作したものを見る <ArrowDown aria-hidden="true" /></a>
          </div>
          <div className="folio-collage" aria-label="主な制作作品">
            <div className="collage-type" aria-hidden="true">MAKE<br/>IT REAL.</div>
            <a className="collage-screen collage-stage" href="#/works/stage-builder"><img src={stage} alt="舞台模型ビルダーの3D配置画面" fetchPriority="high" /><span>舞台模型ビルダー <ArrowUpRight aria-hidden="true" /></span></a>
            <a className="collage-screen collage-lab" href="#/works/vcl"><img src={lab} alt="VCLの3D化学実験画面" fetchPriority="high" /><span>Virtual Chemistry Lab <ArrowUpRight aria-hidden="true" /></span></a>
            <a className="collage-screen collage-hoppy" href="#/works/hoppy"><img src={hobby} alt="Hoppyのコミュニティ画面" /><span>Hoppy <ArrowUpRight aria-hidden="true" /></span></a>
            <span className="collage-stamp" aria-hidden="true">IDEA<br/>↓<br/>REALITY</span>
          </div>
        </div>
        <div className="folio-end"><span>企画・UI設計・開発・検証</span><a href="#works">SCROLL <ArrowDown aria-hidden="true" /></a></div>
      </div>
    </section>
  );
}
