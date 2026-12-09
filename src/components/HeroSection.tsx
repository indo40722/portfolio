import { ArrowDown, ArrowUpRight } from 'lucide-react';
import lab from '../assets/vcl-lab-free-mode.png';
import stage from '../assets/stage-real-3d.png';
import hobby from '../assets/hoppy-community.png';
export function HeroSection() {
  return (
    <section id="top" className="folio-hero showcase-hero" aria-labelledby="hero-title">
      <div className="folio-hero-inner">
        <div className="folio-meta"><span>WEB DEVELOPMENT / OSAKA</span><span>SELECTED WORKS / 2026</span></div>
        <div className="showcase-scene">
          <div className="showcase-copy">
            <h1 id="hero-title">使う人から考え、<br/><span>動くものをつくる。</span></h1>
            <p>HAL大阪でWeb開発を学んでいます。<br/>企画・設計・開発・検証を通じて、<br/>アイデアを実際に動くプロダクトへ。</p>
            <a className="showcase-cta" href="#works">作品を見る <ArrowUpRight aria-hidden="true" /></a>
          </div>
          <div className="showcase-devices" aria-label="主な制作作品の実際の画面">
            <a className="device device-stage" href="#/works/stage-builder" aria-label="舞台模型ビルダーの作品詳細"><div className="device-display"><img src={stage} alt="舞台模型ビルダーの3D配置画面" fetchPriority="high" /></div><div className="device-base" aria-hidden="true"/></a>
            <a className="device device-lab" href="#/works/vcl" aria-label="VCLの作品詳細"><div className="device-display"><img src={lab} alt="VCLの3D化学実験画面" fetchPriority="high" /></div><div className="device-base" aria-hidden="true"/></a>
            <a className="device device-hoppy" href="#/works/hoppy" aria-label="Hoppyの作品詳細"><div className="device-display"><img src={hobby} alt="Hoppyのコミュニティ画面" /></div></a>
          </div>
        </div>
        <div className="folio-end"><span>DESIGN / DEVELOPMENT / RESEARCH</span><a href="#works">SCROLL <ArrowDown aria-hidden="true" /></a></div>
      </div>
    </section>
  );
}
