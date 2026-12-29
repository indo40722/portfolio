import { useState, type KeyboardEvent } from 'react';
import type { Project } from '../content/portfolio';
import hero from '../assets/stage-hero-model.webp';
import stageDiagram from '../assets/stage-system-diagram.png';
import './stage-story.css';

export function StageBuilderStory({ project }: { project: Project }) {
  const images = project.gallery ?? (project.image ? [project.image] : []);
  const [selected, setSelected] = useState(0);
  const current = images[selected] ?? images[0];
  const fact = (label: string) => project.detail.facts.find(item => item.label === label)?.value;
  const facts = [
    { label: '制作', value: project.production },
    { label: '担当', value: project.role },
    ...project.detail.facts.filter(item => item.label === '出展' || item.label === '縮尺' || item.label === '部材' || item.label === '出力'),
  ];
  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = images.length;
    if (!count || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? count - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + count) % count;
    setSelected(next);
    document.getElementById(`stage-tab-${next}`)?.focus();
  }
  return (
    <article className="stage-story" aria-labelledby="stage-title">
      <section className="hero">
        <div className="wrap"><a className="back" href="#works">← 作品一覧に戻る</a></div>
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">{project.production} / {fact('出展')} 出展</p>
            <h1 id="stage-title">舞台模型<br/>ビルダー</h1>
            <p className="slogan">舞台を、つくる前につくる。</p>
            <p className="intro">{project.summary}</p>
            <div className="hero-links">
              {project.link && <a className="cta" href={project.link.href} target="_blank" rel="noreferrer">舞台模型ビルダーを試す <span aria-hidden="true">↗</span></a>}
              <span className="recognition"><small>制作体制</small>企画・設計・実装</span>
            </div>
          </div>
          <div className="hero-art"><img src={hero} alt="舞台模型と舞台部材をイメージしたイラスト" width={1536} height={1024} fetchPriority="high"/><span className="art-note" aria-hidden="true">Stage<br/>Model Builder</span><span className="concept">模型のコンセプトイラスト</span></div>
        </div>
      </section>
      <div className="wrap">
        <section className="overview" aria-labelledby="stage-overview"><div><h2 className="head" id="stage-overview">概要</h2><p>{project.detail.lead}</p></div><dl className="facts">{facts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl></section>
        {current && <section className="gallery-section" aria-labelledby="stage-gallery"><h2 className="head" id="stage-gallery">作品・主要画面</h2><div className="gallery"><figure className="shot" style={{ margin: 0 }} id="stage-screen-panel" role="tabpanel" aria-labelledby={`stage-tab-${selected}`}><img src={current.src} alt={current.alt} decoding="async"/><figcaption className="shot-label"><span>{current.caption ?? current.alt}</span><a href={current.src} target="_blank" rel="noreferrer">原本を開く ↗</a></figcaption></figure><div className="choices" role="tablist" aria-label="作品画面">{images.map((image, index) => <button className="tab" key={image.src} id={`stage-tab-${index}`} type="button" role="tab" aria-controls="stage-screen-panel" aria-selected={selected === index} tabIndex={selected === index ? 0 : -1} onClick={() => setSelected(index)} onKeyDown={event => handleTabKey(event, index)}><img src={image.src} alt="" decoding="async"/><strong>{String(index + 1).padStart(2, '0')}{'\u3000'}{index === 0 ? '3D配置画面' : '平面図'}</strong><small>{index === 0 ? '舞台部材を立体で確認' : '同じ舞台配置を図面で確認'}</small></button>)}</div></div><p className="caption">3D表示と平面図は、同じ舞台配置のデータを参照します。</p></section>}
      </div>
      <section className="system-section" aria-labelledby="stage-system"><div className="wrap"><h2 className="head" id="stage-system">システムの仕組み</h2><div className="system-intro"><h3>ひとつの配置データ。<br/>三つの出力。</h3><p>3D表示・平面図・印刷出力は順番に変換するのではなく、共通の部品カタログと配置データを参照します。</p></div><div className="system-flow"><div className="flow-input"><small>INPUT / 編集</small><strong>部品カタログ・配置編集</strong><small>35種類の定型部材<br/>移動・回転・複製・グループ化<br/>Undo / Redo</small></div><div className="arrow" aria-hidden="true">→</div><div className="flow-data"><span className="file">{'{ JSON }'}</span><strong>共通の配置データ</strong><small>実寸 mm / 1尺グリッド<br/>JSON保存・読込</small></div><div className="arrow" aria-hidden="true">→</div><div className="outputs"><div className="out"><strong>01{'\u3000'}3D表示</strong><small>Three.js</small></div><div className="out"><strong>02{'\u3000'}平面図・会場連携</strong><small>2D Canvas / PDF.js / A3 PDF</small></div><div className="out"><strong>03{'\u3000'}模型出力</strong><small>STL / 3MF / プレート自動配置</small></div></div></div><div className="flow-extra"><div><strong>クラウド保存</strong><p>Supabase認証・RLSによる本人データの保護</p></div><div><strong>自動チェック</strong><p>幾何配置・印刷用メッシュの妥当性を確認</p></div></div><a className="diagram-link" href={stageDiagram} target="_blank" rel="noreferrer">詳細なシステム構成図を見る ↗</a></div></section>
      <div className="wrap">
        <section className="point-section" aria-labelledby="stage-points"><h2 className="head" id="stage-points">制作のポイント</h2><div className="points">{project.detail.sections.map((section, i) => {
          const note = '実物の荷重・接合強度や印刷後の耐久性は自動判定の対象外です。';
          const hasNote = section.body.endsWith(note);
          return <article key={section.title} className={'point' + (i < 2 ? ' feature' : '')}><div className="phead"><span className="pnum">{String(i + 1).padStart(2, '0')}</span><span>{section.eyebrow} / {['WHY', 'DESIGN', 'BUILD', 'OUTPUT', 'VERIFY'][i]}</span></div><h3>{section.title}</h3><p>{hasNote ? section.body.slice(0, -note.length) : section.body}</p>{hasNote && <p className="point-note">{note}</p>}</article>;
        })}</div></section>
        <section className="tech" aria-labelledby="stage-tech"><h2 className="head" id="stage-tech">使用技術</h2><ul className="tags">{project.stack.map(item => <li key={item}>{item}</li>)}</ul></section>
        {project.link && <section className="related" aria-labelledby="stage-related"><h2 className="head" id="stage-related">関連資料</h2><a href={project.link.href} target="_blank" rel="noreferrer">{project.link.label} ↗</a></section>}
      </div>
      <footer className="footer"><div className="wrap"><strong>ほかの作品を見る。</strong><a className="cta" href="#works">作品一覧へ →</a></div></footer>
    </article>
  );
}
