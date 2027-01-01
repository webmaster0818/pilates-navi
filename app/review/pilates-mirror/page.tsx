import type { Metadata } from "next";
import BrandAreaLinks from "@/components/BrandAreaLinks";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { RINTOSULL_SITE_STATS as RSS, isCampaignActive } from "@/data-brand-facts";

/**
 * ピラティスミラー新春入会キャンペーン（公式 https://www.konami.com/sportsclub/pilatesmirror/campaign/20261209/ ・2026年12月9日確認、12月11日に週1再確認）。
 * 12/11: 特典3点・期間・対象は12/9と同じ。注記の「利用開始月から月会費プランを4カ月間継続・途中退会/休会は月会費割引相当額12,100円(税込)」を在籍条件として明記。
 * 12/17: 特典3点・期間 12/9〜2027/1/24・在籍条件・体験無料（公式トップと収録12店舗のページ）を再確認（一致）。
 * 12/18: 特設ページの特典3点（画像 alt）・期間 2026.12.9〜2027.1.24・在籍条件12,100円・対象（初めて月会費プランに登録する方）を再確認（一致）。
 * 12/19: 同じ項目と「一部、対象外の店舗」の注記を再確認（一致）。
 * 12/20: 特典3点（画像 alt）・期間 2026.12.9〜2027.1.24・在籍条件（4カ月継続・12,100円）・対象・「一部、対象外の店舗」を再確認（一致）。
 * 12/21: 特典3点（画像 alt）・期間 2026.12.9〜2027.1.24・在籍条件（4カ月継続・12,100円）・対象（初めて登録する方）・「一部、対象外の店舗」を再確認（一致）。
 * 期間は特設ページの「2026.12.9 WED～2027.1.24 SUN」「2027年1月24日(日)までにご入会手続きをお申し込みされた方が対象」。
 * endsAt を過ぎると告知ボックスが消える（output: export のため判定はビルド時。期限後に再ビルドされるまで旧HTMLが残る点に注意）。
 */
const MIRROR_NEWYEAR_CAMPAIGN = {
  checkedAt: "2026年12月27日",
  source: "https://www.konami.com/sportsclub/pilatesmirror/campaign/20261209/",
  endsAt: "2027-01-24T23:59:59+09:00",
};

const SURVEY_DATE = "2026年9月22日";
/** 料金・利用条件・スタジオ一覧と、当サイト収録13店舗＋千早の店舗ページを公式で照合した日 */
const CHECKED = "2026年12月27日";
const DB_DATE = "2026年9月2日";

/** 当サイト収録13店舗の公式店舗ページの記載（2026-12-27 に13ページを開いて転記） */
const STORES = [
  { name: "琴似", slug: "kotoni", max: 8, closed: "水曜日", access: "東西線「琴似」徒歩1分" },
  { name: "桑園", slug: "soen", max: 7, closed: "火曜日", access: "JR「桑園」徒歩6分" },
  { name: "妙典", slug: "myoden", max: 8, closed: "店舗ページに記載なし", access: "東京メトロ東西線「妙典」徒歩4分" },
  { name: "西船橋", slug: "nishifunabashi", max: 9, closed: "木曜日", access: "「西船橋」徒歩7分" },
  { name: "吉祥寺", slug: "kichijoji", max: 9, closed: "水曜日", access: "JR・京王井の頭線「吉祥寺」徒歩5分" },
  { name: "石川町", slug: "ishikawacho", max: 7, closed: "月曜日", access: "JR「石川町」徒歩1分" },
  { name: "四条烏丸", slug: "shijokarasuma", max: 10, closed: "火曜日", access: "地下鉄「四条」・阪急「烏丸」徒歩1分" },
  { name: "山科", slug: "yamashina", max: 9, closed: "水曜日", access: "地下鉄東西線「山科」徒歩2分" },
  { name: "岡本", slug: "okamoto", max: 10, closed: "火曜日", access: "JR「摂津本山」徒歩1分・阪急「岡本」徒歩3分" },
  { name: "住吉", slug: "sumiyoshi", max: 10, closed: "木曜日", access: "JR・六甲ライナー「住吉」徒歩3分" },
  { name: "六本松", slug: "ropponmatsu", max: 10, closed: "水曜日", access: "地下鉄「六本松」徒歩2分" },
  { name: "平尾", slug: "hirao", max: 9, closed: "木曜日", access: "西鉄「西鉄平尾」徒歩3分" },
  { name: "南福岡", slug: "minamifukuoka", max: 7, closed: "火曜日", access: "JR「南福岡」徒歩2分" },
];

export const metadata: Metadata = {
  title: "ピラティスミラーの口コミ・料金を解説｜評判は？コナミ運営の30分マシンピラティス【2026年】",
  description:
    "ピラティスミラー(コナミスポーツ運営)の料金・評判を解説します。月会費12,100円(月6回まで・2026年11月度改定)、入会金11,000円、チケット1回2,750円、体験無料、18歳以上の女性限定・カード決済のみの条件を公式サイトで確認しました(2026年12月27日)。実測13店舗の評点も掲載しています。",
};

const faqs = [
  {
    q: "ピラティスミラーの料金はいくらですか？",
    a: "公式サイト(2026年12月27日確認)では、月会費プランが入会金11,000円＋月会費12,100円(税込・月6回まで)です。7回目以降の追加利用は1回1,100円(税込)です。月会費プランに登録していない方向けにチケットプラン(1回2,750円・税込)もあります。月6回まで通うと1回あたり約2,017円です。月会費は2026年11月度に11,000円から12,100円(税込)に改定されました(公式の告知)。このほか、月会費プランに登録していない方も利用できるプライベートレッスン(30分4,400円・50分6,600円・税込)があります。",
  },
  {
    q: "体験レッスンは無料ですか？",
    a: "2026年12月27日時点では無料です。公式サイトの料金欄に「体験レッスン お一人様1回限り無料」、各店舗ページに「体験（お一人様１回まで）0円」と記載されています。2026年10月30日の確認時点では1回2,200円(税込)だったため、ご予約の際に公式サイトで最新の料金をご確認ください。",
  },
  {
    q: "男性も通えますか？支払い方法は？",
    a: "男性は利用できません。公式サイトに「当施設は、18歳以上の女性が対象です」と明記されています。また「お支払いは全てクレジットカード決済となります」とあり、口座振替や現金には対応していません(いずれも2026年12月27日確認)。男性の方、クレジットカードを利用しない方は対象外となります。",
  },
  {
    q: "1回のレッスンはどれくらいの長さですか？",
    a: "1レッスン30分です。公式は「初心者でも気軽に参加でき、音楽に合わせて楽しくレッスンします」と説明しており、加えて「レッスン前の20分は、リフォーマーを使用したセルフトレーニングも可能」と記載されています。公式トップの案内では6〜15名の少人数制で、当サイトが確認した13店舗の店舗ページでは最大7〜10名と記載されています(2026年12月27日確認)。短時間で通いやすい設計のため、仕事や家事の合間に通いたい方に向いています。",
  },
  {
    q: "登録した店舗以外でも利用できますか？",
    a: "月会費プランの会員は、月6回の利用枠のうち月2回まで、追加料金なしで全店舗を利用できます(2026年11月開始の「他店舗利用サービス」)。他店舗の利用が月3回目以降になる場合は、1回利用チケット(税込2,750円)が必要です。オープン2か月目までの店舗は対象外です(2026年12月27日確認)。",
  },
  {
    q: "ピラティスミラーの口コミ評価は高いですか？",
    a: "当サイトが2026年9月2日に実測したGoogleマップのデータでは、収録13店舗の評点は平均4.78・中央値4.80(最小4.6〜最大4.9)、口コミ合計1,749件で、4.8以上が13店中10店でした。当サイト収録1,935店の平均4.85をわずかに下回りますが、最低でも4.6と、店舗による極端なばらつきがない点が特徴です(Rintosullは最低3.8〜最高5.0)。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function PilatesMirrorReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "ピラティスミラー" }]} />

      <section className="bg-[#F5F3FF] py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">ピラティスミラーの口コミ・料金・体験を解説</h1>
          <p className="mt-3 text-gray-600">コナミスポーツが運営する、鏡を使った30分のマシンピラティススタジオです。当サイト収録13店舗の実測データとあわせて評価しています。</p>
        </div>
      </section>

      {/* Screenshot */}
      <section className="pt-8 pb-2">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
            <img src="/ss-pilates-mirror.jpg" alt="ピラティスミラー 公式サイト" className="w-full h-auto" loading="lazy" />
            <p className="text-[10px] text-gray-400 p-2 text-right">画像引用: <a href="https://www.konami.com/sportsclub/pilatesmirror/" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">公式サイト</a>より({SURVEY_DATE}取得)</p>
          </div>
        </div>
      </section>

      {/* 結論 */}
      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-violet-50 border-l-4 border-[#7C3AED] rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">ピラティスミラーの概要と向いている方</h2>
            <p className="text-sm text-gray-700 leading-relaxed">
              ピラティスミラーは、<strong>コナミスポーツが運営</strong>するマシンピラティススタジオです。
              スタジオの<strong>天井に鏡</strong>を設置し、自分の動きを確認しながら<strong>1レッスン30分</strong>・<strong>6〜15名の少人数制</strong>で行うのが特徴です。
              料金は<strong>入会金11,000円＋月会費12,100円(月6回まで)</strong>(2026年11月度に11,000円から改定)で、フルに通えば<strong>1回あたり約2,017円</strong>です。
              ただし、<strong>18歳以上の女性限定</strong>・<strong>支払いはクレジットカードのみ</strong>という条件があります。体験レッスンは<strong>無料(お一人様1回限り・2026年12月27日確認)</strong>です。
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-gray-700">
              <li className="flex items-start gap-2"><span className="text-[#7C3AED] font-bold">◎</span>短時間(30分)で通いたい方／週1〜2回のペースが合う方</li>
              <li className="flex items-start gap-2"><span className="text-[#7C3AED] font-bold">◎</span>上場企業グループによる運営の安心感を重視する方</li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">△</span>男性／クレジットカードを利用しない方</li>
            </ul>
            <p className="mt-4 text-xs text-gray-500">※料金・店舗の最新情報は変動するため、申し込み前に<a href="https://www.konami.com/sportsclub/pilatesmirror/" target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-gray-700">公式サイト</a>でご確認ください({CHECKED}確認)。</p>
            {/* 2026-12-05 施主 mi26rock「のせて」(③ msg 1578671429895856138)。12/9 に公式特設ページ（campaign/20261209/）の特典・条件・期間で更新。endsAt（2027-01-24）を過ぎるとビルド時に非表示 */}
            {isCampaignActive(MIRROR_NEWYEAR_CAMPAIGN) && (
            <div className="mt-4 rounded-lg border border-[#7C3AED]/40 bg-white p-4 text-sm text-gray-700">
              <p className="font-bold text-gray-900">新春入会キャンペーン：2026年12月9日〜2027年1月24日</p>
              <ul className="mt-2 space-y-1 leading-relaxed list-disc pl-5">
                <li>入会金 11,000円（税込）が0円</li>
                <li>月会費の初月が無料（12,100円が0円）</li>
                <li>期間中に入会した方にピラティス用ソックス1足（なくなり次第終了）</li>
              </ul>
              <p className="mt-2 leading-relaxed">対象は、ピラティスミラーの月会費プランに初めて登録する方で、2027年1月24日（日）までに入会手続きを申し込んだ方です。定員に達した場合は入会待ちになります。利用開始月から月会費プランを4か月間継続することが条件で、途中で退会・休会した場合は月会費割引相当額12,100円（税込）の支払いが必要です。一部対象外の店舗があるため、通う予定のスタジオの店舗ページでご確認ください。公式の特設ページでは「体験レッスン0円」とも案内されています。</p>
              <p className="mt-1 text-xs text-gray-500">出典：<a href={MIRROR_NEWYEAR_CAMPAIGN.source} target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-gray-700">ピラティスミラー公式 新春入会キャンペーンページ</a>（コナミスポーツ・公式{MIRROR_NEWYEAR_CAMPAIGN.checkedAt}確認）</p>
            </div>
            )}
          </div>
        </div>
      </section>

      {/* 料金 */}
      <section className="pb-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">ピラティスミラーの料金({CHECKED}確認)</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border border-gray-200 text-sm">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="px-3 py-2 font-medium">プラン</th>
                  <th className="px-3 py-2 font-medium">金額(税込)</th>
                  <th className="px-3 py-2 font-medium">条件</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-100 align-top">
                  <td className="px-3 py-2 font-medium">入会金</td>
                  <td className="px-3 py-2 font-bold text-[#7C3AED]">11,000円</td>
                  <td className="px-3 py-2">月会費プラン登録時</td>
                </tr>
                <tr className="border-t border-gray-100 align-top">
                  <td className="px-3 py-2 font-medium">月会費プラン</td>
                  <td className="px-3 py-2 font-bold text-[#7C3AED]">月12,100円</td>
                  <td className="px-3 py-2">月6回まで。7回目以降は1回1,100円の追加利用。2026年11月度に月11,000円から改定。月6回のうち2回までは他店舗でも利用可</td>
                </tr>
                <tr className="border-t border-gray-100 align-top">
                  <td className="px-3 py-2 font-medium">チケットプラン</td>
                  <td className="px-3 py-2 font-bold text-[#7C3AED]">1回2,750円</td>
                  <td className="px-3 py-2">月会費プランに登録していない方が対象</td>
                </tr>
                <tr className="border-t border-gray-100 align-top">
                  <td className="px-3 py-2 font-medium">プライベートレッスン</td>
                  <td className="px-3 py-2 font-bold text-[#7C3AED]">30分4,400円／50分6,600円</td>
                  <td className="px-3 py-2">月会費プランに登録していない方も利用可</td>
                </tr>
                <tr className="border-t border-gray-100 align-top">
                  <td className="px-3 py-2 font-medium">パーソナルレッスン(店舗限定)</td>
                  <td className="px-3 py-2 font-bold text-[#7C3AED]">30分×4回 22,000円〜／40分×月4回 29,700円〜</td>
                  <td className="px-3 py-2">2026年11月に案内開始。公式の予約案内は総持寺・豊中の2店舗({CHECKED}時点)</td>
                </tr>
                <tr className="border-t border-gray-100 align-top">
                  <td className="px-3 py-2 font-medium">体験レッスン</td>
                  <td className="px-3 py-2 font-bold text-[#7C3AED]">無料</td>
                  <td className="px-3 py-2">お一人様1回まで({CHECKED}確認。2026年10月30日時点は1回2,200円)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900">
            <p className="font-bold">申し込み前にご確認いただきたい2つの条件</p>
            <ul className="mt-2 space-y-1.5">
              <li>・<strong>18歳以上の女性が対象</strong>(公式サイトに明記)です。男性は利用できません。</li>
              <li>・<strong>支払いは全てクレジットカード決済</strong>(公式サイトに明記)です。口座振替・現金には対応していません。</li>
            </ul>
          </div>
          <p className="mt-3 text-xs text-gray-500 leading-relaxed">
            ※月6回まで通った場合、月会費12,100円÷6回＝<strong>1回あたり約2,017円</strong>です。ただし、月2回の利用にとどまる月は1回6,050円相当になるため、
            通える頻度の見通しが立たない場合は、チケットプラン(1回2,750円)との比較もご検討ください。
          </p>
        </div>
      </section>

      {/* 特徴 */}
      <section className="pb-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">「鏡」と30分レッスン：公式サイトが挙げる4つの特長</h2>
          <div className="grid gap-3 sm:grid-cols-2 text-sm text-gray-700">
            {[
              { t: "1レッスン30分", d: "音楽に合わせて短時間で行う設計です。レッスン前の20分はリフォーマーでのセルフトレーニングも可能と明記されています。" },
              { t: "6〜15名の少人数制", d: "初めての方でも細やかなサポートを受けられる規模であると、公式サイトで説明されています。" },
              { t: "少ない荷物で通える", d: "シューズは不要で、動きやすい服装で来店し、そのまま帰宅できる運用です。" },
              { t: "天井の鏡＋専用マシン", d: "天井に設置した鏡で自分の動きを確認しながらリフォーマーを使うことが、ブランド名の由来です。" },
            ].map((x) => (
              <div key={x.t} className="rounded-lg border border-gray-200 p-4">
                <p className="font-medium text-gray-900">{x.t}</p>
                <p className="mt-1 text-xs leading-relaxed">{x.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-gray-500">{CHECKED}時点で、公式サイトのスタジオ一覧には125店舗が掲載されています(2027年1月25日開業予定の千早を含む・当サイト集計)。12月には別府(福岡)・東札幌・南浦和が開業しています。</p>
        </div>
      </section>

      {/* 実測データ */}
      <section className="pb-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">データで見るピラティスミラー(当サイト実測・{DB_DATE}取得)</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: "当サイト収録店舗数", value: "13店舗", sub: "全国35都市の収録範囲内" },
              { label: "Googleマップ評点", value: "平均 4.78", sub: "中央値4.80／最小4.6〜最大4.9" },
              { label: "口コミ件数", value: "合計 1,749件", sub: "1店舗あたり中央値143件・最大223件" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-gray-200 p-4 text-center">
                <p className="text-xs text-gray-500">{s.label}</p>
                <p className="mt-1 text-xl font-bold text-[#7C3AED]">{s.value}</p>
                <p className="mt-1 text-[11px] text-gray-500 leading-relaxed">{s.sub}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50 p-5 text-sm text-gray-700 leading-relaxed">
            <p className="font-bold text-gray-900">評価の特徴：平均は標準的で、店舗間の差が小さい</p>
            <p className="mt-2">
              平均4.78は当サイト収録1,935店の平均4.85をわずかに下回ります。一方で、注目すべき点は<strong>ばらつきの小ささ</strong>で、
              13店舗の評点は<strong>最低4.6〜最高4.9</strong>に収まっています(参考: <Link href="/review/rintosull/" className="underline">Rintosull</Link>は{RSS.stores}店舗で最低{RSS.ratingMin}〜最高{RSS.ratingMax})。
              チェーン運営の均質性という点では、<strong>どの店舗を選んでも評価の差が小さい</strong>点が特徴です。
              4.8以上が13店中10店という分布も、その傾向を裏づけています。
            </p>
            <p className="mt-2 text-xs text-gray-500">※評点・口コミ件数は{DB_DATE}時点のGoogleマップの表示値です。口コミ本文の転載は行っていません。店舗別の実測値は<Link href="/area/" className="underline">エリア別ページ</Link>で確認できます。</p>
          </div>
          <h3 className="mt-8 text-base font-bold text-gray-900">収録13店舗の定員・休館日・最寄り駅(公式の店舗ページ・{CHECKED}確認)</h3>
          <p className="mt-2 text-sm text-gray-700 leading-relaxed">13店舗とも、入会金11,000円・月会費12,100円(月6回まで)・チケット1回2,750円・体験0円(税込)で、料金に店舗差はありませんでした。違いがあるのは1レッスンの最大人数と休館日です。</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[560px] border border-gray-200 text-sm">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="px-3 py-2 font-medium">店舗</th>
                  <th className="px-3 py-2 font-medium">最大人数</th>
                  <th className="px-3 py-2 font-medium">休館日</th>
                  <th className="px-3 py-2 font-medium">最寄り駅</th>
                </tr>
              </thead>
              <tbody>
                {STORES.map((x) => (
                  <tr key={x.slug} className="border-t border-gray-100 align-top">
                    <td className="px-3 py-2 font-medium"><a href={`https://www.konami.com/sportsclub/pilatesmirror/${x.slug}/`} target="_blank" rel="noopener noreferrer nofollow" className="underline">{x.name}</a></td>
                    <td className="px-3 py-2">{x.max}名</td>
                    <td className="px-3 py-2">{x.closed}</td>
                    <td className="px-3 py-2">{x.access}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 向き不向き */}
      <section className="pb-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-gray-200 p-5">
            <h2 className="text-base font-bold text-gray-900">向いている方</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-700 leading-relaxed">
              <li><strong>30分で終えたい方</strong>：仕事や家事の合間に組み込みやすい長さです。</li>
              <li><strong>月4〜6回のペースで通える方</strong>：月6回まで通うと1回約2,017円まで単価が下がります。</li>
              <li><strong>店舗ごとの差を避けたい方</strong>：実測データでも評点が4.6〜4.9に収まっています。</li>
              <li>上場企業グループ(コナミスポーツ)による運営の安心感を重視する方</li>
            </ul>
          </div>
          <div className="rounded-lg border border-gray-200 p-5">
            <h2 className="text-base font-bold text-gray-900">向かない可能性がある方</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-700 leading-relaxed">
              <li><strong>男性</strong>：18歳以上の女性限定です。</li>
              <li><strong>クレジットカードを利用しない方</strong>：支払いはカード決済のみです。</li>
              <li>月2回程度の利用を想定している方：月会費プランでは1回あたりの単価が上がります。</li>
              <li>1回60分など、時間をかけて取り組みたい方</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">ピラティスミラーのよくある質問</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="rounded-lg border border-gray-200">
                <summary className="cursor-pointer px-4 py-3 text-sm font-medium">{f.q}</summary>
                <p className="px-4 pb-4 text-sm leading-relaxed text-gray-700">{f.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-gray-200 bg-gray-50 p-5 text-sm leading-relaxed text-gray-700">
            <p className="font-bold text-gray-900">出典・確認日</p>
            <p className="mt-2">
              料金・利用条件・レッスン内容・新規オープン情報は、ピラティスミラー公式サイト(コナミスポーツ)のトップ・スタジオ一覧・店舗ページを{CHECKED}に確認した内容です。
              評点・口コミ件数は当サイトが{DB_DATE}に取得したGoogleマップの表示値で、口コミ本文は転載していません。
              内容は変更される場合があるため、申し込み前に公式サイトでご確認ください。
            </p>
            <p className="mt-2">
              <a href="https://www.konami.com/sportsclub/pilatesmirror/" target="_blank" rel="noopener noreferrer nofollow" className="underline">ピラティスミラー 公式サイト</a>
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <Link href="/review/rintosull/" className="rounded-lg border border-gray-200 px-4 py-2 hover:border-[#7C3AED]">Rintosullと比べる</Link>
            <Link href="/review/pilates-k/" className="rounded-lg border border-gray-200 px-4 py-2 hover:border-[#7C3AED]">ピラティスKと比べる</Link>
            <Link href="/price-comparison/" className="rounded-lg border border-gray-200 px-4 py-2 hover:border-[#7C3AED]">ピラティス料金比較を見る</Link>
            <Link href="/area/" className="rounded-lg border border-gray-200 px-4 py-2 hover:border-[#7C3AED]">エリアから探す</Link>
          </div>
          <BrandAreaLinks slug="pilates-mirror" />
        </div>
      </section>
    </>
  );
}
