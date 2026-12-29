import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import type { Project } from '../content/portfolio';
import './DataAwardStory.css';

const themes = [ ['配布資料','行政資料','オープンデータ'], ['情報の共有','論点の整理','発表構成'], ['防災情報のオンボーディング','集合住宅のリスクスコア公開','地域コミュニティ形成'], ['分析','提案','発表'] ];

export function DataAwardStory({ project }: { project: Project }) {
  const facts = project.detail.facts;
  const result = facts.find(f => f.label === '結果')?.value ?? '';
  return <article className="da-story">
    <div className="da-shell">
      <a className="da-back" href="#works"><ArrowLeft aria-hidden="true"/>作品一覧に戻る</a>
      <header className="da-hero">
        <div className="da-hero-copy">
          <p className="da-kicker">DATA ANALYSIS / PROJECT</p>
          <h1>学生データ分析<span>AWARD 2025</span></h1>
          <p className="da-summary">{project.summary}</p>
          {project.link && <a className="da-cta" href={project.link.href} target="_blank" rel="noreferrer">{project.link.label}<ExternalLink aria-hidden="true"/></a>}
        </div>
        <div className="da-hero-figure">
          <div className="da-hero-visual" aria-hidden="true">
            <div className="da-art-label">TOSHIMA / FUTURE STUDY</div>
            <div className="da-art-year">2040<span>.</span></div>
            <div className="da-art-themes"><span>防災</span><span>×</span><span>定住</span></div>
            <div className="da-art-rule"/>
            <div className="da-art-caption">DATA → ISSUE → PROPOSAL</div>
          </div>
          <div className="da-ribbon"><span aria-hidden="true">2ND PLACE</span><strong>{result}</strong></div>
        </div>
      </header>
      <dl className="da-facts">{facts.filter(f=>f.label!=='結果').map(f=><div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
      <section className="da-overview" aria-labelledby="da-overview-title">
        <div><p className="da-kicker">OVERVIEW / 概要</p><h2 id="da-overview-title">豊島区の2040年問題に向き合う。</h2></div>
        <div className="da-overview-copy"><p>{project.detail.lead}</p>{project.role && <div className="da-role"><span>担当</span><strong>{project.role}</strong></div>}</div>
      </section>
    </div>
    <section className="da-process" aria-labelledby="da-process-title"><div className="da-shell">
      <div className="da-process-intro"><div><p className="da-kicker">PROCESS / 制作のポイント</p><h2 id="da-process-title">データから、提案へ。</h2></div><p>資料理解、論点整理、提案、発表へ。</p></div>
      <ol className="da-steps">{project.detail.sections.map((s,i)=><li className="da-step" key={s.title}>
        <span className="da-num" aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
        <div className="da-step-copy"><span className="da-tag">{s.eyebrow}</span><h3>{s.title}</h3><p>{s.body}</p>{s.points && <ul>{s.points.map(point=><li key={point}>{point}</li>)}</ul>}</div>
        <div className={'da-concept da-concept-'+i}>{themes[i]?.map((t,j)=><div key={t} className="da-concept-line"><span className="da-concept-marker" aria-hidden="true">{i===2?String(j+1).padStart(2,'0'):'—'}</span><span>{t}</span></div>)}</div>
      </li>)}</ol>
    </div></section>
    <section className="da-result" aria-labelledby="da-result-title"><div className="da-shell da-result-inner">
      <div className="da-result-copy"><p className="da-kicker">RESULT / 受賞実績</p><h2 id="da-result-title"><span aria-hidden="true">2ND PLACE.</span>{result}</h2></div>
      <div className="da-result-info"><p>{project.title}</p><p>{facts.find(f=>f.label==='期間')?.value}</p><p>{facts.find(f=>f.label==='テーマ')?.value}</p><div className="da-result-rule"/>{project.link&&<a className="da-result-link" href={project.link.href} target="_blank" rel="noreferrer">{project.link.label}<ArrowUpRight aria-hidden="true"/></a>}</div>
    </div></section>
    <section className="da-shell da-resources" aria-label="使用技術と関連資料">
      <div className="da-resource-row"><h2>使用技術</h2><ul className="da-tools">{project.stack.map(t=><li key={t}>{t}</li>)}</ul></div>
      {project.link && <div className="da-resource-row"><h2>関連資料</h2><a className="da-link" href={project.link.href} target="_blank" rel="noreferrer">{project.link.label}<ExternalLink aria-hidden="true"/></a></div>}
    </section>
    <footer className="da-footer"><div className="da-shell"><div><p className="da-other">OTHER WORKS.</p><h2>ほかの作品を見る。</h2></div><a className="da-cta" href="#works">作品一覧へ<ArrowUpRight aria-hidden="true"/></a></div></footer>
  </article>;
}
