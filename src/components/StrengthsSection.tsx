import { strengths } from '../content/portfolio';
import { SectionHeading } from './SectionHeading';
export function StrengthsSection(){
  return <section id="strengths" className="content-section profile-section" aria-labelledby="strengths-title">
    <div className="section-shell">
      <SectionHeading headingId="strengths-title" eyebrow="03 / PROFILE" title="大切にしていること"/>
      <div className="profile-card-grid">{strengths.map((s,i)=><article className={'profile-card tone-'+i} key={s.title}><div className="profile-card-icon"><s.Icon aria-hidden="true"/></div><div><h3>{s.title}</h3><p>{s.body}</p></div><span className="card-watermark" aria-hidden="true">0{i+1}</span></article>)}</div>
    </div>
  </section>;
}