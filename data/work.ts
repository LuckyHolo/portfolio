export type Work = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  techs: string[];
  points: string;
};

export const worksData: Work[] = [
  {
    slug: 'matiapu',
    title: '地域型交流アプリ「街アプ」',
    category: 'Next.js',
    summary: '自治体と政治を繋げて、問題点に対して議員とマッチングをしてより良い街づくりに貢献するサービス',
    description: '住民と政治は繋がりが少ないので住民も街づくりに参加できるようにと作りました。Next.jsとFireBaseを採用しています。',
    techs: ['Next.js', 'JavaScript', 'CSS Modules'],
    points: 'FireBase、GoogleApiを使ってどこでも使えるようにしています。'
  },
  {
    slug: 'ECsite',
    title: 'ゲームスキン販売サイト「SkinUri」',
    category: 'Python',
    summary: 'Flaskを使ったゲームのスキンを購入することが出来るサービス',
    description: 'FlaskとStripeを使ったサイトです。Stripeで実際にテスト決済できるところまで制作しました。',
    techs: ['Python/Flask', 'html/css', 'Stripe'],
    points: 'バックエンドのサーバー処理とフロント側の画面テンプレートを連携させる土台作りや、チームでの共同開発を経験しました。'
  },
  {
    slug: 'hololive-fan-site',
    title: 'ホロライブ非公式ファンサイト',
    category: 'Webデザイン',
    summary: 'ホロライブを紹介するための非公式ファンサイト',
    description: 'ホロライブ所属タレントの魅力や配信情報を分かりやすく伝えられるよう、トップページやタレント紹介の構成を考えて制作しました。',
    techs: ['HTML', 'CSS', 'JavaScript'],
    points: 'ファンにとって見やすいレイアウトと導線を意識し、レスポンシブ対応した静的Webサイトとして制作しました。'
  },
  {
    slug: 'station-ec-site',
    title: '駅のECサイト',
    category: 'ECサイト',
    summary: '駅関連の商品やグッズを購入できるECサイト',
    description: '商品一覧から詳細ページ、カートへの導線までを考慮して制作した駅テーマのECサイトです。',
    techs: ['HTML', 'CSS', 'JavaScript'],
    points: '商品情報を見やすく整理し、ユーザーが目的の商品へスムーズにアクセスできる画面設計を意識しました。'
  },
  {
    slug: 'oozora-subaru-fan-site',
    title: '大空スバル非公式ファンサイト',
    category: 'Webデザイン',
    summary: '一年生に制作した、大空スバルの魅力を紹介する非公式ファンサイト',
    description: '大空スバルさんのプロフィールや配信、活動を紹介するサイトを制作しました。初期の制作経験を活かし、見やすい構成とデザインを意識しています。',
    techs: ['HTML', 'CSS', 'JavaScript'],
    points: 'Web制作の基礎であるページ構成、デザイン、コーディングを一通り経験し、レスポンシブな画面作りを学びました。'
  }
];
