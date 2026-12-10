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
    </section>
  );
}
