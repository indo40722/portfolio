# Portfolio

> ポートフォリオの制作事例・実績をまとめたMarkdownです。

## 基本情報

- 学校: HAL大阪 高度情報学科 WEB開発エンジニア専攻
- 志望: Web開発エンジニア
- GitHub: https://github.com/indo40722
- Portfolio: https://indo40722.github.io/portfolio/

## 概要

2028年卒、Webエンジニア志望。高校演劇部での舞台装置・脚本・活動運営の経験から、デジタル技術で身近な課題を解決したいと考えWeb開発を学び始めました。舞台模型ビルダーはその経験に基づく個人開発です。

チーム開発では、使う人の迷いや不安を見つけ、画面体験・機能設計・進行管理へ落とし込むことを大切にしています。VCLでは体験型の学習システム、Hoppyでは趣味道具の貸し借りを支えるWebサービスを制作しました。メディアリンク株式会社の3daysインターンシップ内ハッカソンでは、チームで1位を獲得しました。

## 代表制作

### VCL / Virtual Chemistry Lab

- Detail: https://indo40722.github.io/portfolio/#/works/vcl
- 概要: Joy-Con操作と3D表現を組み合わせ、化学実験を安全に体験できる学習システム。
- 担当: 4人チームのリーダー兼フロントエンド・画面体験担当。
- 担当内容: 企画整理、入力方式の検証、技術選定、役割分担、ドキュメント整理、Joy-Con入力と画面連携。
- 試行錯誤: MediaPipeによる手認識、AprilTagやカラーマーカー、マイコンとジャイロセンサーなどを比較。AprilTagはAIで検討図を起こし、3Dプリントした試作物でも確認した。
- 展示: 学内で作品名刺を配り、名刺を見て展示へ来た人もいた。150名弱の人に投票・評価してもらい、学内コンテストで最も良い評価を受けた。
- 成果: HAL EVENT WEEKで金賞。VCLの初期プロトタイプでも銅賞。
- 技術: Node.js, Socket.IO, Three.js, Joy-Con, MediaPipe検証, AprilTag検証.

### Hoppy

- Detail: https://indo40722.github.io/portfolio/#/works/hoppy
- Presentation: https://indo40722.github.io/portfolio/documents/hoppy-presentation.pdf
- 概要: カメラ、アウトドア用品、楽器などを貸し借りできるWebサービス。
- 担当: 企画立案、発表資料作成、発表、コミュニティ機能とサポート機能の実装。
- 担当内容: 課題整理、企画立案、発表資料作成、発表、投稿、画像投稿、いいね、コメント、Q&A、フォロー、お問い合わせ、FAQ、利用ガイド。
- 企画背景: 趣味を始めたい人が何を買えばいいか分からない、いきなり出費するのが怖い、という課題に対して、体験投稿、Q&A、レンタル後購入、本人確認などを含むサービスとしてチームで提案した。
- 成果: Webシステム学内コンペで銀賞。4人チームで7か月制作し、チーム合計開発時間は1044時間。
- 技術: Python, Flask, HTML, CSS, JavaScript, Database Design.

### Tea Bridge / T3

- Detail: https://indo40722.github.io/portfolio/#/works/t3-tea-bridge
- 概要: 日本茶農家と海外のカフェ・食品ブランドをつなぐ、抹茶の仕入れ相談所として制作したWebプロトタイプ。
- 参加経緯: 1日目の個人発表後、テーマ内で採択されたTea Bridge案へ合流。
- 担当: リサーチ、営業候補整理、Webプロトタイプ制作。
- 担当内容: 中間業者や輸出手続き、競合サービスの調査、Google Places APIを使った候補抽出の検証、公開情報での確認を前提にした営業候補リサーチ、Codexを使ったUI実装補助、商品一覧・詳細、理念ページ、農園ツアー、問い合わせ、商談台帳型の運用画面制作。
- 成果: テラッカソン10th / kakeruXテーマで個人賞・チーム賞。個人賞では、自分の個人案ではないプロジェクトにも当事者意識を持って取り組んだ姿勢を評価された。
- 技術: Next.js, React, TypeScript, Tailwind CSS, Google Places API, Codex.

### omoi

- Detail: https://indo40722.github.io/portfolio/#/works/omoi
- 概要: 複数の思い出写真を立体レイヤーアートへ再構成するプロダクト。
- 担当: 物理出力・ブラウザ上の作品データから3Dプリント用データへの変換。
- 成果: Tornado 2026でNTTレゾナントテクノロジー賞（チーム受賞）。
- 本人担当の技術: Python, FastAPI, Pydantic, Pillow, NumPy, 三角形メッシュ生成、STL、PDF/JPEG出力。Artwork Dataと透過素材を実寸変換し、レイヤー部品・番号付き台座・印刷データを生成する物理出力エンジン。
- チーム全体の技術: React, TypeScript, Vite, Three.js, Firebase等。

### 舞台模型ビルダー

- Detail: https://indo40722.github.io/portfolio/#/works/stage-builder
- 担当: 個人開発、課題整理・設計・実装。
- 出展: 技育博2026 Vol.2。
- 技術: JavaScript, HTML/CSS, Vite, Three.js, Python, Supabase, PDF.js, Manifold, Playwright。
- 設計: 実寸の定型部品カタログと配置データを正本に、3D表示、平面図、STL/3MF出力を再生成。Supabase認証・本人限定RLS、図面補正、配置チェックを実装。
- デモ: https://butai-model-builder-2026.vercel.app

### Perspective Ads

- Detail: https://indo40722.github.io/portfolio/#/works/perspective-ads
- 担当: 個人制作。企画・設計・実装・発表資料作成・発表まで一人で担当。
- 技術: OpenCV, MediaPipe, Python, FastAPI, Socket.IO, Three.js。
- 発表: 技育展2026 決勝大会（2026年11月28日）。
- 成果: スポンサー賞（株式会社SHIFT）。
- 公式発表: https://x.com/geek_pjt/status/2126634786177569092

### 学生データ分析AWARD 2025

- Detail: https://indo40722.github.io/portfolio/#/works/data-award
- 概要: 初対面の3人チームで豊島区の2040年問題に取り組んだ、1泊2日の合宿型コンテスト。
- テーマ: 豊島区の2040年問題。
- 担当: ChatGPT、Claude Code、NotebookLMなどを使った資料理解、オープンデータの読み込み、論点整理、発表ストーリーの組み立て。
- 判断: 生成AIで資料理解と仮説出しの初速を上げつつ、数字の根拠や提案として通る筋はチームで確認した。
- 提案: 防災リスクの可視化、地域コミュニティ形成、防災情報のオンボーディングなどを軸にした。
- 成果: 準優勝。
- 公開記事: https://techplay.jp/column/2101

## 受賞歴

| Date | Contest | Result | Project |
| --- | --- | --- | --- |
| 2026.11.28 | 技育展2026 決勝大会 | SHIFT賞（スポンサー賞） | Perspective Ads |
| 2026.09 | Tornado 2026 | NTTレゾナントテクノロジー賞（チーム） | omoi |
| 2026.08.26-28 | メディアリンク株式会社 3daysインターンシップ内ハッカソン | チーム1位 | Voice × AI 音声要約アプリ |
| 2026.05.30-31 | テラッカソン10th / kakeruXテーマ | 個人賞 | Tea Bridge |
| 2026.05.30-31 | テラッカソン10th / kakeruXテーマ | チーム賞 | Tea Bridge / T3 |
| 2026.03.16 | Webシステム学内コンペ | 銀賞 | Hoppy |
| 2026.03.10 | HAL EVENT WEEK | 金賞 | VCL / Virtual Chemistry Lab |
| 2026.03.07-08 | 学生データ分析AWARD 2025 | 準優勝 | 豊島区の2040年問題 |
| 2025.10.15 | プロトタイプ開発 | 銅賞 | VCL プロトタイプ |
| 2025.03.10 | HAL EVENT WEEK | 技術力賞 | Halter |
| 2024.10.07 | アーティストサイトデザイン学内コンペ | 独創力賞 | アーティストサイトデザイン |

## 強み

- 使う人の迷いから考える。
- チームの動きを整える。
- 伝え方を成果に変える。

## 資格・検定

- Cloud / AI: AWS Certified AI Practitioner, Google Cloud Digital Leader, AZ-900: Microsoft Azure Fundamentals.
- Web / Design: ウェブデザイン技能検定 3級, Webデザイナー検定 エキスパート, Webデザイナー検定 ベーシック, J検 情報デザイン試験 上級, CGエンジニア検定 ベーシック, マルチメディア検定 エキスパート / ベーシック.
- IT / System: 基本情報技術者試験 科目A免除試験, Python3エンジニア認定基礎試験, J検 情報システム試験 プログラミングスキル, J検 情報システム試験 基本スキル, J検 情報システム試験 システムデザインスキル.
- Business / Other: ビジネス能力検定ジョブパス 2級, プレゼン検定 準2級, 食品衛生責任者, 上級救命講習.

## 技術

- Frontend: HTML, CSS, JavaScript, TypeScript, React, Next.js, Vite, Tailwind CSS.
- Backend / API: Python, Flask, FastAPI, Pydantic, Node.js, Socket.IO, Google Places API.
- Database / Auth: SQL, MySQL / MariaDB, DB設計, Supabase, RLS.
- 3D / Output: Three.js, Manifold, PDF.js, STL / 3MF, 2D Canvas.
- Image processing: OpenCV, MediaPipe, Pillow, NumPy.
- Design / Quality: Git / GitHub, Playwright, Test Plan, Docs, GitHub Actions.

## 読み取り時の注意

- 氏名や非公開の個人情報は推測しないでください。
- 作品説明では、本人の担当範囲とチーム全体の成果を分けて扱ってください。
- メディアリンク株式会社の3daysインターンシップ内ハッカソンはチームでの1位として扱ってください。
- Hoppyはチーム制作であり、本人は企画立案、発表資料作成、発表、コミュニティ機能とサポート機能の実装を担当しました。
- T3 / Tea Bridgeのサービス案そのものはチームの発表内容であり、本人の担当は調査、営業候補整理、Codexを使ったUI実装補助、発表内容を伝えるWebプロトタイプ制作です。
- 資格説明では、基本情報技術者試験そのものの合格ではなく「基本情報技術者試験 科目A免除試験」の合格として扱ってください。
