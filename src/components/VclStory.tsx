import { useState, type ReactNode } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, RotateCcw, Trophy } from 'lucide-react';
import type { Project, ProjectImage, AwardItem } from '../content/portfolio';
import labImage from '../assets/vcl-lab-free-mode.png';
import joyconDemo from '../assets/vcl-joycon-demo.mp4?url';
import './vcl-story.css';

const chapters = [
  ['background', '背景'], ['experience', '体験'], ['prototypes', '試作と選定'],
  ['system', '技術設計'], ['product', '学習機能'], ['outcome', '成果・課題'],
] as const;

function jump(id: string) {
  const element = document.getElementById('vcl-' + id);
  element?.focus({ preventScroll: true });
  element?.scrollIntoView({ block: 'start' });
}

function Photo({ image }: { image: ProjectImage }) {
  return <figure className="vcl-photo">
    <a href={image.src} target="_blank" rel="noreferrer" aria-label={(image.caption ?? image.alt) + 'を拡大表示'}>
      <img src={image.src} alt={image.alt} loading="lazy" decoding="async"/>
    </a>
    <figcaption>{image.caption ?? image.alt}</figcaption>
  </figure>;
}

function OperationDemo() {
  const [tilt, setTilt] = useState(0);
  const [poured, setPoured] = useState(false);
  const [mix, setMix] = useState(0);
  const finished = mix === 100;
  const status = finished ? '操作完了。反応の演出と解説へ進みます。' : poured ? '注入完了。次は混ぜる操作です。' : '試験管を傾けてみてください。';
  function reset() { setTilt(0); setPoured(false); setMix(0); }
  return <div className="vcl-interactive">
    <div className="vcl-demo-stage">
      <div className="vcl-demo-hud"><span>VCL / INPUT DEMO</span><span>{finished ? 'COMPLETE' : poured ? 'MIX' : 'POUR'}</span></div>
      <svg viewBox="0 0 340 224" role="img" aria-label={'試験管の傾き ' + tilt + '度、混合進行度 ' + mix + '%'}>
        <defs><linearGradient id="vcl-liquid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#75edda"/><stop offset="1" stopColor="#159c9c"/></linearGradient></defs>
        <path d="M0 200H340 M0 214H340 M20 224L170 105 M100 224L170 105 M240 224L170 105 M320 224L170 105" fill="none" stroke="#304e5e" opacity=".7"/>
        <g transform={'translate(107 24) rotate(' + tilt + ' 16 59)'}>
          <path d="M0 0H32V98Q32 116 16 116Q0 116 0 98Z" fill="#b7e9fb" fillOpacity=".09" stroke="#ccebf5" strokeWidth="2"/>
          {!poured && <path d="M4 64H28V98Q28 112 16 112Q4 112 4 98Z" fill="#5db9e7" opacity=".85"/>}
          <ellipse cx="16" cy="0" rx="17" ry="4.5" fill="#183746" stroke="#ccebf5" strokeWidth="1.5"/>
        </g>
        {poured && tilt >= 75 && mix === 0 && <path d="M184 83Q206 91 211 112" fill="none" stroke="#72d7e8" strokeWidth="3" strokeDasharray="4 7"/>}
        <g transform="translate(169 111)">
          <path d="M28 0H56V32L82 79Q90 94 73 94H11Q-6 94 2 79L28 32Z" fill="#b7e9fb" fillOpacity=".09" stroke="#ccebf5" strokeWidth="2"/>
          <path d={poured ? 'M17 53H67L79 80Q85 90 72 90H12Q0 90 5 80Z' : 'M10 75H74L79 80Q85 90 72 90H12Q0 90 5 80Z'} fill={finished ? 'url(#vcl-liquid)' : '#4988b1'} opacity=".85"/>
          <ellipse cx="42" cy="0" rx="15" ry="4" fill="#183746" stroke="#ccebf5" strokeWidth="1.5"/>
          {Array.from({length: Math.floor(mix / 12.5)}, (_, i) => <circle key={i} cx={19 + (i * 19) % 48} cy={81 - (i * 13) % 31} r={2 + i % 3} fill="none" stroke="#d9fff7" strokeWidth="1.5"/>)}
        </g>
      </svg>
      <div className="vcl-demo-hud"><span>ANGLE {tilt}°</span><span>MIX {mix}%</span></div>
    </div>
    <div className="vcl-demo-controls">
      <p className="vcl-kicker">TRY IT YOURSELF / 操作モデル</p>
      <h3>傾けて、混ぜてみる。</h3>
      <div className="vcl-range-label"><label htmlFor="vcl-tilt">試験管の傾き</label><output htmlFor="vcl-tilt">{tilt}°</output></div>
      <input id="vcl-tilt" type="range" min="0" max="110" step="1" value={tilt} onChange={e => { const value = Number(e.target.value); setTilt(value); if (value >= 75) setPoured(true); }}/>
      <div className="vcl-range-ticks"><span>0°</span><span>110°</span></div>
      <div className="vcl-demo-buttons"><button type="button" className="vcl-primary" disabled={!poured || finished} onClick={() => setMix(value => Math.min(100, value + 20))}>振って混ぜる</button><button type="button" className="vcl-secondary" onClick={reset}><RotateCcw size={16} aria-hidden="true"/>リセット</button></div>
      <div className="vcl-meter" role="progressbar" aria-label="混合進行度" aria-valuenow={mix} aria-valuemin={0} aria-valuemax={100}><span style={{width: mix + '%'}}/></div>
      <p className="vcl-status" aria-live="polite">{status}</p>
      <small>仕組みを説明するための簡易デモです。実際の入力閾値・化学反応・Joy-Con接続を再現したものではありません。</small>
    </div>
  </div>;
}

export function VclStory({ project, awards, presentation }: { project: Project; awards: AwardItem[]; presentation: ReactNode }) {
  const gallery = project.gallery ?? [];
  const trials = project.detail.sections.find(s => s.eyebrow === '判断')?.media ?? [];
  const devices = project.detail.sections.find(s => s.eyebrow === '試作・検証')?.media ?? [];
  const exhibition = project.detail.sections.find(s => s.eyebrow === '展示準備')?.media ?? [];
  const methods = [
    { title: '手認識 / MediaPipe', type: '検討イメージ', description: '手指のランドマークから握り方や角度を取得する構想。照明・背景・検出の安定性に課題。', photos: trials.slice(0, 3) },
    { title: 'マーカー / AprilTag・色認識', type: '構想図と実物試作', description: '器具にマーカーを取り付けて姿勢を推定。曲面・回転・遮蔽への対応も検討した。', photos: [...trials.slice(3, 8), ...devices.slice(1)] },
    { title: 'マイコン / ジャイロ', type: '実物試作', description: '専用器具型の入力を目指したが、部品の準備やセンサー値の安定化が課題だった。', photos: trials.slice(8, 9) },
    { title: 'Joy-Con', type: '採用方式・実物試作', description: '既製の加速度・ジャイロセンサーを使い、専用筐体を完成させる前に操作体験を検証。Bluetooth接続の課題は残る。', photos: devices.slice(0, 1) },
  ];
  const [methodIndex, setMethodIndex] = useState(3);
  const [shotIndex, setShotIndex] = useState(0);
  const method = methods[methodIndex];
  const shot = gallery[shotIndex];
  return <article className="case-page case-vcl vcl-story">
    <div className="vcl-shell vcl-top"><a className="case-back" href="#works"><ArrowLeft aria-hidden="true"/>作品一覧に戻る</a><span>CASE STUDY / 2025–2026</span></div>
    <header className="vcl-hero">
      <div className="vcl-shell vcl-hero-grid">
        <div><p className="vcl-kicker">VCL / VIRTUAL CHEMISTRY LAB</p><h1>覚える化学から、<br/><em>体験する化学へ。</em></h1><p className="vcl-lead">Joy-Conを傾け、振り、反応を観察する。実物の実験を補う、小学校高学年から中学生向けの3D化学実験Web教材。</p><button type="button" className="vcl-primary" onClick={() => jump('experience')}>操作を体験する <ArrowDown size={18} aria-hidden="true"/></button><p className="vcl-honor"><Trophy size={19} aria-hidden="true"/> HAL EVENT WEEK 金賞</p></div>
        <figure className="vcl-hero-photo"><img src={labImage} alt="VCLの実際の3D実験室画面" fetchPriority="high"/><figcaption>実画面 / 3D LAB</figcaption></figure>
      </div>
    </header>
    <div className="vcl-shell vcl-meta"><dl>{[['体制','4人チーム・リーダー'],['制作期間','2025年8月 – 2026年7月'],['担当',project.role],['入力機器','Nintendo Joy-Con']].map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
    <nav className="vcl-shell vcl-index" aria-label="VCLページ内目次">{chapters.map(([id,label]) => <button key={id} type="button" onClick={() => jump(id)}>{label}<ArrowDown size={13} aria-hidden="true"/></button>)}</nav>
    <section id="vcl-background" tabIndex={-1} className="vcl-shell vcl-chapter vcl-background">
      <div><p className="vcl-kicker">01 / BACKGROUND</p><h2>文字だけでは、<br/>反応を想像しにくかった。</h2><p>化学を暗記して点数を取れても、実際に何が起こっているのかをイメージしづらかった経験が出発点です。自分で操作し、変化を観察することが理解のきっかけになるのではないかと考えました。</p></div>
      <div className="vcl-context"><div><span>01 / 学習</span><h3>知識と現象の距離</h3><p>覚えた反応を、自分の操作と目に見える変化につなげたい。</p></div><div><span>02 / 実験環境</span><h3>安全・準備・時間の制約</h3><p>実物を使う実験には設備や安全管理が必要。疑似体験で補うことを目指した。</p></div></div>
    </section>
    <section id="vcl-experience" tabIndex={-1} className="vcl-band"><div className="vcl-shell vcl-chapter">
      <p className="vcl-kicker">02 / EXPERIENCE</p><h2>手元の動きが、<br/>実験の操作になる。</h2><p className="vcl-reading">ボタンを押して結果を見るだけでなく、傾けて注ぐ、振って混ぜる、反応と解説を確認する流れを設計しました。</p>
      <OperationDemo/>
      <div className="vcl-video-grid"><figure><video controls playsInline preload="none" src={joyconDemo} poster={labImage} aria-label="Joy-Conと画面の入力連携を検証した動画"/><figcaption>Joy-Con Dashboardでの実機入力検証（約14秒）。</figcaption></figure><div><p className="vcl-kicker">REAL DEVICE TEST</p><h3>操作モデルだけでなく、<br/>実機でも確認。</h3><p>手元のJoy-Conの傾きと、画面上の試験管の動きが連携することを確認しました。実機映像は入力検証であり、学習効果の実証ではありません。</p></div></div>
    </div></section>
    <section id="vcl-prototypes" tabIndex={-1} className="vcl-shell vcl-chapter">
      <p className="vcl-kicker">03 / PROTOTYPING &amp; DECISION</p><h2>最初からJoy-Conを<br/>選んでいたわけではない。</h2><p className="vcl-reading">必要なのは「傾ける・振る」が安定して伝わる入力方式。複数の方式を試し、操作感、環境依存、開発・運用の負担を比較しました。以下は定性的な比較で、試作順や性能のランキングではありません。</p>
      <div className="vcl-method-buttons" aria-label="入力方式を切り替える">{methods.map((m,i) => <button key={m.title} type="button" aria-pressed={methodIndex === i} onClick={() => setMethodIndex(i)}><span>{String(i+1).padStart(2,'0')}</span>{m.title}{i === 3 && <small>採用</small>}</button>)}</div>
      <div className="vcl-method-detail"><div><p className="vcl-kicker">{method.type}</p><h3>{method.title}</h3><p>{method.description}</p></div><div className="vcl-photos">{method.photos.map(im => <Photo key={im.src} image={im}/>)}</div></div>
      <div className="vcl-decision"><h3>判断基準は、技術の新しさではなく体験。</h3><p>Joy-Conは専用器具そのものではありません。それでも、既製品で入力を取得できれば、本当に作りたい実験体験を先に検証できます。Unityも候補でしたが、チームの既存知識を生かせるWeb技術を選びました。</p></div>
    </section>
    <section id="vcl-system" tabIndex={-1} className="vcl-band"><div className="vcl-shell vcl-chapter">
      <p className="vcl-kicker">04 / ENGINEERING</p><h2>センサーの値を、<br/>使える操作に変える。</h2><p className="vcl-reading">Joy-ConのHID入力をNode.jsで解析し、Socket.IOでブラウザへ送信。Three.js上の器具の姿勢と実験進行につなぎます。</p>
      <ol className="vcl-flow">{[['Joy-Con','加速度・ジャイロ'],['Node.js / node-hid','入力解析・補正'],['Socket.IO','gyro-data イベント'],['Three.js','器具・操作・演出']].map(([title,body],i) => <li key={title}><span>{String(i+1).padStart(2,'0')}</span><h3>{title}</h3><p>{body}</p>{i<3 && <ArrowRight className="vcl-flow-arrow" aria-hidden="true"/>}</li>)}</ol>
      <div className="vcl-engineering">
        <section><p className="vcl-kicker">INPUT PROCESSING</p><h3>小さな揺れを抑える</h3><p>静止時の200サンプルからジャイロのオフセットを算出し、デッドゾーンと加速度・ジャイロの相補フィルタを用いて姿勢を推定します。</p><div className="vcl-wave"><svg viewBox="0 0 300 106" role="img" aria-label="センサー補正の概念図。実測波形ではない"><path d="M0 32H300 M0 86H300" stroke="#355463" strokeDasharray="3 4"/><path d="M0 29L10 43 20 21 30 39 40 24 50 37 60 25 70 40 80 30 90 16 100 30 110 20 120 31 130 17 140 23 150 11 160 24 170 13 180 24 190 15 200 29 210 16 220 31 230 19 240 32 250 24 260 38 270 24 280 39 290 29 300 35" fill="none" stroke="#8ba8b8" strokeWidth="1.6"/><path d="M0 85C35 86 58 85 85 80S130 70 155 70 195 76 220 79 270 88 300 88" fill="none" stroke="#5ce1cf" strokeWidth="2.4"/><text x="4" y="11" fontSize="9" fill="#adc4d1">RAW</text><text x="4" y="65" fontSize="9" fill="#5ce1cf">FILTERED</text></svg><small>補正の概念図（実測値ではない）</small></div></section>
        <section><p className="vcl-kicker">DATA-DRIVEN QUESTS</p><h3>実験ごとの直書きを減らす</h3><p>実験名・初期状態・使用物質・成功条件・演出・解説を共通のクエスト定義に集約。担当者が実験内容を追加しやすい構成を目指しました。</p><div className="vcl-code-model"><strong>quests.js</strong><div><code>実験の基本情報</code><code>初期状態・必要な操作</code><code>反応条件・演出</code><code>結果の解説・トロフィー</code></div><small>定義の役割を示した概念図</small></div></section>
      </div>
      <p className="vcl-note">バックエンドはController / Service / Repositoryに責務を分ける設計。一部の保存処理には未実装箇所があります。反応は定義済み条件・演出による表現で、分子レベルの化学シミュレーションではありません。</p>
    </div></section>
    <section id="vcl-product" tabIndex={-1} className="vcl-shell vcl-chapter">
      <p className="vcl-kicker">05 / LEARNING EXPERIENCE</p><h2>操作して終わりではなく、<br/>学びを振り返る。</h2><p className="vcl-reading">接続ガイドから実験、観察、解説、トロフィーまで。学校アカウントでは生徒の進捗を記録し、先生側で確認する構成も実装しました。</p>
      {shot && <div className="vcl-gallery"><Photo image={shot}/><div className="vcl-gallery-buttons" aria-label="主要画面を切り替える">{gallery.map((im,i) => <button key={im.src} type="button" aria-pressed={shotIndex===i} onClick={() => setShotIndex(i)}><img src={im.src} alt="" loading="lazy"/><span>{['体験全体','ホーム','実験選択','フリーモード','トロフィー','接続ガイド'][i] ?? im.alt}</span></button>)}</div></div>}
      <div className="vcl-feature-grid"><section><h3>セレクトモード</h3><p>定義済みの実験を選択し、操作条件を満たして観察結果と解説へ進む。</p></section><section><h3>フリーモード</h3><p>周期表から物質を選択。既知データや反応候補評価を利用し、条件依存の組み合わせは安易に断定しない設計。科学的精度は検証課題。</p></section><section><h3>学習記録</h3><p>学校アカウントの進捗・トロフィーをSupabaseへ。ゲストはトロフィーを端末内に保存する。</p></section></div>
    </section>
    <section id="vcl-outcome" tabIndex={-1} className="vcl-shell vcl-chapter vcl-outcome">
      <p className="vcl-kicker">06 / MY ROLE &amp; OUTCOME</p><h2>試し、判断し、<br/>チームで形にする。</h2><div className="vcl-role-grid"><div><h3>本人の担当</h3><p>4人チームのリーダーとして、企画・仕様整理、役割分担、入力方式の比較、技術選定、画面・Joy-Con連携、実験進行の設計に関わりました。各機能を一人で実装したわけではありません。</p><p>要件定義を専用デバイス前提からJoy-Con方式に更新し、実験定義の集約方針も整理しました。</p></div><div>{awards.map(a => <div className="vcl-award" key={a.date+a.prize+a.project}><Trophy aria-hidden="true"/><div><small>{a.contest} / {a.date}</small><h3>{a.prize}</h3><p>{a.project}</p></div></div>)}</div></div>
      <details className="vcl-exhibition"><summary>展示のための制作物・投票導線を見る</summary><p>立体文字やNFCタグによる投票案内も用意しました。展示会場で名刺を見て訪れた人がいたことを確認しました。</p><div className="vcl-photos">{exhibition.map(im => <Photo image={im} key={im.src}/>)}</div></details>
      <div className="vcl-limitations"><h3>まだ残っている課題</h3><div className="vcl-feature-grid"><section><h4>接続の安定性</h4><p>複数PCのある展示で接続が不安定な場合がありました。原因は未特定。外付けBluetooth機器の効果は未検証です。</p></section><section><h4>反応データの精度</h4><p>反応候補を評価する処理はあるものの、すべての組み合わせの正しさを保証できません。</p></section><section><h4>継続学習・検証</h4><p>ゲストと学校アカウントの履歴連携、端末間の引き継ぎ、学習効果の検証が今後の課題です。</p></section></div></div>
      <h3>チーム全体の使用技術</h3><ul className="vcl-stack">{['JavaScript','Three.js','Vite','Node.js','Express','node-hid','Socket.IO','Supabase','LocalStorage','Vitest','Playwright'].map(t => <li key={t}>{t}</li>)}</ul>
    </section>
    <section className="vcl-band"><div className="vcl-shell vcl-chapter"><p className="vcl-kicker">07 / SHOWCASE</p><h2>作品動画・制作記録</h2><div className="presentation-panel">{presentation}<div className="presentation-caption"><div><strong>VCL / Virtual Chemistry Lab</strong><p>作品紹介動画</p></div><a className="case-button" href="https://www.youtube.com/watch?v=tIwCEH7rwcs" target="_blank" rel="noreferrer">YouTubeで見る<ExternalLink aria-hidden="true"/></a></div></div><a className="vcl-record" href="https://github.com/indo40722/vcl-case-study" target="_blank" rel="noreferrer">公開用の制作記録を読む <ArrowUpRight aria-hidden="true"/></a><p className="vcl-note">チーム制作のため、ソースコード本体は非公開です。</p></div></section>
    <footer className="vcl-footer"><div className="vcl-shell"><div><p className="vcl-kicker">NEXT PROJECT</p><h2>ほかの作品を見る。</h2></div><a href="#works" className="vcl-primary">作品一覧へ <ArrowUpRight aria-hidden="true"/></a></div></footer>
  </article>;
}
