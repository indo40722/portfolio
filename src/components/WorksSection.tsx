import { ArrowUpRight } from 'lucide-react';
import { featuredProjects, type Project } from '../content/portfolio';
import lab from '../assets/vcl-lab-free-mode.png';
import stage from '../assets/stage-real-3d.png';
import hobby from '../assets/hoppy-community.png';
import hobbyProfile from '../assets/hoppy-user-profile.png';
import tea from '../assets/t3-operations.png';
import omoi from '../assets/omoi-thumbnail.webp';
import perspective from '../assets/perspective-thumbnail.webp';

const visual: Record<string,{src:string;alt:string;second?:string;secondAlt?:string}> = {
  vcl:{src:lab,alt:'VCLの3D実験画面'},
  'stage-builder':{src:stage,alt:'舞台模型ビルダーの3D配置画面'},
  hoppy:{src:hobby,alt:'Hoppyのコミュニティ画面',second:hobbyProfile,secondAlt:'Hoppyのプロフィール画面'},
  't3-tea-bridge':{src:tea,alt:'Tea Bridgeの商談管理画面'},
  'perspective-ads':{src:perspective,alt:'Perspective Adsの作品紹介ビジュアル'},
  omoi:{src:omoi,alt:'omoiの作品紹介ビジュアル'},
};
const order=['vcl','omoi','stage-builder','hoppy','t3-tea-bridge','perspective-ads','data-award'];
const projects=[...featuredProjects].sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
export function WorksSection(){
  return <section id="works" className="showcase-works" aria-labelledby="works-title">
    <div className="section-shell">
      <div className="showcase-heading"><div><p className="eyebrow">PROJECTS / 制作事例</p><h2 id="works-title">Works<span>.</span></h2></div><p>授業課題から個人開発まで。<br/>企画・設計・開発を通して制作したプロダクト。</p></div>
      <div className="showcase-grid">{projects.map((p,i)=><Work key={p.id} project={p} index={i}/>)}</div>
    </div>
  </section>;
}
function Work({project,index}:{project:Project;index:number}){
  const v=visual[project.id];const compact=index>=4;
  return <article className={'showcase-work work-'+project.id+(compact?' work-compact':'')}>
    <a href={'#/works/'+project.id} className="work-cover">
      <div className="work-copy"><span className="work-label">{project.eyebrow}</span><h3>{project.id==='vcl'?'VCL':project.title}</h3>{project.id==='vcl'&&<p className="work-subtitle">Virtual Chemistry Lab</p>}<p className="work-summary">{project.summary}</p><span className="work-go"><ArrowUpRight aria-hidden="true"/></span></div>
      {v ? <div className="work-visual"><div className="work-screen"><img src={v.src} alt={v.alt} loading="lazy" decoding="async"/></div>{v.second&&<div className="work-screen work-screen-secondary"><img src={v.second} alt={v.secondAlt??''} loading="lazy" decoding="async"/></div>}</div> : <div className="work-data" aria-hidden="true"><span>DATA ANALYSIS</span><strong>2040</strong><span>豊島区の未来</span></div>}
    </a>
  </article>;
}
