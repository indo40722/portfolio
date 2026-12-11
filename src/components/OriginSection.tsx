import theatre from '../assets/origin-theatre.png';
import stage from '../assets/origin-stage-builder.png';

export function OriginSection() {
  return (
    <section id="origin" className="origin-section" aria-labelledby="origin-title">
      <div className="section-shell">
        <div className="gallery-heading">
          <div>
            <p className="eyebrow">03 / MY ORIGIN</p>
            <h2 id="origin-title">Origin<span>.</span></h2>
          </div>
        </div>
        <div className="origin-layout">
          <div className="origin-copy">
            <h3 className="origin-headline"><span>演劇から始まった、</span><span>ものづくり。</span></h3>
            <div className="origin-story">
              <p>高校時代、演劇部で役者や脚本執筆、舞台装置の準備などを経験しました。</p>
              <p>活動する中で、準備や運営における情報共有などに不便を感じることがありました。こうした困りごとをデジタルの力で解決できないかと考えたことが、Web開発を学び始めたきっかけです。</p>
              <p>その経験をもとに、舞台模型の制作をブラウザ上で支援する<a href="#/works/stage-builder">舞台模型ビルダー</a>を個人で開発しました。</p>
              <p className="origin-conclusion">今は、課題を解決するだけでなく、今までにない体験をつくることにも挑戦しています。</p>
            </div>
            <ol className="origin-journey" aria-label="ものづくりの歩み">
              <li>THEATRE</li>
              <li>WEB DEVELOPMENT</li>
              <li>PRODUCTS</li>
            </ol>
          </div>
          <div className="origin-collage">
            <figure className="origin-theatre-photo">
              <img src={theatre} alt="緑色の照明とスモークに包まれた高校時代の演劇活動の舞台" width={500} height={500} loading="eager" decoding="async" />
              <figcaption>高校時代の演劇活動</figcaption>
            </figure>
            <figure className="origin-project-photo">
              <a href="#/works/stage-builder" aria-label="舞台模型ビルダーの作品詳細を見る">
                <img src={stage} alt="平台や階段を3D画面で組み立てた舞台模型ビルダーの実画面" width={1920} height={1200} loading="lazy" decoding="async" />
              </a>
              <figcaption>舞台模型ビルダー <span aria-hidden="true">↗</span></figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
