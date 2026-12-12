import vclJoyconHolder from '../assets/vcl-joycon-holder.jpeg';
import vclMarkerGripSide from '../assets/vcl-marker-grip-side.jpeg';
import vclMarkerGripFront from '../assets/vcl-marker-grip-front.jpeg';
import vclMarkerGripVariants from '../assets/vcl-marker-grip-variants.jpeg';
import vclMarkerCubeConcept from '../assets/vcl-marker-cube-concept.webp';
import vclLettering from '../assets/vcl-lettering.webp';
import vclNfcTag from '../assets/vcl-nfc-tag.jpeg';
import vclNfcGuide from '../assets/vcl-nfc-guide.png';
import perspectiveCover from '../assets/perspective-thumbnail.webp';
import perspectiveRegister from '../assets/perspective-register.png';
import perspectiveRate from '../assets/perspective-qr-rate.png';
import omoiPreview from '../assets/omoi-preview.png';
import omoiOblique from '../assets/omoi-oblique.png';
import omoiWorkflow from '../assets/omoi-workflow.png';
import omoiMobileEdit from '../assets/omoi-mobile-edit.png';
import {
  BarChart3,
  BadgeCheck,
  Boxes,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Database,
  FlaskConical,
  Handshake,
  Headphones,
  MessageSquareHeart,
  Network,
  Trophy,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import hoppyCommunityImage from '../assets/hoppy-community.png';
import hoppyListingConfirmImage from '../assets/hoppy-listing-confirm.png';
import hoppyOverviewImage from '../assets/hoppy-overview.png';
import hoppyQaThreadImage from '../assets/hoppy-qa-thread.png';
import hoppyUserProfileImage from '../assets/hoppy-user-profile.png';
import t3OperationsImage from '../assets/t3-operations.png';
import t3TeaBridgeImage from '../assets/t3-tea-bridge.png';
import vclApriltagControllerSpecImage from '../assets/vcl-apriltag-controller-spec.jpg';
import vclApriltagPrintedBackImage from '../assets/vcl-apriltag-printed-back.jpg';
import vclApriltagPrintedFrontImage from '../assets/vcl-apriltag-printed-front.jpg';
import vclConnectionGuideImage from '../assets/vcl-connection-guide.png';
import vclDashboardImage from '../assets/vcl-dashboard.png';
import vclExperienceImage from '../assets/vcl-experience-ui.png';
import vclHandposeColorControllerFrontImage from '../assets/vcl-handpose-color-controller-front.jpg';
import vclHandposeControllerGripImage from '../assets/vcl-handpose-controller-grip.jpg';
import vclHandposeGestureIterationImage from '../assets/vcl-handpose-gesture-iteration.jpg';
import vclLabFreeModeImage from '../assets/vcl-lab-free-mode.png';
import vclMarkerBandSpecImage from '../assets/vcl-marker-band-spec.jpg';
import vclMicrocontrollerPrototypeImage from '../assets/vcl-microcontroller-prototype.jpg';
import vclMultimarkerBandProposalImage from '../assets/vcl-multimarker-band-proposal.jpg';
import vclSelectModeImage from '../assets/vcl-select-mode.png';
import vclTrophyImage from '../assets/vcl-trophy.png';

import stage3d from '../assets/stage-real-3d.png';
import stagePlan from '../assets/stage-real-plan.png';

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type ProjectDetailSection = {
  eyebrow: string;
  title: string;
  body: string;
  points?: string[];
  media?: ProjectImage[];
};

export type ProjectFact = {
  label: string;
  value: string;
};

export type ProjectDetail = {
  lead: string;
  facts: ProjectFact[];
  sections: ProjectDetailSection[];
};

export type Project = {
  id: string;
  production: '個人制作' | 'チーム制作';
  title: string;
  eyebrow: string;
  summary: string;
  role: string;
  stack: string[];
  image?: ProjectImage;
  gallery?: ProjectImage[];
  link?: {
    href: string;
    label: string;
  };
  detail: ProjectDetail;
  Icon: LucideIcon;
};

export type SkillGroup = {
  title: string;
  projects: string[];
  description: string;
  items: string[];
  Icon: LucideIcon;
};

export type CertificationItem = {
  name: string;
  status: string;
};

export type CertificationGroup = {
  title: string;
  description: string;
  items: CertificationItem[];
  Icon: LucideIcon;
};

export type AwardItem = {
  date: string;
  contest: string;
  prize: string;
  project: string;
};

export const navigationItems = [
  { label: '作品', href: '#works' },
  { label: '受賞', href: '#awards' },
  { label: 'プロフィール', href: '#origin' },
  { label: '資格', href: '#certifications' },
  { label: '技術', href: '#skills' },
];

export const featuredProjects: Project[] = [
  {
    id: 'stage-builder',
    production: '個人制作',
    title: '舞台模型ビルダー',
    eyebrow: '技育博2026 Vol.2 出展',
    summary: '平台、階段、手すりなどの舞台部材をブラウザ上で配置し、平面図や3Dプリント用データへつなぐツールです。',
    role: '個人開発・企画・設計・実装',
    stack: ['JavaScript', 'HTML/CSS', 'Vite', 'Three.js', 'Python', 'Supabase', 'PDF.js', 'Manifold', 'Playwright'],
    link: { href: 'https://butai-model-builder-2026.vercel.app', label: '舞台模型ビルダーのデモを見る' },
    image: { src: stage3d, alt: '舞台模型ビルダーの3D配置画面', caption: '舞台部材を配置し、立体形状と配置チェックを確認する実画面' },
    gallery: [
      { src: stage3d, alt: '舞台模型ビルダーの3D配置画面', caption: '3D配置画面' },
      { src: stagePlan, alt: '舞台模型ビルダーの平面図画面', caption: '同じ舞台配置を平面図で確認' },
    ],
    detail: {
      lead: '舞台の形や高さを、作り始める前に立体で共有するためのツールです。寸法付きの定型部品を組み合わせ、印刷用データまでつなげます。',
      facts: [
        { label: '出展', value: '技育博2026 Vol.2' },
        { label: '部材', value: '35種類' },
        { label: '縮尺', value: '1/60・1/30・1/25' },
        { label: '出力', value: 'STL / 3MF / A3平面図PDF' },
      ],
      sections: [
        { eyebrow: '課題', title: '模型を作る時間から、舞台を検討する時間へ', body: '高校演劇での経験をもとに、紙やボードを切り出して模型を作る手間を減らし、舞台案を早く形にして相談できるツールを個人で設計・実装しました。' },
        { eyebrow: '設計', title: '実寸の部品カタログを共通の正本にする', body: '35種類の定型部品を実寸mmで管理し、1尺グリッドに配置します。Three.jsでの3D表示、2D Canvasでの平面図、印刷用データを同じ寸法・配置データから再生成することで、表示と出力の整合性を保つ設計にしました。' },
        { eyebrow: '実装', title: '編集・図面・クラウド保存をつなぐ', body: '移動、回転、複製、グループ化、Undo/Redo、JSON保存・読込を実装。PDF.jsで会場図PDFを読み込み、2点の実寸補正を行って配置を重ね、A3平面図を出力できます。Supabaseによる認証とクラウド保存では、RLSで本人の配置データにアクセスを限定しています。' },
        { eyebrow: '出力', title: '配置データからSTL・3MFを生成', body: '模型縮尺に合わせた出力に対応し、分解して印刷する場合は部品をプレートへ自動配置し、複数プレートはZIPにまとめます。組み上がり状態のまま出力する方法も用意しました。' },
        { eyebrow: '検証', title: '幾何配置と印刷データの妥当性を確認', body: '部品の重なり、浮き、支え不足、階段の天端ずれ、プレート範囲をチェックします。出力テストでは非有限座標、面積ゼロの面、非多様体、開いたエッジなどを検出します。実物の荷重・接合強度や印刷後の耐久性は自動判定の対象外です。' },
      ],
    },
    Icon: Boxes,
  },
  {
    id: 'perspective-ads',
    production: '個人制作',
    title: 'Perspective Ads',
    eyebrow: '技育展2026 / SHIFT賞',
    summary: '見る人が少し横に動くと、広告の奥に隠れた情報を発見できるインタラクティブ広告のプロトタイプです。',
    role: '個人制作・企画・設計・実装・発表',
    stack: ['OpenCV', 'MediaPipe', 'Python', 'FastAPI', 'Socket.IO', 'Three.js'],
    image: { src: perspectiveCover, alt: 'Perspective Adsの作品紹介ビジュアル', caption: '作品紹介ビジュアル（コンセプト）' },
    gallery: [
      { src: perspectiveRegister, alt: '広告の3画面を登録する管理機能', caption: '実画面：3つの広告表示内容を登録' },
      { src: perspectiveRate, alt: 'QRコードの出現率を設定する管理機能', caption: '実画面：QRコードの出現率を調整' },
    ],
    detail: {
      lead: '一方的に情報を届ける広告に、見る人から働きかける体験をつくる試みです。視点の移動を入力として、画面の奥に広がる3D空間の見え方をリアルタイムに変えます。',
      facts: [
        { label: '発表', value: '技育展2026 決勝大会' },
        { label: '体制', value: '個人制作' },
        { label: '受賞', value: 'スポンサー賞（株式会社SHIFT）' },
        { label: '形式', value: '動作するプロトタイプ' },
        { label: '入力', value: 'Webカメラによる視点推定' },
      ],
      sections: [
        { eyebrow: '担当', title: '企画から実装、発表まで一人で制作', body: '課題発見、企画、設計、プロトタイプの実装、発表資料の制作、決勝大会での発表まで、一人で担当しました。' },
        { eyebrow: '体験', title: '一歩ずれると、広告の奥が見える', body: '正面からは隠れている情報を、視点を変えることで自分から発見する広告体験を目指しました。' },
        { eyebrow: '実装', title: '人の視点を仮想空間のカメラ位置へ', body: 'Webカメラから顔・頭部位置を推定し、Off-Axis Projectionを用いてThree.js上の3D広告を描画します。' },
        { eyebrow: '検証', title: '探索する行動が生まれるか', body: '通常の広告との比較により、反応や身体移動、情報の発見につながるかを検証することが今後の課題です。' },
      ],
    },
    Icon: Code2,
  },
  {
    id: 'omoi',
    production: 'チーム制作',
    title: 'omoi',
    eyebrow: 'Tornado 2026 / NTTレゾナントテクノロジー賞',
    summary: '複数の写真に残った一つの思い出を、日常に置ける立体レイヤーアートへ再構成するプロダクトです。',
    role: 'チーム開発・物理出力エンジン／3Dプリント用データ変換',
    stack: ['Python', 'FastAPI', 'Pydantic', 'Pillow', 'NumPy', 'STL', 'React', 'TypeScript', 'Vite', 'Three.js', 'Firebase'],
    image: { src: omoiPreview, alt: 'omoiのレイヤーアート3Dプレビュー実画面', caption: '実画面：生成されたレイヤーアートの3Dプレビュー' },
    gallery: [
      { src: omoiPreview, alt: 'omoiの3Dプレビュー画面', caption: '3Dプレビュー' },
      { src: omoiOblique, alt: 'レイヤーアートを斜めから確認する画面', caption: '角度を変えてレイヤーの構造を確認' },
      { src: omoiMobileEdit, alt: 'スマートフォンでレイヤーを微調整する画面', caption: 'モバイルでの2D微調整' },
      { src: omoiWorkflow, alt: 'レイヤーアート制作の流れ', caption: '写真選択・調整・物理出力への流れ' },
    ],
    link: { href: 'https://omoi-506412.web.app/', label: 'omoiのデモを見る' },
    detail: {
      lead: '写真の枚数を増やすのではなく、一つの出来事を日常の中でふと振り返れる形にすることを目指しています。',
      facts: [
        { label: '受賞', value: 'Tornado 2026 / NTTレゾナントテクノロジー賞（チーム）' },
        { label: '担当', value: '物理出力・3Dプリント用データ変換' },
        { label: '名称', value: 'Our Memories, One Image' },
        { label: '対象', value: '子育て世代・家族' },
        { label: '形式', value: '立体レイヤーアート' },
      ],
      sections: [
        { eyebrow: '課題', title: '一枚ではなく、一つの思い出を残す', body: '複数の写真に分散して残る人物、場所、物などの断片を、一つの出来事として表現することを目指しています。' },
        { eyebrow: '体験設計', title: '写真から完成案、そして実物へ', body: 'AIが写真群から象徴的な要素を選び、レイヤー構成の完成案を作る体験を設計しています。3Dプレビューで確認し、必要に応じて調整してから物理作品へつなげます。' },
        { eyebrow: '設計思想', title: 'デジタルと物理を同じ作品データでつなぐ', body: '画面上の編集と物理出力が同じArtwork Dataを参照する構成を採用し、完成イメージと実物の違いを小さくすることを目指しています。' },
        { eyebrow: '担当', title: '物理出力エンジンを担当', body: 'チームの中で、Artwork Dataと透過レイヤー画像を受け取り、位置・大きさ・奥行き順を実寸に変換して、3Dプリント用部品と写真印刷データを生成するバックエンドの物理出力部分を担当しました。', points: ['Python / FastAPI / Pydanticによる入力解析', 'Pillow / NumPyでアルファチャンネルから輪郭を取得', '三角形メッシュによるSTL部品・番号付き台座の生成', '2L判のPDF・JPEGとZIP出力'] },
        { eyebrow: '実装', title: '画面のレイヤーを組み立てられる部品へ変換', body: '画像の透明度から外形を求め、輪郭余白、支持レール、タブを付けた一定厚の形状を三角形メッシュにしてSTLへ変換します。台座と部品の番号を対応させ、画面で決めた奥行き順を実物でも再現できるようにしています。' },
        { eyebrow: '検証', title: '作品データと実際の画像を照合', body: 'Artwork Dataの素材ID、画像形式、ピクセル寸法などを検証し、出力時の製造設定と組み立て情報をレポートに残す設計です。輪郭の分離など注意が必要な部品には警告を記録します。上記の使用技術にはチーム全体の構成も含み、本人の担当は物理出力側です。' },
      ],
    },
    Icon: Boxes,
  },

  {
    id: 'vcl',
    production: 'チーム制作',
    title: 'VCL / Virtual Chemistry Lab',
    eyebrow: '学内コンテスト 金賞',
    summary:
      '薬品を使わずに化学実験を体験できる学習システムです。',
    role:
      '画面設計、Joy-Con連携、チーム進行',
    stack: ['Node.js', 'Socket.IO', 'Three.js', 'Joy-Con', 'MediaPipe検証', 'AprilTag検証', 'Team Lead'],
    image: {
      src: vclExperienceImage,
      alt: 'VCLの実験体験UI。Joy-Con入力、化学実験の3D表現、進行状態の画面をまとめた資料',
      caption: 'Joy-Con入力、実験の3D表示、進行状態、学習進捗をまとめたVCLの画面資料',
    },
    gallery: [
      {
        src: vclExperienceImage,
        alt: 'VCLの実験体験UI。Joy-Con入力、化学実験の3D表現、進行状態の画面をまとめた資料',
        caption: 'Joy-Con入力、実験の3D表示、進行状態、学習進捗をまとめたVCLの画面資料',
      },
      {
        src: vclDashboardImage,
        alt: 'VCLのモード選択画面。チュートリアル、フリーモード、セレクトモードを選べる',
        caption: '学習の入り口として、チュートリアル、フリーモード、セレクトモードを選ぶ画面',
      },
      {
        src: vclSelectModeImage,
        alt: 'VCLの実験ライブラリ。実験カードから行いたい化学実験を選ぶ画面',
        caption: '実験ライブラリから、難易度や学習内容を見て実験を選ぶ画面',
      },
      {
        src: vclLabFreeModeImage,
        alt: 'VCLの3D実験画面。試験管とフラスコを表示し、実験の動きを確認できる',
        caption: '試験管とフラスコを3Dで表示し、Joy-Con操作と実験進行をつなぐ画面',
      },
      {
        src: vclTrophyImage,
        alt: 'VCLのトロフィー画面。実験達成状況と学習進捗を一覧で確認できる',
        caption: '実験の達成状況を残し、学習の進み具合を確認できるトロフィー画面',
      },
      {
        src: vclConnectionGuideImage,
        alt: 'VCLのJoy-Con接続ガイド。ペアリング、PC接続、動作確認の手順を示す',
        caption: 'Joy-Conの接続、動作確認、操作開始までの不安を減らすガイド画面',
      },
    ],
    detail: {
      lead:
        '化学実験の一連の流れを、実物の薬品を使わずにWeb上で体験できる学習システムです。操作して、反応を見て、結果と解説を確認するところまでを一つの体験として設計しました。',
      facts: [
        { label: '結果', value: 'HAL EVENT WEEK 金賞' },
        { label: '体制', value: '4人チーム / リーダー' },
        { label: '担当', value: '画面体験・フロントエンド' },
        { label: '入力', value: 'Joy-Con' },
        { label: '展示', value: '150名弱が投票・評価' },
      ],
      sections: [
        {
          eyebrow: '概要',
          title: '安全に実験の流れを体験する',
          body:
            '注ぐ、混ぜる、反応を見る、結果を確認するという化学実験の流れを、3D表現と画面遷移で再現しました。学習システムとして、ただ操作できるだけでなく、結果表示や解説まで自然につながることを重視しました。',
        },
        {
          eyebrow: '担当',
          title: '画面体験とチーム進行を担当',
          body:
            '4人チームのリーダーとして、企画整理、役割分担、技術選定、ドキュメント整理を担当しました。実装面では、Joy-Con入力と画面上の実験進行がつながる部分を中心に制作しました。',
          points: ['企画整理', '入力方式の検証', 'Joy-Con入力と画面連携', '進行処理と学習進捗の整理'],
        },
        {
          eyebrow: '判断',
          title: 'MediaPipe、AprilTag、マイコン案まで試す',
          body:
            '最初からJoy-Conだけに決めていたわけではありません。HAL内にAI学科がある環境もあり、MediaPipeで手のランドマークを取る案、AprilTagやカラーマーカーを使う案、マイコンとジャイロセンサーを使う案を検討しました。AprilTagはAIで検討図を起こし、3Dプリントした試作物でも確認しました。認識の安定性、展示での説明しやすさ、制作期間を比べ、最終的にJoy-Conを採用しました。',
          points: ['MediaPipeによる手認識案の検討', 'AprilTagマーカーのAI検討図と3Dプリント試作', 'マイコン・センサー案の検討', '展示で説明しやすい入力方式の比較'],
          media: [
            {
              src: vclHandposeControllerGripImage,
              alt: '手のランドマークでコントローラーの握り方を認識する検討図',
              caption: 'MediaPipeで手のランドマークを取り、握り方や傾きを入力に使う案を検討',
            },
            {
              src: vclHandposeColorControllerFrontImage,
              alt: '手のランドマークと色マーカーでコントローラーを認識する検討図',
              caption: '手認識と色マーカーを組み合わせる入力方式の検討イメージ',
            },
            {
              src: vclHandposeGestureIterationImage,
              alt: '手のランドマークから握り動作を読み取る検討イメージ',
              caption: '握り動作をランドマークの角度から読む案も試しました',
            },
            {
              src: vclMarkerBandSpecImage,
              alt: '試験管に貼るマルチマーカーバンドの寸法検討図',
              caption: '試験管の曲面でも見えるように、複数IDを帯状に配置する検討図',
            },
            {
              src: vclMultimarkerBandProposalImage,
              alt: '試験管用マルチマーカーバンドの仕組みとメリットをまとめた検討図',
              caption: '回転や歪みに強い認識方式として、マルチマーカーバンドを検討',
            },
            {
              src: vclApriltagControllerSpecImage,
              alt: 'AprilTagコントローラーの構造と制作方法の検討図',
              caption: 'AprilTagを3Dプリント部品に組み込み、磁石固定する構造を検討',
            },
            {
              src: vclApriltagPrintedFrontImage,
              alt: '3DプリントしたAprilTag試作物の表面',
              caption: 'AIで起こした構造案をもとに、3DプリントしたAprilTag試作物',
            },
            {
              src: vclApriltagPrintedBackImage,
              alt: '3DプリントしたAprilTag試作物の裏面',
              caption: '裏面の番号や固定方法も含め、展示で使えるか確認しました',
            },
            {
              src: vclMicrocontrollerPrototypeImage,
              alt: 'マイコンと配線を使った入力方式の試作',
              caption: 'マイコンとセンサーを使う入力方式も検討し、実装コストを比較',
            },
          ],
        },
        {
          eyebrow: '試作・検証',
          title: '入力デバイスを実物にして、画面との連携を確かめる',
          body: 'Joy-Conを収める容器型の部品や、マーカーを取り付けるグリップなど、入力デバイスの形状も試作しました。Joy-Con Dashboardでは、手元のJoy-Conの傾きに応じて画面上の試験管の向きが変化することを実機で確認しました。',
          points: ['Joy-Con用ホルダーの試作', 'マーカー付きグリップの形状検討', 'Joy-Conと3D表示の連携検証'],
          media: [
            { src: vclJoyconHolder, alt: "Joy-Conを収めた容器型ホルダーの試作", caption: "Joy-Conを容器型の部品に取り付けた試作物" },
            { src: vclMarkerGripSide, alt: "マーカー用グリップの側面", caption: "マーカーを取り付けるグリップの形状試作" },
            { src: vclMarkerGripFront, alt: "マーカー用グリップの正面", caption: "白黒パターンを取り付けたグリップの正面" },
            { src: vclMarkerGripVariants, alt: "大きさの異なるグリップ試作物", caption: "サイズの異なるマーカー付きグリップの試作" },
            { src: vclMarkerCubeConcept, alt: "オレンジ色のマーカー付き容器用部品の検討イメージ", caption: "マーカー配置の検討イメージ（実物写真ではない）" },
          ],
        },
        {
          eyebrow: '展示準備',
          title: '展示物と投票への導線も検討する',
          body: 'VCLの立体文字や、スマートフォンをNFCタグにかざして投票サイトへ進むための案内資料を用意しました。アプリの画面だけでなく、展示会場での体験も検討しています。',
          points: ['VCLの立体文字', 'NFCタグと投票サイトへの案内資料'],
          media: [
            { src: vclLettering, alt: "VCLの立体文字", caption: "展示用のVCL立体文字" },
            { src: vclNfcTag, alt: "NFCタグの実物", caption: "投票サイトへの導線として用意したNFCタグ" },
            { src: vclNfcGuide, alt: "HEWイベントNFCタグ運用ガイド", caption: "スマートフォンで投票サイトを開くための案内資料" },
          ],
        },
        {
          eyebrow: '展示',
          title: '名刺で展示への導線も試す',
          body:
            '学内展示では、作品を見に来てもらう導線として名刺も配りました。大きな効果までは期待していませんでしたが、実際に名刺を見て展示まで来てくれた人がいて、作品の伝え方まで試せたのは収穫でした。150名弱の人に投票・評価してもらい、学内コンテストで最も良い評価を受けました。',
          points: ['学内で作品名刺を配布', '名刺を見て展示に来た人を確認', '150名弱が投票・評価', '学内コンテストで金賞'],
        },
        {
          eyebrow: '成果',
          title: '学内発表で伝わる体験にまとめる',
          body:
            '操作、反応、結果表示、解説を一つの流れにまとめ、HAL EVENT WEEKで金賞を受賞しました。初期プロトタイプでも、化学実験の導線を動く形にしたことで銅賞を受賞しています。',
        },
      ],
    },
    Icon: FlaskConical,
  },
  {
    id: 'hoppy',
    production: 'チーム制作',
    title: 'Hoppy',
    eyebrow: 'Webシステム学内コンペ 銀賞',
    summary:
      '趣味道具を貸し借りできるWebサービスです。',
    role:
      'コミュニティ、Q&A、問い合わせ、FAQの機能実装',
    stack: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'Database Design'],
    image: {
      src: hoppyOverviewImage,
      alt: 'Hoppyの概要資料。趣味道具レンタルサービスの画面と主要機能をまとめたスライド',
      caption: '趣味道具レンタル、コミュニティ、Q&A、サポート機能をまとめたHoppyの概要資料',
    },
    gallery: [
      {
        src: hoppyOverviewImage,
        alt: 'Hoppyの概要資料。趣味道具レンタルサービスの画面と主要機能をまとめたスライド',
        caption: '趣味道具レンタル、コミュニティ、Q&A、サポート機能をまとめたHoppyの概要資料',
      },
      {
        src: hoppyCommunityImage,
        alt: 'Hoppyのコミュニティ投稿画面。体験共有、画像投稿、いいね、コメントを確認できる',
        caption: '趣味の体験共有、画像投稿、いいね、コメントまで扱うコミュニティ画面',
      },
      {
        src: hoppyQaThreadImage,
        alt: 'HoppyのQ&A画面。質問、回答、ベストアンサー、コメント投稿を確認できる',
        caption: 'レンタル前の不安を質問と回答で解消するQ&A詳細画面',
      },
      {
        src: hoppyListingConfirmImage,
        alt: 'Hoppyの出品確認画面。商品画像、レンタル価格、購入価格、タグ、説明を確認できる',
        caption: '商品画像、価格、タグ、説明を確認してから出品できる登録確認画面',
      },
      {
        src: hoppyUserProfileImage,
        alt: 'Hoppyのユーザープロフィール画面。公開商品と公開中のコミュニティ投稿を確認できる',
        caption: '公開中の商品とコミュニティ投稿をまとめて見られるユーザープロフィール画面',
      },
    ],
    detail: {
      lead:
        '趣味道具を貸し借りできるWebサービスです。発表資料では、趣味を始めたい人が「何を買えばいいか分からない」「いきなり出費するのが怖い」と感じる場面を課題に置きました。商品レンタルに加えて、投稿、Q&A、フォロー、問い合わせ、FAQ、利用ガイドまで含めて、最初の一歩を支える体験を目指しました。',
      facts: [
        { label: '結果', value: 'Webシステム学内コンペ 銀賞' },
        { label: '体制', value: '4人チーム' },
        { label: '期間', value: '7か月' },
        { label: '開発時間', value: 'チーム合計1044時間' },
        { label: '担当', value: '企画立案・資料作成・発表・実装' },
      ],
      sections: [
        {
          eyebrow: '概要',
          title: '趣味を始める前の不安まで扱う',
          body:
            'カメラ、アウトドア用品、楽器などを貸し借りできるサービスとして制作しました。レンタル機能だけではなく、利用前に質問したり、体験投稿から雰囲気を知ったり、困った時にサポートへ進める導線も含めています。',
        },
        {
          eyebrow: '担当',
          title: '企画立案から発表、実装まで担当',
          body:
            '趣味を始めたい人が最初に迷う点を整理し、チームで企画立案しました。発表資料の作成と発表も担当し、実装では投稿、画像投稿、いいね、コメント、Q&A、フォロー、お問い合わせ、FAQ、利用ガイドを担当しました。',
          points: ['企画立案', '発表資料作成・発表', '投稿・画像投稿', 'Q&A・フォロー', 'お問い合わせ・FAQ・利用ガイド'],
        },
        {
          eyebrow: '設計',
          title: '投稿とQ&Aを商品導線につなげる',
          body:
            '発表資料では、経験者の投稿やアドバイスによって初心者が安心して趣味を始められることをHoppyの特徴としていました。実装では、商品、ユーザー、投稿、質問、回答、問い合わせが別々に見えすぎないように、画面ごとの責務とデータのつながりを整理しました。',
        },
        {
          eyebrow: '判断',
          title: 'レンタル後購入と本人確認も検討',
          body:
            '企画立案では、レンタルして気に入った道具をそのまま購入できる選択肢や、ユーザー間取引の不安を減らす本人確認も検討しました。自分が担当したコミュニティ、Q&A、サポート機能も、レンタル前後の不安を減らす流れの中に位置づけています。',
        },
        {
          eyebrow: '成果',
          title: 'チーム合計1044時間の制作としてまとめる',
          body:
            '4人チームで7か月制作し、チーム合計開発時間は1044時間です。Webシステム学内コンペで銀賞を受賞しました。',
        },
      ],
    },
    link: {
      href: 'documents/hoppy-presentation.pdf',
      label: '発表資料を開く',
    },
    Icon: Boxes,
  },
  {
    id: 't3-tea-bridge',
    production: 'チーム制作',
    title: 'Tea Bridge / T3',
    eyebrow: 'テラッカソン10th 個人賞・チーム賞',
    summary:
      '日本茶農家と海外の買い手をつなぐプロトタイプです。',
    role:
      '流通・競合の調査、候補整理、商談管理画面の制作',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Google Places API', 'Codex'],
    image: {
      src: t3OperationsImage,
      alt: 'Tea Bridge / T3の運用画面。抹茶の調達を試飲、品質評価、サンプル依頼、商談まで整理する画面',
      caption: '抹茶の調達を、試飲、品質評価、サンプル依頼、商談まで整理する運用画面',
    },
    gallery: [
      {
        src: t3OperationsImage,
        alt: 'Tea Bridge / T3の運用画面。抹茶の調達を試飲、品質評価、サンプル依頼、商談まで整理する画面',
        caption: '抹茶の調達を、試飲、品質評価、サンプル依頼、商談まで整理する運用画面',
      },
      {
        src: t3TeaBridgeImage,
        alt: 'Tea Bridge / T3の理念ページ。茶畑の写真を背景に、日本茶農家と海外の買い手をつなぐコンセプトを伝えている',
        caption: '日本茶農家と海外の買い手をつなぐコンセプトを伝える理念ページ',
      },
    ],
    detail: {
      lead:
        '1日目の個人発表後、テーマ内で採択されたTea Bridge案へ合流して制作したWebプロトタイプです。日本茶農家と海外のカフェ・食品ブランドをつなぐ仕入れ相談所として、試飲、品質評価、輸出書類、サンプル依頼、商談までを同じ画面で進められる形を目指しました。',
      facts: [
        { label: '結果', value: 'テラッカソン10th 個人賞・チーム賞' },
        { label: '期間', value: '2026年4月-5月' },
        { label: '担当', value: '調査・候補整理・Webプロトタイプ' },
        { label: '参加経緯', value: '個人発表後、採択案へ合流' },
        { label: '対象', value: '日本茶農家と海外の買い手' },
      ],
      sections: [
        {
          eyebrow: '背景',
          title: '採択案に合流して当事者として進める',
          body:
            '1日目は各自が発表し、2日目以降はテーマごとに選ばれた案へ合流して制作しました。Tea Bridgeは自分の個人案ではありませんでしたが、合流後は自分ごととして調査と画面制作に入りました。その姿勢も評価され、個人賞を受賞しました。',
        },
        {
          eyebrow: '概要',
          title: '通販ではなく、商談前に整える場を作る',
          body:
            '抹茶を買う前に、用途、品質、認証、サンプル条件、農園の背景を確認できる場として設計しました。海外の買い手が商品一覧を見るだけで終わらず、比較、試飲、問い合わせ、商談へ進める導線を意識しています。',
        },
        {
          eyebrow: '調査',
          title: '流通と輸出支援の前提を調べる',
          body:
            'お茶の流通に中間業者が多い理由、農家単体で輸出する難しさ、FDA対応や残留農薬基準などの実務ハードルを調べました。競合調査では、買い切り型の輸出ではなく、農家を支援する形に近いサービスを比較しました。',
          points: ['中間業者・共同工場の役割調査', '輸出手続きと規制の整理', '競合サービスの比較', '事業モデルの検討'],
        },
        {
          eyebrow: '候補整理',
          title: '営業先候補を洗い出す',
          body:
            'Google Places APIは候補抽出の検証に使い、宇治市、宇治田原町、和束町周辺の茶農家や、カナダの日本茶・抹茶カフェを探す起点にしました。営業先として扱う情報は公式サイトなどの公開情報で再確認する前提で、Webサイトや連絡先の有無を整理しています。',
          points: ['国内茶農家候補の抽出', '海外抹茶カフェ候補の抽出', '公開情報での確認観点整理', '営業候補リサーチ'],
        },
        {
          eyebrow: '試作',
          title: '商談に進むための画面へ落とし込む',
          body:
            'Webプロトタイプでは、商品一覧、商品詳細、Tea Bridgeの理念ページ、農園ツアー、お問い合わせ、運用画面を制作しました。サンプル依頼、品質評価、用途別の提案、本人確認や事業者審査など、実際の商談前後に必要な情報を画面上で扱えるようにしました。',
          points: ['商品一覧・詳細画面', 'Tea Bridge理念ページ', 'サンプル依頼・品質評価UI', '農園ツアー・お問い合わせ導線'],
        },
        {
          eyebrow: 'AIの活用',
          title: 'Codexで実装の初速を上げる',
          body:
            'Webプロトタイプ制作ではCodexを使い、Next.jsの画面構成やUI実装の初速を上げました。チームの発表内容をどう画面に落とすか、どの機能を見せると商談の流れが伝わるかは、確認しながら調整しました。',
          points: ['Codexを使ったUI実装補助', 'Next.js画面の作成', '商談台帳UIへの落とし込み', '表示内容の確認と調整'],
        },
        {
          eyebrow: '成果',
          title: '発表内容を動く形で伝える',
          body:
            '合流したチーム案を、調査資料とWebプロトタイプの両方で伝えられる状態にしました。テラッカソン10thのkakeruXテーマで、チーム賞を受賞。個人賞では、自分の案ではないプロジェクトにも当事者意識を持って本気で取り組んだ姿勢を評価されました。',
        },
      ],
    },
    Icon: Handshake,
  },
  {
    id: 'data-award',
    production: 'チーム制作',
    title: '学生データ分析AWARD 2025',
    eyebrow: 'データ分析・課題提案',
    summary:
      '初対面の3人で豊島区の2040年問題を分析し、防災と定住に関する提案をまとめました。',
    role:
      '資料・データ整理、論点整理、発表構成',
    stack: ['ChatGPT', 'Claude Code', 'NotebookLM', 'Open Data', 'Presentation'],
    link: {
      href: 'https://techplay.jp/column/2101',
      label: 'インタビュー記事を読む',
    },
    detail: {
      lead:
        '東京・六本木で行われた1泊2日の合宿型コンテストです。初対面の3人チームで豊島区の2040年問題に取り組み、生成AIも使いながら配布資料、行政資料、オープンデータを読み込み、防災と定住の課題を提案へまとめました。',
      facts: [
        { label: '結果', value: '準優勝' },
        { label: '期間', value: '2026年3月7日-8日' },
        { label: '体制', value: '初対面の3人チーム' },
        { label: 'テーマ', value: '豊島区の2040年問題' },
      ],
      sections: [
        {
          eyebrow: '概要',
          title: '資料理解の初速を上げ、根拠を確認する',
          body:
            '当日発表されたテーマに対して、配布資料、行政資料、オープンデータを読み込みました。ChatGPT、Claude Code、NotebookLMなどで資料理解と仮説出しを進めつつ、数字の根拠や提案として通る筋はチームで確認しました。',
        },
        {
          eyebrow: '担当',
          title: '論点整理と発表ストーリーに参加',
          body:
            '大量の情報がある中で、使えそうな情報を短く共有しながら進めました。資料の読み込み、オープンデータの確認、解決策の方向性、発表ストーリーの組み立てに参加しました。',
          points: ['生成AIを使った資料理解', '資料・オープンデータの読み込み', '課題の論点整理', '発表ストーリーの組み立て'],
        },
        {
          eyebrow: '提案',
          title: '防災を仕組みとして残す提案へ',
          body:
            'チームとして、建物を強くするだけではなく、住民の入れ替わりが激しい都市でも防災知識が残る仕組みを考えました。防災情報のオンボーディング、集合住宅のリスクスコア公開、地域コミュニティ形成などを軸に提案しました。',
        },
        {
          eyebrow: '成果',
          title: '準優勝として評価される',
          body:
            '豊島区の2040年問題に対して、分析から提案発表までを短時間でまとめ、学生データ分析AWARD 2025で準優勝しました。取り組みはTECH PLAYのインタビュー記事でも紹介されています。',
        },
      ],
    },
    Icon: BarChart3,
  },
];

export const awardItems: AwardItem[] = [
  {
    date: '2026.11.28',
    contest: '技育展2026 決勝大会',
    prize: 'SHIFT賞（スポンサー賞）',
    project: 'Perspective Ads',
  },
  {
    date: '2026.10.05',
    contest: 'U22作品学内コンペ',
    prize: '銀賞',
    project: 'HAL大阪（学内）',
  },
  {
    date: '2026.09',
    contest: 'Tornado 2026',
    prize: 'NTTレゾナントテクノロジー賞（チーム）',
    project: 'omoi',
  },
  {
    date: '2026.08.26-28',
    contest: 'メディアリンク株式会社 3daysインターンシップ内ハッカソン',
    prize: 'チーム1位',
    project: 'Voice × AI 音声要約アプリ',
  },
  {
    date: '2026.05.30-31',
    contest: 'テラッカソン10th / kakeruXテーマ',
    prize: '個人賞',
    project: 'Tea Bridge',
  },
  {
    date: '2026.05.30-31',
    contest: 'テラッカソン10th / kakeruXテーマ',
    prize: 'チーム賞',
    project: 'Tea Bridge / T3',
  },
  {
    date: '2026.03.16',
    contest: 'Webシステム学内コンペ',
    prize: '銀賞',
    project: 'Hoppy',
  },
  {
    date: '2026.03.10',
    contest: 'HAL EVENT WEEK',
    prize: '金賞',
    project: 'VCL / Virtual Chemistry Lab',
  },
  {
    date: '2026.03.07-08',
    contest: '学生データ分析AWARD 2025',
    prize: '準優勝',
    project: '豊島区の2040年問題',
  },
  {
    date: '2025.10.15',
    contest: 'プロトタイプ開発',
    prize: '銅賞',
    project: 'VCL プロトタイプ',
  },
  {
    date: '2025.03.10',
    contest: 'HAL EVENT WEEK',
    prize: '技術力賞',
    project: 'Halter',
  },
  {
    date: '2024.10.07',
    contest: 'アーティストサイトデザイン学内コンペ',
    prize: '独創力賞',
    project: 'アーティストサイトデザイン',
  },
];

export const strengths = [
  {
    title: '使う人の迷いから考える',
    body:
      'VCLでは薬品を使わず実験できること、Hoppyでは初めてでも安心して借りられることを考えて画面や機能を作りました。',
    Icon: MessageSquareHeart,
  },
  {
    title: 'チームの動きを整える',
    body:
      'VCLの4人チームでは、進め方や担当を話し合いながら、リーダーとして制作を進めました。',
    Icon: Users,
  },
  {
    title: '伝え方を成果に変える',
    body:
      'コールセンターでは相手に合わせて説明を工夫し、日間ランキング1位になったことがあります。',
    Icon: Headphones,
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'フロントエンド',
    description: '操作画面と状態管理、コンポーネント設計。',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Vite', 'Tailwind CSS'],
    projects: ['stage-builder', 't3-tea-bridge'],
    Icon: Code2,
  },
  {
    title: 'バックエンド・API',
    description: 'Web機能、API、リアルタイム通信。',
    items: ['Python', 'Flask', 'FastAPI', 'Pydantic', 'Node.js', 'Socket.IO', 'Google Places API'],
    projects: ['omoi', 'hoppy', 'vcl', 'perspective-ads', 't3-tea-bridge'],
    Icon: Network,
  },
  {
    title: 'データベース・認証',
    description: 'データ設計と利用者ごとのアクセス制御。',
    items: ['SQL', 'MySQL / MariaDB', 'DB設計', 'Supabase', 'RLS'],
    projects: ['hoppy', 'stage-builder'],
    Icon: Database,
  },
  {
    title: '3D・データ出力',
    description: '画面上の形状を図面や物理部品へつなぐ。',
    items: ['Three.js', 'Manifold', 'PDF.js', 'STL / 3MF', '2D Canvas'],
    projects: ['stage-builder', 'omoi', 'vcl'],
    Icon: Boxes,
  },
  {
    title: '画像処理・認識',
    description: 'カメラ入力、画像の輪郭や座標の処理。',
    items: ['OpenCV', 'MediaPipe', 'Pillow', 'NumPy'],
    projects: ['perspective-ads', 'omoi'],
    Icon: BrainCircuit,
  },
  {
    title: '設計・品質管理',
    description: '要件・仕様の整理、実装と出力の検証。',
    items: ['Git / GitHub', 'Playwright', 'Test Plan', 'Docs', 'GitHub Actions'],
    projects: ['stage-builder', 'hoppy', 'vcl'],
    Icon: BadgeCheck,
  },
];

export const certificationGroups: CertificationGroup[] = [
  {
    title: 'クラウド・AI',
    description: 'クラウドと生成AIを、サービス名だけでなく概念から理解するために受験しました。',
    items: [
      { name: 'AWS Certified AI Practitioner', status: '合格' },
      { name: 'Google Cloud Digital Leader', status: '合格' },
      { name: 'AZ-900: Microsoft Azure Fundamentals', status: '合格' },
      { name: 'AI-901: Microsoft Azure AI Fundamentals', status: '合格' },
    ],
    Icon: BrainCircuit,
  },
  {
    title: 'Web・デザイン',
    description: '画面制作、情報設計、Webデザインの基礎を制作経験とつなげて確認しています。',
    items: [
      { name: 'ウェブデザイン技能検定 3級', status: '合格' },
      { name: 'Webデザイナー検定 エキスパート', status: '合格' },
      { name: 'Webデザイナー検定 ベーシック', status: '合格' },
      { name: 'J検 情報デザイン試験 上級', status: '合格' },
      { name: 'CGエンジニア検定 ベーシック', status: '合格' },
      { name: 'マルチメディア検定 エキスパート / ベーシック', status: '合格' },
    ],
    Icon: BadgeCheck,
  },
  {
    title: 'IT・システム',
    description: '情報処理、システム設計、プログラミング基礎の学習記録として整理しています。',
    items: [
      { name: '基本情報技術者試験 科目A免除試験', status: '合格' },
      { name: 'Python3エンジニア認定基礎試験', status: '合格' },
      { name: 'J検 情報システム試験 プログラミングスキル', status: '合格' },
      { name: 'J検 情報システム試験 基本スキル', status: '合格' },
      { name: 'J検 情報システム試験 システムデザインスキル', status: '合格' },
    ],
    Icon: Code2,
  },
  {
    title: 'その他',
    description: '発表、ビジネス基礎、現場対応の学習として、IT以外の講習も一部記載しています。',
    items: [
      { name: 'ビジネス能力検定ジョブパス 2級', status: '合格' },
      { name: 'プレゼン検定 準2級', status: '合格' },
      { name: '食品衛生責任者', status: '修了' },
      { name: '上級救命講習', status: '修了' },
    ],
    Icon: BriefcaseBusiness,
  },
];

export const contactNotes = ['2028年卒。React / TypeScriptでWebアプリを制作しています。'];

export const profileLinks = {
  github: 'https://github.com/indo40722',
  email: '',
};

export const awardIcon = Trophy;
