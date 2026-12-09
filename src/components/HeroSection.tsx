import { ArrowDown, ArrowUpRight } from 'lucide-react';
import lab from '../assets/vcl-lab-free-mode.png';
import prototype from '../assets/vcl-apriltag-printed-front.jpg';
import controller from '../assets/vcl-microcontroller-prototype.jpg';
import hoppy from '../assets/hoppy-community.png';
import tea from '../assets/t3-operations.png';
import test from '../assets/vcl-handpose-controller-grip.jpg';

const images = [
  { src: prototype, label: 'VCL / 試作' },
  { src: hoppy, label: 'Hoppy / コミュニティ' },
  { src: lab, label: 'VCL / 3D実験' },
  { src: tea, label: 'Tea Bridge / 運用画面' },
  { src: controller, label: 'VCL / 入力方式' },
  { src: test, label: 'VCL / 操作検証' },
];

export function HeroSection() {
  return (
    <section id="top" className="editorial-hero" aria-labelledby="hero-title">
      <div className="hero-meta">
        <span>AKIHIRO INDO / PORTFOLIO</span>
        <span>HAL大阪 ・ Web開発</span>
      </div>
      <div className="hero-stage">
        <div className="hero-wall" aria-hidden="true">
          {images.map((image, index) => (
            <figure className={'hero-tile hero-tile-' + (index + 1)} key={image.src}>
              <img src={image.src} alt="" />
              <figcaption>{image.label}</figcaption>
            </figure>
          ))}
        </div>
        <div id="hero-content" className="hero-editorial-title">
          <p className="eyebrow">TRY. THINK. MAKE.</p>
          <h1 id="hero-title"><span>工夫を、</span><span>止めない。</span></h1>
          <p className="hero-original-title">使う人が迷わない、Webをつくる。</p>
        </div>
        <a className="hero-jump" href="#works">制作物を見る <ArrowDown aria-hidden="true" /></a>
      </div>
      <div className="hero-caption">
        <p id="hero-copy">大阪の専門学校でWebアプリを学びながら、VCLやHoppyなどのチーム制作に取り組んでいます。</p>
        <a href="#/works/vcl" className="hero-caption-link">
          <span><strong>VCL / Virtual Chemistry Lab</strong><small>化学実験の体験画面</small></span>
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
