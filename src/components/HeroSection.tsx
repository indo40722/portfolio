import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import still from '../assets/creator-hero.png';
import motion from '../assets/portfolio-hero-motion.gif';
import lab from '../assets/cover-vcl.png';
import tea from '../assets/cover-tea.png';
import hobby from '../assets/cover-hoppy.png';

export function HeroSection() {
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setPlaying(!event.matches);
    preference.addEventListener('change', onChange);
    return () => preference.removeEventListener('change', onChange);
  }, []);
  return (
    <section id="top" className="portfolio-opening" aria-labelledby="hero-title">
      <div className="opening-inner">
        <p className="opening-kicker"><span aria-hidden="true">✳</span> WEB DEVELOPMENT / PORTFOLIO <span className="opening-year">2026</span></p>
        <h1 id="hero-title" className="opening-title">
          <span><b>つくることから、</b></span>
          <span><b>世界を<span className="opening-accent">少し変える。</span></b></span>
        </h1>
        <div className="opening-collage">
          <a className="opening-tile opening-lab" href="#/works/vcl"><img src={lab} alt="" /><span>01 / VCL <ArrowUpRight aria-hidden="true" /></span></a>
          <figure className="opening-character">
            <img src={playing ? motion : still} alt="制作テーマに囲まれ、パソコンに向かうクリエイターのイラスト" fetchPriority="high" />
            <button type="button" className="motion-toggle" onClick={() => setPlaying(!playing)} aria-label={playing ? 'イラストの動きを停止' : 'イラストの動きを再生'}>{playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}</button>
          </figure>
          <a className="opening-tile opening-hobby" href="#/works/hoppy"><img src={hobby} alt="" /><span>02 / Hoppy <ArrowUpRight aria-hidden="true" /></span></a>
          <a className="opening-tile opening-tea" href="#/works/t3-tea-bridge"><img src={tea} alt="" /><span>03 / Tea Bridge <ArrowUpRight aria-hidden="true" /></span></a>
          <span className="opening-sticker" aria-hidden="true">MAKE<br />IT REAL<span>↗</span></span>
        </div>
        <div className="opening-bottom">
          <p>HAL大阪でWeb開発を学んでいます。<br />使う人の困りごとを見つけ、チームで考え、試しながら形にする。</p>
          <a className="opening-cta" href="#works">制作したものを見る <ArrowDown aria-hidden="true" /></a>
        </div>
      </div>
      <div className="opening-ribbon" aria-hidden="true">{Array.from({length: 4}, (_, i) => <span key={i}>IDEA <i>✳</i> DESIGN <i>✳</i> DEVELOPMENT <i>✳</i> </span>)}</div>
    </section>
  );
}
