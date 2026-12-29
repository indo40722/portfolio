import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import type { Project, ProjectImage, awardItems } from '../content/portfolio';
import city from '../assets/pa-v18-city.webp';
import street from '../assets/pa-v18-dotonbori.webp';
import front from '../assets/pa-v18-front.webp';
import cutaway from '../assets/pa-v18-cutaway.webp';
import cover from '../assets/perspective-thumbnail.webp';
import typeTitle from '../assets/pa-type-title-v02.png';
import typeOneStep from '../assets/pa-type-one-step-v01.png';
import typeOneWay from '../assets/pa-type-oneway-v01.png';
import typeReward from '../assets/pa-type-reward-v01.png';
import typeShift from '../assets/pa-type-shift-v01.png';
import typeUnneeded from '../assets/pa-type-unneeded-v01.png';
import typeLookInside from '../assets/pa-type-look-inside-v01.png';
import typePosition from '../assets/pa-type-position-v01.png';
import typeStreet from '../assets/pa-type-street-v01.png';
import typeProduction from '../assets/pa-type-production-v01.png';
import typeHidden from '../assets/pa-type-hidden-v01.png';
import './perspective-v18.css';

const states = ['左（特典）','正面（通常の商品広告）','右（断面）'] as const;
const link = 'https://www.youtube.com/watch?v=LirAmve0kX4&t=8757s';
const example = 'https://www.youtube.com/watch?v=4Bi3ONOAsZY';
const tiktok = 'https://www.tiktok.com/@yukianggia/video/7138740136858193178';
function Source({href,children}:{href:string;children:React.ReactNode}) {
 return <a className="p18-source" href={href} target="_blank" rel="noreferrer">{children} <ExternalLink aria-hidden="true"/></a>;
}
function Kicker({children}:{children:React.ReactNode}){return <p className="p18-kicker">{children}</p>}
function Slash({children,id}:{children:React.ReactNode;id?:string}){return <h2 id={id} className="p18-slash">{children}</h2>}
function Experience(){
 const [view,setView]=useState(0);
 const active=view<-35?-1:view>35?1:0;
 const stage=useRef<HTMLDivElement>(null);
 const drag=useRef<{x:number;start:number;id:number}|null>(null);
 const begin=(event:ReactPointerEvent<HTMLDivElement>)=>{
  if(!event.isPrimary||event.button!==0||drag.current)return;
  drag.current={x:event.clientX,start:view,id:event.pointerId};
  event.currentTarget.dataset.dragging='true';
  event.currentTarget.setPointerCapture(event.pointerId);
 };
 const end=(event:ReactPointerEvent<HTMLDivElement>)=>{
  if(drag.current?.id!==event.pointerId)return;
  drag.current=null;
  delete event.currentTarget.dataset.dragging;
 };
 const change=(event:ReactPointerEvent<HTMLDivElement>)=>{
  if(drag.current?.id===event.pointerId && stage.current) setView(Math.round(Math.max(-100,Math.min(100,drag.current.start+(event.clientX-drag.current.x)/stage.current.clientWidth*200))));
 };
 return <section id="pa-experience" tabIndex={-1} className="p18-experience" aria-labelledby="p18-ex-title">
  <div className="p18-ex-copy"><Kicker>04 / EXPERIENCE</Kicker><h2 id="p18-ex-title" className="p18-ex-lettering">声も、タッチも、<img className="p18-unneeded-art" src={typeUnneeded} alt="いらない。" width={572} height={248} loading="eager"/></h2><h3>少し動くだけで<br/>参加できる。</h3><p>そこで開発したのが、Perspective Adsです。</p><p>視点を変えると、正面からは隠れていた情報が現れます。</p><small>仕組みを説明する簡易体験です。<br/>実際の作品はWebカメラで顔の位置を推定します。特典の発行は行いません。</small></div>
  <div className="p18-ex-main"><div className="p18-stage" ref={stage} aria-hidden="true" onPointerDown={begin} onPointerMove={change} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}>
    {[-1,0,1].map(side=>{const delta=side-view/100; const dist=Math.min(Math.abs(delta),1.7);const style={'--shift':String(Math.max(-1.4,Math.min(1.4,delta))*50)+'%','--ry':String(-Math.max(-1,Math.min(1,delta))*22)+'deg','--rz':String(delta*4-3)+'deg','--scale':1-dist*.18,zIndex:10-Math.round(Math.abs(delta)*4),filter:'brightness('+(side===active?1:.86)+')'} as CSSProperties;return <div key={side} className={'p18-panel '+(side===-1?'p18-reward':'p18-photo-panel')} style={style}>{side===-1?<><strong><img className="p18-reward-art p18-ink-yellow" src={typeReward} alt="特典" width={476} height={269} loading="eager"/></strong><b>見つけた方へ</b><small>特典を発見</small></>:<><img src={side===0?front:cutaway} alt="" draggable={false}/><b>{side===0?'炭火焼きリブアイ':'断面を見る'}</b></>}</div>})}
   </div><div className="p18-controls"><label htmlFor="p18-view">見る位置を変える</label><input type="range" id="p18-view" min={-100} max={100} value={view} onChange={e=>setView(Number(e.target.value))} aria-valuetext={states[active+1]}/><div className="p18-view-labels">{[-100,0,100].map((v,i)=><button type="button" key={v} aria-pressed={active===i-1} onClick={()=>setView(v)}>{['左（特典）','正面（商品広告）','右（断面）'][i]}</button>)}</div><div className="p18-status"><p aria-live="polite">選択中：{states[active+1]}</p><button type="button" onClick={()=>setView(0)}>正面に戻す</button></div></div>
  </div>
 </section>
}
export function PerspectiveStory({project,diagram,awards}:{project:Project;diagram:ProjectImage;awards:typeof awardItems}){
 const hero=useRef<HTMLElement>(null);
 const [intro]=useState(()=>{try{return sessionStorage.getItem('pa-v18-intro')!=='1'}catch{return false}});
 const [playing,setPlaying]=useState(false);
 const [examplePlaying,setExamplePlaying]=useState(false);
 const [presentationThumbnailFailed,setPresentationThumbnailFailed]=useState(false);
 const [exampleThumbnailFailed,setExampleThumbnailFailed]=useState(false);
 useEffect(()=>{
  const el=hero.current;if(!el)return;
  try{sessionStorage.setItem('pa-v18-intro','1')}catch{/* optional storage */}
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'),hover=matchMedia('(hover:hover) and (pointer:fine)');
  let raf=0;
  function reset(){cancelAnimationFrame(raf);for(const key of ['--cityx','--cityy','--deckx','--decky'])el?.style.removeProperty(key)}
  function move(e:PointerEvent){if(!el||!hover.matches||reduced.matches)return;cancelAnimationFrame(raf);const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;raf=requestAnimationFrame(()=>{el.style.setProperty('--cityx',-x*12+'px');el.style.setProperty('--cityy',-y*7+'px');el.style.setProperty('--deckx',x*22+'px');el.style.setProperty('--decky',y*10+'px')})}
  el.addEventListener('pointermove',move);el.addEventListener('pointerleave',reset);reduced.addEventListener('change',reset);hover.addEventListener('change',reset);
  return()=>{reset();el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',reset);reduced.removeEventListener('change',reset);hover.removeEventListener('change',reset)}
 },[]);
 const jump=()=>{const el=document.getElementById('pa-experience');el?.focus({preventScroll:true});el?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})};
 return <article className={'pav18'+(intro?' p18-enter':'')}>
  <div className="p18-back"><a href="#works"><ArrowLeft aria-hidden="true"/> 作品一覧に戻る</a><span>INDO LAB / PROJECT 2026</span></div>
  <header className="p18-hero" ref={hero}>
   <div className="p18-hero-art" aria-hidden="true"><img src={city} alt="" fetchPriority="high"/></div>
   <h1 className="p18-generated-title"><span className="p18-sr-only">Perspective Ads</span><img src={typeTitle} alt="" width={1811} height={715} fetchPriority="high"/><span className="p18-title-paper" aria-hidden="true"/></h1>
   <div className="p18-hero-copy"><h2 className="p18-generated-copy"><span className="p18-copy-first"><img src={typeOneStep} alt="一歩ずれると、" width={2101} height={444} fetchPriority="high"/></span><span className="p18-copy-second"><img src={typeLookInside} alt="広告の奥が見える。" width={2125} height={398} fetchPriority="high"/></span></h2><p>見る人の位置に応じて、<br/>広告の奥に隠れた情報が現れる<br/>インタラクティブ広告の試作。</p><button className="p18-cta" type="button" onClick={jump}>▶ 作品の仕組みを体験する</button><strong>技育展2026 決勝大会 / SHIFT賞</strong></div>
   <div className="p18-hero-deck" aria-hidden="true"><div className="p18-hero-bonus"><strong><img className="p18-hero-reward-art p18-ink-yellow" src={typeReward} alt="特典" width={476} height={269}/></strong><span>視点を<br/>変えると、<br/>新しい発見</span></div><div className="p18-hero-card"><img src={front} alt="" fetchPriority="high"/><b>炭火焼きリブアイ</b></div></div>
   <span className="p18-hero-credit">コンセプトビジュアル</span>
  </header>
  <section className="p18-shell p18-overview" aria-label="作品概要">
   <div className="p18-overview-labels"><span>個人制作</span><span>技育展2026 決勝大会</span><span>スポンサー賞（SHIFT）</span><span>Webカメラによる視点推定</span></div>
   <div className="p18-overview-grid"><div><p>{project.detail.lead}</p><strong>{project.role}</strong></div><dl>{project.detail.facts.filter(f=>['形式','受賞'].includes(f.label)).map(f=><div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl></div>
  </section>
  <section className="p18-observation p18-shell"><figure><img src={street} alt="道頓堀の広告看板と通行人の街並み" width={1200} height={1600} loading="eager"/><figcaption>参考写真（観察当日の撮影ではありません）: <Source href="https://commons.wikimedia.org/wiki/File:Dotonbori_street_crowd_Osaka.jpg">Lianguanlun / Wikimedia Commons</Source> · <Source href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</Source>（トリミング・Web用変換）</figcaption></figure><div className="p18-observe-copy"><Kicker>01 / OBSERVATION</Kicker><h2 className="p18-art-heading p18-observation-heading"><span>正直、僕自身、</span><img src={typeStreet} alt="街中の広告を" width={776} height={332} loading="eager"/><span>全然見ていませんでした。</span></h2><p>ほかの人はどうなんだろうと思い、大阪のなんばで通行人を観察しました。広告を見ずに通り過ぎる人が多いように感じました。</p><div className="p18-observe-data"><div><b>大阪・なんば</b><strong><small>約</small> 1 <small>時間</small></strong></div><div><p>通行人を観察<br/>人数や割合は未計測</p><Source href={link}>観察の背景は発表映像で</Source></div></div></div></section>
  <section className="p18-problem-inspiration" aria-label="課題と先行事例"><div className="p18-problem"><Kicker>02 / IDEA</Kicker><h2 className="p18-problem-lettering">広告って、<em><img className="p18-oneway-art p18-ink-yellow" src={typeOneWay} alt="一方通行" width={565} height={253} loading="eager"/></em>じゃないか？</h2><div className="p18-oneway" role="img" aria-label="広告から見る人への一方向の情報伝達"><b>AD</b><span>⟶</span><svg viewBox="0 0 48 68" aria-hidden="true"><circle cx="24" cy="13" r="11" fill="currentColor"/><path d="M6 62V43a18 18 0 0 1 36 0v19z" fill="currentColor"/></svg></div><p>見るだけじゃなく、自分から関われたら、もっと面白い。そう考えました。</p></div>
    <div className="p18-example"><div className="p18-example-title">CASE STUDY / SINGAPORE</div>{examplePlaying?<iframe src="https://www.youtube.com/embed/4Bi3ONOAsZY?playsinline=1&rel=0" title="McDonald's Singaporeの事例紹介動画" referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen/>:<div className="p18-example-art">{exampleThumbnailFailed?<strong>SCREAM<br/>FOR ICE<br/>CREAM.</strong>:<img className="p18-example-thumbnail" src="https://i.ytimg.com/vi/4Bi3ONOAsZY/hqdefault.jpg" alt="先行事例のYouTube動画サムネイル" width={480} height={360} loading="eager" onError={()=>setExampleThumbnailFailed(true)}/>}<button type="button" onClick={()=>setExamplePlaying(true)}>先行事例の映像を見る（YouTube） <ArrowUpRight aria-hidden="true"/></button></div>}<div className="p18-example-credit"><Source href={tiktok}>出典：TikTok @yukianggia</Source> ・ <Source href={example}>Media4Growth（YouTube）</Source></div></div>
    <div className="p18-inspiration"><Kicker>03 / INSPIRATION</Kicker><h3>叫ぶと、<br/>アイスがもらえる。</h3><p>シンガポールのマクドナルドの参加型広告。声を出すと広告が反応してアイスがもらえる、という事例です。</p><Source href={tiktok}>先行事例を見る（TikTok）</Source></div>
    <div className="p18-barrier"><h3>でも、街中で叫ぶのはハードルがある。</h3><p>騒音、視線、勇気、恥ずかしさ。面白い体験でも街中では参加しにくい場面があります。</p><Slash>もっと自然な動きで参加できないか。</Slash></div>
  </section>
  <Experience/>
  <section className="p18-shell p18-system"><div><Kicker>05 / TECHNOLOGY</Kicker><h2 className="p18-art-heading p18-system-heading"><span className="p18-system-wordmark"><img src={typePosition} alt="人の位置を、" width={1952} height={427} loading="eager"/></span><span>広告の入力にする。</span></h2><p>{diagram.alt}</p><h3>ポートフォリオ掲載の試作構成</h3><p>{project.stack.join(' / ')}</p><h3>決勝発表資料で紹介したブラウザ構成</h3><p>React / MediaPipe / Web Worker / Supabase / Vercel / PWA</p></div><figure><a href={diagram.src} target="_blank" rel="noreferrer" aria-label="詳細な試作構成図を拡大表示"><img src={diagram.src} alt={diagram.alt} width={1448} height={1086} loading="eager"/></a><figcaption><Source href={diagram.src}>図の詳細を見る（原本）</Source></figcaption><Source href="https://github.com/indo40722/Perspective-Ads">作品リポジトリ</Source></figure></section>
  <section className="p18-shell p18-development"><Kicker>06 / DEVELOPMENT</Kicker><h2 className="p18-art-heading p18-production-heading"><img src={typeProduction} alt="広告の制作から、" width={752} height={386} loading="eager"/><span>公開まで。</span></h2><p>広告の画像・文章、QR特典の出現確率を管理画面から設定できる構成にしました。</p><div className="p18-dev-intro"><div>{(project.gallery??[]).map((im,i)=><figure key={im.src}><a href={im.src} target="_blank" rel="noreferrer" aria-label={(im.caption??im.alt)+'を拡大表示'}><img src={im.src} alt={im.alt} width={i===0?1987:i===1?1562:undefined} height={i===0?298:i===1?166:undefined} loading="eager"/></a><figcaption>{im.caption??im.alt}</figcaption></figure>)}</div><div><h3>制作のポイント</h3><p><b>企画・設計・実装・発表</b></p><p>個人制作として、企画から発表まで一貫して取り組みました。</p></div></div><div className="p18-dev-grid">{project.detail.sections.map((s,i)=><div key={s.title}><span>0{i+1}</span><div><h3>{s.title}</h3><p>{s.body}</p></div></div>)}</div><aside className="p18-validation"><h3>複数人を想定した動作確認</h3><p>決勝発表では、3人がほぼ同じ距離にいる場面での共通表示や、誰かが近づく場面での表示切り替え、顔の遮蔽などを取り上げました。動作確認はAI生成の人物動画7本を入力して行ったもので、実際の通行人・実カメラによる効果検証ではありません。発表で使用した検出枠付き映像は説明用です。</p></aside></section>
  <section className="p18-future"><figure><img src={cutaway} alt="ステーキの断面を見せる広告素材" loading="eager"/><figcaption>普通に見ても伝わる。気になれば、新しい発見がある。</figcaption></figure><div><Kicker>07 / POSSIBILITY</Kicker><h2 className="p18-art-heading p18-future-heading"><span>今日は何か、</span><img src={typeHidden} alt="隠れているかも。" width={787} height={374} loading="eager"/></h2><h3>広告を自分から覗く、新しい習慣。</h3><p>ゲームのログインボーナスをヒントに、街中でも「今日は何か隠れているかも」と、つい広告を覗いてしまう体験を目指しています。広告で同様の習慣が生まれるかは、今後の検証課題です。</p><Source href="https://business.mistplay.com/resources/global-mobile-gaming-market-trends">着想の参考：Mistplayのモバイルゲーム調査</Source></div></section>
  <section className="p18-shell p18-presentation"><Kicker>08 / PRESENTATION &amp; AWARD</Kicker><h2>技育展2026 決勝大会</h2><div className="p18-present-grid"><div className="p18-video">{playing?<iframe src="https://www.youtube.com/embed/LirAmve0kX4?start=8757&end=8937&rel=0&playsinline=1" title="技育展2026決勝大会 Perspective Adsのプレゼンテーション" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:<><img className={presentationThumbnailFailed?undefined:"p18-presentation-thumbnail"} src={presentationThumbnailFailed?cover:"https://i.ytimg.com/vi/LirAmve0kX4/hqdefault.jpg"} alt={presentationThumbnailFailed?"Perspective Adsの作品紹介ビジュアル（コンセプト）":"技育展2026決勝大会のYouTube公式動画サムネイル"} width={presentationThumbnailFailed?1371:480} height={presentationThumbnailFailed?771:360} loading="eager" onError={()=>setPresentationThumbnailFailed(true)}/><div className="p18-video-bar"><span>{presentationThumbnailFailed?"作品紹介画像 / 公式発表へ":"YouTube公式配信 / 発表映像"}</span><button type="button" onClick={()=>setPlaying(true)}>発表映像を見る <ArrowUpRight aria-hidden="true"/></button></div></>}</div><div className="p18-award">{awards.map(a=><div key={a.date+a.prize}><p>{a.date}</p><h3><img className="p18-shift-art" src={typeShift} alt="SHIFT賞" width={564} height={256} loading="eager"/></h3><b>スポンサー賞（株式会社SHIFT）</b><p>{a.project}</p></div>)}<p>公式配信アーカイブ（約3分）<br/>2:25:57 – 2:28:57</p><Source href={link}>YouTubeで見る</Source></div></div></section>
  <footer className="p18-footer"><div className="p18-shell"><h2>ほかの作品を見る。</h2><a href="#works" className="p18-cta">作品一覧へ <ArrowUpRight aria-hidden="true"/></a></div></footer>
 </article>
}
