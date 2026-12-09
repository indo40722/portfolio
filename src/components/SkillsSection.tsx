import { skillGroups } from '../content/portfolio';
import { SectionHeading } from './SectionHeading';
export function SkillsSection(){
  return <section id="skills" className="content-section profile-section" aria-labelledby="skills-title">
    <div className="section-shell">
      <SectionHeading headingId="skills-title" eyebrow="05 / TECHNOLOGY" title="使った技術"/>
      <div className="technology-grid">{skillGroups.map((g,i)=><article className={'technology-card tech-'+i} key={g.title}>
        <header><g.Icon aria-hidden="true"/><h3>{g.title}</h3></header>
        <ul>{g.items.map(item=><li key={item}>{item}</li>)}</ul>
        <g.Icon aria-hidden="true" className="tech-decoration"/>
      </article>)}</div>
    </div>
  </section>;
}