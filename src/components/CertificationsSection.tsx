import { certificationGroups } from '../content/portfolio';
import { SectionHeading } from './SectionHeading';
const certificationCount=certificationGroups.reduce((n,g)=>n+g.items.length,0);
export function CertificationsSection(){
  return <section id="certifications" className="content-section profile-section" aria-labelledby="certifications-title">
    <div className="section-shell">
      <div className="profile-heading-row"><SectionHeading headingId="certifications-title" eyebrow="05 / LEARNING" title="資格・検定"/><span className="cert-total">{certificationCount}件</span></div>
      <div className="credential-grid">{certificationGroups.map((g,i)=><article className={'credential-card tone-'+i} key={g.title}>
        <header><g.Icon aria-hidden="true"/><h3>{g.title}</h3></header>
        <ul>{g.items.map(item=><li key={item.name}><span>{item.name}</span><small>{item.status}</small></li>)}</ul>
        <g.Icon aria-hidden="true" className="credential-decoration"/>
      </article>)}</div>
    </div>
  </section>;
}