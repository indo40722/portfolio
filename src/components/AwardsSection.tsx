import { awardItems } from '../content/portfolio';
import { ArrowUpRight, Trophy } from 'lucide-react';

export function AwardsSection(){
  const selected = [awardItems[4],awardItems[3],awardItems[5],awardItems[0]];
  return <section id="awards" className="showcase-awards" aria-labelledby="awards-title">
    <div className="section-shell">
      <div className="showcase-heading award-heading"><div><p className="eyebrow">ACHIEVEMENTS / 受賞・実績</p><h2 id="awards-title">Awards<span>.</span></h2></div><p>学内コンテスト、ハッカソン、データ分析。<br/>制作と発表を通じて得た評価。</p></div>
      <div className="award-highlights">{selected.map(a=><article key={a.project} className="award-highlight"><Trophy aria-hidden="true"/><strong>{a.prize}</strong><h3>{a.project}</h3><p>{a.contest}</p><time>{a.date}</time></article>)}</div>
      <div className="all-awards-heading"><h3>受賞歴一覧</h3><span>{awardItems.length}件</span></div>
      <ol className="award-list" aria-label="受賞歴">{awardItems.map(a=><li className="award-row" key={a.date+a.contest+a.prize+a.project}><time>{a.date}</time><div><p>{a.contest}</p><h3>{a.project}</h3></div><strong>{a.prize}</strong></li>)}</ol>
      <div className="exhibition-note"><div><p className="eyebrow">EXHIBITION / PRESENTATION</p><h3>発表・展示</h3></div><a href="#/works/perspective-ads">技育展2026 / Perspective Ads <ArrowUpRight aria-hidden="true"/></a><a href="#/works/vcl">HAL EVENT WEEK / VCL <ArrowUpRight aria-hidden="true"/></a></div>
    </div>
  </section>;
}
