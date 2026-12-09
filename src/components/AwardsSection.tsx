import { awardItems } from '../content/portfolio';
import { SectionHeading } from './SectionHeading';

export function AwardsSection() {
  return (
    <section id="awards" className="content-section" aria-labelledby="awards-title">
      <SectionHeading headingId="awards-title" eyebrow="受賞" title="受賞歴" />
      <div className="award-feature"><span className="award-feature-number">{String(awardItems.length).padStart(2, '0')}<small>件</small></span><div><strong>挑戦を、積み重ねて。</strong><p>学内コンテストからハッカソン、データ分析まで。</p></div></div>
      <ol className="award-list" aria-label="受賞歴">
        {awardItems.map((awardItem) => (
          <li
            className="award-row"
            key={awardItem.date + awardItem.contest + awardItem.prize + awardItem.project}
          >
            <time>{awardItem.date}</time>
            <div>
              <p>{awardItem.contest}</p>
              <h3>{awardItem.project}</h3>
            </div>
            <strong>{awardItem.prize}</strong>
          </li>
        ))}
      </ol>
    </section>
  );
}
