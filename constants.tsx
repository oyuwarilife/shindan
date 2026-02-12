import { Question, TypeDetail } from './types';
import { 
  User, 
  ClipboardList, 
  HeartHandshake, 
  PenTool, 
  Smartphone, 
  GraduationCap, 
  Scissors, 
  Coffee 
} from 'lucide-react';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    title: "Q1. 働き方の好み",
    text: "あなたはどちらの働き方が心地いいですか？",
    options: [
      { id: 'A', label: "一人で黙々と作業する", impacts: [{ typeId: 'solo', score: 2 }] },
      { id: 'B', label: "人と関わりながら進める", impacts: [{ typeId: 'empath', score: 1 }, { typeId: 'teacher', score: 1 }] },
      { id: 'C', label: "どちらでもない", impacts: [] },
    ]
  },
  {
    id: 2,
    title: "Q2. 得意な作業スタイル",
    text: "次のうち、あなたが得意なのはどちらですか？",
    options: [
      { id: 'A', label: "正確さを求められる作業", impacts: [{ typeId: 'solo', score: 2 }] },
      { id: 'B', label: "スピードを求められる作業", impacts: [{ typeId: 'maker', score: 1 }] },
      { id: 'C', label: "どちらでもない", impacts: [] },
    ]
  },
  {
    id: 3,
    title: "Q3. 整理整頓・段取り",
    text: "家事や日常生活で、段取りを組んだり仕組み化するのは得意ですか？",
    options: [
      { id: 'A', label: "得意で、よくやっている", impacts: [{ typeId: 'organizer', score: 3 }] },
      { id: 'B', label: "普通", impacts: [] },
      { id: 'C', label: "苦手", impacts: [] },
    ]
  },
  {
    id: 4,
    title: "Q4. 文章を書くこと",
    text: "文章を書くこと（メモ、日記、SNS投稿など）は好きですか？",
    options: [
      { id: 'A', label: "好き・得意", impacts: [{ typeId: 'writer', score: 3 }] },
      { id: 'B', label: "普通", impacts: [] },
      { id: 'C', label: "苦手・嫌い", impacts: [] },
    ]
  },
  {
    id: 5,
    title: "Q5. 人の相談を聞くこと",
    text: "人の悩みや相談を聞くことについて、どう感じますか？",
    options: [
      { id: 'A', label: "好き・苦にならない", impacts: [{ typeId: 'empath', score: 3 }] },
      { id: 'B', label: "普通", impacts: [] },
      { id: 'C', label: "疲れる・引きずる", impacts: [{ typeId: 'solo', score: 1 }] },
    ]
  },
  {
    id: 6,
    title: "Q6. 説明・教えること",
    text: "人に何かを説明したり教えたりするのは得意ですか？",
    options: [
      { id: 'A', label: "得意・好き", impacts: [{ typeId: 'teacher', score: 3 }, { typeId: 'writer', score: 1 }] },
      { id: 'B', label: "普通", impacts: [] },
      { id: 'C', label: "苦手・嫌い", impacts: [] },
    ]
  },
  {
    id: 7,
    title: "Q7. SNS発信への抵抗感",
    text: "SNSで発信すること（投稿・シェアなど）に抵抗はありますか？",
    options: [
      { id: 'A', label: "抵抗ない・むしろ好き", impacts: [{ typeId: 'sns', score: 3 }] },
      { id: 'B', label: "少しある", impacts: [] },
      { id: 'C', label: "かなりある・したくない", impacts: [] },
    ]
  },
  {
    id: 8,
    title: "Q8. 流行への関心",
    text: "流行やトレンドへの関心はどのくらいですか？",
    options: [
      { id: 'A', label: "高い・気になる", impacts: [{ typeId: 'sns', score: 2 }] },
      { id: 'B', label: "普通", impacts: [] },
      { id: 'C', label: "低い・興味ない", impacts: [] },
    ]
  },
  {
    id: 9,
    title: "Q9. 仕事の進め方",
    text: "あなたはどちらのタイプですか？",
    options: [
      { id: 'A', label: "考えてから動く慎重派", impacts: [{ typeId: 'solo', score: 1 }] },
      { id: 'B', label: "とりあえず動いて試す行動派", impacts: [{ typeId: 'maker', score: 3 }] },
      { id: 'C', label: "どちらでもない", impacts: [] },
    ]
  },
  {
    id: 10,
    title: "Q10. 負荷・プレッシャー",
    text: "納期のプレッシャーや即レス対応が求められる仕事について、どう思いますか？",
    options: [
      { id: 'A', label: "大丈夫・やりがいを感じる", impacts: [{ typeId: 'solo', score: -1 }] },
      { id: 'B', label: "条件次第でできる", impacts: [] },
      { id: 'C', label: "できれば避けたい", impacts: [{ typeId: 'mypace', score: 3 }] },
    ]
  },
];

export const TYPE_DETAILS: TypeDetail[] = [
  {
    id: 'solo',
    name: '① コツコツ・一人作業タイプ',
    features: '一人で黙々と作業するのが得意で、人とのやりとりは最小限がいい。正確さや丁寧さを評価されたい。生活リズムが比較的安定している。',
    jobs: ['データ入力・データ整理', '在宅経理・記帳代行', '文字起こし・テープ起こし', '請求書作成・事務代行', 'ECサイトの商品登録', 'Notion整理代行'],
    tips: ['クラウドソーシングでタスク案件から始める', '単価は低くても、まずは実績を積む', '正確さとスピードを両立できるようになると単価アップ'],
    cautions: ['即レス必須の案件は避ける', '感情労働が多い仕事は疲れやすい', '単調作業でもモチベーション維持の工夫が必要'],
    color: 'bg-blue-100 text-blue-800',
    iconName: 'User'
  },
  {
    id: 'organizer',
    name: '② 段取り・整理整頓タイプ',
    features: '家事や育児で段取りを組むのが得意。仕組み化やルール化が好き。人の混乱を見ると整えたくなる。',
    jobs: ['オンライン秘書', 'タスク管理・スケジュール管理代行', 'バックオフィス補助', '業務マニュアル作成', 'チームの事務サポート'],
    tips: ['「オンライン秘書」のスクール受講や求人に応募', '自分の家事・育児の段取り術をポートフォリオにする', 'NotionやTrelloなどのツールに慣れておく'],
    cautions: ['「当たり前にやっている調整力」が武器になる', 'クライアントの混乱を整理する役割が多い', '感謝されやすい仕事だが、責任範囲を明確にしておく'],
    color: 'bg-indigo-100 text-indigo-800',
    iconName: 'ClipboardList'
  },
  {
    id: 'empath',
    name: '③ 寄り添うタイプ',
    features: '話を聞くのが苦にならない。共感力が高い。人の悩みを自分ごとで考える。',
    jobs: ['カスタマーサポート（チャット中心）', 'LINE・メール相談対応', 'コーチ・カウンセラー補助', 'コミュニティ運営サポート', '受講生フォロー係'],
    tips: ['カスタマーサポートのアルバイト・パート求人から', 'オンラインスクールのサポートスタッフ募集に応募', 'コーチング・カウンセリングの基礎を学ぶ'],
    cautions: ['感情を引きずりやすい人は件数少なめが◎', '境界線（自分の責任範囲）を明確にする', '休憩時間をしっかり取る'],
    color: 'bg-pink-100 text-pink-800',
    iconName: 'HeartHandshake'
  },
  {
    id: 'writer',
    name: '④ 文章・言葉タイプ',
    features: '書くことで頭が整理される。説明役・まとめ役が多い。SNSや日記を書くのが苦でない。',
    jobs: ['Webライター（体験談・コラム系）', 'ブログ記事作成', 'メルマガ原稿補助', 'SNS投稿文作成', 'Kindle編集・校正補助'],
    tips: ['クラウドソーシングで体験談ライター案件から', '自分のブログやnoteで練習する', 'SEOライティングの基礎を学ぶ'],
    cautions: ['「専門家になる」より「生活者目線の文章」が武器', '最初は単価が低いが、実績を積むと上がる', 'リライト案件から始めるのもあり'],
    color: 'bg-green-100 text-green-800',
    iconName: 'PenTool'
  },
  {
    id: 'sns',
    name: '⑤ SNS・発信慣れタイプ',
    features: 'SNSを見る・使うのが日常。流行に気づきやすい。画像・文章を考えるのが楽しい。',
    jobs: ['SNS運用代行（投稿作成）', 'リール・ショート動画台本作成', 'コメント返信代行', 'ハッシュタグ選定', '投稿分析サポート'],
    tips: ['自分のアカウントで実績を作る', 'SNS運用代行のスクールや講座を受講', 'Canvaなどのデザインツールに慣れる'],
    cautions: ['SNSがストレスになる人は避ける', '炎上リスクへの理解が必要', 'クライアントのブランドイメージを守る責任'],
    color: 'bg-purple-100 text-purple-800',
    iconName: 'Smartphone'
  },
  {
    id: 'teacher',
    name: '⑥ 教えるタイプ',
    features: '説明するのが好き。人から質問されやすい。同じことを何度聞かれても平気。',
    jobs: ['オンライン講座サポート', 'マニュアル作成', '初心者向け解説記事', 'サポートデスク補助', '講師アシスタント'],
    tips: ['オンラインスクールのサポートスタッフ募集', '自分の得意なことを「初心者向け」に解説する記事を書く', 'マニュアル作成の副業案件に応募'],
    cautions: ['「わかりやすく伝える」スキルが武器', '専門知識より「初心者目線」が大事', '同じ質問に丁寧に答え続ける忍耐力が必要'],
    color: 'bg-yellow-100 text-yellow-800',
    iconName: 'GraduationCap'
  },
  {
    id: 'maker',
    name: '⑦ 手を動かす・感覚派タイプ',
    features: '考えるより作るほうが得意。感覚的に覚える。細かい作業が苦でない。',
    jobs: ['Canvaデザイン補助', 'バナー・資料作成', 'ハンドメイド制作販売', '商品撮影補助', '画像加工・整理'],
    tips: ['Canvaで作品を作ってポートフォリオに', 'ココナラやminneで作品販売', 'デザイン案件をクラウドソーシングで受注'],
    cautions: ['理論より実践で学ぶタイプ', 'デザインの基礎（配色、レイアウト）は学んでおくと◎', '納期管理はしっかりと'],
    color: 'bg-orange-100 text-orange-800',
    iconName: 'Scissors'
  },
  {
    id: 'mypace',
    name: '⑧ マイペース・低負荷重視タイプ',
    features: '体調・家庭優先。納期が厳しいと辛い。自分のペースで働きたい。',
    jobs: ['スキマ時間タスク型業務', '単発・スポット案件', '業務量固定の在宅ワーク', '自分商品（ブログ・note・Kindle）'],
    tips: ['タスク型案件（アンケート、データ入力など）から', '自分のペースで書けるブログやnoteを育てる', 'Kindle出版で経験や知識をまとめる'],
    cautions: ['即レス必須の案件は避ける', '「納期ゆるめ」案件を選ぶ', 'ストック型の仕事（ブログ、Kindle）も検討', '無理せず続けられることを最優先に'],
    color: 'bg-teal-100 text-teal-800',
    iconName: 'Coffee'
  }
];

export const getIcon = (name: string, className?: string) => {
  const props = { className: className || "w-6 h-6" };
  switch(name) {
    case 'User': return <User {...props} />;
    case 'ClipboardList': return <ClipboardList {...props} />;
    case 'HeartHandshake': return <HeartHandshake {...props} />;
    case 'PenTool': return <PenTool {...props} />;
    case 'Smartphone': return <Smartphone {...props} />;
    case 'GraduationCap': return <GraduationCap {...props} />;
    case 'Scissors': return <Scissors {...props} />;
    case 'Coffee': return <Coffee {...props} />;
    default: return <User {...props} />;
  }
};