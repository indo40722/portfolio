import { ArrowUpRight } from 'lucide-react';
import { featuredProjects, type Project } from '../content/portfolio';
import lab from '../assets/vcl-lab-free-mode.png';
import labSelect from '../assets/vcl-select-mode.png';
import stage from '../assets/stage-real-3d.png';
import hobby from '../assets/hoppy-community.png';
import hobbyProfile from '../assets/hoppy-user-profile.png';
import tea from '../assets/t3-operations.png';
import teaSite from '../assets/t3-tea-bridge.png';
import omoi from '../assets/omoi-thumbnail.webp';
import perspective from '../assets/perspective-thumbnail.webp';

type Visual = { src: string; alt: string; second?: string; secondAlt?: string; concept?: boolean };
const visuals: Record<string, Visual> = {
  'perspective-ads': {src:perspective,alt:'Perspective Adsの作品紹介画像',concept:true},
  omoi:{src:omoi,alt:'omoiの作品紹介画像',concept:true},
  hoppy:{src:hobby,alt:'Hoppyのコミュニティ画面',second:hobbyProfile,secondAlt:'Hoppyのプロフィール画面'},
  vcl:{src:lab,alt:'VCLの3D実験画面',second:labSelect,secondAlt:'VCLの実験選択画面'},
  'stage-builder':{src:stage,alt:'舞台模型ビルダーの3D配置画面'},
  't3-tea-bridge':{src:teaSite,alt:'Tea Bridgeのサービス画面',second:tea,secondAlt:'Tea Bridgeの商談管理画面'},
};
const order=['perspective-ads','omoi','hoppy','vcl','stage-builder','t3-tea-bridge','data-award'];
const projects=[...featuredProjects].sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
const category:Record<string,string>={
  'perspective-ads':'INTERACTIVE ADVERTISING',
  omoi:'AI × PHYSICAL OUTPUT',
  hoppy:'COMMUNITY / WEB APP',
  vcl:'INTERACTIVE LEARNING',
  'stage-builder':'3D DESIGN TOOL',
  't3-tea-bridge':'BUSINESS / WEB SERVICE',
  'data-award':'DATA ANALYSIS',
};
const recognition:Record<string,{event:string;name:string}>={
  'perspective-ads':{event:'技育展2026',name:'SHIFT賞'},
  omoi:{event:'Tornado 2026',name:'NTTレゾナントテクノロジー賞'},
  hoppy:{event:'Webシステム学内コンペ',name:'銀賞'},
  vcl:{event:'HAL EVENT WEEK',name:'金賞'},
  'stage-builder':{event:'技育博2026 Vol.2',name:'出展'},
  't3-tea-bridge':{event:'テラッカソン10th',name:'個人賞・チーム賞'},
};
export function WorksSection(){
  return <section id="works" className="gallery-section" aria-labelledby="works-title">
    <div className="section-shell">
      <div className="gallery-heading"><div><p className="eyebrow">01 / SELECTED PROJECTS</p><h2 id="works-title">Works<span>.</span></h2></div><p>企画から設計、開発まで。<br/>課題を見つけ、形にしたプロダクト。</p></div>
      <div className="project-gallery">{projects.map(p=><Work key={p.id} project={p}/>)}</div>
    </div>
  </section>;
}
function Work({project}:{project:Project}){
  const v=visuals[project.id];const award=recognition[project.id];
  return <article className={'gallery-project project-'+project.id}>
    <a href={'#/works/'+project.id} className="gallery-card">
      <div className="gallery-copy">
        <div className="gallery-meta"><span className="gallery-kicker">{category[project.id]??project.eyebrow}</span><span className="gallery-production">{project.production}</span></div>
        <h3>{project.id==='perspective-ads'?<><span className="title-word">Perspective</span>{' '}<span className="title-word">Ads</span></>:project.id==='vcl'?'VCL':project.title}</h3>
        {project.id==='vcl'&&<p className="gallery-subtitle">Virtual Chemistry Lab</p>}
        {project.id==='data-award'&&<span className="data-award-result">準優勝 <small>チーム受賞</small></span>}
        <p className="gallery-summary">{project.summary}</p>
        <span className="gallery-go"><span>作品を見る</span><ArrowUpRight aria-hidden="true"/></span>
      </div>
      {v?<div className={'gallery-media'+(v.concept?' concept-media':'')}>
        <div className="gallery-main-image"><img src={v.src} alt={v.alt} loading="lazy" decoding="async"/></div>
        {v.second&&<div className="gallery-secondary-image"><img src={v.second} alt={v.secondAlt??''} loading="lazy" decoding="async"/></div>}
      </div>:<div className="data-mark" aria-hidden="true"><span>FUTURE / TOKYO</span><strong>2040</strong><div className="data-bars"><i/><i/><i/><i/><i/><i/></div></div>}
      {award&&<div className="project-recognition"><small>{award.event}</small><strong>{award.name}</strong>{project.id==='perspective-ads'&&<span>SPONSOR AWARD / 株式会社SHIFT</span>}{project.id==='omoi'&&<span>チーム受賞</span>}</div>}
    </a>
  </article>;
}
