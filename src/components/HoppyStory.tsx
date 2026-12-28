import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, UsersRound, Headphones, Database, FileCode, Server, X, Maximize2 } from 'lucide-react';
import type { Project } from '../content/portfolio';
import { awardItems } from '../content/portfolio';
import overview from '../assets/hoppy-overview.png';
import community from '../assets/hoppy-community.png';
import questions from '../assets/hoppy-qa-thread.png';
import listing from '../assets/hoppy-listing-confirm.png';
import profile from '../assets/hoppy-user-profile.png';
import camera from '../assets/hoppy-camera.webp';
import controller from '../assets/hoppy-controller.webp';
import headphones from '../assets/hoppy-headphones.webp';
import guitar from '../assets/hoppy-guitar.webp';
import photographer from '../assets/hoppy-photographer.webp';
import tent from '../assets/hoppy-tent.webp';
import conversation from '../assets/hoppy-conversation.webp';
import arrowLoop from '../assets/hoppy-arrow-loop.webp';
import bluePaper from '../assets/hoppy-paper-blue.webp';
import laurelLeft from '../assets/hoppy-laurel-left.webp';
import laurelRight from '../assets/hoppy-laurel-right.webp';
import sparkle from '../assets/hoppy-sparkle.webp';
import './hoppy-story.css';

const sections = [
  ['background', '概要・課題'],
  ['experience', '体験・画面'],
  ['role', '本人の担当'],
  ['engineering', '技術・設計'],
  ['lessons', '振り返り'],
  ['result', '受賞・資料'],
] as const;

const screens = [
  { src: community, width: 1920, height: 1080, alt: 'Hoppyの体験投稿詳細。写真、いいね、コメントを表示', label: '体験投稿', caption: '経験者の投稿から道具の使い方や体験を知る。' },
  { src: questions, width: 1981, height: 1376, alt: 'HoppyのQ&A画面資料。質問、回答、回答入力欄', label: 'Q&A', caption: '制作時の質問・回答画面の設計資料。' },
  { src: profile, width: 1920, height: 1080, alt: 'Hoppyのプロフィール。公開中の商品、投稿、フォロー状態', label: 'プロフィール', caption: '利用者の出品商品や公開投稿をまとめて確認する。' },
  { src: listing, width: 1920, height: 1080, alt: 'Hoppyの出品確認。商品画像、レンタル価格、購入価格、商品説明', label: '出品確認', caption: '登録する商品情報を確認するチーム制作の画面。' },
  { src: overview, width: 1200, height: 675, alt: 'Hoppyの概要資料。レンタル、検索・出品、コミュニティの3つの機能', label: 'サービス概要', caption: '制作時の発表資料。チーム全体のサービス構成。' },
];

const scope = [
  { title: '体験を共有する', body: '投稿、画像投稿、いいね、コメント。投稿とユーザーの関係を管理し、投稿詳細で反応を確認できるようにしました。' },
  { title: '疑問を相談する', body: '趣味や道具の質問と回答を扱うQ&Aを担当。初心者が商品選びの不安を相談できる場所を設けました。' },
  { title: '人とつながる', body: 'フォロー・フォロワー機能。プロフィールでフォロー状態を判定し、フォロー中とフォロワーの人数・一覧を区別して扱いました。' },
  { title: '困ったときに確認する', body: 'お問い合わせ、FAQ、利用ガイド、各種ガイドライン。個人間取引で困った利用者が情報や相談先にたどり着ける導線を設計しました。' },
];

const metrics = [
  ['4人', 'チーム制作'],
  ['7か月', '開発期間'],
  ['1,044時間', 'チーム合計開発時間'],
  ['52テーブル', 'チーム全体のDB規模'],
];

const technology = ['Python', 'Flask', 'Jinja', 'HTML', 'CSS', 'JavaScript', 'MySQL / MariaDB', 'Flask-Mail', 'GitHub', 'Database Design'];


function goToSection(id: string) {
  const element = document.getElementById('hoppy-' + id);
  element?.focus({ preventScroll: true });
  element?.scrollIntoView({ block: 'start', behavior: 'instant' });
}

function HoppyGallery() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(0);
  const lightbox = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const scrollPosition = useRef({ x: 0, y: 0, gallery: 0 });
  const previousOverflow = useRef('');
  const sourceImage = useRef<HTMLElement | null>(null);
  const animation = useRef<Animation | null>(null);
  const closing = useRef(false);
  function transitionFrames() {
    const panel = lightbox.current?.querySelector<HTMLElement>('.hoppy-lightbox-panel');
    const source = sourceImage.current;
    if (!panel || !source || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !panel.animate) return null;
    const a = source.getBoundingClientRect();
    const b = panel.getBoundingClientRect();
    if (!a.width || !a.height || !b.width || !b.height || a.bottom < 0 || a.top > window.innerHeight) return null;
    const scale = Math.min(1, a.width / b.width, a.height / b.height);
    return { panel, from: { transform: `translate(${a.left+a.width/2-b.left-b.width/2}px, ${a.top+a.height/2-b.top-b.height/2}px) scale(${scale})`, opacity: .55 }, to: { transform: 'none', opacity: 1 } };
  }
  function openImage(index: number, trigger: HTMLElement) {
    const dialog = lightbox.current;
    if (!dialog || dialog.open) return;
    opener.current = trigger;
    sourceImage.current = track.current?.querySelectorAll<HTMLElement>('.hoppy-shot-open')[index] ?? trigger;
    scrollPosition.current = { x: window.scrollX, y: window.scrollY, gallery: track.current?.scrollLeft ?? 0 };
    previousOverflow.current = document.body.style.overflow;
    setExpanded(index);
    closing.current = false;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      if (!dialog.open || closing.current) return;
      const frames = transitionFrames();
      if (frames) animation.current = frames.panel.animate([frames.from, frames.to], { duration: 250, easing: 'cubic-bezier(.2,.75,.25,1)' });
    });
  }
  function closeImage() {
    const dialog = lightbox.current;
    if (!dialog?.open || closing.current) return;
    closing.current = true;
    animation.current?.cancel();
    const frames = transitionFrames();
    if (!frames) { dialog.close(); return; }
    const exit = frames.panel.animate([frames.to, frames.from], { duration: 210, easing: 'ease-in', fill: 'forwards' });
    animation.current = exit;
    exit.finished.then(() => { if (dialog.open) dialog.close(); }).catch(() => { if (dialog.open) dialog.close(); });
  }
  function restoreGallery() {
    animation.current?.cancel();
    animation.current = null;
    closing.current = false;
    document.body.style.overflow = previousOverflow.current;
    opener.current?.focus({ preventScroll: true });
    if (track.current) track.current.scrollLeft = scrollPosition.current.gallery;
    window.scrollTo({ left: scrollPosition.current.x, top: scrollPosition.current.y, behavior: 'instant' });
  }
  function select(index: number) {
    const gallery = track.current;
    if (!gallery) return;
    const next = Math.max(0, Math.min(screens.length - 1, index));
    const slides = Array.from(gallery.querySelectorAll<HTMLElement>('.hoppy-shot'));
    const item = slides[next];
    if (!item || !slides[0]) return;
    setActive(next);
    gallery.scrollTo({
      left: item.offsetLeft - slides[0].offsetLeft,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }
  function syncSelection() {
    const gallery = track.current;
    if (!gallery) return;
    const slides = Array.from(gallery.querySelectorAll<HTMLElement>('.hoppy-shot'));
    if (!slides.length) return;
    const first = slides[0].offsetLeft;
    const nearest = slides.reduce((best, item, index) => Math.abs(item.offsetLeft - first - gallery.scrollLeft) < Math.abs(slides[best].offsetLeft - first - gallery.scrollLeft) ? index : best, 0);
    setActive(nearest);
  }
  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    const target = event.key === 'ArrowRight' ? active + 1 : event.key === 'ArrowLeft' ? active - 1 : event.key === 'Home' ? 0 : event.key === 'End' ? screens.length - 1 : null;
    if (target !== null) { event.preventDefault(); select(target); }
  }
  return (
    <div className="hoppy-gallery-shell" aria-label="Hoppyの画面ギャラリー">
      <div className="hoppy-gallery-stage">
        <div className="hoppy-gallery" id="hoppy-screen-track" ref={track} onScroll={syncSelection} onKeyDown={handleKey} tabIndex={0} aria-label="左右キーで画面を選択">
          {screens.map((screen, index) => <figure className="hoppy-shot" key={screen.src}>
            <button className="hoppy-shot-open" type="button" aria-haspopup="dialog" aria-label={screen.label + 'の画像を拡大表示'} onClick={event => openImage(index, event.currentTarget)}>
              <img src={screen.src} width={screen.width} height={screen.height} alt={screen.alt} loading="lazy" decoding="async" />
            </button>
            <figcaption className="hoppy-sr-only">{screen.label}：{screen.caption}</figcaption>
          </figure>)}
        </div>
        <button className="hoppy-gallery-arrow hoppy-prev" type="button" aria-label="前の画面" aria-controls="hoppy-screen-track" disabled={active === 0} onClick={() => select(active - 1)}><ArrowLeft aria-hidden="true" /></button>
        <button className="hoppy-gallery-arrow hoppy-next" type="button" aria-label="次の画面" aria-controls="hoppy-screen-track" disabled={active === screens.length - 1} onClick={() => select(active + 1)}><ArrowRight aria-hidden="true" /></button>
      </div>
      <div className="hoppy-gallery-info hoppy-inner">
        <div className="hoppy-gallery-labels" aria-label="表示する画面">
          {screens.map((screen, index) => <button key={screen.src} type="button" aria-controls="hoppy-screen-track" aria-pressed={active === index} onClick={() => select(index)}>{screen.label}</button>)}
        </div>
        <div className="hoppy-gallery-caption" aria-live="polite">
          <span><strong>{screens[active].label}</strong>：{screens[active].caption}</span>
          <button className="hoppy-enlarge" type="button" aria-haspopup="dialog" onClick={event => openImage(active, event.currentTarget)}>画像を拡大 <Maximize2 aria-hidden="true" /></button>
        </div>
      </div>
      <dialog ref={lightbox} className="hoppy-lightbox" aria-labelledby="hoppy-lightbox-title" onClose={restoreGallery} onCancel={event => { event.preventDefault(); closeImage(); }} onClick={event => { if (event.target === event.currentTarget) closeImage(); }}>
        <div className="hoppy-lightbox-panel">
          <header><h2 id="hoppy-lightbox-title">{screens[expanded].label}</h2><button type="button" className="hoppy-lightbox-close" onClick={closeImage} aria-label="拡大画像を閉じる" autoFocus><X aria-hidden="true" />閉じる</button></header>
          <img src={screens[expanded].src} alt={screens[expanded].alt} width={screens[expanded].width} height={screens[expanded].height} loading="lazy" />
          <p>{screens[expanded].caption}</p>
        </div>
      </dialog>
    </div>
  );
}

export function HoppyStory({ project }: { project: Project }) {
  const awards = awardItems.filter(award => award.project === 'Hoppy');
  return (
    <article className="case-page hoppy-story" aria-labelledby="hoppy-title">
      <div className="hoppy-shell">
        <header className="hoppy-hero">
          <div className="hoppy-back hoppy-inner"><a href="#works"><ArrowLeft aria-hidden="true" />作品一覧に戻る</a></div>
          <div className="hoppy-hero-inner hoppy-inner">
            <div className="hoppy-hero-copy">
              <h1 id="hoppy-title">Hoppy</h1>
              <p className="hoppy-headline">趣味の道具を借りる。<br />経験を共有する。</p>
              <p className="hoppy-intro">趣味道具の個人間レンタル × コミュニティ</p>
              <img className="hoppy-title-underline" src={bluePaper} alt="" width={363} height={127} decoding="async" />
            </div>
            <div className="hoppy-collage" aria-hidden="true">
              <div className="hoppy-collage-blue" />
              <img className="hoppy-sticker hoppy-camera" src={camera} alt="" width={453} height={332} fetchPriority="high" decoding="async" />
              <img className="hoppy-sticker hoppy-controller" src={controller} alt="" width={321} height={279} decoding="async" />
              <img className="hoppy-sticker hoppy-headphones" src={headphones} alt="" width={321} height={357} decoding="async" />
              <img className="hoppy-sticker hoppy-guitar" src={guitar} alt="" width={387} height={453} decoding="async" />
              <img className="hoppy-collage-arrow" src={arrowLoop} alt="" width={337} height={97} decoding="async" />
            </div>
          </div>
        </header>
        <nav className="hoppy-index hoppy-inner" aria-label="Hoppyのページ内目次">
          {sections.map(([id, label]) => <button key={id} type="button" onClick={() => goToSection(id)}>{label}</button>)}
        </nav>
        <dl className="hoppy-metrics hoppy-inner">{metrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <div className="hoppy-role-strip hoppy-inner"><span className="hoppy-kicker">担当</span><strong>{project.role}</strong></div>

        <section className="hoppy-chapter hoppy-background hoppy-inner" id="hoppy-background" tabIndex={-1}>
          <div className="hoppy-background-copy">
            <h2>買う前に、<br /><span className="hoppy-highlight">試したい。</span></h2>
            <div className="hoppy-reading"><p>カメラやキャンプ道具などは初期費用が高く、どれを選べばよいか分からない。まずは試して、経験者に相談できる場所を目指しました。</p><details className="hoppy-background-details"><summary>企画の背景を詳しく見る</summary><p>{project.detail.lead}</p><p>道具を選ぶための情報と、実際に試すための手段を、ひとつのサービスにまとめることを目指しました。</p></details></div>
          </div>
          <div className="hoppy-journey-wrap">
            <ol className="hoppy-journey" aria-label="想定した利用の流れ">
              <li><strong>気になる趣味を<br />知る</strong><img src={photographer} alt="" width={434} height={383} loading="lazy" decoding="async" /></li>
              <li><strong>道具を<br />借りて使う</strong><img src={tent} alt="" width={442} height={390} loading="lazy" decoding="async" /></li>
              <li><strong>体験を<br />共有・相談する</strong><img src={conversation} alt="" width={488} height={382} loading="lazy" decoding="async" /></li>
            </ol>
            <img className="hoppy-journey-arrow" src={arrowLoop} width={337} height={97} alt="" loading="lazy" decoding="async" />
          </div>
        </section>

        <section className="hoppy-chapter hoppy-experience" id="hoppy-experience" tabIndex={-1}>
          <header className="hoppy-experience-intro hoppy-inner"><h2>実際の画面<span aria-hidden="true"> ／</span></h2><div><h3>知る。相談する。試してみる。</h3><p>体験投稿から趣味を知り、Q&Aで疑問を相談し、商品を探してレンタルを検討する。商品検索と取引だけでなく、その前後の迷いを減らす体験を考えました。</p></div></header>
          <HoppyGallery />
          <p className="hoppy-gallery-note hoppy-inner">企画ではレンタル後の購入や本人確認も検討しました。本人確認やベストアンサーなど、制作時の振り返りで未実装とされた機能は完成機能に含めていません。</p>
        </section>

        <section className="hoppy-chapter hoppy-role hoppy-inner" id="hoppy-role" tabIndex={-1}>
          <div className="hoppy-role-copy">
            <h2>コミュニティと<br /><span className="hoppy-blue-underline">サポートを担当。</span></h2>
            <p className="hoppy-reading">4人チームの中で、企画立案・発表資料作成・発表と、コミュニティおよびサポート機能の実装を担当しました。商品検索・取引・ユーザー管理などのチーム担当機能とのつながりも意識しました。</p>
          </div>
          <div className="hoppy-paper hoppy-paper-community">
            <h3><UsersRound aria-hidden="true" />コミュニティ</h3>
            <ul className="hoppy-support-list">{['投稿・コメント','Q&A','フォロー'].map(item => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="hoppy-paper hoppy-paper-support">
            <h3><Headphones aria-hidden="true" />サポート</h3>
            <ul className="hoppy-support-list">{['お問い合わせ','FAQ','利用ガイド','各種ガイドライン'].map(item => <li key={item}>{item}</li>)}</ul>
          </div>
          <details className="hoppy-role-details"><summary>担当機能の詳細</summary><div>{scope.map(item => <section key={item.title}><h3>{item.title}</h3><p>{item.body}</p></section>)}</div></details>
        </section>

        <section className="hoppy-chapter hoppy-editorial hoppy-inner" id="hoppy-engineering" tabIndex={-1}>
          <div className="hoppy-editorial-copy"><p className="hoppy-kicker">技術・設計</p><h2>機能ごとに分け、<br /><span className="hoppy-blue-underline">データでつなぐ。</span></h2>
          <p className="hoppy-reading">PythonのFlaskを使用し、Blueprintで機能単位にルーティングを分割しました。Jinjaのテンプレートで画面を生成し、MySQL/MariaDBでユーザー・商品・取引・投稿などのデータを扱う構成です。</p></div>
          <div className="hoppy-editorial-main">
            <figure className="hoppy-architecture">
              <div className="hoppy-system" aria-label="Hoppyのシステム構成の概要">
                <div><FileCode aria-hidden="true" /><strong>HTML / CSS / JS</strong><p>利用者のブラウザ</p></div>
                <span className="hoppy-connection" aria-hidden="true">↔</span>
                <div><Server aria-hidden="true" /><strong>Flask / Jinja</strong><p>Blueprint・画面生成</p></div>
                <span className="hoppy-connection" aria-hidden="true">↔</span>
                <div><Database aria-hidden="true" /><strong>MySQL / MariaDB</strong><p>データ管理</p></div>
              </div>
              <figcaption>システム構成の概要</figcaption>
            </figure>
            <dl className="hoppy-scale">
              <div><dt>フロントエンド（チーム）</dt><dd>19,581行</dd></div>
              <div><dt>バックエンド（チーム）</dt><dd>8,419行</dd></div>
              <div><dt>ドキュメント（チーム）</dt><dd>12冊 / 202頁</dd></div>
            </dl>
            <p className="hoppy-note">制作時のプロジェクト概要資料に記載されたチーム全体の規模です。</p>
            <div className="hoppy-engineering-detail">
              <section><h3>フォロー関係の扱い</h3><p>フォロー元とフォロー先のユーザーIDの関係をもとに、相手をフォローしているか、誰をフォローしているか、誰からフォローされているかを区別しました。重複や表示の整合性にも注意が必要でした。</p></section>
              <section><h3>投稿とユーザーの紐づけ</h3><p>投稿、いいね、コメントの関係を管理し、画面に反映する処理を担当しました。複数の機能が同じユーザー情報を参照するため、DB変更の共有や画面間の整合性を意識しました。</p></section>
            </div>
          </div>
          <div className="hoppy-tech"><h3>使用技術</h3><p>{technology.join(' / ')}</p></div>
        </section>

        <section className="hoppy-chapter hoppy-editorial hoppy-inner" id="hoppy-lessons" tabIndex={-1}>
          <div className="hoppy-editorial-copy"><p className="hoppy-kicker">振り返り</p><h2>設計とテストを、<br /><span className="hoppy-highlight">もっと早く。</span></h2>
          <p className="hoppy-reading">ウォーターフォール型で業界調査、要件定義、機能・画面・テーブル設計、実装、テストを進めました。後半は実装の遅れが目立ち、品質を担保する時間を十分に確保できませんでした。</p></div>
          <div className="hoppy-lessons">
            <section><h3>WBSと優先順位</h3><div><p>序盤は作業の粒度が粗く、優先順位が判断しにくかった。</p><p><strong>次に生かすこと：</strong>機能単位で作業・工数・テスト項目を具体化する。</p></div></section>
            <section><h3>データベース設計</h3><div><p>実装中にテーブル設計の考慮漏れが見つかり、変更が必要になった。変更点を共有できたことは継続したい。</p><p><strong>次に生かすこと：</strong>初期設計を具体化し、仕様変更の影響をチームで確認する。</p></div></section>
            <section><h3>品質とチーム開発</h3><div><p>全機能の試験を終えられず、GitHubでの競合や不具合対応の重複も発生した。</p><p><strong>次に生かすこと：</strong>レビュー・不具合の対応状況共有・自動テストを早期に計画し、ルーティングとロジック、DB操作の責務分離も改善する。</p></div></section>
          </div>
        </section>

        <section className="hoppy-chapter hoppy-result" id="hoppy-result" tabIndex={-1} aria-label="受賞・関連資料">
          <div className="hoppy-result-inner hoppy-inner">
            {awards.map(award => <div className="hoppy-result-award" key={award.date + award.prize}><strong className="hoppy-award-mark"><img src={laurelLeft} alt="" width={217} height={361} loading="lazy" /><span>{award.prize}<img className="hoppy-award-sparkle" src={sparkle} alt="" width={97} height={102} loading="lazy" /></span><img src={laurelRight} alt="" width={212} height={359} loading="lazy" /></strong><div><h2>{award.contest}</h2><p>{award.date} / チーム受賞</p>{project.link && <div className="hoppy-resource"><a className="hoppy-action" href={project.link.href} target="_blank" rel="noreferrer">{project.link.label}<ExternalLink aria-hidden="true" /></a></div>}</div></div>)}
            <footer className="hoppy-footer"><a className="hoppy-action hoppy-action-dark" href="#works">作品一覧へ<ArrowUpRight aria-hidden="true" /></a></footer>
          </div>
        </section>
      </div>
    </article>
  );
}
