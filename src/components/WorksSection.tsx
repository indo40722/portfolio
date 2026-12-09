import { ArrowUpRight } from 'lucide-react';
import { featuredProjects, type Project } from '../content/portfolio';
import vclScreen from '../assets/vcl-lab-free-mode.png';
import vclLibrary from '../assets/vcl-select-mode.png';
import stage from '../assets/stage-real-3d.png';
import stagePlan from '../assets/stage-real-plan.png';
import hoppy from '../assets/hoppy-community.png';
import hoppyProfile from '../assets/hoppy-user-profile.png';
import tea from '../assets/t3-tea-bridge.png';
import teaOps from '../assets/t3-operations.png';
import omoi from '../assets/omoi-thumbnail.webp';
import perspective from '../assets/perspective-thumbnail.webp';
import prototypeFront from '../assets/vcl-apriltag-printed-front.jpg';
import prototypeBack from '../assets/vcl-apriltag-printed-back.jpg';
import microcontroller from '../assets/vcl-microcontroller-prototype.jpg';

const visuals: Record<string, { src: string; alt: string; second?: string; secondAlt?: string; concept?: boolean }> = {
  vcl: { src: vclScreen, alt: 'VCLの3D実験画面', second: vclLibrary, secondAlt: '実験ライブラリ画面' },
  'stage-builder': { src: stage, alt: '舞台模型ビルダーの3D配置画面', second: stagePlan, secondAlt: '平面図画面' },
  hoppy: { src: hoppy, alt: 'Hoppyのコミュニティ画面', second: hoppyProfile, secondAlt: 'プロフィール画面' },
  't3-tea-bridge': { src: tea, alt: 'Tea Bridgeの理念ページ', second: teaOps, secondAlt: '商談管理画面' },
  omoi: { src: omoi, alt: 'omoiの作品紹介ビジュアル', concept: true },
  'perspective-ads': { src: perspective, alt: 'Perspective Adsの作品紹介ビジュアル', concept: true },
};
const order = ['vcl', 'stage-builder', 'hoppy', 't3-tea-bridge', 'perspective-ads', 'omoi', 'data-award'];
const projects = [...featuredProjects].sort((a,b) => order.indexOf(a.id) - order.indexOf(b.id));

export function WorksSection() {
  return (
    <section id="works" className="studio-works" aria-labelledby="works-title">
      <div className="section-shell">
        <div className="works-heading"><div><p className="eyebrow">制作事例 / SELECTED WORKS</p><h2 id="works-title">Works<span>.</span></h2></div><div className="works-heading-note"><span>{String(projects.length).padStart(2,'0')} PROJECTS</span><p>Webアプリから、実物につながるものづくりまで。</p></div></div>
        <div className="studio-projects">
          {projects.map((project,index) => <ProjectFeature key={project.id} project={project} index={index} />)}
        </div>
        <section className="making-section" aria-labelledby="making-title">
          <div className="making-copy"><p className="eyebrow">VCL / BEHIND THE PROJECT</p><h3 id="making-title">つくるまでの<br/>試行錯誤。</h3><p>手の認識、マーカー、マイコン。入力方式を試作して比較し、展示で実際に使いやすい方法を選びました。</p><a href="#/works/vcl" className="making-link">制作過程を見る <ArrowUpRight aria-hidden="true" /></a></div>
          <div className="making-photos"><figure><img src={prototypeFront} alt="3DプリントしたAprilTagコントローラー試作物の表面" loading="lazy"/><figcaption>01 / 3Dプリント試作</figcaption></figure><figure><img src={prototypeBack} alt="AprilTagコントローラー試作物の裏面" loading="lazy"/><figcaption>02 / 固定方法の検討</figcaption></figure><figure><img src={microcontroller} alt="マイコンと配線を使った入力方式の試作" loading="lazy"/><figcaption>03 / センサーの検証</figcaption></figure></div>
        </section>
      </div>
    </section>
  );
}

function ProjectFeature({project,index}:{project:Project;index:number}) {
  const visual=visuals[project.id];
  const href='#/works/'+project.id;
  return (
    <article className={'studio-project project-'+project.id+(visual?.concept?' concept-project':'')}>
      <div className="project-index"><span>{String(index+1).padStart(2,'0')} / PROJECT</span><span>{project.eyebrow}</span></div>
      <a href={href} className="project-art" aria-label={project.title+'の制作内容を見る'}>
        {visual ? <div className={'project-image-layout'+(visual.second?' paired':'')}>
          <figure className="project-main-screen"><img src={visual.src} alt={visual.alt} loading="lazy" decoding="async" /></figure>
          {visual.second && <figure className="project-secondary-screen"><img src={visual.second} alt={visual.secondAlt ?? ''} loading="lazy" decoding="async" /></figure>}
        </div> : <div className="award-art"><span>STUDENT DATA ANALYSIS AWARD / 2025</span><strong>2040<span>.</span></strong><p>豊島区の未来を考える</p><b>準優勝</b></div>}
        <span className="project-open"><ArrowUpRight aria-hidden="true" /></span>
      </a>
      <div className="project-description">
        <div><h3><a href={href}>{project.title}</a></h3><p>{project.summary}</p>{project.role && <p className="project-role"><b>担当</b> {project.role}</p>}</div>
        <a className="project-text-link" href={href}>制作内容 <ArrowUpRight aria-hidden="true" /></a>
      </div>
    </article>
  );
}
