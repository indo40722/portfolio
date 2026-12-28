import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, FlaskConical, Gamepad2, Play, RotateCcw, Trophy, Users, X, Zap, Box, Hexagon } from 'lucide-react';
import type { Project, ProjectImage, AwardItem } from '../content/portfolio';
import hero from '../assets/vcl-hero-approved.webp';
import inputPoster from '../assets/vcl-input-poster.webp';
import periodic from '../assets/vcl-periodic-table.webp';
import progress from '../assets/vcl-public-progress.webp';
import resultImage from '../assets/vcl-result.webp';
import videoPoster from '../assets/vcl-video-poster.webp';
import joyconDemo from '../assets/vcl-joycon-demo.mp4?url';
import typeHero from '../assets/vcl-type-hero.webp';
import typeBackground from '../assets/vcl-type-background.webp';
import typeExperience from '../assets/vcl-type-experience.webp';
import typePrototypes from '../assets/vcl-type-prototypes.webp';
import typeSystem from '../assets/vcl-type-system.webp';
import typeLearning from '../assets/vcl-type-learning.webp';
import typeLimits from '../assets/vcl-type-limits.webp';
import noteHand from '../assets/vcl-type-note-hand.webp';
import notePose from '../assets/vcl-type-note-pose.webp';
import noteMotion from '../assets/vcl-type-note-motion.webp';
import './vcl-story.css';

// Coordinates correspond to the approved 1024-wide reference, scaled to the actual viewport.
// Mobile uses normal document flow; images and text remain independent, interactive elements.
function Place({ x, y, w, h, fs, className = '', children, style }: {x:number;y:number;w:number;h:number;fs?:number;className?:string;children:ReactNode;style?:CSSProperties}) {
  return <div className={'vcl-pos '+className} style={{'--x':x,'--y':y,'--w':w,'--h':h,...(fs?{'--fs':fs}:{}),...style} as CSSProperties}>{children}</div>;
}
function Board({ id, name, height, children }: {id?:string;name:string;height:number;children:ReactNode}) {
  return <section id={id} tabIndex={id?-1:undefined} className={'vcl-board vcl-'+name} style={{'--board-h':height} as CSSProperties}>{children}</section>;
}
function Stroke({x,y,w,h,kind='underline',color='#1548ff'}:{x:number;y:number;w:number;h:number;kind?:'underline'|'swash'|'arrow'|'ticks';color?:string}) {
  const path = {underline:'M2 28 Q49 6 98 10 M24 24 L81 17',swash:'M3 30 Q38 6 72 8 T59 25 Q36 40 98 9',arrow:'M3 10 C32 -4 58 41 32 29 S65 9 98 18 M88 8 L98 18 89 28',ticks:'M8 30L18 6 M42 34L58 14 M71 41L94 27'}[kind];
  return <Place x={x} y={y} w={w} h={h} className="vcl-art"><svg viewBox="0 0 100 42" preserveAspectRatio="none" aria-hidden="true"><path d={path} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg></Place>;
}
function Shape({x,y,w,h,view,path,fill}:{x:number;y:number;w:number;h:number;view:string;path:string;fill:string}) {
  return <Place x={x} y={y} w={w} h={h} className="vcl-art vcl-shape"><svg viewBox={view} preserveAspectRatio="none" aria-hidden="true"><path d={path} fill={fill}/></svg></Place>;
}
function Laurel({reverse=false}:{reverse?:boolean}){return <svg viewBox="0 0 32 74" aria-hidden="true" style={{transform:reverse?'scaleX(-1)':undefined}}><path d="M28 69Q1 44 13 4" fill="none" stroke="currentColor" strokeWidth="2.4"/>{[[9,9,30],[6,21,-35],[12,28,20],[7,38,-40],[17,46,20],[14,53,-50],[24,59,30]].map(([x,y,r])=><ellipse key={y} cx={x} cy={y} rx="2.7" ry="6" transform={`rotate(${r} ${x} ${y})`} fill="currentColor"/>)}</svg>;}
function FlaskIcon({x,y,w,h,color}:{x:number;y:number;w:number;h:number;color:string}) {
  return <Place x={x} y={y} w={w} h={h} className="vcl-art vcl-flask-icon"><svg viewBox="0 0 100 130" aria-hidden="true"><path d="M38 7Q38 4 42 4H61Q65 4 65 7L65 13 60 15 60 47 83 98Q91 116 74 119H24Q8 115 17 99L41 47V15L38 13Z" fill="#fff" stroke="#0b0b0b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/><path d="M26 86Q40 78 51 88T70 86L79 105Q83 113 73 113H25Q18 112 23 103Z" fill={color}/></svg></Place>;
}
// Generated lettering is decorative; the equivalent real heading remains in the DOM.
function TitleArt({src,children}:{src:string;children:ReactNode}) {
  const [failed,setFailed]=useState(false);
  return <><h2 className={failed?'vcl-type-fallback':'vcl-type-text'}>{children}</h2>{!failed&&<img className="vcl-type-image" src={src} alt="" decoding="async" onError={()=>setFailed(true)}/>}</>;
}
function NoteArt({src,children}:{src:string;children:ReactNode}) {
  const [failed,setFailed]=useState(false);
  return <><span className={failed?'vcl-type-fallback':'vcl-type-text'}>{children}</span>{!failed&&<img className="vcl-type-image" src={src} alt="" decoding="async" onError={()=>setFailed(true)}/>}</>;
}
function jump(id:string) {
  const target=document.getElementById(id);
  target?.focus({preventScroll:true});
  target?.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function Overlay({title,children,onClose}:{title:string;children:ReactNode;onClose:()=>void}) {
  const ref=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const element=ref.current;
    const previous=document.activeElement instanceof HTMLElement?document.activeElement:null;
    element?.showModal();
    return ()=>{element?.close();previous?.focus({preventScroll:true});};
  },[]);
  return <dialog ref={ref} className="vcl-overlay" aria-labelledby="vcl-overlay-title" onCancel={event=>{event.preventDefault();onClose();}} onClick={event=>{if(event.target===event.currentTarget)onClose();}}>
    <div className="vcl-overlay-inner"><div className="vcl-overlay-head"><h2 id="vcl-overlay-title">{title}</h2><button type="button" onClick={onClose} aria-label="閉じる"><X aria-hidden="true"/></button></div>{children}</div>
  </dialog>;
}
function DetailImage({image}:{image:ProjectImage}) {
  return <figure className="vcl-detail-image"><a href={image.src} target="_blank" rel="noreferrer"><img src={image.src} alt={image.alt} loading="lazy"/></a><figcaption>{image.caption??image.alt}</figcaption></figure>;
}
function VideoTile({poster,title,duration,onClick}:{poster:string;title:string;duration:string;onClick:()=>void}) {
  return <button type="button" className="vcl-video-tile" onClick={onClick} aria-label={title+'を再生'}><img src={poster} alt="" loading="lazy"/><span className="vcl-video-title">{title}</span><span className="vcl-play"><Play fill="currentColor" aria-hidden="true"/></span><span className="vcl-duration">{duration}</span></button>;
}
function OperationDemo({openVideo}:{openVideo:()=>void}) {
  const [tilt,setTilt]=useState(0);
  const [poured,setPoured]=useState(false);
  const [mix,setMix]=useState(0);
  const finished=mix===100;
  const status=finished?'操作完了。反応の演出と解説へ進みます。':poured?'注入完了。次は混ぜる操作です。':'試験管を傾けてみてください。';
  const reset=()=>{setTilt(0);setPoured(false);setMix(0);};
  return <>
    <Place x={302} y={20} w={453} h={163} className="vcl-stage-pos"><div className="vcl-demo-stage">
      <aside aria-label="実験の手順"><b>VCL</b><small>操作ガイド</small>{['傾ける','注ぐ','振って混ぜる','観察','解説'].map((s,i)=><span key={s} className={(finished?i===3:poured?i===2:i===0)?'vcl-active-step':''}>{s}</span>)}</aside>
      <div className="vcl-demo-viewport"><div className="vcl-demo-hud"><span>簡易操作モデル</span><span>{finished?'COMPLETE':poured?'MIX':'POUR'}</span></div>
        <svg viewBox="0 0 340 224" role="img" aria-label={`試験管の傾き ${tilt}度、混合進行度 ${mix}%`}>
          <defs><linearGradient id="vcl-liquid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#75edda"/><stop offset="1" stopColor="#159c9c"/></linearGradient></defs>
          <path d="M0 200H340 M0 214H340 M20 224L170 105 M100 224L170 105 M240 224L170 105 M320 224L170 105" fill="none" stroke="#304e5e" opacity=".7"/>
          <g transform={`translate(107 24) rotate(${tilt} 16 59)`}><path d="M0 0H32V98Q32 116 16 116Q0 116 0 98Z" fill="#b7e9fb" fillOpacity=".09" stroke="#ccebf5" strokeWidth="2"/>{!poured&&<path d="M4 64H28V98Q28 112 16 112Q4 112 4 98Z" fill="#5db9e7" opacity=".85"/>}<ellipse cx="16" cy="0" rx="17" ry="4.5" fill="#183746" stroke="#ccebf5" strokeWidth="1.5"/></g>
          {poured&&tilt>=75&&mix===0&&<path d="M184 83Q206 91 211 112" fill="none" stroke="#72d7e8" strokeWidth="3" strokeDasharray="4 7"/>}
          <g transform="translate(169 111)"><path d="M28 0H56V32L82 79Q90 94 73 94H11Q-6 94 2 79L28 32Z" fill="#b7e9fb" fillOpacity=".09" stroke="#ccebf5" strokeWidth="2"/><path d={poured?'M17 53H67L79 80Q85 90 72 90H12Q0 90 5 80Z':'M10 75H74L79 80Q85 90 72 90H12Q0 90 5 80Z'} fill={finished?'url(#vcl-liquid)':'#4988b1'} opacity=".85"/><ellipse cx="42" cy="0" rx="15" ry="4" fill="#183746" stroke="#ccebf5" strokeWidth="1.5"/>{Array.from({length:Math.floor(mix/12.5)},(_,i)=><circle key={i} cx={19+(i*19)%48} cy={81-(i*13)%31} r={2+i%3} fill="none" stroke="#d9fff7" strokeWidth="1.5"/>)}</g>
        </svg><div className="vcl-demo-hud"><span>ANGLE {tilt}°</span><span role="progressbar" aria-label="混合進行度" aria-valuenow={mix} aria-valuemin={0} aria-valuemax={100}>MIX {mix}%</span></div>
      </div>
    </div></Place>
    <Place x={307} y={190} w={366} h={48} className="vcl-slider-pos"><div className="vcl-slider-line"><label htmlFor="vcl-tilt">試験管の傾き</label><input id="vcl-tilt" type="range" min={0} max={110} step={1} value={tilt} style={{'--range-pct':`${tilt/110*100}%`} as CSSProperties} onChange={event=>{const n=Number(event.target.value);setTilt(n);if(n>=75)setPoured(true);}}/><output htmlFor="vcl-tilt">{tilt}°</output></div><div className="vcl-range-ticks"><span>0°</span><span>75°（注ぐ）</span><span>110°</span></div></Place>
    <Place x={703} y={192} w={150} h={39} className="vcl-mix-pos"><button className="vcl-pill" type="button" disabled={!poured||finished} onClick={()=>setMix(n=>Math.min(100,n+20))}><FlaskConical aria-hidden="true"/>振って混ぜる</button></Place>
    <Place x={873} y={194} w={103} h={35} className="vcl-reset-pos"><button className="vcl-pill vcl-white-pill" type="button" onClick={reset}><RotateCcw aria-hidden="true"/>リセット</button></Place>
    <Place x={776} y={55} w={212} h={109} className="vcl-input-video"><VideoTile poster={inputPoster} title="Joy-Con実機検証" duration="0:14" onClick={openVideo}/></Place>
    <Place x={303} y={237} w={440} h={13} fs={8.7} className="vcl-demo-caption"><span aria-live="polite">{status}</span><span>操作の簡易モデル（実際の反応計算ではありません）</span></Place>
  </>;
}

type ModalData={title:string;content:ReactNode};
const flowItems=[['Joy-Con','加速度・ジャイロ・ボタン',Gamepad2],['node-hid / Node.js','入力解析・補正',Hexagon],['Socket.IO','リアルタイム通信',Zap],['Three.js','3D表現・反応演出',Box]] as const;
export function VclStory({project,awards,presentation}:{project:Project;awards:AwardItem[];presentation:ReactNode}) {
  const [modal,setModal]=useState<ModalData|null>(null);
  const [selected,setSelected]=useState(0);
  const gallery=project.gallery??[];
  const trials=project.detail.sections.find(s=>s.eyebrow==='判断')?.media??[];
  const devices=project.detail.sections.find(s=>s.eyebrow==='試作・検証')?.media??[];
  const exhibition=project.detail.sections.find(s=>s.eyebrow==='展示準備')?.media??[];
  const features:{name:string;image:ProjectImage|undefined;description:string;extra?:ProjectImage}[]=[
    {name:'実験の選択',image:gallery[2],description:'定義済みの実験から選び、操作条件を満たして観察・結果と解説へ進む。',extra:{src:resultImage,alt:'実際のVCLの結果・解説画面'}},
    {name:'フリーモード',image:{src:periodic,alt:'実際のVCLの周期表画面'},description:'物質を自由に選び、反応を探る。反応候補の科学的精度は検証課題。'},
    {name:'トロフィー',image:gallery[4],description:'実験の達成状況を記録。学校アカウントの記録と、ゲストの端末内保存に対応。'},
    {name:'学習記録',image:{src:progress,alt:'公開用の学習進捗画面'},description:'学校アカウントで生徒の進捗をSupabaseに記録し、先生側で確認できる構成。'},
    {name:'接続ガイド',image:gallery[5],description:'Joy-Conのペアリング・接続確認から実験開始までを案内する。'},
  ];
  const methods=[
    {name:'MediaPipe',note:'手認識・検討図',description:'手指ランドマークから握り方や角度を得る構想。照明・背景への依存が課題。',images:trials.slice(0,3),x:49,y:18,w:155,h:91,r:-8},
    {name:'AprilTag',note:'3Dプリント試作',description:'マーカーで姿勢を推定。曲面・回転・遮蔽への対応と実物の試作を検討。',images:[trials[6],trials[7],...trials.slice(3,6),...devices.slice(1)].filter(Boolean),x:267,y:32,w:151,h:90,r:-7},
    {name:'RGBマーカー',note:'色認識・検討図',description:'色マーカーで器具の位置・姿勢を推定する案。検討イメージであり実測結果ではない。',images:trials.slice(1,2),x:466,y:33,w:160,h:88,r:5},
    {name:'マイコン・ジャイロ',note:'実物試作',description:'専用器具型の入力方式を検討。部品準備とセンサー値の安定化に課題。',images:trials.slice(8,9),x:153,y:126,w:172,h:96,r:2},
    {name:'Joy-Con',note:'採用・実物試作',description:'既製センサーを活用し、操作感・開発負担・展示時の扱いやすさを比較。入力を既製品に任せて、実験体験の開発を優先した。Bluetoothの接続課題は残る。',images:devices.slice(0,1),x:592,y:104,w:190,h:128,r:-5},
  ];
  function showMethod(i:number) {const m=methods[i];setModal({title:m.name,content:<><p>{m.note}。{m.description}</p><div className="vcl-detail-grid">{m.images.map(im=><DetailImage key={im.src} image={im}/>)}</div><p>比較は定性的な検討で、性能順位・試作順を示すものではありません。</p></>});}
  function showFeature(i:number) {const f=features[i];setSelected(i);setModal({title:f.name,content:<><p>{f.description}</p>{f.image&&<DetailImage image={f.image}/>} {f.extra&&<DetailImage image={f.extra}/>}</>});}
  function showSystem(){setModal({title:'入力から反応まで、VCLのしくみ。',content:<><p>Joy-ConのHID入力をNode.jsで解析し、Socket.IOのgyro-dataイベントでブラウザへ送信。Three.js上の器具の姿勢と実験進行へ反映します。</p><h3>キャリブレーションと入力補正</h3><p>静止時の200サンプルからオフセットを算出し、デッドゾーン、加速度・ジャイロの相補フィルタを用いて姿勢を推定します。</p><h3>quests.jsによるデータ駆動</h3><p>実験名、初期状態、必要な操作、反応条件、演出、結果の解説を共通のクエスト定義へ集約。バックエンドはController / Service / Repositoryに責務を分ける設計です。一部の保存処理は未実装です。</p><p>反応は定義済み条件・演出による表現であり、分子レベルの化学シミュレーションではありません。チームの経験を生かせるWeb技術を選択しました。</p><ul className="vcl-tech-list">{['JavaScript','Three.js','Vite','Node.js','Express','node-hid','Socket.IO','Supabase','LocalStorage','Vitest','Playwright'].map(t=><li key={t}>{t}</li>)}</ul></>});}
  function showOutcome(){setModal({title:'成果・展示制作物',content:<><p>初期プロトタイプの銅賞とHAL EVENT WEEK金賞。150名弱の方から投票・評価を受けました。</p>{awards.map(a=><p key={a.date+a.prize}><strong>{a.prize}</strong> {a.contest} / {a.date}</p>)}<p>立体文字、NFCタグと投票案内、名刺を用意。名刺を見て展示まで来てくれた人がいたことを確認しました。</p><div className="vcl-detail-grid">{exhibition.map(im=><DetailImage key={im.src} image={im}/>)}</div><h3>本人の担当</h3><p>{project.role}。4人チームのリーダーとして企画・仕様・役割分担、入力方式の比較、実験進行の設計、画面とJoy-Con連携に関わりました。各機能を一人で実装したものではありません。</p></>});}
  const showInput=()=>setModal({title:'Joy-Con実機検証（約14秒）',content:<><video className="vcl-dialog-video" controls autoPlay playsInline preload="metadata" poster={inputPoster} src={joyconDemo}/><p>実機入力と画面上の試験管の動きの連携を検証した映像です。</p></>});
  const showPresentation=()=>setModal({title:'VCL / アプリ紹介動画',content:<>{presentation}<a className="vcl-external-video" href="https://www.youtube.com/watch?v=tIwCEH7rwcs" target="_blank" rel="noreferrer">YouTubeで見る <ArrowUpRight aria-hidden="true"/></a></>});
  const visibleFeatures=Array.from({length:4},(_,i)=>(selected+i)%features.length);
  return <article className="case-page case-vcl vcl-story vcl-approved">
    <div className="vcl-layout">
      <div className="vcl-back-row"><a href="#works"><ArrowLeft aria-hidden="true"/>作品一覧へ戻る</a></div>
      <Board name="hero" height={312}>
        <Shape x={433} y={-18} w={100} h={60} view="0 0 100 60" path="M0 0H100L79 60H0Z" fill="#527ff5"/>
        <Place x={25} y={5} w={331} h={135} fs={149} className="vcl-logo"><h1>VCL</h1></Place>
        <Place x={54} y={130} w={160} h={70} fs={14} className="vcl-expansion">VIRTUAL<br/>CHEMISTRY<br/>LAB</Place>
        <Place x={245} y={-18} w={590} h={330} className="vcl-hero-photo"><img src={hero} alt="VCLの実画面を合成した使用イメージ。ノートPCとJoy-Con。" fetchPriority="high"/></Place>
        <Stroke x={199} y={119} w={139} h={48} kind="swash"/>
        <FlaskIcon x={874} y={6} w={83} h={111} color="#1645ff"/><Stroke x={948} y={2} w={39} h={45} kind="ticks"/>
        <Shape x={596} y={104} w={428} h={209} view="0 0 428 209" path="M43 110L428 0V167L359 209L334 163L0 209Z" fill="#ffe333"/>
        <Place x={642} y={114} w={376} h={181} fs={46} className="vcl-headline vcl-hero-first vcl-type-title"><TitleArt src={typeHero}>実験を、<br/>手で理解する。</TitleArt></Place>
        <Place x={28} y={202} w={105} h={44} fs={11} className="vcl-hero-facts"><Users aria-hidden="true"/><strong>4人チーム<br/>（リーダー）</strong></Place>
        <Place x={146} y={197} w={118} h={44} fs={11} className="vcl-hero-award"><Trophy aria-hidden="true"/><div><b>HAL EVENT WEEK</b><br/><strong>金賞</strong></div></Place>
        <Place x={35} y={250} w={205} h={39} className="vcl-hero-cta"><button type="button" className="vcl-pill" onClick={()=>jump('vcl-experience')}><Play fill="currentColor" aria-hidden="true"/>操作を体験する <ArrowUpRight aria-hidden="true"/></button></Place>
      </Board>
      <Board name="background" id="vcl-background" height={103}>
        <Place x={329} y={0} w={375} h={101} fs={33} className="vcl-headline vcl-background-title vcl-type-title"><TitleArt src={typeBackground}>覚えても、<br/>現象を想像できなかった。</TitleArt></Place>
        <Place x={80} y={20} w={191} h={66} fs={11.5} className="vcl-background-left"><p>化学は、暗記で点数を取れても、実際に何が起きているのかをイメージしづらい。</p></Place>
        <Place x={286} y={18} w={22} h={57} className="vcl-art"><svg viewBox="0 0 22 57" aria-hidden="true"><path d="M19 2L1 54" stroke="#1d4bf7" strokeWidth="1.5"/></svg></Place>
        <Place x={718} y={18} w={20} h={59} className="vcl-art"><svg viewBox="0 0 20 59" aria-hidden="true"><path d="M18 1L1 58" stroke="#1d4bf7" strokeWidth="1.5"/></svg></Place>
        <Place x={752} y={8} w={249} h={76} fs={11.5} className="vcl-background-right"><p>そこで、実験の体験をデジタルで再現し、実際の実験を「置き換える」のではなく、時間や安全の制約を補いながら、理解を深める教材としてVCLを制作した。</p></Place>
      </Board>
      <Board name="experience" id="vcl-experience" height={252}>
        <Shape x={0} y={-13} w={1024} h={279} view="0 0 1024 271" path="M0 10Q108 -9 220 9T480 18T714 10T1024 3V264Q948 251 860 262T611 263T334 260T112 252T0 264Z" fill="#073bf3"/>
        <Place x={27} y={4} w={118} h={53} className="vcl-art"><svg viewBox="0 0 118 53" aria-hidden="true"><g transform="translate(8 38) rotate(-22)"><path d="M0 0H95V15H0Q-7 7 0 0Z" fill="none" stroke="white" strokeWidth="2.5"/><ellipse cx="95" cy="7.5" rx="4.5" ry="8" fill="#073bf3" stroke="white" strokeWidth="2.5"/></g><path d="M111 36Q103 48 110 49Q118 48 111 36Z" fill="none" stroke="white" strokeWidth="2"/></svg></Place>
        <Place x={42} y={51} w={251} h={112} fs={30} className="vcl-headline vcl-experience-title vcl-type-title"><TitleArt src={typeExperience}>ブラウザで<br/>実験を体験する。</TitleArt></Place>
        <Place x={54} y={173} w={238} h={49} fs={12} className="vcl-experience-copy"><p>VCLの基本操作「傾ける・注ぐ・振る」をこのページで実際に体験できます。</p></Place>
        <OperationDemo openVideo={showInput}/><Stroke x={946} y={9} w={51} h={42} color="#ffe333" kind="ticks"/>
      </Board>
      <Board name="prototypes" id="vcl-prototypes" height={238}>
        <Place x={696} y={9} w={310} h={105} fs={30} className="vcl-headline vcl-prototypes-title vcl-type-title"><TitleArt src={typePrototypes}>最適な操作を探した、<br/>試作の記録。</TitleArt></Place>
        {methods.map((m,i)=><Place key={m.name} x={m.x} y={m.y} w={m.w} h={m.h} className={'vcl-proto-card '+(i===4?'vcl-proto-selected':'')} style={{'--rotation':`${m.r}deg`} as CSSProperties}><button type="button" onClick={()=>showMethod(i)} aria-label={`${m.name}の試作記録を読む`}><img src={m.images[0]?.src} alt={m.images[0]?.alt??m.name} loading="lazy"/>{i!==4&&<span><b>{m.name}</b><br/>（{m.note}）</span>}</button></Place>)}
        <Place x={210} y={4} w={94} h={87} fs={11} className="vcl-hand-note vcl-type-note"><NoteArt src={noteHand}>手の動きで<br/>操作できる？</NoteArt></Place><Place x={387} y={10} w={85} h={75} fs={11} className="vcl-hand-note vcl-type-note"><NoteArt src={notePose}>位置や姿勢を<br/>とらえる？</NoteArt></Place><Place x={32} y={159} w={122} h={68} fs={11} className="vcl-hand-note vcl-type-note"><NoteArt src={noteMotion}>実験器具の<br/>動きを再現できる？</NoteArt></Place><Stroke x={332} y={171} w={244} h={43} kind="arrow"/><Stroke x={636} y={35} w={36} h={38} color="#ffe333" kind="ticks"/>
        <Place x={805} y={115} w={198} h={55} fs={19} className="vcl-proto-decision"><strong>最終的に、<br/><mark>Joy-Con</mark> を採用。</strong></Place><Place x={805} y={177} w={194} h={56} fs={11.5} className="vcl-proto-description"><p>既製のセンサーを活用し、操作感と開発の負担を比較。実験体験の開発を優先した。</p></Place>
      </Board>
      <Board name="system" id="vcl-system" height={139}>
        <Place x={20} y={13} w={239} h={103} fs={26} className="vcl-headline vcl-system-title vcl-type-title"><TitleArt src={typeSystem}>入力から反応まで、<br/>VCLのしくみ。</TitleArt></Place>
        {flowItems.map(([name,description,Icon],i)=><Place key={name} x={[279,469,655,838][i]} y={8} w={146} h={65} className="vcl-flow-node"><button type="button" onClick={showSystem}><Icon aria-hidden="true"/><b>{name}</b><small>（{description}）</small></button></Place>)}
        {[436,622,805].map(x=><Place key={x} x={x} y={28} w={28} h={30} className="vcl-art vcl-flow-arrow"><ArrowRight aria-hidden="true"/></Place>)}
        <Place x={283} y={83} w={345} h={53} fs={10.7} className="vcl-system-note"><button type="button" onClick={showSystem}><Check aria-hidden="true"/><span><b>キャリブレーションと入力補正</b><br/>200サンプルのオフセット、デッドゾーンで揺れを抑え、相補フィルタで加速度とジャイロを統合する。</span></button></Place>
        <Place x={661} y={83} w={338} h={53} fs={10.7} className="vcl-system-note"><button type="button" onClick={showSystem}><Check aria-hidden="true"/><span><b>quests.js によるデータ駆動</b><br/>実験の条件・演出・解説を共通定義に集約。実験を追加・編集しやすい構成にした。</span></button></Place>
      </Board>
      <Board name="learning" id="vcl-product" height={137}>
        <Shape x={0} y={18} w={779} h={101} view="0 0 779 101" path="M0 47C58 -15 132 15 207 25S340 45 450 21S637 48 732 54Q805 55 766 84T582 91T331 88T112 97T0 89Z" fill="#82d9de"/>
        <Place x={797} y={0} w={220} h={91} fs={29} className="vcl-headline vcl-learning-title vcl-type-title"><TitleArt src={typeLearning}>学びを支える、<br/>5つの機能。</TitleArt></Place>
        <Place x={803} y={91} w={211} h={46} fs={11.5} className="vcl-learning-copy"><p>実験の体験から記録・振り返りまで、授業でも使える一連の学習機能を備えた。</p></Place>
        {visibleFeatures.map((idx,i)=>{const f=features[idx];return <Place key={i} x={[64,252,439,607][i]} y={[7,13,13,11][i]} w={[179,175,157,139][i]} h={[94,83,83,82][i]} className="vcl-gallery-card" style={{'--rotation':`${[4,-3,-3,-5][i]}deg`} as CSSProperties}><button type="button" onClick={()=>showFeature(idx)} aria-label={f.name+'の画面を拡大する'}>{f.image&&<img src={f.image.src} alt={f.image.alt} loading="lazy"/>}</button></Place>;})}
        <Place x={213} y={109} w={520} h={24} fs={10} className="vcl-gallery-nav"><div aria-label="学習機能を切り替える"><button type="button" className="vcl-round-nav" aria-label="前の学習機能" onClick={()=>setSelected(i=>(i+features.length-1)%features.length)}><ArrowLeft aria-hidden="true"/></button>{features.map((f,i)=><button key={f.name} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)}>{f.name}</button>)}<button type="button" className="vcl-round-nav" aria-label="次の学習機能" onClick={()=>setSelected(i=>(i+1)%features.length)}><ArrowRight aria-hidden="true"/></button></div></Place>
      </Board>
      <Board name="outcome" id="vcl-outcome" height={119}>
        <Shape x={0} y={-5} w={788} h={125} view="0 0 788 125" path="M0 12Q83 -9 187 11T397 15T788 11V118Q679 110 563 118T302 117T0 113Z" fill="#ffe333"/>
        <Place x={29} y={18} w={170} h={88} className="vcl-gold"><button type="button" onClick={showOutcome}><small>HAL EVENT WEEK</small><div><Laurel/><strong>金賞</strong><Laurel reverse/></div></button></Place>
        <Place x={222} y={38} w={69} h={62} fs={10} className="vcl-stat"><button type="button" onClick={showOutcome}>プロトタイプ<br/><strong>銅賞</strong></button></Place>
        <Place x={309} y={34} w={100} h={65} fs={10} className="vcl-stat"><button type="button" onClick={showOutcome}><strong>150名弱</strong><br/>投票・評価</button></Place>
        <Place x={429} y={34} w={55} h={65} fs={10} className="vcl-stat"><button type="button" onClick={showOutcome}><strong>4人</strong><br/>チーム</button></Place>
        {[exhibition[0],exhibition[2]].map((im,i)=>im&&<Place key={im.src} x={i?660:488} y={i?22:30} w={i?123:164} h={i?99:87} className="vcl-award-photo" style={{'--rotation':i?'-7deg':'-3deg'} as CSSProperties}><button type="button" onClick={showOutcome} aria-label={im.alt+'を拡大する'}><img src={im.src} alt={im.alt} loading="lazy"/></button></Place>)}
        <Place x={804} y={14} w={212} h={102} fs={11} className="vcl-role"><button type="button" onClick={showOutcome}><b>担当したこと（チームリーダーとして）</b>{['企画・仕様整理、技術選定','入力方式の検証と設計','システム実装（quests.jsなど）','チームの進行管理、展示準備'].map(t=><span key={t}><Check aria-hidden="true"/>{t}</span>)}</button></Place>
      </Board>
      <Board name="limits" height={60}>
        <Place x={43} y={1} w={181} h={53} fs={17} className="vcl-limit-title vcl-type-title"><TitleArt src={typeLimits}>残された課題</TitleArt></Place>
        {['複数PCの展示環境でBluetoothが不安定になるケース','フリーモードの反応評価の科学的な精度検証','ゲスト利用と学校アカウントの学習記録の連続性','学習効果そのものの実証'].map((t,i)=><Place key={t} x={[257,454,648,855][i]} y={13} w={[171,170,179,153][i]} h={37} fs={10.5} className="vcl-limit"><span aria-hidden="true">□</span><p>{t}</p></Place>)}
      </Board>
      <Board name="links" height={91}>
        <Stroke x={97} y={15} w={42} h={58} kind="ticks"/>
        <Place x={144} y={9} w={360} h={76} className="vcl-presentation-tile"><VideoTile poster={videoPoster} title="VCL / アプリ紹介動画" duration="0:40" onClick={showPresentation}/></Place>
        <Place x={551} y={18} w={2} h={55} className="vcl-art"><svg viewBox="0 0 2 55" aria-hidden="true"><path d="M1 0V55" stroke="#333"/></svg></Place>
        <Place x={611} y={18} w={245} h={57} fs={12} className="vcl-record"><a href="https://github.com/indo40722/vcl-case-study" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8A11.2 11.2 0 0 0 8.5 22.6c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.7.08-.7 1.13.08 1.73 1.16 1.73 1.16 1.01 1.72 2.65 1.22 3.3.94.1-.73.4-1.22.72-1.5-2.5-.29-5.13-1.26-5.13-5.57 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.44.11-3 0 0 .95-.3 3.08 1.15a10.6 10.6 0 0 1 5.6 0c2.13-1.45 3.08-1.15 3.08-1.15.61 1.56.23 2.71.12 3 .72.79 1.15 1.8 1.15 3.03 0 4.32-2.63 5.28-5.14 5.56.4.35.77 1.04.77 2.09v3.1c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z"/></svg><div><b>制作記録（GitHub）</b><br/><strong>vcl-case-study <ArrowUpRight aria-hidden="true"/></strong><br/>要件定義・設計・実装・検証の詳細を公開。</div></a></Place>
        <FlaskIcon x={885} y={8} w={63} h={79} color="#ffe333"/>
      </Board>
      <footer className="vcl-footer"><a href="#works"><strong>ほかの作品を見る。</strong><span className="vcl-footer-line"/><span className="vcl-footer-arrow"><ArrowRight aria-hidden="true"/></span></a></footer>
    </div>
    {modal&&<Overlay title={modal.title} onClose={()=>setModal(null)}>{modal.content}</Overlay>}
  </article>;
}
