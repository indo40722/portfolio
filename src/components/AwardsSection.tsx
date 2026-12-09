import { awardItems } from '../content/portfolio';
import { ArrowUpRight } from 'lucide-react';

const activities = [
  { event: '技育展2026', result: '決勝出場・SHIFT賞', project: 'Perspective Ads', id: 'perspective-ads' },
  { event: '技育博2026 Vol.2', result: '出展', project: '舞台模型ビルダー', id: 'stage-builder' },
  { event: 'Tornado 2026', result: '最終発表', project: 'omoi', id: 'omoi' },
  { event: 'HAL EVENT WEEK', result: '展示・発表', project: 'VCL', id: 'vcl' },
];

export function AwardsSection(){
  return <section id="awards" className="showcase-awards balanced-awards" aria-labelledby="awards-title">
    <div className="section-shell">
      <div className="showcase-heading award-heading"><div><p className="eyebrow">ACHIEVEMENTS / 受賞・実績</p><h2 id="awards-title">Awards<span>.</span></h2></div><p>学内外のコンテスト、ハッカソン、発表を通して<br/>制作したプロダクトへの評価。</p></div>
      <div className="award-year-groups">
        {['2026','2025','2024'].map(year=><div key={year} className="award-year-group">
          <h3 className="award-year">{year}</h3>
          <ol className="balanced-award-list" aria-label={year+'年の受賞歴'}>{awardItems.filter(a=>a.date.startsWith(year)).map(a=><li className="balanced-award-row" key={a.date+a.contest+a.prize+a.project}>
            <div><p className="award-event">{a.contest}</p><h4>{a.project}</h4></div><div className="award-result"><strong>{a.prize}</strong><time>{a.date}</time></div>
          </li>)}</ol>
        </div>)}
      </div>
      <div className="activity-section"><div className="activity-heading"><p className="eyebrow">EXHIBITION / PRESENTATION</p><h3>発表・出展</h3></div><div className="activity-grid">
        {activities.map(a=><a key={a.id} className="activity-item" href={'#/works/'+a.id}><span>{a.result}</span><strong>{a.event}</strong><p>{a.project}</p><ArrowUpRight aria-hidden="true"/></a>)}
      </div></div>
    </div>
  </section>;
}
