import { ArrowDown, ArrowUpRight } from 'lucide-react';
import lab from '../assets/vcl-lab-free-mode.png';
import stage from '../assets/stage-real-3d.png';
import hobby from '../assets/hoppy-community.png';

export function HeroSection() {
  return (
    <section id="top" className="studio-hero" aria-labelledby="hero-title">
      <div className="hero-shell">
        <div className="hero-meta"><span><i /> WEB DEVELOPMENT PORTFOLIO</span><span>OSAKA, JAPAN / 2026</span></div>
        <div className="hero-headline">
          <h1 id="hero-title"><span>使う人から考え、</span><span>動くものを<span className="hero-accent">つくる。</span></span></h1>
          <div className="hero-note"><p>HAL大阪でWeb開発を学んでいます。企画から実装、検証まで。人の困りごとを、実際に触れられる形にします。</p><a href="#works" className="hero-cta">作品を見る <ArrowDown aria-hidden="true" /></a></div>
        </div>
        <div className="hero-exhibits" aria-label="主な制作作品">
          <a className="hero-exhibit exhibit-stage" href="#/works/stage-builder"><div className="exhibit-media"><img src={stage} alt="舞台模型ビルダーの3D設計画面" fetchPriority="high" /></div><span><small>01 / 3D DESIGN</small><strong>舞台模型ビルダー</strong><ArrowUpRight aria-hidden="true" /></span></a>
          <a className="hero-exhibit exhibit-vcl" href="#/works/vcl"><div className="exhibit-media"><img src={lab} alt="VCLの3D化学実験画面" fetchPriority="high" /></div><span><small>02 / INTERACTION</small><strong>Virtual Chemistry Lab</strong><ArrowUpRight aria-hidden="true" /></span></a>
          <a className="hero-exhibit exhibit-hoppy" href="#/works/hoppy"><div className="exhibit-media"><img src={hobby} alt="Hoppyのコミュニティ投稿画面" /></div><span><small>03 / WEB SERVICE</small><strong>Hoppy</strong><ArrowUpRight aria-hidden="true" /></span></a>
        </div>
        <div className="hero-foot"><span>DESIGN · DEVELOP · TEST</span><a href="#works">SCROLL TO EXPLORE <ArrowDown aria-hidden="true" /></a></div>
      </div>
    </section>
  );
}
