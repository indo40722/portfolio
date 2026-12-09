import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { featuredProjects, type Project } from '../content/portfolio';
import { SectionHeading } from './SectionHeading';
import vclScreen from '../assets/vcl-lab-free-mode.png';
import vclLibrary from '../assets/vcl-select-mode.png';
import stageThumbnail from '../assets/stage-thumbnail.png';
import teaThumbnail from '../assets/tea-thumbnail.webp';
import omoiThumbnail from '../assets/omoi-thumbnail.webp';
import perspectiveThumbnail from '../assets/perspective-thumbnail.webp';
import hoppyThumbnail from '../assets/hoppy-thumbnail.webp';

const thumbnails: Record<string, string> = {
  'stage-builder': stageThumbnail,
  't3-tea-bridge': teaThumbnail,
  omoi: omoiThumbnail,
  'perspective-ads': perspectiveThumbnail,
  hoppy: hoppyThumbnail,
};

const projectScreens: Record<string, { primary: string; secondary: string; alt: string; secondaryAlt: string }> = {
  vcl: { primary: vclScreen, secondary: vclLibrary, alt: 'VCLの3D実験画面', secondaryAlt: 'VCLの実験ライブラリ' },
};

export function WorksSection() {
  return (
    <section id="works" className="content-section" aria-labelledby="works-title">
      <div className="works-masthead">
        <SectionHeading headingId="works-title" eyebrow="制作" title="つくってきたもの" />
        <p className="section-counter"><span>SELECTED WORKS</span><strong>{String(featuredProjects.length).padStart(2, '0')}</strong></p>
      </div>
      <p className="works-intro">Webアプリから3D表現、実物につながるものづくりまで。使う人の困りごとや体験を起点に制作しています。</p>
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
        {thumbnails[project.id] ? (
          <img className="work-thumbnail" src={thumbnails[project.id]} alt={project.title + 'の作品紹介ビジュアル'} loading="lazy" decoding="async" />
        ) : projectScreens[project.id] ? (
          <div className="screen-composition">
            <div className="screen-primary"><img src={projectScreens[project.id].primary} alt={projectScreens[project.id].alt} loading="lazy" decoding="async" /></div>
            <div className="screen-secondary"><img src={projectScreens[project.id].secondary} alt={projectScreens[project.id].secondaryAlt} loading="lazy" decoding="async" /></div>
          </div>
        ) : (
          <div className="data-editorial">
            <span>STUDENT DATA ANALYSIS AWARD / 2025</span>
            <strong>2040<span>.</span></strong>
            <p>豊島区の未来を考える</p>
            <div className="data-result">準優勝 <small>3人チーム / 1泊2日</small></div>
          </div>
        )}
        <span className="poster-arrow"><ArrowUpRight aria-hidden="true" /></span>
      </a>
      <div className="project-card-content">
        <h3>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        {project.role && <p className="project-role"><strong>担当</strong><span>{project.role}</span></p>}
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
