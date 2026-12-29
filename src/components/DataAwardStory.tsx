import { ArrowLeft, ArrowUpRight, ExternalLink, CalendarDays, Users, Flag, CheckCircle2, Database, Presentation, FileText } from 'lucide-react';
import type { Project } from '../content/portfolio';
import city from '../assets/data-award-city-concept.png';
import './DataAwardStory.css';

const titles=['資料を読み解く','論点を整理する','防災・定住施策を提案する','発表と評価'];

function OverviewArt(){
  return <svg viewBox="0 0 590 290" role="img" aria-label="地図と分析資料を重ねた概念イラスト。実際の地図・統計ではありません。">
    <defs><linearGradient id="da-paper" x2="0" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#e4edf8"/></linearGradient><filter id="da-paper-shadow" x="-30%" y="-30%" width="170%" height="180%"><feDropShadow dx="4" dy="8" stdDeviation="6" floodColor="#283751" floodOpacity=".23"/></filter></defs>
    <g transform="translate(276 18) rotate(5)" filter="url(#da-paper-shadow)">
      <rect width="280" height="228" rx="5" fill="url(#da-paper)" stroke="#9ab2db"/><rect width="280" height="13" rx="4" fill="#4d96fa"/><rect x="16" y="21" width="246" height="6" fill="#d3e3f7"/>
      <g fill="#2779ed"><rect x="112" y="51" width="126" height="11" rx="3"/><rect x="112" y="78" width="101" height="11" rx="3"/><rect x="112" y="105" width="144" height="11" rx="3"/></g>
      <g stroke="#a8bedf" strokeWidth="5"><path d="M20 56h68M20 83h68M20 110h68M22 150h106M22 169h90M22 188h75"/></g>
      <circle cx="209" cy="172" r="39" fill="none" stroke="#dce9fa" strokeWidth="19"/><path d="M209 133a39 39 0 0 1 39 39" fill="none" stroke="#ffda37" strokeWidth="19"/><path d="M248 172a39 39 0 0 1-39 39" fill="none" stroke="#2779ed" strokeWidth="19"/><circle cx="209" cy="172" r="13" fill="#8ab4ed"/>
    </g>
    <g transform="translate(79 20) skewX(-13) rotate(4)" filter="url(#da-paper-shadow)">
      <rect width="312" height="241" rx="5" fill="url(#da-paper)" stroke="#a6b7d3"/>
      <rect x="10" y="10" width="292" height="208" fill="#dce5f1" stroke="#c5d3e8"/>
      <g fill="none" stroke="#fff" strokeWidth="2"><path d="M10 52L91 33 142 58 190 17 223 57 302 45M10 97L62 119 94 75 157 98 204 69 302 103M10 150L80 162 144 135 218 172 302 140M10 195L98 188 158 217M46 10L54 67 25 119 49 175 25 218M117 10L100 60 130 121 103 166 117 218M202 10L175 88 188 133 168 181M271 10L249 88 278 143 253 218"/></g>
      <g stroke="#fff" strokeWidth="2" strokeLinejoin="round">
        <path d="M44 89l34-19 28 16-9 31-31 13-23-15z" fill="#ffe09b"/><path d="M78 70l20-26 41 15-3 24-30 3z" fill="#ffbe57"/><path d="M106 86l30-3 22 21-19 28-42-15z" fill="#ff9c38"/><path d="M136 59l40-11 29 25-15 30-32 1-22-21z" fill="#ff8435"/><path d="M176 48l28-19 27 17-4 36-22-9z" fill="#ffb34d"/><path d="M190 103l15-30 22 9 21 31-30 21-29-3z" fill="#f36027"/><path d="M227 82l4-36 31 13 15 28-29 26z" fill="#ffb94b"/><path d="M66 130l31-13 42 15-13 26-37 11-33-17z" fill="#ffc469"/><path d="M139 132l19-28 32-1-1 28-22 30-41-3z" fill="#ef5b2c"/><path d="M126 158l41 3-14 32-39 8-25-32z" fill="#ffad44"/><path d="M167 161l22-30 29 3 1 34-30 23-36 2z" fill="#ff9340"/><path d="M218 134l30-21 30 10-8 32-51 13z" fill="#ffd077"/>
      </g>
      <rect x="190" y="179" width="106" height="36" rx="3" fill="#fff" opacity=".94"/><path d="M202 190h81M202 201h60" stroke="#8ba2c8" strokeWidth="4"/>
    </g>
  </svg>
}

function ProcessArt({index}:{index:number}){
  if(index===0)return <svg viewBox="0 0 240 136" aria-hidden="true"><rect x="23" y="11" width="194" height="113" rx="5" fill="#fff" stroke="#cadbf0"/><rect x="37" y="23" width="166" height="16" rx="2" fill="#d4e6fc"/><g stroke="#d6e1ed" strokeWidth="1"><path d="M37 53h166M37 69h166M37 85h166M37 101h166M78 39v73M119 39v73M160 39v73"/></g><g fill="#3284eb"><rect x="44" y="44" width="25" height="6" rx="2"/><rect x="86" y="60" width="25" height="6" rx="2"/><rect x="127" y="76" width="25" height="6" rx="2"/><rect x="168" y="92" width="25" height="6" rx="2"/></g><circle cx="187" cy="99" r="24" fill="#e4f0ff" fillOpacity=".75" stroke="#0644c9" strokeWidth="5"/><path d="M204 116l15 14" stroke="#0644c9" strokeWidth="6" strokeLinecap="round"/></svg>;
  if(index===1)return <svg viewBox="0 0 240 136" aria-hidden="true"><path d="M48 38C80 1 156 1 190 35M189 35l-2-15m2 15-16-1M195 103c-35 33-117 34-151 1M44 104l1 16m-1-16 16 2" fill="none" stroke="#2375e8" strokeWidth="2.5"/><g transform="rotate(-4 63 67)"><rect x="13" y="37" width="100" height="66" rx="5" fill="#b5a65d" opacity=".16" transform="translate(2 5)"/><rect x="13" y="33" width="100" height="66" rx="5" fill="#ffdf36"/><text x="63" y="72" fontSize="23" fontWeight="900" fill="#182033" textAnchor="middle">防災</text></g><g transform="rotate(3 175 67)"><rect x="126" y="37" width="100" height="66" rx="5" fill="#b5a65d" opacity=".16" transform="translate(2 5)"/><rect x="126" y="33" width="100" height="66" rx="5" fill="#fff06a"/><text x="176" y="72" fontSize="23" fontWeight="900" fill="#182033" textAnchor="middle">定住</text></g></svg>;
  if(index===2)return <svg viewBox="0 0 240 136" aria-hidden="true"><rect x="24" y="10" width="192" height="29" rx="7" fill="#1046c9"/><text x="120" y="29" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">防災コミュニティの形成</text><g stroke="#1046c9" strokeWidth="3.5" fill="none" strokeLinejoin="round" strokeLinecap="round"><circle cx="65" cy="68" r="10"/><circle cx="40" cy="81" r="8"/><circle cx="89" cy="81" r="8"/><path d="M48 118v-22a17 17 0 0 1 34 0v22zM25 118V105a14 14 0 0 1 20-12m40 0a14 14 0 0 1 20 12v13M117 87l17 17m0-17-17 17M152 88l31-29 32 29M159 84v34h48V84M176 118V98h15v20"/></g></svg>;
  return <svg viewBox="0 0 240 136" aria-hidden="true"><rect x="75" y="13" width="151" height="76" fill="#fff" stroke="#1246b7" strokeWidth="3"/><path d="M70 13h160" stroke="#1246b7" strokeWidth="5"/><g stroke="#b4cbed" strokeWidth="5"><path d="M88 29h70M88 42h55M88 55h60"/></g><g fill="#3385f2"><rect x="166" y="32" width="10" height="38" rx="2"/><rect x="182" y="32" width="10" height="38" rx="2"/><rect x="198" y="32" width="10" height="38" rx="2"/></g><g fill="#1045a9"><circle cx="47" cy="48" r="10"/><path d="M32 94V68a15 15 0 0 1 30 0v3l22-10 4 7-27 18v34H49V93h-6v27H32z"/>{[25,86,146,207].map(x=><g key={x}><circle cx={x} cy="112" r="9"/><path d={'M'+(x-18)+' 136v-5a18 18 0 0 1 36 0v5z'}/></g>)}</g></svg>;
}

function Laurel({mirror=false}:{mirror?:boolean}){
 return <svg className={'da-laurel'+(mirror?' da-laurel-right':'')} viewBox="0 0 80 150" aria-hidden="true"><path d="M68 146Q3 94 34 10" fill="none" stroke="currentColor" strokeWidth="2.5"/>{[0,1,2,3,4,5,6].map((n)=><g key={n} transform={'translate('+[34,24,20,21,27,39,52][n]+' '+(18+n*18)+') rotate('+(-20+n*7)+')'}><path d="M0 0Q-23-5-16-24Q3-15 0 0M0 0Q21-9 18-25Q0-15 0 0" fill="currentColor"/></g>)}</svg>
}

export function DataAwardStory({project}:{project:Project}){
 const facts=project.detail.facts;
 const result=facts.find(f=>f.label==='結果')?.value??'';
 const factIcons=[CalendarDays,Users,Flag];
 const toolIcons=[Database,FileText,FileText,Database,Presentation];
 return <article className="da-story">
  <div className="da-shell da-top"><a className="da-back" href="#works"><ArrowLeft aria-hidden="true"/>作品一覧に戻る</a></div>
  <header className="da-hero"><div className="da-shell da-hero-inner">
   <div className="da-hero-copy"><p className="da-kicker">DATA ANALYSIS / PROJECT</p><h1>学生データ分析<span>AWARD 2025</span></h1><p className="da-summary">{project.summary}</p>{project.link&&<a className="da-cta" href={project.link.href} target="_blank" rel="noreferrer">{project.link.label}<ExternalLink aria-hidden="true"/></a>}</div>
   <div className="da-hero-figure"><div className="da-hero-visual"><img src={city} alt="青い立体都市と白い地区を表現した概念図。実際の地図や分析結果ではありません。" fetchPriority="high"/>
    <div className="da-city-label">豊島区の2040年問題<small>TOSHIMA / FUTURE STUDY</small></div>
    <div className="da-city-note"><strong>分析テーマ</strong><span>防災 × 定住</span><small>DATA / ISSUE / PROPOSAL</small></div>
    <p className="da-image-caption">都市の概念図（実地図ではありません）</p>
   </div><div className="da-ribbon"><span>2ND PLACE</span><strong>{result}</strong></div></div>
  </div></header>
  <div className="da-shell"><dl className="da-facts">{facts.filter(f=>f.label!=='結果').map((f,i)=>{const Icon=factIcons[i];return <div key={f.label}>{Icon&&<Icon aria-hidden="true"/>}<div><dt>{f.label}</dt><dd>{f.label==='期間'&&<strong>1泊2日 </strong>}{f.value}</dd></div></div>})}</dl>
   <section className="da-overview" aria-labelledby="da-overview-title"><div className="da-overview-copy"><p className="da-kicker">OVERVIEW</p><h2 id="da-overview-title"><span>豊島区の2040年問題に</span><wbr/><span>向き合う。</span></h2><p>{project.detail.lead}</p>{project.role&&<p className="da-role"><strong>担当</strong> {project.role}</p>}<ul className="da-tags">{['データ分析','地域課題','防災','定住促進'].map(t=><li key={t}># {t}</li>)}</ul></div><figure className="da-overview-art"><OverviewArt/><figcaption>地図・分析資料の概念図（実データではありません）</figcaption></figure></section>
  </div>
  <section className="da-process" aria-labelledby="da-process-title"><div className="da-shell"><div className="da-process-intro"><div><p className="da-kicker">PROCESS</p><h2 id="da-process-title">データから、提案へ。</h2></div><p>限られた時間の中で、資料の理解から論点整理、施策の立案、発表までをチームで進めました。</p></div>
   <ol className="da-steps">{project.detail.sections.map((s,i)=><li className="da-step" key={s.title}><div className="da-step-copy"><h3><span className="da-num" aria-hidden="true">{String(i+1).padStart(2,'0')}</span><span>{titles[i]??s.title}</span></h3><p>{s.body}</p>{s.points&&<ul>{s.points.map(p=><li key={p}>{p}</li>)}</ul>}</div><div className="da-process-art"><ProcessArt index={i}/></div></li>)}</ol>
  </div></section>
  <section className="da-result" aria-labelledby="da-result-title"><div className="da-shell da-result-inner"><div className="da-result-copy"><p className="da-kicker">RESULT</p><div className="da-result-title"><Laurel/><h2 id="da-result-title"><span>2ND PLACE.</span>{result}</h2><Laurel mirror/></div><p>{project.detail.sections[3]?.body}</p></div><div className="da-result-info"><h3>取り組みのポイント</h3><ul>{['根拠を確認しながら課題を選び、論理的に整理','データに基づいて防災・定住の施策を検討','初対面の3人で分析から提案・発表までまとめる'].map(t=><li key={t}><CheckCircle2 aria-hidden="true"/>{t}</li>)}</ul></div></div></section>
  <section className="da-shell da-resources" aria-label="使用技術と関連資料"><div><p className="da-kicker">TOOLS &amp; LINKS</p><h2>使用技術・関連資料</h2></div><div className="da-resource-main"><ul className="da-tools">{project.stack.map((t,i)=>{const Icon=toolIcons[i]??FileText;return <li key={t}><Icon aria-hidden="true"/>{t}</li>})}</ul>{project.link&&<a className="da-link" href={project.link.href} target="_blank" rel="noreferrer"><FileText aria-hidden="true"/>{project.link.label}<ArrowUpRight aria-hidden="true"/></a>}</div></section>
  <footer className="da-footer"><div className="da-shell"><div><p className="da-other">OTHER WORKS.</p><h2>ほかの作品を見る。</h2></div><a className="da-cta" href="#works" aria-label="作品一覧へ"><ArrowUpRight aria-hidden="true"/></a></div></footer>
 </article>
}
