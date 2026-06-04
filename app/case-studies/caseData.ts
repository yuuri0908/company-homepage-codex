export type CaseStudy = {
  slug: string;
  title: string;
  company: string;
  industry: string;
  challenge: string;
  solution: string;
  result: string;
  metrics: string;
  comment: string;
  description: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "yakiniku-shift-dx",
    title: "焼肉店のシフトDX化",
    company: "黒火亭",
    industry: "飲食店 / 小売",
    challenge:
      "人手不足と手作業によるシフト調整で、現場の残業が増加。急な欠勤時の対応も非効率でした。",
    solution:
      "クラウド型シフト管理と勤怠連携を導入し、スタッフの希望シフトと実績を自動で照合。スマホからの申請も可能にしました。",
    result:
      "シフト調整工数を70%削減し、欠勤対応のリードタイムを半分以下に短縮。従業員満足度も向上しました。",
    metrics: "シフト作成時間 -70%、残業時間 -28%、勤怠ミス 0件",
    comment:
      "導入後は現場が落ち着き、店舗運営に集中できています。社内のコミュニケーションも円滑になりました。",
    description:
      "黒火亭では、従来の手書きシフトと口頭確認が日常でした。導入後はシンプルな運用ルールに統一し、店舗スタッフ全員が同じ画面で状況を把握できるようになりました。",
  },
  {
    slug: "delivery-invoice-auto",
    title: "納品書送信業務の自動化",
    company: "日進物流株式会社",
    industry: "物流 / B2B",
    challenge:
      "納品書のメール送信と送付先確認が手作業で、誤送信や対応遅延が頻発していました。",
    solution:
      "受注データから納品書を自動生成し、送付先に一斉配信。ステータス管理とエラー通知を導入しました。",
    result:
      "メール送信ミスを0件にし、問い合わせ対応時間を80%短縮。取引先からもスムーズと評価されました。",
    metrics: "送信ミス 0件、処理時間 -80%、問い合わせ件数 -62%",
    comment:
      "システム連携で現場負荷が大幅に下がり、チームは価値の高い業務に集中できるようになりました。",
    description:
      "従来は社内の複数担当者が個別に納品書を送信していたため、入力の重複と確認漏れが起こっていました。自動化により管理が一本化され、取引先とのやり取りも透明化しました。",
  },
  {
    slug: "recruitment-efficiency",
    title: "採用業務効率化",
    company: "ワークフロー採用",
    industry: "人材 / 採用",
    challenge:
      "応募者の進捗管理がExcel依存で、面接日程調整の重複や担当者間の情報共有が遅れていました。",
    solution:
      "採用CRMを導入し、候補者ステータスとスケジュール調整を一元管理。自動リマインド機能も実装しました。",
    result:
      "採用決定までのリードタイムが2倍速化し、面接実施率が向上。候補者体験も改善しました。",
    metrics: "採用期間 -50%、面接調整工数 -65%、候補者満足度 +18pt",
    comment:
      "仕組み化により採用担当者のストレスが減り、戦略的な候補者対応ができるようになりました。",
    description:
      "面接官と候補者の間で同じ情報が共有されなかったため、候補者対応の質がばらついていました。新しい仕組みで担当者全員が同じフローを追えるようになりました。",
  },
];

export const caseStudyMap = new Map(
  caseStudies.map((item) => [item.slug, item]),
);
