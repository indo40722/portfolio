import { ArrowUpRight, Github } from 'lucide-react';
import { contactNotes, profileLinks } from '../content/portfolio';
export function ContactSection(){
  return <section id="contact" className="portfolio-contact" aria-labelledby="contact-title"><div className="section-shell contact-inner">
    <div><p className="eyebrow">CONTACT / 2028年卒</p><h2 id="contact-title">Web開発の仕事を<br className="contact-break"/>志望しています。</h2>{contactNotes.map(note=><p key={note}>{note}</p>)}</div>
    <div className="action-row"><a className="primary-action" href={profileLinks.github} target="_blank" rel="noreferrer"><Github aria-hidden="true"/>GitHubで制作を見る<ArrowUpRight aria-hidden="true"/></a></div>
  </div></section>;
}