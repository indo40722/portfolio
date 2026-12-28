import './omoi-prototype.css';
import {useEffect,useRef} from 'react';
import {ArrowLeft,ArrowUpRight} from 'lucide-react';
import type {Project,ProjectImage,awardItems} from '../content/portfolio';
import heroArt from '../assets/omoi-hero-v18.webp';
import flowArt from '../assets/omoi-flow-v18.webp';
import frameArt from '../assets/omoi-frame-v18.webp';
import bookArt from '../assets/omoi-photobook-v18.webp';
import layerArt from '../assets/omoi-layer-art-v18.webp';
import photoArt from '../assets/omoi-photo-collage-v18.webp';

const comparisons=[
 {title:'写真立て',description:'一枚の写真を日常に飾る。',image:frameArt,alt:'写真立てのイラスト'},
 {title:'フォトブック',description:'複数の写真をまとめ、手に取って見返す。',image:bookArt,alt:'フォトブックのイラスト'},
 {title:'コラージュ',description:'複数の写真を一つの画面に組み合わせる。',image:photoArt,alt:'複数の写真の平面的な組み合わせ'},
];
const chapters=[['overview','概要'],['experience','体験設計'],['system','システム'],['development','担当・実装'],['recognition','受賞'],['technology','技術'],['links','デモ']];
function Number({n,name}:{n:string;name:string}){return <div className="om18-number" aria-hidden="true"><b>{n}</b>{name}</div>;}
export function OmoiStory({project,diagram,awards}:{project:Project;diagram:ProjectImage;awards:typeof awardItems}){
 const [problem,experience,system,role,implementation,validation]=project.detail.sections;
 const [front,oblique,mobile,workflow]=project.gallery??[];
 const facts=project.detail.facts;
 const flowRef=useRef<HTMLImageElement>(null);
 useEffect(()=>{
  const image=flowRef.current;
  if(!image||!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting&&entry.intersectionRatio>=0.25)){image.classList.add('om18-reveal');observer.disconnect();}
  },{threshold:0.25});
  observer.observe(image);return ()=>observer.disconnect();
 },[]);
 const jump=(id:string)=>{const target=document.getElementById('omoi-'+id);target?.focus({preventScroll:true});target?.scrollIntoView({block:'start',behavior:'instant'});};
 const shot=(im:ProjectImage,n:string,width:number,height:number,kind:string)=><figure className={'omoi-shot '+kind}><a href={im.src} target="_blank" rel="noreferrer" aria-label={(im.caption??im.alt)+'を拡大表示（新しいタブ）'}><img src={im.src} alt={im.alt} width={width} height={height} loading="lazy" decoding="async"/></a><figcaption><b>{n}</b>{im.caption??im.alt}</figcaption></figure>;
 const demo=project.link&&<a className="om18-cta" href={project.link.href} target="_blank" rel="noreferrer">{project.link.label}<ArrowUpRight aria-hidden="true"/></a>;
 return <article className="case-page case-omoi omoi-editorial omoi-v18">
 <div className="om18-shell om18-back"><a href="#works"><ArrowLeft aria-hidden="true"/>作品一覧に戻る</a></div>
 <header className="om18-hero"><div className="om18-shell om18-hero-main"><div className="om18-hero-copy">
 <p className="om18-tag">{project.production} / TORNADO 2026</p><h1>{project.title}</h1><p className="omoi-catch"><span>一枚の写真を飾るのではなく、</span><span>一つの思い出を飾る。</span></p><p className="om18-english">{facts.find(f=>f.label==='名称')?.value}</p><p className="om18-lead">{project.summary}</p>{demo}
 </div><figure className="om18-hero-art"><img src={heroArt} alt="複数の旅行写真から立体レイヤーアートになるコンセプトイラスト" width={1280} height={853} fetchPriority="high" decoding="async"/></figure></div></header>
 <dl className="om18-shell om18-meta">{facts.filter(f=>f.label!=='名称').map(f=><div key={f.label}><dt>{f.label}</dt><dd>{f.label==='担当'?project.role:f.value}</dd></div>)}</dl>
 <nav className="om18-shell om18-index" aria-label="ページ内目次">{chapters.map(([id,label])=><button key={id} type="button" onClick={()=>jump(id)}>{label}</button>)}</nav>
 <section id="omoi-overview" tabIndex={-1} className="om18-chapter om18-problem"><div className="om18-shell om18-problem-grid"><div>
 <div className="om18-section-label"><Number n="01" name="PROBLEM"/><h2>写真は残る。<br/>でも、思い出す機会は？</h2></div>
 <div className="om18-problem-copy"><p>{project.detail.lead}{problem.body}</p><img className="om18-illustration" src={photoArt} alt="複数の旅行写真" width={560} height={560} loading="lazy" decoding="async"/></div></div>
 <div className="om18-alternatives"><h3>一枚ではなく、一つの出来事を残す。</h3><p>写真を飾る方法はすでにいくつもあります。omoiでは、複数の写真に分散した思い出を、一つの立体作品として残すことを目指しています。</p>
 <div className="om18-compare">{comparisons.map(item=><article key={item.title}><img className="om18-illustration" src={item.image} alt={item.alt} width={560} height={560} loading="lazy" decoding="async"/><h4>{item.title}</h4><p>{item.description}</p></article>)}</div></div></div></section>
 <section id="omoi-experience" tabIndex={-1} className="om18-chapter om18-experience"><div className="om18-shell">
 <div className="om18-exp-head"><div><div className="om18-section-label"><Number n="02" name="EXPERIENCE"/><h2>写真から完成案、<br/>そして実物へ。</h2></div><p>{experience.body}</p></div>
 <figure className="om18-flow"><img ref={flowRef} src={flowArt} alt="複数の写真から4レイヤーを経て一つの立体作品になる概念図" width={1400} height={788} loading="lazy" decoding="async"/><figcaption>写真を4レイヤーへ再構成するコンセプト図</figcaption></figure></div>
 <ol className="om18-flowbar">{['写真選択','AIで構成','3Dプレビュー','必要に応じて2D調整','物理出力'].map((step,i)=><li key={step}>{String(i+1).padStart(2,'0')}　{step}</li>)}</ol>
 <div className="omoi-experience-grid">{workflow&&shot(workflow,'01',1120,219,'om18-workflow')}{front&&shot(front,'02',1600,779,'om18-front')}{oblique&&shot(oblique,'03',1600,779,'om18-oblique')}{mobile&&shot(mobile,'04',390,535,'om18-mobile')}</div></div></section>
 <section id="omoi-system" tabIndex={-1} className="om18-chapter om18-system"><div className="om18-shell om18-system-grid"><div><Number n="03" name="SYSTEM"/><h2>デジタルと物理を、<br/>同じ作品データでつなぐ。</h2><p>{system.body}</p><p className="om18-system-note">同じ作品データから、3Dプリント用STLと写真印刷用データをそれぞれ生成します。</p></div>
 <figure className="om18-diagram"><a href={diagram.src} target="_blank" rel="noreferrer" aria-label="物理出力エンジンの構成図を拡大表示（新しいタブ）"><img src={diagram.src} alt={diagram.alt} width={1448} height={1086} loading="lazy" decoding="async"/></a><figcaption><span>{diagram.caption}</span><a href={diagram.src} target="_blank" rel="noreferrer">図を拡大する <ArrowUpRight aria-hidden="true"/></a></figcaption></figure></div></section>
 <section id="omoi-development" tabIndex={-1} className="om18-chapter om18-role"><div className="om18-shell"><div className="om18-role-grid"><div><Number n="04" name="MY ROLE"/><h2>物理出力エンジンを<br/>担当</h2><p>{role.body}</p><figure className="om18-role-visual"><img className="om18-illustration" src={layerArt} alt="立体レイヤーアートの模式イラスト" width={560} height={560} loading="lazy" decoding="async"/><figcaption>レイヤーアートの構造イメージ</figcaption></figure></div>
 <div><div className="om18-engine" aria-label="物理出力エンジンの入出力"><div><p className="om18-tag">入力</p><h4>Artwork Data<br/>＋ 透過画像</h4><p>位置・大きさ・奥行き順</p></div><span className="om18-arrow" aria-hidden="true">→</span><div className="om18-process"><p className="om18-tag">物理出力エンジン</p><ul><li>入力データ検証</li><li>実寸変換</li><li>輪郭抽出</li><li>支持構造・タブ・台座</li><li>三角形メッシュ化</li></ul></div><span className="om18-arrow" aria-hidden="true">→</span><div className="om18-output"><p className="om18-tag">並列出力</p><h4>STL・番号付き台座</h4><h4>2L判 PDF・JPEG・ZIP</h4></div></div>
 {role.points&&<ol className="omoi-points">{role.points.map((point,i)=><li key={point}><b>{String(i+1).padStart(2,'0')}</b>{point}</li>)}</ol>}</div></div>
 <div className="om18-implementation">{[implementation,validation].map((section,i)=><article key={section.title}><p className="om18-tag">{i===0?'IMPLEMENTATION':'VALIDATION'} / {section.eyebrow}</p><h3>{section.title}</h3><p>{section.body}</p></article>)}</div></div></section>
 <section id="omoi-recognition" tabIndex={-1} className="om18-award"><div className="om18-shell om18-award-grid"><Number n="05" name="AWARD"/><div>{awards.map(a=><div className="omoi-award" key={a.date+a.prize+a.project}><p className="om18-date">{a.contest} / {a.date}</p><h2>{a.prize}</h2><p>{a.project}</p></div>)}</div><img className="om18-award-art" src={layerArt} alt="" width={560} height={560} loading="lazy" decoding="async"/></div></section>
 <section id="omoi-technology" tabIndex={-1} className="om18-tech"><div className="om18-shell om18-tech-grid"><div><Number n="06" name="TECHNOLOGY"/><h2>チーム全体の使用技術</h2></div><ul className="omoi-stack">{project.stack.map(item=><li key={item}>{item}</li>)}</ul></div></section>
 {project.link&&<section id="omoi-links" tabIndex={-1} className="omoi-links"><div className="om18-shell om18-demo-grid"><div><Number n="07" name="DEMO"/><h2>omoiを体験する。</h2></div>{demo}</div></section>}
 <footer className="om18-footer"><div className="om18-shell"><span>ほかの作品を見る。</span><a href="#works">作品一覧へ <ArrowUpRight aria-hidden="true"/></a></div></footer>
 </article>;
}
