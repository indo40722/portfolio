import './omoi-prototype.css';
import { HoppyStory } from './HoppyStory';
import { VclStory } from './VclStory';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ExternalLink, Trophy } from 'lucide-react';
import { awardItems, type Project, type ProjectImage } from '../content/portfolio';
import hoppyCommunity from '../assets/hoppy-community.png';
import hoppyProfile from '../assets/hoppy-user-profile.png';
import vclLab from '../assets/vcl-lab-free-mode.png';
import stage3d from '../assets/stage-real-3d.png';
import teaSite from '../assets/t3-tea-bridge.png';
import perspectiveCover from '../assets/perspective-thumbnail.webp';
import paSteak from '../assets/pa-steak.png';
import paSteakDetail from '../assets/pa-steak-detail.png';
import omoiPreview from '../assets/omoi-preview.png';

import stageDiagram from '../assets/stage-system-diagram.png';
import omoiDiagram from '../assets/omoi-system-diagram.png';
import perspectiveDiagram from '../assets/perspective-system-diagram.png';

const diagrams: Record<string, ProjectImage> = {
  'stage-builder': {src:stageDiagram,alt:'部品カタログと配置データを共通の入力として、3D表示、平面図、STLと3MF出力、Supabase保存、配置チェックを行う機能概要図。',caption:'機能構成の概要。3D表示・平面図・印刷出力は順番に変換するのではなく、共通の部品カタログと配置データを参照します。'},
  omoi: {src:omoiDiagram,alt:'Artwork Dataと透過画像をPythonの物理出力エンジンで解析し、実寸変換、輪郭・メッシュ生成を行い、STL部品と台座、写真用PDF・JPEGを出力する機能概要図。',caption:'本人担当はバックエンドの物理出力。STLと写真印刷用データは共通の入力から生成する別々の出力です。画面表示やクラウドはチーム全体の構成です。'},
  'perspective-ads': {src:perspectiveDiagram,alt:'Webカメラから視点を推定し、座標変換とOff-Axis ProjectionによりThree.jsで視点に応じた広告を描画する機能概要図。',caption:'視点推定から描画までの体験と機能の概要。探索行動の発生や通常広告との効果比較は今後の検証課題です。'},
};

const heroImages:Record<string,ProjectImage[]> = {
  'perspective-ads':[{src:perspectiveCover,alt:'Perspective Adsの作品紹介ビジュアル',caption:'作品紹介ビジュアル（コンセプト）'}],
  omoi:[{src:omoiPreview,alt:'omoiの実際の3Dプレビュー画面',caption:'3Dプレビュー実画面'}],
  hoppy:[{src:hoppyCommunity,alt:'Hoppyのコミュニティ実画面'},{src:hoppyProfile,alt:'Hoppyのプロフィール実画面'}],
  vcl:[{src:vclLab,alt:'VCLの化学実験画面'}],
  'stage-builder':[{src:stage3d,alt:'舞台模型ビルダーの3D設計画面'}],
  't3-tea-bridge':[{src:teaSite,alt:'Tea BridgeのWebサイト実画面'}],
};
const projectAwards:Record<string,string[]> = {
  'perspective-ads':['Perspective Ads'],
  omoi:['omoi'],hoppy:['Hoppy'],vcl:['VCL / Virtual Chemistry Lab','VCL プロトタイプ'],
  't3-tea-bridge':['Tea Bridge','Tea Bridge / T3'],'data-award':['豊島区の2040年問題']
};
const primaryRecognition:Record<string,{event:string;prize:string}> = {
  'perspective-ads':{event:'技育展2026',prize:'SHIFT賞'},
  omoi:{event:'Tornado 2026',prize:'NTTレゾナントテクノロジー賞（チーム）'},
  hoppy:{event:'Webシステム学内コンペ',prize:'銀賞'},
  vcl:{event:'HAL EVENT WEEK',prize:'金賞'},
  'stage-builder':{event:'技育博2026 Vol.2',prize:'出展'},
  't3-tea-bridge':{event:'テラッカソン10th',prize:'個人賞・チーム賞'},
};
export function ProjectDetailPage({project}:{project:Project}){
 const gallery=project.gallery??(project.image?[project.image]:[]);
 const heroes=heroImages[project.id]??(project.image?[project.image]:[]);
 const recognition=primaryRecognition[project.id];
 const diagram=diagrams[project.id];
 const awards=awardItems.filter(a=>projectAwards[project.id]?.includes(a.project));
 const isPdf=project.link?.href.toLowerCase().endsWith('.pdf')??false;
 if(project.id==='hoppy') return <HoppyStory project={project}/>;
 if(project.id==='perspective-ads' && diagram) return <PerspectiveStory project={project} diagram={diagram} awards={awards}/>;
 if(project.id==='vcl') return <VclStory project={project} awards={awards} presentation={<PresentationPlayer key="vcl-video" videoId="tIwCEH7rwcs" title="VCL / Virtual Chemistry Labの作品動画" fallbackImage={vclLab}/>}/>;
 if(project.id==='omoi' && diagram) return <OmoiStory project={project} diagram={diagram} awards={awards} hero={heroes[0]}/>;
 return <article className={'case-page case-'+project.id}>
  <div className="case-top section-shell"><a className="case-back" href="#works"><ArrowLeft aria-hidden="true"/>作品一覧に戻る</a></div>
  <section className="case-hero" aria-labelledby="case-title"><div className="case-hero-inner section-shell">
   <div className="case-hero-copy">
    <h1 id="case-title">{project.id==='perspective-ads'?<><span className="title-word">Perspective</span>{' '}<span className="title-word">Ads</span></>:project.title}</h1><p className="case-summary">{project.summary}</p>
    {recognition&&<div className="case-medal"><Trophy aria-hidden="true"/><div><small>{recognition.event}</small><strong>{recognition.prize}</strong></div></div>}
    {project.link&&!isPdf&&<a className="case-button" href={project.link.href} target="_blank" rel="noreferrer">{project.link.label}<ExternalLink aria-hidden="true"/></a>}
   </div>
   {heroes.length>0?<div className={'case-hero-media'+(heroes.length>1?' two-images':'')}>{heroes.map((im,i)=><figure key={im.src} className={'case-hero-image image-'+i}><img src={im.src} alt={im.alt} fetchPriority={i===0?'high':'auto'}/>{im.caption&&<figcaption>{im.caption}</figcaption>}</figure>)}</div>:<div className="case-symbol" aria-hidden="true"><project.Icon/></div>}
  </div></section>
  <div className="case-body section-shell">
   <section className="case-overview"><div><CaseHeading title="概要"/><p>{project.detail.lead}</p>{project.role&&<div className="case-role"><small>担当</small><strong>{project.role}</strong></div>}</div>
    <dl className="case-facts">{project.detail.facts.map(f=><div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
   </section>
   {project.id==='perspective-ads'&&<section className="case-presentation" aria-label="技育展2026 決勝大会の発表動画">
    <CaseHeading title="技育展2026 決勝大会の発表"/>
    <div className="presentation-panel">
     <PresentationPlayer/>
     <div className="presentation-caption"><div><strong>INDO LAB / Perspective Ads</strong><p>公式配信アーカイブ・発表区間 2:25:57 – 2:28:57（約3分）</p></div><a className="case-button" href="https://www.youtube.com/watch?v=LirAmve0kX4&amp;t=8757s" target="_blank" rel="noreferrer">YouTubeで見る <ExternalLink aria-hidden="true"/></a></div>
    </div>
   </section>}
   {gallery.length>0&&<section className="case-gallery-section"><CaseHeading title="作品・主要画面"/><ProjectGallery key={project.id} images={gallery}/></section>}
   {diagram&&<section className="case-architecture" aria-label="システム構成">
    <CaseHeading title="システムの仕組み"/>
    <figure className="case-diagram">
      <a href={diagram.src} target="_blank" rel="noreferrer" aria-label={project.title+'の構成図を拡大表示（新しいタブ）'}><img src={diagram.src} alt={diagram.alt} width={1448} height={1086} loading="lazy" decoding="async"/></a>
      <figcaption><p>{diagram.caption}</p><a href={diagram.src} target="_blank" rel="noreferrer">図を拡大する <ExternalLink aria-hidden="true"/></a></figcaption>
    </figure>
   </section>}
   <section className="case-process"><CaseHeading title="制作のポイント"/><div className="case-process-list">{project.detail.sections.map((s,i)=><section className="case-process-card" key={s.title}><div className="case-step"><span>{String(i+1).padStart(2,'0')}</span><small>{s.eyebrow}</small></div><h3>{s.title}</h3><p>{s.body}</p>{s.points&&<ul>{s.points.map(point=><li key={point}>{point}</li>)}</ul>}{s.media&&<div className="case-process-media">{s.media.map(im=><figure key={im.src}><img src={im.src} alt={im.alt} loading="lazy"/>{im.caption&&<figcaption>{im.caption}</figcaption>}</figure>)}</div>}</section>)}</div></section>
   {awards.length>0&&<section className="case-awards"><CaseHeading title="受賞実績"/><div className="case-award-list">{awards.map(a=><article key={a.date+a.prize+a.project}><Trophy aria-hidden="true"/><div><small>{a.contest} / {a.date}</small><h3>{a.prize}</h3><p>{a.project}</p></div></article>)}</div></section>}
   {project.stack.length>0&&<section className="case-tech"><CaseHeading title={project.id==='omoi'?'チーム全体の使用技術':'使用技術'}/><ul className="case-tag-list">{project.stack.map(item=><li key={item}>{item}</li>)}</ul></section>}
   {project.link&&<section className="case-related"><CaseHeading title="関連資料"/>{isPdf&&<iframe src={project.link.href} title={project.title+'の発表資料'} loading="lazy"/>}<a className="case-button" href={project.link.href} target="_blank" rel="noreferrer">{project.link.label}<ExternalLink aria-hidden="true"/></a></section>}
  </div>
  <footer className="case-footer"><div className="section-shell"><div><h2>ほかの作品を見る。</h2></div><a href="#works" className="case-button">作品一覧へ<ArrowUpRight aria-hidden="true"/></a></div></footer>
 </article>;
}
function CaseHeading({title}:{title:string}){return <div className="case-heading"><h2>{title}</h2></div>}
function ProjectGallery({images}:{images:ProjectImage[]}){
 const [index,setIndex]=useState(0);const active=images[index];
 return <div className="case-gallery"><figure className="case-main-shot"><img src={active.src} alt={active.alt} loading="lazy"/><figcaption>{active.caption??active.alt}</figcaption></figure>{images.length>1&&<div className="case-thumbnails" aria-label="表示する画像を切り替える">{images.map((im,i)=><button type="button" key={im.src+i} aria-pressed={index===i} aria-label={im.caption??im.alt} onClick={()=>setIndex(i)}><img src={im.src} alt="" loading="lazy"/><span>{im.caption??im.alt}</span></button>)}</div>}</div>;
}

function PresentationPlayer({videoId='LirAmve0kX4',title='技育展2026決勝大会 INDO LAB Perspective Adsのプレゼンテーション',fallbackImage=perspectiveCover}:{videoId?:string;title?:string;fallbackImage?:string}){
 const [playing,setPlaying]=useState(false);
 const [thumbnailFailed,setThumbnailFailed]=useState(false);
 const [frameWidth,setFrameWidth]=useState(0);
 const host=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const element=host.current;
  if(!element)return;
  const measure=()=>setFrameWidth(Math.floor(element.getBoundingClientRect().width));
  measure();
  const observer=new ResizeObserver(measure);
  observer.observe(element);
  return ()=>observer.disconnect();
 },[]);
 const startPlayback=()=>{
  if(host.current)setFrameWidth(Math.floor(host.current.getBoundingClientRect().width));
  setPlaying(true);
 };
 return <div className="presentation-video" ref={host}>
  {playing&&frameWidth>0 ? <div className="presentation-player"><iframe width={frameWidth} height={Math.max(220,Math.round(frameWidth*9/16))} style={{width:frameWidth,minWidth:frameWidth,maxWidth:frameWidth}} src={`https://www.youtube.com/embed/${videoId}?${videoId==='LirAmve0kX4'?'start=8757&end=8937&':''}rel=0&playsinline=1&autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div> :
   <button className="presentation-cover" type="button" onClick={startPlayback} aria-label="発表動画をページ内で再生">
    <img src={thumbnailFailed?fallbackImage:`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`} alt="" loading="eager" onError={()=>setThumbnailFailed(true)}/>
    <span className="presentation-play"><span aria-hidden="true">▶</span> 発表動画を再生</span>
   </button>}
 </div>;
}


/** Perspective Ads: dedicated case study, using the project's own advertisement artwork. */
function PerspectiveStory({project,diagram,awards}:{project:Project;diagram:ProjectImage;awards:typeof awardItems}){
 const [view,setView]=useState(0);
 const gallery=project.gallery??[];
 const jump=()=>{const el=document.getElementById('pa-experience');el?.focus({preventScroll:true});el?.scrollIntoView({block:'start'});};
 const state=view<-35?'広告の奥にある特典を発見。':view>35?'断面写真から、商品の新しい情報を発見。':'正面からは、通常の商品広告が見えます。';
 return <article className="case-page case-perspective-ads pa-story">
  <div className="pa-shell pa-top"><a className="case-back" href="#works"><ArrowLeft aria-hidden="true"/>作品一覧に戻る</a><span>INDO LAB / PROJECT 2026</span></div>
  <header className="pa-hero pa-experience-hero">
   <div className="pa-shell pa-hero-grid">
    <div className="pa-hero-copy">
     <p className="pa-kicker">作品紹介 / 2026</p>
     <h1>Perspective <br/>Ads</h1>
     <p className="pa-hero-sub">一歩ずれると、<br/>広告の奥が見える。</p>
     <p className="pa-hero-description">見る人の位置を入力として、広告の背後にある情報を発見できるインタラクティブ広告の試作です。</p>
     <button type="button" className="pa-action" onClick={jump}>作品の仕組みを体験する <ArrowUpRight aria-hidden="true"/></button>
     <p className="pa-honor"><Trophy aria-hidden="true"/><span>技育展2026 決勝大会<br/><strong>SHIFT賞</strong></span></p>
    </div>
    <section id="pa-experience" tabIndex={-1} className="pa-experience pa-hero-experience" aria-label="見る位置によって変わる広告の体験">
     <div className="pa-demo">
      <div className="pa-demo-stage pa-hero-art" aria-hidden="true">
       <div className="pa-stage-marker"><span>視点</span><strong>{view < -35?'左':view > 35?'右':'正面'}</strong></div>
       <div className="pa-stage-baseline"/>
       <div className="pa-demo-back" style={{transform:'translateX('+(-view*.10)+'%) rotateY('+(-view*.08)+'deg)',opacity:view>0?0:1}}><small>DISCOVER</small><strong>見つけた方へ</strong><span>特典を発見</span><small>体験用の表示</small></div>
       <div className="pa-demo-front" style={{transform:'translateX('+(-view*.70)+'%) rotateY('+(-view*.14)+'deg)'}}><img src={view>35?paSteakDetail:paSteak} alt="" fetchPriority="high"/><div><strong>{view>35?'焼き目の先に。':'炭火焼きリブアイ'}</strong><small>{view>35?'商品の断面':'PREMIUM BEEF'}</small></div></div>
       <div className="pa-stage-position"><svg viewBox="0 0 164 40" aria-hidden="true"><path d="M14 31h136M82 5v18" fill="none" stroke="currentColor" strokeOpacity=".55"/><path d="M66 4h32v5H66z" fill="currentColor"/><circle cx={82+view*.62} cy="31" r="4.5" fill="#e64a1d"/><path d={`M${82+view*.62} 27L82 10`} stroke="#e64a1d" strokeDasharray="2 3" fill="none"/></svg></div>
      </div>
      <div className="pa-demo-controls">
       <div className="pa-control-head"><label htmlFor="pa-view">見る位置を変える</label><button type="button" onClick={()=>setView(0)}>正面に戻す</button></div>
       <input id="pa-view" type="range" min="-100" max="100" value={view} onChange={e=>setView(Number(e.target.value))}/>
       <div className="pa-demo-labels"><span>左</span><span>正面</span><span>右</span></div>
       <p aria-live="polite">{state}</p>
       <small>仕組みを説明する簡易体験です。実際の作品はWebカメラで顔の位置を推定します。特典の発行は行いません。</small>
      </div>
     </div>
    </section>
   </div>
  </header>
  <section className="pa-shell pa-chapter pa-project-intro" aria-label="作品概要">
   <div className="pa-metadata"><div><p className="pa-kicker">PROJECT OVERVIEW</p><p>{project.detail.lead}</p><strong>{project.role}</strong></div><dl>{project.detail.facts.map(f=><div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl></div></section>
  <section className="pa-shell pa-observation pa-chapter" aria-labelledby="pa-observation-title">
   <div className="pa-observation-copy"><p className="pa-kicker">01 / MY EXPERIENCE</p><h2 id="pa-observation-title">正直、僕自身、街中の広告を<br/><em>全然見ていませんでした。</em></h2><p>ほかの人はどうなんだろうと思い、大阪のなんばで通行人を観察しました。広告を見ずに通り過ぎる人が多いように感じました。</p></div>
   <figure className="pa-field-photo"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Dotonbori_street_crowd_Osaka.jpg/960px-Dotonbori_street_crowd_Osaka.jpg" alt="道頓堀の広告看板と通行人の街並み" loading="lazy"/><figcaption className="pa-photo-credit">参考写真（観察当日の撮影ではありません）：<a href="https://commons.wikimedia.org/wiki/File:Dotonbori_street_crowd_Osaka.jpg" target="_blank" rel="noreferrer">Lianguanlun / Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>（表示時トリミング）</figcaption></figure><div className="pa-field"><div className="pa-field-label"><span>FIELD OBSERVATION</span><span>大阪・なんば</span></div><strong><small>約</small>1<small>時間</small></strong><div className="pa-field-bottom"><span>通行人を観察</span><span>人数や割合は未計測</span></div><div className="pa-field-lines" aria-hidden="true"><i/><i/><i/><i/><i/></div><a className="pa-source" href="https://www.youtube.com/watch?v=LirAmve0kX4&amp;t=8757s" target="_blank" rel="noreferrer">観察の背景は発表映像で <ExternalLink aria-hidden="true"/></a></div>
  </section>
  <section className="pa-problem"><div className="pa-shell pa-chapter pa-problem-inner"><p className="pa-kicker">02 / PROBLEM</p><h2>広告って、<em>一方通行</em>じゃないか？</h2><div className="pa-oneway" role="img" aria-label="広告から見る人への一方向の情報伝達"><span>広告</span><svg viewBox="0 0 180 24" aria-hidden="true"><path d="M2 12h172m-12-8 12 8-12 8" fill="none" stroke="currentColor" strokeWidth="1.2"/></svg><span>見る人</span></div><p>見るだけじゃなく、自分から関われたら、もっと面白い。そう考えました。</p></div></section>
  <section className="pa-shell pa-chapter pa-inspiration"><div className="pa-inspiration-title"><p className="pa-kicker">03 / INSPIRATION</p><h2>見る人が広告に参加する。</h2><p>ヒントになったのは、シンガポールのマクドナルドの参加型広告です。</p></div><div className="pa-inspiration-grid"><div><a className="pa-example pa-video-example" href="https://www.tiktok.com/@yukianggia/video/7138740136858193178" target="_blank" rel="noreferrer"><div className="pa-video-thumbnail"><img src="https://i.ytimg.com/vi/4Bi3ONOAsZY/hqdefault.jpg" alt="Scream for Ice Creamキャンペーンの紹介動画サムネイル" loading="lazy"/><span className="pa-play-circle" aria-hidden="true">▶</span></div><div className="pa-video-description"><span>McDonald's Singapore / CASE STUDY</span><strong>叫ぶと、アイスがもらえる。</strong><span>先行事例の映像を見る（TikTok） ↗</span><small>映像：TikTok @yukianggia</small></div></a><a className="pa-source pa-video-source" href="https://www.youtube.com/watch?v=4Bi3ONOAsZY" target="_blank" rel="noreferrer">サムネイル出典：Media4Growthの事例紹介動画 <ExternalLink aria-hidden="true"/></a></div><div className="pa-barrier"><span className="pa-kicker">BUT...</span><h3>でも、街中で叫ぶのは、<br/>ハードルがある。</h3><p>画面に向かって声を出すと、広告が反応してアイスがもらえる。面白い体験ですが、街中では参加しにくい場面もあります。</p><ul>{['騒音','視線','勇気','恥ずかしさ'].map(x=><li key={x}>{x}</li>)}</ul><p className="pa-question">もっと自然な動きで<br/>参加できないか。</p></div></div></section>
  <section className="pa-idea"><div className="pa-shell pa-chapter pa-idea-grid"><div><p className="pa-kicker">04 / IDEA</p><h2>声も、タッチもいらない。<br/>一歩ずれるだけでいい。</h2><p>そこで開発したのが、Perspective Adsです。</p></div><div className="pa-idea-art pa-view-strip">
    <figure><div className="pa-view-example pa-view-reward"><small>DISCOVER</small><strong>見つけた方へ</strong><span>特典を発見</span></div><figcaption><span>左</span>奥にある特典</figcaption></figure>
    <figure><div className="pa-view-example"><img src={paSteak} alt="正面から見えるステーキ広告" loading="lazy"/><strong>炭火焼きリブアイ</strong></div><figcaption><span>正面</span>通常の商品広告</figcaption></figure>
    <figure><div className="pa-view-example"><img src={paSteakDetail} alt="視点を変えると見えるステーキの断面写真" loading="lazy"/><strong>焼き目の先に。</strong></div><figcaption><span>右</span>商品の断面情報</figcaption></figure>
   </div></div></section>
  <section className="pa-system"><div className="pa-shell pa-chapter"><p className="pa-kicker">05 / SYSTEM</p><h2>人の位置を、広告の入力にする。</h2><p>顔の位置や大きさを検出し、見る人の位置に応じて広告を変化させます。</p><ol className="pa-flow">{[['01','カメラ入力','Webカメラで顔の動きを取得'],['02','位置推定','顔の位置・大きさを検出'],['03','広告の表示','視点に応じて見え方を変える']].map(([n,t,d])=><li key={n}><span>{n}</span><h3>{t}</h3><svg viewBox="0 0 160 90" className="pa-flow-illustration" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{n==='01'?<><rect x="28" y="27" width="65" height="39" rx="4"/><path d="M93 38l25-12v41L93 55"/><path d="M37 37h22" className="pa-flow-accent"/></>:n==='02'?<><circle cx="80" cy="20" r="9"/><path d="M66 77l8-24V36h12v17l8 24M60 49l14-13M100 49L86 36"/><path d="M25 79h110M45 70h70M65 60h30" opacity=".35"/><path d="M58 10h-9v13m53-13h9v13M49 48v13h9m53-13v13h-9" className="pa-flow-accent"/></>:<><path d="M29 24l67-11v59L29 83Z"/><path d="M52 24l67-11v59L52 83Z" strokeDasharray="4 5" opacity=".5"/><path d="M44 34l35-6v34l-35 6Z" className="pa-flow-accent"/></>}</svg><p>{d}</p></li>)}</ol><div className="pa-system-detail"><div className="pa-architecture-notes"><h3>視点に合わせた描画</h3><p>{diagram.alt}</p><p>探索行動の発生や効果比較は今後の検証課題です。</p><a className="pa-source" href={diagram.src} target="_blank" rel="noreferrer">詳細な試作構成図を見る <ExternalLink aria-hidden="true"/></a></div><div><h3>使用技術・実装構成</h3><p>ポートフォリオ掲載の試作構成</p><ul className="pa-tech">{project.stack.map(t=><li key={t}>{t}</li>)}</ul><p>決勝発表資料で紹介したブラウザ構成</p><ul className="pa-tech">{['React','MediaPipe','Web Worker','Supabase','Vercel','PWA'].map(t=><li key={t}>{t}</li>)}</ul><a className="pa-source" href="https://github.com/indo40722/Perspective-Ads" target="_blank" rel="noreferrer">作品リポジトリ <ExternalLink aria-hidden="true"/></a></div></div></div></section>
  <section className="pa-shell pa-chapter pa-management"><p className="pa-kicker">06 / DEVELOPMENT</p><h2>広告の制作から、公開まで。</h2><p>広告の画像・文章、QR特典の出現確率を管理画面から設定できる構成にしました。</p>{gallery.length>0&&<div className="pa-real-gallery">{gallery.map(im=><figure key={im.src}><a href={im.src} target="_blank" rel="noreferrer" aria-label={(im.caption??im.alt)+'を拡大表示'}><img src={im.src} alt={im.alt} loading="lazy" decoding="async"/></a><figcaption>{im.caption??im.alt}</figcaption></figure>)}</div>}<div className="pa-development"><h3>制作のポイント</h3><div>{project.detail.sections.map((s,i)=><div className="pa-dev-row" key={s.title}><span>0{i+1}</span><div><small>{s.eyebrow}</small><h4>{s.title}</h4><p>{s.body}</p></div></div>)}</div></div><div className="pa-validation"><h3>複数人を想定した動作確認</h3><p>決勝発表では、3人がほぼ同じ距離にいる場面での共通表示や、誰かが近づく場面での表示切り替え、顔の遮蔽などを取り上げました。動作確認はAI生成の人物動画7本を入力して行ったもので、実際の通行人・実カメラによる効果検証ではありません。発表で使用した検出枠付き映像は説明用です。</p></div></section>
  <section className="pa-future"><div className="pa-shell pa-chapter pa-future-grid"><div><p className="pa-kicker">07 / POSSIBILITY</p><p className="pa-future-question">今日は何か、隠れているかも。</p><h2>広告を自分から覗く、<br/>新しい習慣。</h2><p>ゲームのログインボーナスをヒントに、街中でも「今日は何か隠れているかも」と、つい広告を覗いてしまう体験を目指しています。広告で同様の習慣が生まれるかは、今後の検証課題です。</p><p className="pa-closing">普通に見ても伝わる。<br/>気になれば、新しい発見がある。</p><a className="pa-source" href="https://business.mistplay.com/resources/global-mobile-gaming-market-trends" target="_blank" rel="noreferrer">着想の参考：Mistplayのモバイルゲーム調査 <ExternalLink aria-hidden="true"/></a></div><div className="pa-future-photo"><img src={paSteakDetail} alt="ステーキの断面を見せる広告素材" loading="lazy"/><span>LOOK CLOSER</span></div></div></section>
  <section className="pa-shell pa-chapter pa-presentation" aria-label="技育展2026 決勝大会の発表動画"><p className="pa-kicker">08 / PRESENTATION &amp; AWARD</p><h2>技育展2026 決勝大会</h2><div className="pa-presentation-grid"><div className="presentation-panel"><PresentationPlayer/><div className="presentation-caption"><div><strong>INDO LAB / Perspective Ads</strong><p>公式配信アーカイブ・発表区間 2:25:57 – 2:28:57（約3分）</p></div><a className="case-button" href="https://www.youtube.com/watch?v=LirAmve0kX4&amp;t=8757s" target="_blank" rel="noreferrer">YouTubeで見る <ExternalLink aria-hidden="true"/></a></div></div><div className="pa-award-block">{awards.map(a=><div key={a.date+a.prize+a.project} className="pa-award"><Trophy aria-hidden="true"/><div><p>{a.contest} / {a.date}</p><h3>{a.prize}</h3><span>{a.project}</span></div></div>)}</div></div></section>
  <footer className="pa-footer"><div className="pa-shell"><div><p className="pa-kicker">NEXT PROJECT</p><h2>ほかの作品を見る。</h2></div><a href="#works" className="pa-action">作品一覧へ <ArrowUpRight aria-hidden="true"/></a></div></footer>
 </article>;
}

/** Omoi: an editorial case study built from the original project screenshots. */
function OmoiStory({project,diagram,awards,hero}:{project:Project;diagram:ProjectImage;awards:typeof awardItems;hero:ProjectImage}){
 const [problem,experience,system,role,implementation,validation]=project.detail.sections;
 const [front,oblique,mobile,workflow]=project.gallery??[];
 const facts=project.detail.facts;
 const jump=(id:string)=>{
  const target=document.getElementById('omoi-'+id);
  target?.focus({preventScroll:true});
  target?.scrollIntoView({block:'start',behavior:'instant'});
 };
 const shot=(im:ProjectImage,number:string,width:number,height:number,kind:string)=><figure className={'omoi-shot '+kind}>
  <a href={im.src} target="_blank" rel="noreferrer" aria-label={(im.caption??im.alt)+'を拡大表示（新しいタブ）'}>
   <img src={im.src} alt={im.alt} width={width} height={height} loading="lazy" decoding="async"/>
  </a><figcaption><span>{number}</span>{im.caption??im.alt}</figcaption>
 </figure>;
 return <article className="case-page case-omoi omoi-editorial">
  <div className="omoi-shell omoi-back"><a className="case-back" href="#works"><ArrowLeft aria-hidden="true"/>作品一覧に戻る</a></div>
  <header className="omoi-shell omoi-hero">
   <div className="omoi-hero-copy">
    <p className="omoi-label">{project.production.toUpperCase()} / TORNADO 2026</p>
    <h1>{project.title}</h1>
    <p className="omoi-catch"><span>一枚の写真を飾るのではなく、</span><span>一つの思い出を飾る。</span></p>
    <p className="omoi-english">{facts.find(f=>f.label==='名称')?.value}</p>
    <p className="omoi-lead">{project.summary}</p>
    {project.link&&<a className="case-button" href={project.link.href} target="_blank" rel="noreferrer">{project.link.label}<ExternalLink aria-hidden="true"/></a>}
   </div>
   <figure className="omoi-hero-image"><img src={hero.src} alt={hero.alt} width={1600} height={779} fetchPriority="high" decoding="async"/><figcaption><span>01</span>{hero.caption}</figcaption></figure>
  </header>
  <dl className="omoi-shell omoi-metadata">
   {facts.filter(f=>f.label!=='名称').map(f=><div key={f.label}><dt>{f.label}</dt><dd>{f.label==='担当'?project.role:f.value}</dd></div>)}
  </dl>
  <nav className="omoi-shell omoi-index" aria-label="ページ内目次">
   {[['overview','概要'],['experience','体験設計'],['system','システム'],['development','担当・実装'],['recognition','受賞'],['technology','技術'],['links','デモ']].map(([id,label])=><button type="button" key={id} onClick={()=>jump(id)}>{label}</button>)}
  </nav>
  <section id="omoi-overview" tabIndex={-1} className="omoi-shell omoi-chapter omoi-overview">
   <p className="omoi-label">01 / PROBLEM</p>
   <div className="omoi-intro"><h2>写真は残る。<br/>でも、思い出す機会は？</h2><div><h3>{problem.title}</h3><p>{project.detail.lead}</p><p>{problem.body}</p></div></div>
   <dl className="omoi-alternatives"><div><dt>写真立て</dt><dd>一枚の写真を日常に飾る。</dd></div><div><dt>フォトブック</dt><dd>複数の写真をまとめ、手に取って見返す。</dd></div><div><dt>コラージュ</dt><dd>複数の写真を一つの画面に並べる。</dd></div></dl>
  </section>
  <section id="omoi-experience" tabIndex={-1} className="omoi-shell omoi-chapter">
   <p className="omoi-label">02 / EXPERIENCE</p><h2>{experience.title}</h2><p className="omoi-reading">{experience.body}</p>
   <div className="omoi-experience-grid">
    {workflow&&shot(workflow,'02',1120,219,'omoi-workflow')}
    {front&&shot(front,'03',1600,779,'omoi-front')}
    {oblique&&shot(oblique,'04',1600,779,'omoi-oblique')}
    {mobile&&<div className="omoi-mobile-column">{shot(mobile,'05',390,535,'omoi-mobile')}<p>3Dで作品を確認し、気になる部分だけを2Dで調整します。</p></div>}
   </div>
  </section>
  <section id="omoi-system" tabIndex={-1} className="omoi-system-band omoi-chapter">
   <div className="omoi-shell"><p className="omoi-label">03 / SYSTEM</p><h2>{system.title}</h2><p className="omoi-reading">{system.body}</p>
   <figure className="omoi-diagram"><a href={diagram.src} target="_blank" rel="noreferrer" aria-label="物理出力エンジンの構成図を拡大表示（新しいタブ）"><img src={diagram.src} alt={diagram.alt} width={1448} height={1086} loading="lazy" decoding="async"/></a><figcaption><span>{diagram.caption}</span><a href={diagram.src} target="_blank" rel="noreferrer">図を拡大する <ArrowUpRight aria-hidden="true"/></a></figcaption></figure></div>
  </section>
  <section id="omoi-development" tabIndex={-1} className="omoi-shell omoi-chapter">
   <p className="omoi-label">04 / MY ROLE</p><h2>{role.title}</h2><p className="omoi-reading">{role.body}</p>
   <div className="omoi-engine" aria-label="物理出力エンジンの入出力">
    <div className="omoi-engine-input"><p className="omoi-label">入力</p><h3>Artwork Data</h3><p>＋ 透過レイヤー画像</p></div>
    <span className="omoi-engine-arrow" aria-hidden="true">→</span>
    <div className="omoi-engine-process"><p className="omoi-label">変換処理</p><ul><li>入力検証・実寸変換</li><li>輪郭抽出・支持構造</li><li>三角形メッシュ化</li></ul></div>
    <span className="omoi-engine-arrow" aria-hidden="true">→</span>
    <div className="omoi-engine-output"><p className="omoi-label">独立した2種類の出力</p><h3>STL・番号付き台座</h3><h3>2L判 PDF・JPEG・ZIP</h3></div>
   </div>
   {role.points&&<ol className="omoi-points">{role.points.map((point,i)=><li key={point}><span>{String(i+1).padStart(2,'0')}</span>{point}</li>)}</ol>}
   <div className="omoi-development">{[implementation,validation].map(s=><section key={s.title}><div><p className="omoi-label">{s.eyebrow}</p><h3>{s.title}</h3></div><p>{s.body}</p></section>)}</div>
  </section>
  <section id="omoi-recognition" tabIndex={-1} className="omoi-shell omoi-chapter omoi-recognition-row">
   <div><p className="omoi-label">05 / AWARD</p><h2>受賞実績</h2></div>
   <div>{awards.map(a=><div className="omoi-award" key={a.date+a.prize+a.project}><Trophy aria-hidden="true"/><div><p>{a.contest} / {a.date}</p><h3>{a.prize}</h3><p>{a.project}</p></div></div>)}</div>
  </section>
  <section id="omoi-technology" tabIndex={-1} className="omoi-shell omoi-chapter">
   <p className="omoi-label">06 / TECHNOLOGY</p><h2>チーム全体の使用技術</h2><ul className="omoi-stack">{project.stack.map(item=><li key={item}>{item}</li>)}</ul>
  </section>
  {project.link&&<section id="omoi-links" tabIndex={-1} className="omoi-shell omoi-chapter omoi-links"><div><p className="omoi-label">07 / DEMO</p><h2>omoiを体験する</h2><p>関連資料：omoiの公開デモ</p></div><a className="case-button" href={project.link.href} target="_blank" rel="noreferrer">{project.link.label}<ExternalLink aria-hidden="true"/></a></section>}
  <footer className="omoi-footer"><div className="omoi-shell"><h2>ほかの作品を見る。</h2><a href="#works" className="omoi-footer-link">作品一覧へ <ArrowUpRight aria-hidden="true"/></a></div></footer>
 </article>;
}
