import { ArrowLeft, ArrowUpRight, ExternalLink, Trophy } from 'lucide-react';
import type { Project } from '../content/portfolio';
import { awardItems } from '../content/portfolio';
import overview from '../assets/hoppy-overview.png';
import community from '../assets/hoppy-community.png';
import questions from '../assets/hoppy-qa-thread.png';
import listing from '../assets/hoppy-listing-confirm.png';
import profile from '../assets/hoppy-user-profile.png';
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
  { src: questions, width: 1887, height: 1311, alt: 'HoppyのQ&A画面資料。質問、回答、回答入力欄', label: 'Q&A', caption: '趣味や道具の疑問を相談できる質問・回答画面の資料。' },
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

function ChapterTitle({ number, label, title }: { number: string; label: string; title: string }) {
  return <header className="hoppy-chapter-title"><p className="hoppy-kicker">{number} / {label}</p><h2>{title}</h2></header>;
}

export function HoppyStory({ project }: { project: Project }) {
  const awards = awardItems.filter(award => award.project === 'Hoppy');
  return (
    <article className="case-page hoppy-story" aria-labelledby="hoppy-title">
      <div className="hoppy-shell">
        <div className="hoppy-back"><a href="#works"><ArrowLeft aria-hidden="true" />作品一覧に戻る</a></div>
        <header className="hoppy-hero">
          <div className="hoppy-hero-copy">
            <p className="hoppy-kicker">TEAM PROJECT / WEB APPLICATION</p>
            <h1 id="hoppy-title">Hoppy</h1>
            <p className="hoppy-headline">趣味の最初の一歩を、<br />もっと気軽に。</p>
            <p className="hoppy-intro">{project.summary}</p>
            <div className="hoppy-hero-award"><Trophy aria-hidden="true" /><div>Webシステム学内コンペ<strong>銀賞</strong></div></div>
          </div>
          <div className="hoppy-hero-media">
            <figure className="hoppy-hero-main">
              <img src={profile} alt="Hoppyのプロフィール画面。趣味道具の商品一覧とコミュニティ投稿" width={1920} height={1080} fetchPriority="high" decoding="async" />
              <figcaption>実画面：商品とコミュニティ投稿</figcaption>
            </figure>
            <figure className="hoppy-hero-secondary">
              <img src={community} alt="Hoppyの体験投稿詳細画面" width={1920} height={1080} decoding="async" />
              <figcaption>体験投稿の実画面</figcaption>
            </figure>
          </div>
        </header>
        <dl className="hoppy-metrics">{metrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <div className="hoppy-role-strip"><span className="hoppy-kicker">担当</span><strong>{project.role}</strong></div>
        <nav className="hoppy-index" aria-label="Hoppyのページ内目次">
          {sections.map(([id, label]) => <button key={id} type="button" onClick={() => goToSection(id)}>{label}</button>)}
        </nav>

        <section className="hoppy-chapter" id="hoppy-background" tabIndex={-1}>
          <ChapterTitle number="01" label="BACKGROUND" title="買う前に、試したい。" />
          <div className="hoppy-background-grid">
            <div className="hoppy-reading">
              <p>{project.detail.lead}</p>
              <p>道具を選ぶための情報と、実際に試すための手段を、ひとつのサービスにまとめることを目指しました。</p>
            </div>
            <div className="hoppy-problem"><p className="hoppy-kicker">企画時に着目した課題</p><strong>初期費用</strong><strong>道具選びの不安</strong></div>
          </div>
        </section>

        <section className="hoppy-chapter" id="hoppy-experience" tabIndex={-1}>
          <ChapterTitle number="02" label="EXPERIENCE" title="知る。相談する。試してみる。" />
          <p className="hoppy-reading">体験投稿から趣味を知り、Q&Aで疑問を相談し、商品を探してレンタルを検討する。商品検索と取引だけでなく、その前後の迷いを減らす体験を考えました。</p>
          <ol className="hoppy-journey" aria-label="想定した利用の流れ">
            <li><span>01</span><strong>知る</strong><p>趣味の体験投稿を読む</p></li>
            <li><span>02</span><strong>相談する</strong><p>Q&Aで疑問を相談する</p></li>
            <li><span>03</span><strong>試す</strong><p>商品を探して借りる</p></li>
          </ol>
          <div className="hoppy-gallery">
            {screens.map((screen, i) => <figure className={i === screens.length - 1 ? 'hoppy-shot hoppy-shot-overview' : 'hoppy-shot'} key={screen.src}>
              <a href={screen.src} target="_blank" rel="noreferrer" aria-label={screen.label + 'の画像を拡大表示（新しいタブ）'}>
                <img src={screen.src} width={screen.width} height={screen.height} alt={screen.alt} loading="lazy" decoding="async" />
              </a>
              <figcaption><strong>{screen.label}<ArrowUpRight aria-hidden="true" /></strong><p>{screen.caption}</p></figcaption>
            </figure>)}
          </div>
          <p className="hoppy-note">企画ではレンタル後の購入や本人確認も検討しました。本人確認やベストアンサーなど、制作時の振り返りで未実装とされた機能は完成機能に含めていません。</p>
        </section>

        <section className="hoppy-chapter" id="hoppy-role" tabIndex={-1}>
          <ChapterTitle number="03" label="MY ROLE" title="コミュニティとサポートを担当。" />
          <p className="hoppy-reading">4人チームの中で、企画立案・発表資料作成・発表と、コミュニティおよびサポート機能の実装を担当しました。商品検索・取引・ユーザー管理などのチーム担当機能とのつながりも意識しました。</p>
          <div className="hoppy-scope">{scope.map(item => <section key={item.title}><h3>{item.title}</h3><p>{item.body}</p></section>)}</div>
        </section>

        <section className="hoppy-chapter" id="hoppy-engineering" tabIndex={-1}>
          <ChapterTitle number="04" label="ENGINEERING" title="機能ごとに分け、データでつなぐ。" />
          <p className="hoppy-reading">PythonのFlaskを使用し、Blueprintで機能単位にルーティングを分割しました。Jinjaのテンプレートで画面を生成し、MySQL/MariaDBでユーザー・商品・取引・投稿などのデータを扱う構成です。</p>
          <figure className="hoppy-architecture">
            <div className="hoppy-system" aria-label="Hoppyのシステム構成の概要">
              <div><span>CLIENT</span><strong>HTML / CSS / JS</strong><p>利用者のブラウザ</p></div>
              <span className="hoppy-connection" aria-hidden="true">↔</span>
              <div><span>SERVER</span><strong>Flask / Jinja</strong><p>Blueprint・画面生成</p></div>
              <span className="hoppy-connection" aria-hidden="true">↔</span>
              <div><span>DATABASE</span><strong>MySQL / MariaDB</strong><p>ユーザー・商品・投稿等</p></div>
            </div>
            <figcaption>確認できた技術構成の概念図。実際のテーブル定義・全構成を表したものではありません。</figcaption>
          </figure>
          <div className="hoppy-engineering-detail">
            <section><h3>フォロー関係の扱い</h3><p>フォロー元とフォロー先のユーザーIDの関係をもとに、相手をフォローしているか、誰をフォローしているか、誰からフォローされているかを区別しました。重複や表示の整合性にも注意が必要でした。</p></section>
            <section><h3>投稿とユーザーの紐づけ</h3><p>投稿、いいね、コメントの関係を管理し、画面に反映する処理を担当しました。複数の機能が同じユーザー情報を参照するため、DB変更の共有や画面間の整合性を意識しました。</p></section>
          </div>
          <dl className="hoppy-scale">
            <div><dt>フロントエンド（チーム）</dt><dd>19,581行</dd></div>
            <div><dt>バックエンド（チーム）</dt><dd>8,419行</dd></div>
            <div><dt>ドキュメント（チーム）</dt><dd>12冊 / 202頁</dd></div>
          </dl>
          <p className="hoppy-note">制作時のプロジェクト概要資料に記載されたチーム全体の規模です。</p>
        </section>

        <section className="hoppy-chapter" id="hoppy-lessons" tabIndex={-1}>
          <ChapterTitle number="05" label="LESSONS LEARNED" title="設計とテストを、もっと早く。" />
          <p className="hoppy-reading">ウォーターフォール型で業界調査、要件定義、機能・画面・テーブル設計、実装、テストを進めました。後半は実装の遅れが目立ち、品質を担保する時間を十分に確保できませんでした。</p>
          <div className="hoppy-lessons">
            <section><h3>WBSと優先順位</h3><div><p>序盤は作業の粒度が粗く、優先順位が判断しにくかった。</p><p><strong>次に生かすこと：</strong>機能単位で作業・工数・テスト項目を具体化する。</p></div></section>
            <section><h3>データベース設計</h3><div><p>実装中にテーブル設計の考慮漏れが見つかり、変更が必要になった。変更点を共有できたことは継続したい。</p><p><strong>次に生かすこと：</strong>初期設計を具体化し、仕様変更の影響をチームで確認する。</p></div></section>
            <section><h3>品質とチーム開発</h3><div><p>全機能の試験を終えられず、GitHubでの競合や不具合対応の重複も発生した。</p><p><strong>次に生かすこと：</strong>レビュー・不具合の対応状況共有・自動テストを早期に計画し、ルーティングとロジック、DB操作の責務分離も改善する。</p></div></section>
          </div>
        </section>

        <section className="hoppy-chapter hoppy-result" id="hoppy-result" tabIndex={-1}>
          <ChapterTitle number="06" label="RESULT" title="受賞・使用技術・関連資料" />
          {awards.map(award => <div className="hoppy-result-award" key={award.date + award.prize}><strong>{award.prize}</strong><div><h3>{award.contest}</h3><p>{award.date} / チーム受賞</p></div><Trophy aria-hidden="true" /></div>)}
          <div className="hoppy-tech"><h3>チーム全体の使用技術</h3><ul>{technology.map(item => <li key={item}>{item}</li>)}</ul></div>
          {project.link && <div className="hoppy-resource"><div><h3>Lessons Learned / 発表資料</h3><p>制作時の計画、成果、振り返りをまとめた資料。</p></div><a className="hoppy-action" href={project.link.href} target="_blank" rel="noreferrer">{project.link.label}<ExternalLink aria-hidden="true" /></a></div>}
        </section>
        <footer className="hoppy-footer"><h2>ほかの作品を見る。</h2><a className="hoppy-action hoppy-action-dark" href="#works">作品一覧へ<ArrowUpRight aria-hidden="true" /></a></footer>
      </div>
    </article>
  );
}
