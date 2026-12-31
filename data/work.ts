export type Work = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  image: string;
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
    image: '/image/image1.png',
    techs: ['Next.js', 'JavaScript', 'CSS Modules'],
    points: 'FireBase、GoogleApiを使ってどこでも使えるようにしています。'
  },
  {
    slug: 'ECsite',
    title: 'ゲームスキン販売サイト「SkinUri」',
    category: 'Python',
    summary: 'Flaskを使ったゲームのスキンを購入することが出来るサービス',
    description: 'FlaskとStripeを使ったサイトです。Stripeで実際にテスト決済できるところまで制作しました。',
    image: '/image/image2.png',
    techs: ['Python/Flask', 'html/css', 'Stripe'],
    points: 'バックエンドのサーバー処理とフロント側の画面テンプレートを連携させる土台作りや、チームでの共同開発を経験しました。'
  },
  {
    slug: 'hololive-fan-site',
    title: 'ホロライブ非公式ファンサイト',
    category: 'Webデザイン',
    summary: 'ホロライブの非公式ファンサイト',
    description: 'ホロライブの魅力を分かりやすく伝えられるよう、トップページやタレント紹介の構成を考えて制作しました。',
    image: '/image/image3.png',
    techs: ['HTML', 'CSS', 'JavaScript'],
    points: '公式サイトのようなファンにとって見やすいレイアウトと導線を意識し制作しました。'
  },
  {
    slug: 'station-ec-site',
    title: '駅のECサイト',
    category: 'ECサイト',
    summary: '駅を購入できるECサイト',
    description: '今までにないECサイトを作りたく、駅を買うECサイトを作成しました。',
    image: '/image/image4.png',
    techs: ['HTML', 'CSS', 'JavaScript'],
    points: '商品情報を見やすく整理し、ユーザーが目的の商品へスムーズにアクセスできる画面設計を意識しました。'
  },
  {
    slug: 'oozora-subaru-fan-site',
    title: '大空スバル非公式ファンサイト',
    category: 'Webデザイン',
    summary: '一年生の時に制作した、大空スバルの非公式ファンサイト',
    description: `大空スバルのプロフィールや配信や魅力を紹介するサイトを制作しました。
    学校が始まってすぐの時に作っているので初心者らしいデザインやそんな中でも見やすいように作りました。`,
    image: '/image/image5.png',
    techs: ['HTML', 'CSS', 'JavaScript'],
    points: 'Web制作の基礎であるページ構成、デザイン、コーディングを一通り経験し、誰でも伝わりコンセプトを持ったサイトになるように工夫しました。'
  }
];
