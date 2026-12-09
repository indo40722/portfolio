import { awardItems } from '../content/portfolio';
import { ArrowUpRight } from 'lucide-react';

const activities = [
  { event: '技育展2026', result: '決勝出場・SHIFT賞', project: 'Perspective Ads', id: 'perspective-ads' },
  { event: '技育博2026 Vol.2', result: '出展', project: '舞台模型ビルダー', id: 'stage-builder' },
  { event: 'Tornado 2026', result: '最終発表', project: 'omoi', id: 'omoi' },
  { event: 'HAL EVENT WEEK', result: '展示・発表', project: 'VCL', id: 'vcl' },
];
const links:Record<string,string>={'Perspective Ads':'perspective-ads','omoi':'omoi','Hoppy':'hoppy','VCL / Virtual Chemistry Lab':'vcl','Tea Bridge':'t3-tea-bridge','Tea Bridge / T3':'t3-tea-bridge','豊島区の2040年問題':'data-award'};
export function AwardsSection(){
  return <section id="awards" className="recognition-section" aria-labelledby="awards-title">
    <div className="section-shell">
      <div className="gallery-heading"><div><p className="eyebrow">02 / RECOGNITION</p><h2 id="awards-title">Awards<span>.</span></h2></div><p>受賞・発表実績<br/>学内外での制作活動と、その評価。</p></div>
      <div className="recognition-body">
        <div className="recognition-intro"><strong>{String(awardItems.length).padStart(2,'0')}</strong><p>受賞実績</p><span>2024 — 2026</span><small>チーム賞・個人賞を含む</small></div>
        <div className="recognition-list">
          {awardItems.map(a=><article key={a.date+a.contest+a.prize+a.project} className={'recognition-row'+(a.project==='Perspective Ads'?' recognition-shift':a.project==='omoi'?' recognition-omoi':'')}>
            <time>{a.date}</time><div><p>{a.contest}</p>{links[a.project]?<a href={'#/works/'+links[a.project]}>{a.project} <ArrowUpRight aria-hidden="true"/></a>:<h3>{a.project}</h3>}</div><strong>{a.prize}</strong>
          </article>)}
        </div>
      </div>
      <div className="exhibit-title"><h3>発表・出展</h3><span>EXHIBITIONS</span></div>
      <div className="exhibit-grid">{activities.map(a=><a key={a.id} href={'#/works/'+a.id}><span>{a.result}</span><strong>{a.event}</strong><p>{a.project}</p><ArrowUpRight aria-hidden="true"/></a>)}</div>
    </div>
  </section>;
}
