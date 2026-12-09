import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { featuredProjects, type Project } from '../content/portfolio';
import { SectionHeading } from './SectionHeading';
import prototype from '../assets/vcl-apriltag-printed-front.jpg';
import lab from '../assets/vcl-lab-free-mode.png';

const projectThemes: Record<string, { kicker: string; headline: string; label: string }> = {
  vcl: { kicker: 'LEARNING EXPERIENCE', headline: '実験を、\u001fもっと身近に。', label: '化学実験 × Web' },
  hoppy: { kicker: 'RENTAL × COMMUNITY', headline: '好きなことを、\u001fもっと気軽に。', label: '趣味道具レンタル' },
  't3-tea-bridge': { kicker: 'TEA × BUSINESS', headline: '抹茶の調達を、\u001fわかりやすく。', label: '抹茶の調達支援' },
  'data-award': { kicker: 'DATA × SOCIETY', headline: '2040年の\u001f豊島区を考える。', label: 'データ分析・提案' },
};

export function WorksSection() {
  return (
    <section id="works" className="content-section" aria-labelledby="works-title">
      <div className="works-masthead">
        <SectionHeading headingId="works-title" eyebrow="制作" title="つくってきたもの" />
        <p className="section-counter"><span>SELECTED WORKS</span><strong>{String(featuredProjects.length).padStart(2, '0')}</strong></p>
      </div>
      <p className="works-intro">学習体験、趣味、抹茶の調達、地域課題。違うテーマでも、使う人の困りごとから考えることを大切にしています。</p>
      <ol className="project-list">
        {featuredProjects.map((project, index) => (
          <li className="project-row" key={project.id}>
            <ProjectCard project={project} index={index} />
          </li>
        ))}
      </ol>
      <ProcessGallery />
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className={'project-card project-' + project.id}>
      <div className="project-topline"><span>WORK / {String(index + 1).padStart(2, '0')}</span><span>{project.eyebrow}</span></div>
      <a className="work-poster" href={'#/works/' + project.id} aria-label={project.title + 'の制作内容を見る'}>
        <div className="poster-decoration" aria-hidden="true" />
        <span className="poster-kicker">{projectThemes[project.id]?.kicker ?? project.eyebrow}</span>
        <div className="poster-title">{projectThemes[project.id]?.headline ?? project.title}</div>
        {project.id === 'vcl' && <div className="poster-vcl-images"><img src={lab} alt="VCLの実際の3D実験画面" loading="lazy" /><img src={prototype} alt="AprilTagを使ったVCLの試作物" loading="lazy" /></div>}
        {project.id === 'hoppy' && <div className="poster-wordmark" aria-hidden="true">Hoppy<span>↗</span></div>}
        {project.id === 't3-tea-bridge' && <div className="poster-wordmark tea-wordmark" aria-hidden="true">Tea<br />Bridge<span>↗</span></div>}
        {project.id === 'data-award' && <div className="poster-year" aria-hidden="true">2040<span>→</span></div>}
        <span className="poster-label">{projectThemes[project.id]?.label ?? project.title}</span>
        <span className="poster-arrow"><ArrowUpRight aria-hidden="true" /></span>
      </a>
      <div className="project-card-content">
        <h3>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <p className="project-role"><strong>担当</strong><span>{project.role}</span></p>
      </div>
      <div className="project-actions">
        <a className="project-link" href={'#/works/' + project.id}>制作内容を見る<ArrowUpRight aria-hidden="true" /></a>
        {project.link && <a className="project-material-link" href={project.link.href} target="_blank" rel="noreferrer">{project.link.label}<ArrowUpRight aria-hidden="true" /></a>}
      </div>
    </article>
  );
}

function ProcessGallery() {
  const project = featuredProjects.find((item) => item.id === 'vcl');
  const images = project?.detail.sections.flatMap((section) => section.media ?? []) ?? [];
  const rail = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  function move(direction: number) {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector('figure');
    const width = (card?.getBoundingClientRect().width ?? el.clientWidth) + 18;
    el.scrollBy({ left: direction * width, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  return (
    <section className="process-feature" aria-labelledby="process-title">
      <div className="process-heading">
        <div><p className="eyebrow">VCL / PROCESS</p><h3 id="process-title">完成までの、<br />試行錯誤。</h3></div>
        <div className="process-navigation">
          <button type="button" aria-label="前の検証画像" onClick={() => move(-1)}><ArrowLeft aria-hidden="true" /></button>
          <button type="button" aria-label="次の検証画像" onClick={() => move(1)}><ArrowRight aria-hidden="true" /></button>
        </div>
      </div>
      <div className="process-rail" ref={rail} tabIndex={0} aria-label="VCLの検証画像。左右キーで移動できます" onKeyDown={(event) => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1); } }} onScroll={(event) => { const el = event.currentTarget; setPosition(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth)); }}>
        {images.map((image, index) => (
          <figure key={image.src}>
            <img src={image.src} alt={image.alt} loading="lazy" />
            <figcaption><span>{String(index + 1).padStart(2, '0')}</span>{image.caption ?? image.alt}</figcaption>
          </figure>
        ))}
      </div>
      <div className="process-footer"><div className="process-meter" aria-hidden="true"><i style={{ transform: 'translateX(' + position * 300 + '%)' }} /></div><a href="#/works/vcl">VCLの制作内容を見る <ArrowUpRight aria-hidden="true" /></a></div>
    </section>
  );
}
