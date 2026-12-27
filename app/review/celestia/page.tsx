import type { Metadata } from "next";
import BrandAreaLinks from "@/components/BrandAreaLinks";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { BRAND_FACTS, CELESTIA_TRIAL_SOURCES, CELESTIA_INFO as CI, OFFICIAL_STORE_COUNT, ZENPLACE_PRICES, fmtYen, CELESTIA_PRICES as CEL } from "@/data-brand-facts";
import { BRAND_AREA, AREA_SURVEYED_AT } from "@/data-brand-area";

const AREA_SURVEYED_JA = AREA_SURVEYED_AT.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, "$1年$2月$3日");

const TRIAL = BRAND_FACTS["celestia"].trial;

export const metadata: Metadata = {
  title: "Celestiaの口コミ・料金・体験レッスン｜セミパーソナルの特徴と評判【2026年】",
  description:
    `Celestia（セレスティア）の口コミ・評判、料金プラン（月4回${fmtYen(CEL.m4)}・税込み）、体験レッスンの流れ・予約方法、池袋などの店舗情報を解説します。${CI.capacity}のセミパーソナル形式で、マンツーマンに近い指導を受けられるマシンピラティス専門スタジオを中立的な立場で紹介します（料金・特典は公式サイトでご確認ください）。`,
};

const faqs = [
  { q: "Celestia（セレスティア）の料金はいくらですか？", a: `公式サイトの料金ページでは、月2回${fmtYen(CEL.m2)}、月4回${fmtYen(CEL.m4)}、月6回${fmtYen(CEL.m6)}、月8回${fmtYen(CEL.m8)}、通い放題${fmtYen(CEL.unlimited)}（いずれも税込み）と記載されています（${CEL.checkedAt}確認）。1回あたりに換算すると、月4回で${fmtYen(CEL.perLesson.m4)}、月8回で${fmtYen(CEL.perLesson.m8)}です。通常プランは翌月以降へのチケットの繰り越しが可能です。入会金は利用規約に定めがありますが、金額は公式サイトに記載がないため、申し込み前に店舗でご確認ください。` },
  { q: "Celestiaの口コミ・評判は良い？", a: "当サイトが2026年9月6日に取得したGoogleマップの口コミ（東京・少数）では、体の状態に合わせた個別の指導を評価する声が中心でした。件数が少なく、体験・入会直後の声が多いため、全体の評判を判断できる量ではありません。体験レッスンでご自身に合うかをご確認ください。" },
  { q: "セミパーソナルとは何ですか？", a: `1レッスンあたり${CI.capacity}の少人数制です（公式サイトの記載）。インストラクターの目が行き届くため、マンツーマンに近い指導を受けられます。グループレッスンより手厚く、完全プライベートより費用を抑えられる中間的な形式です。` },
  { q: "体験レッスンはありますか？料金は？", a: `はい、入会前に体験レッスンを受けられます。体験料金は、公式サイトの料金ページでは30分${fmtYen(CEL.trial)}と記載されています。一方、体験案内ページでは「体験無料！」「新店舗OPEN オープン記念キャンペーン実施中！」と案内されており、料金ページや店舗ページの予約ボタンにも「無料体験」と記載されています。キャンペーンの期間は公式サイトに記載がありません（いずれも${CELESTIA_TRIAL_SOURCES.checkedAt}確認）。表記が異なるため、予約時に適用される料金をご確認ください。` },
  { q: "予約方法は？", a: "公式サイトから希望の店舗・日時を選んで申し込むのが基本です。空き状況や予約システムは店舗により異なる場合があるため、公式サイトでご確認ください。" },
  { q: "キャンセルや繰り越しはできますか？", a: `利用規約では、レッスンのキャンセルは予約日の前日までに手続きするよう定めています。当日や無断のキャンセルが繰り返されると、予約方法が当日予約のみに制限される場合があります。未使用のチケットは翌月以降に繰り越せて、有効期限は6か月（180日）、保有数の上限はありません（${CEL.checkedAt}確認）。` },
  { q: "解約・休会の手続きと期限は？", a: `解約は、当月5日までに来店して手続きすると当月末日、6日以降は翌月末日の解約になります。契約期間は1か月ごとの自動更新で、解約すると繰り越しチケットは失効し、残りのチケット分の返金もありません。休会は全プランで利用でき、休会中の月額は0円です（利用規約・特定商取引法に基づく表記、${CEL.checkedAt}確認）。` },
  { q: "手ぶらで通えますか？", a: "はい、ウェアやタオルなどのレンタルがあり、手ぶらで通えるとされています。仕事帰りにも立ち寄りやすい環境です（レンタルの範囲・料金は店舗にてご確認ください）。" },
  { q: "どの店舗がありますか？", a: `公式サイトの店舗一覧には、${CI.storeRegions}の${OFFICIAL_STORE_COUNT.celestia.n}店舗が掲載されています（${CI.checkedAt}確認）。会員はご契約プランの回数内で、どの店舗でもレッスンを予約できると公式サイトに記載されています。各店の所在地・営業時間は公式サイトの店舗一覧でご確認ください。` },
  { q: "マシン未経験でも参加できますか？", a: "はい。リフォーマー等のマシンの使い方はインストラクターが案内するため、マシンピラティスが初めての方でも参加できます。" },
  { q: "男性も利用できますか？", a: `はい。公式サイトのよくある質問に「男性のお客様も安心して気軽に通えます」と記載されています（${CI.checkedAt}確認）。` },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const goodPoints = [
  `1レッスン${CI.capacity}のセミパーソナル形式`,
  "リフォーマーを使うマシンピラティス専門",
  `未使用のチケットは繰り越しでき、有効期限は6か月（180日）（利用規約・${CEL.checkedAt}確認）`,
  "休会中の月額は0円で、全プランで休会できる",
];

const concernPoints = [
  `1回あたりの金額は、月4回で${fmtYen(CEL.perLesson.m4)}、月8回で${fmtYen(CEL.perLesson.m8)}`,
  `店舗は${CI.storeRegions}の${OFFICIAL_STORE_COUNT.celestia.n}店舗`,
  "解約すると、繰り越したチケットは失効し、残りのチケット分の返金もない",
];

const prices = [
  { plan: "月2回プラン", price: `${fmtYen(CEL.m2)}（税込み・1回あたり${fmtYen(CEL.perLesson.m2)}）`, note: `公式料金ページの料金画像に記載されている金額です（${CEL.checkedAt}確認）。` },
  { plan: "月4回プラン", price: `${fmtYen(CEL.m4)}（税込み・1回あたり${fmtYen(CEL.perLesson.m4)}）`, note: `公式料金ページの料金画像に記載されている金額です（${CEL.checkedAt}確認）。` },
  { plan: "月6回プラン", price: `${fmtYen(CEL.m6)}（税込み・1回あたり${fmtYen(CEL.perLesson.m6)}）`, note: `公式料金ページの料金画像に記載されている金額です（${CEL.checkedAt}確認）。` },
  { plan: "月8回プラン", price: `${fmtYen(CEL.m8)}（税込み・1回あたり${fmtYen(CEL.perLesson.m8)}）`, note: `公式料金ページの料金画像に記載されている金額です（${CEL.checkedAt}確認）。` },
  { plan: "通い放題プラン", price: `${fmtYen(CEL.unlimited)}（税込み）`, note: `公式料金ページの料金画像に記載されている金額です（${CEL.checkedAt}確認）。` },
  { plan: "入会金", price: "あり（金額は公式サイトに記載なし）", note: "利用規約第14条に入会金の定めがあります。金額は店舗でご確認ください。" },
  { plan: "繰り越し", price: "あり（通常プラン）", note: "翌月以降へのチケットの繰り越しが可能です。利用規約では、有効期限は6か月（180日）、保有数の上限なし、解約時は失効と定められています。" },
  { plan: "体験レッスン", price: TRIAL, note: "料金ページと店舗別の体験案内ページで表記が異なります。予約時に適用される料金をご確認ください。" },
];

const stores = CI.stores;

export default function CelestiaReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "Celestia" }]} />

      <section className="bg-[#F5F3FF] py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Celestia（セレスティア）の口コミ・料金・体験レッスンを解説</h1>
          <p className="mt-3 text-gray-600">{CI.capacity}のセミパーソナル形式で、マンツーマンに近い指導を受けられるマシンピラティス専門スタジオ（池袋ほか）の評判をまとめています。</p>
        </div>
      </section>

      {/* Screenshot */}
      <section className="pb-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm mb-8">
            <img src="/ss-celestia.jpg" alt="Celestia 公式サイト" className="w-full h-auto" loading="lazy" />
            <p className="text-[10px] text-gray-400 p-2 text-right">画像引用: <a href="https://celes-pilates.jp/" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">公式サイト</a>より</p>
          </div>
        </div>
      </section>

      {/* 概要ボックス */}
      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-violet-50 border-l-4 border-[#7C3AED] rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Celestiaの概要と向いている方</h2>
            <p className="text-sm text-gray-700 leading-relaxed">
              Celestiaは、<strong>{CI.capacity}のセミパーソナル</strong>と<strong>マシンピラティス専門</strong>を特徴とするスタジオです。料金は<strong>月4回{fmtYen(CEL.m4)}（税込み・1回あたり{fmtYen(CEL.perLesson.m4)}）</strong>とグループより高めですが、その分、マンツーマンに近い指導密度を重視する方に向いています。手ぶらで通えることや繰り越しができることも利点で、店舗は<strong>{CI.storeRegions}の{OFFICIAL_STORE_COUNT.celestia.n}店舗</strong>です（{CI.checkedAt}公式サイトで確認）。通える範囲に店舗がある方には、体験レッスンの受講をおすすめします。一方で、費用を重視する方や大人数で気軽に通いたい方には適さない場合があります。
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-gray-700">
              <li className="flex items-start gap-2"><span className="text-[#7C3AED] font-bold">◎</span>フォームを丁寧に確認してほしい方／グループレッスンでは物足りない方</li>
              <li className="flex items-start gap-2"><span className="text-[#7C3AED] font-bold">◎</span>札幌・仙台・首都圏・名古屋・関西・福岡の店舗に通える方／手ぶらで続けたい方</li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">△</span>月額を最優先で抑えたい方／大人数で気軽に通いたい方</li>
            </ul>
            <p className="mt-4 text-xs text-gray-500">※料金・体験特典・店舗の情報は変動するため、申し込み前に<a href="https://celes-pilates.jp/" target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-gray-700">公式サイト</a>にて最新情報をご確認ください。グループ型との比較は<a href="/price-comparison/" className="text-violet-600 underline">ピラティス料金比較</a>もご覧ください。</p>
          </div>
        </div>
      </section>

      {/* 基本情報テーブル */}
      <section className="pb-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Celestiaの基本情報</h2>
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {[
                  ["スタジオ名", "ピラティススタジオ Celestia（セレスティア）"],
                  ["運営", CI.operator],
                  ["タイプ", `セミパーソナル（${CI.capacity}）マシンピラティス専門`],
                  ["月額料金", `月2回 ${fmtYen(CEL.m2)}／月4回 ${fmtYen(CEL.m4)}／月6回 ${fmtYen(CEL.m6)}／月8回 ${fmtYen(CEL.m8)}／通い放題 ${fmtYen(CEL.unlimited)}（税込み・${CEL.checkedAt}公式料金ページで確認）`],
                  ["入会金・繰り越し", "入会金あり（金額は公式サイトに記載なし）/ 通常プランは翌月以降へ繰り越し可（有効期限6か月）"],
                  ["入会時の支払い", "初月分・翌月分の会費と入会金。入会日が15日以降の場合、初月は会費・回数とも半分（利用規約第9条）"],
                  ["解約・休会", "解約は当月5日までに来店して手続きすると当月末、6日以降は翌月末。休会中の月額は0円（利用規約第12条）"],
                  ["店舗", `${CI.storeRegions}の${OFFICIAL_STORE_COUNT.celestia.n}店舗（${CI.checkedAt}公式サイトで確認）`],
                  ["レッスン形式", `セミパーソナル（${CI.capacity}の少人数制）`],
                  ["対象", `運動経験不問／${CI.male}`],
                  ["特徴", "マンツーマンに近い指導 / 手ぶらで利用可 / 清潔なスタジオ"],
                  ["体験レッスン", TRIAL],
                ].map(([label, value]) => (
                  <tr key={label} className="border-b border-gray-100 last:border-0">
                    <th className="bg-[#F5F3FF] text-left px-4 py-3 font-medium text-gray-700 w-1/3">{label}</th>
                    <td className="px-4 py-3 text-gray-600">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* イメージ画像 */}
      <section className="pb-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <figure className="rounded-xl overflow-hidden border border-gray-200">
            <img src="/gen/machine-pilates.jpg" alt="マシンピラティス（リフォーマー）のイメージ" className="w-full h-auto" loading="lazy" />
            <figcaption className="text-[11px] text-gray-400 p-2 text-right bg-gray-50">※イメージ画像です（特定スタジオの実写ではありません）</figcaption>
          </figure>
        </div>
      </section>

      {/* 料金セクション */}
      <section className="py-10 bg-[#F5F3FF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Celestiaの料金プラン</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-5">
            Celestiaの料金は、月額制（回数制）が中心です。公式サイトの料金ページには、<strong>月2回{fmtYen(CEL.m2)}から通い放題{fmtYen(CEL.unlimited)}まで</strong>の5プランが料金画像で掲載されており、いずれも税込みです（{CEL.checkedAt}確認）。通常プランは翌月以降へのチケットの繰り越しが可能です。下表は公式サイトの記載にもとづいています。料金は改定される場合があるため、申し込み前に公式サイトにて最新情報をご確認ください。
          </p>
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#7C3AED] text-white">
                  <th className="text-left px-4 py-3 font-medium">プラン</th>
                  <th className="text-left px-4 py-3 font-medium">料金（公式表記）</th>
                  <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">補足</th>
                </tr>
              </thead>
              <tbody>
                {prices.map((p) => (
                  <tr key={p.plan} className="border-b border-gray-100 last:border-0 align-top">
                    <td className="px-4 py-3 font-medium text-gray-800">{p.plan}</td>
                    <td className="px-4 py-3 text-gray-700">{p.price}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs hidden sm:table-cell">{p.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-gray-500 leading-relaxed">
            ※出典：<a href="https://celes-pilates.jp/price/" target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-gray-700">Celestia公式サイト 料金ページ</a>・利用規約（{CEL.checkedAt}確認）。体験レッスンの料金は<a href={CELESTIA_TRIAL_SOURCES.price} target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-gray-700">料金ページ</a>と<a href={CELESTIA_TRIAL_SOURCES.lp} target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-gray-700">体験案内ページ</a>（{CELESTIA_TRIAL_SOURCES.checkedAt}確認）。入会金の金額は公式サイトに記載がないため掲載していません。推測による記載は行っていません。料金比較は<a href="/price-comparison/" className="text-violet-600 underline">ピラティス料金比較</a>もあわせてご覧ください。
          </p>
        </div>
      </section>

      {/* 強み */}
      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Celestiaの強み</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { title: "マンツーマンに近い指導", desc: `1レッスン${CI.capacity}のセミパーソナル形式で、グループレッスンより丁寧な指導を受けられます。` },
              { title: "マシン専門", desc: "リフォーマーなどのマシンを使い、正しいフォームで効率的にボディメイクに取り組めます。" },
              { title: "手ぶらで通える清潔な空間", desc: "ウェア・タオルのレンタルがあり、手ぶらで通えます。清潔感のある空間でレッスンを受けられます。" },
            ].map((s) => (
              <div key={s.title} className="bg-[#F5F3FF] rounded-xl p-5">
                <h3 className="font-bold text-[#7C3AED] mb-2">{s.title}</h3>
                <p className="text-sm text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 公式情報から分かる特徴と注意点 */}
      <section className="py-10 bg-[#F5F3FF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">公式情報から分かるCelestiaの特徴と注意点</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-6">
            公式サイトの料金ページ・利用規約・店舗一覧の記載をもとに、入会前に確認したい点を整理しました。利用者の口コミの傾向は、ページ後半の「口コミの傾向」に掲載しています。
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-green-100">
              <h3 className="font-bold text-green-800 mb-3">特徴</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                {goodPoints.map((t) => (
                  <li key={t} className="flex items-start gap-2"><span className="text-green-500">&#10003;</span>{t}</li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 border border-amber-100">
              <h3 className="font-bold text-amber-700 mb-3">注意点</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                {concernPoints.map((t) => (
                  <li key={t} className="flex items-start gap-2"><span className="text-amber-500">&#9888;</span>{t}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-5 text-xs text-gray-500">出典：<a href="https://celes-pilates.jp/terms-of-service/" target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-gray-700">Celestia 利用規約</a>、<a href={CI.storesSource} target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-gray-700">店舗一覧</a>、公式料金ページ。</p>
        </div>
      </section>

      {/* 編集部の評価 */}
      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 mb-6">
            <img src="/editor-pilates.png" alt="ピラテスナビ編集部" className="w-14 h-14 rounded-full object-cover" loading="lazy" />
            <div>
              <h2 className="text-xl font-bold text-gray-900">編集部の評価</h2>
              <p className="text-xs text-gray-500">ピラテスナビ編集部</p>
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <p className="text-sm text-gray-600 leading-relaxed">
              Celestia（セレスティア）は、セミパーソナル形式のマシンピラティス専門スタジオです。「グループレッスンの手軽さ」と「プライベートレッスンの質の高さ」の両立を特徴としています。1レッスン{CI.capacity}という少人数制のため、実質的にマンツーマンに近い指導を受けられ、フォームの修正や個別のアドバイスが充実しています。運営は株式会社Belle Vieで、店舗は ChickenGolf の店舗内に併設されています（公式サイトの会社概要・店舗ページ）。
            </p>
            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              BDC PILATESの最大8名制と比較すると、Celestiaの{CI.capacity}制はさらに少人数で手厚い指導が受けられます。一方で1回あたり{fmtYen(CEL.perLesson.m8)}〜{fmtYen(CEL.perLesson.m2)}（税込み・プランにより異なります）という単価はプライベートレッスン寄りの価格設定です。zen place pilatesのマットグループ月額{fmtYen(ZENPLACE_PRICES.mat4.g2)}〜（月4回・税込・目安）と比べると割高になりますが、指導密度を考慮すると妥当な設定と考えられます。繰り越し制度がある点も、予定が不規則な方にとって利点です。
            </p>
            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              編集部として、Celestiaは「グループレッスンだと物足りないが、完全プライベートほどの出費は避けたい方」に適したスタジオと考えます。店舗は{OFFICIAL_STORE_COUNT.celestia.n}店舗で、大手のグループ型スタジオと比べると通える地域が限られる点は課題ですが、通える範囲にお住まいの方には体験レッスンの受講をおすすめします。手ぶらで通えるため、仕事帰りにもピラティスを続けやすい環境です。
            </p>
          </div>
        </div>
      </section>

      {/* メリット・デメリット */}
      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">メリット・デメリット</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="font-bold text-green-800 mb-3">メリット</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2"><span className="text-green-500">&#10003;</span>{CI.capacity}のセミパーソナルによる丁寧な指導</li>
                <li className="flex items-start gap-2"><span className="text-green-500">&#10003;</span>姿勢改善・柔軟性向上を実感しやすい指導形式</li>
                <li className="flex items-start gap-2"><span className="text-green-500">&#10003;</span>繰り越し制度により、レッスンが無駄になりにくい点</li>
                <li className="flex items-start gap-2"><span className="text-green-500">&#10003;</span>手ぶらで通えるため、仕事帰りにも利用しやすい点</li>
              </ul>
            </div>
            <div className="bg-red-50 rounded-xl p-6">
              <h3 className="font-bold text-red-800 mb-3">デメリット</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2"><span className="text-red-400">&#8211;</span>1回あたりの単価が高め（{fmtYen(CEL.perLesson.m8)}〜{fmtYen(CEL.perLesson.m2)}）</li>
                <li className="flex items-start gap-2"><span className="text-red-400">&#8211;</span>店舗数が少なく、通える地域が限られる点</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 体験レッスンの流れ・予約方法 */}
      <section className="py-10 bg-[#F5F3FF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Celestiaの体験レッスンの流れ・予約方法</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            Celestiaでは、入会前に<strong>体験レッスン</strong>を受けられます。マシン（リフォーマー等）の使い方はインストラクターが案内するため、マシンピラティスが初めての方でも参加できます。{CI.capacity}のセミパーソナル形式のため、初回からフォームについて丁寧な指導を受けられる点が特徴です。
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-gray-700 mb-4">
            <li><strong>予約する</strong>：公式サイトから希望の店舗と日時を選んで申し込みます。</li>
            <li><strong>来店・カウンセリング</strong>：当日は動きやすい服装で来店します。目的や体の悩みについてヒアリングを受けます（手ぶらで来店できます）。</li>
            <li><strong>体験レッスン</strong>：マシンの使い方を学びながら、{CI.capacity}のセミパーソナルで実際のレッスンを体験します。</li>
            <li><strong>説明・入会案内</strong>：料金プランや繰り越し制度の説明を受けます。その場で入会しなくても問題ありません。</li>
          </ol>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <h3 className="text-sm font-bold text-gray-800 mb-2">予約・体験レッスン前の確認事項</h3>
            <ul className="space-y-1.5 text-xs text-gray-600">
              <li className="flex items-start gap-2"><span className="text-[#7C3AED]">・</span>体験レッスンの料金（料金ページと店舗別の体験案内ページで表記が異なります）</li>
              <li className="flex items-start gap-2"><span className="text-[#7C3AED]">・</span>レンタル（ウェア・タオル等）の範囲と料金</li>
              <li className="flex items-start gap-2"><span className="text-[#7C3AED]">・</span>予約のキャンセル可否・期限・繰り越しの条件</li>
              <li className="flex items-start gap-2"><span className="text-[#7C3AED]">・</span>希望店舗・希望時間帯の空き状況</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 店舗・エリア */}
      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Celestiaの店舗・エリア（池袋ほか）</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-5">
            Celestiaは<strong>全国{OFFICIAL_STORE_COUNT.celestia.n}店舗</strong>を展開しています。下表は公式サイトの店舗一覧（{CI.checkedAt}確認）にもとづく店舗名と所在地です。なお、当サイトがGoogleマップから取得した店舗データ（{BRAND_AREA.celestia.studios}店舗・{AREA_SURVEYED_JA}取得）は公式の店舗数より少なく、取得後に公式の店舗一覧へ掲載された店舗は含まれていません（公式の店舗数は{OFFICIAL_STORE_COUNT.celestia.n}店舗・{OFFICIAL_STORE_COUNT.celestia.checkedAt}確認）。会員はご契約プランの回数内で、どの店舗でもレッスンを予約できます。各店舗の正確な所在地・営業時間・取り扱いプランは、公式サイトの店舗一覧でご確認ください。
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {stores.map((s) => (
              <div key={s.area} className="bg-white border border-gray-200 rounded-lg px-4 py-3 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-800">{s.area}</span>
                <span className="text-[11px] text-gray-400">{s.note}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-gray-500">※店舗は開業・移転・閉店で変わります。最新の店舗一覧と所在地は<a href="https://celes-pilates.jp/" target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-gray-700">公式サイト</a>でご確認ください。出典：<a href={CI.storesSource} target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-gray-700">Celestia公式サイト 店舗一覧</a>（{CI.checkedAt}確認）。</p>
        </div>
      </section>

      {/* 口コミの傾向(編集部要約) */}
      <section className="py-10 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl font-bold text-gray-900 mb-4">口コミの傾向（実際の口コミをもとにした編集部の要約・2026年9月6日取得）</h2>
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-3 text-sm leading-relaxed text-gray-700">
            <p><span className="font-semibold text-emerald-700">評価されている点</span>：「体の状態を丁寧に見て、痛気持ちいい強度で指導してくれる」というパーソナル型ならではの個別対応への評価が中心です。「肩の左右差が初回で改善した」「もも裏の硬さを指摘されて納得した」など、体の課題を把握できたという体験談が多いのが特徴です。</p>
            <p><span className="font-semibold text-rose-700">気になる声</span>：口コミは体験・入会直後の声が中心で、件数も大手より少ないため、評点の高さは母数の少なさとあわせてご判断ください。長期的な変化については、体験レッスンの際にビフォーアフターの事例をご確認ください。</p>
            <p className="text-xs text-gray-400">※Googleマップ（東京・件数は少数）の直近の口コミをPlaces APIで取得し、編集部が内容を確認して傾向を要約したものです（本文の転載は行っていません）。個々の体験は店舗・時期により異なります。</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-10 bg-[#F5F3FF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Celestiaに関するよくある質問</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="bg-white border border-gray-200 rounded-xl">
                <summary className="px-5 py-3 cursor-pointer font-medium text-gray-900 hover:text-[#7C3AED]">{f.q}</summary>
                <div className="px-5 pb-3 text-sm text-gray-600 leading-relaxed">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA + Related */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Celestiaの体験レッスンに申し込む</h2>
          <p className="text-gray-600 text-sm mb-6">マンツーマンに近いセミパーソナル形式のレッスンは、体験レッスンでご確認いただけます。</p>
          <a href="https://celes-pilates.jp/" target="_blank" rel="noopener noreferrer nofollow" className="inline-block bg-[#7C3AED] text-white font-semibold px-8 py-3 rounded-lg hover:bg-[#6D28D9] transition-colors">
            公式サイトはこちら
          </a>
          <div className="mt-10">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">他のスタジオも比較する</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { name: "料金比較（9スタジオ一覧）", href: "/price-comparison/" },
                { name: "zen place pilates", href: "/review/zenplace/" },
                { name: "ピラティスK", href: "/review/pilates-k/" },
                { name: "CLUB PILATES", href: "/review/club-pilates/" },
                { name: "the SILK", href: "/review/the-silk/" },
                { name: "BDC PILATES", href: "/review/bdc/" },
                { name: "BREST PILATES", href: "/review/brest/" },
                { name: "URBAN CLASSIC PILATES", href: "/review/urban-classic/" },
                { name: "メルメイク", href: "/review/melmake/" },
              ].map((s) => (
                <Link key={s.name} href={s.href} className="text-sm bg-white px-4 py-2 rounded-lg border border-gray-200 hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors">
                  {s.name}
                </Link>
              ))}
            </div>
          </div>
          <p className="mt-6 text-xs text-gray-400">最終更新: 2026年12月27日</p>
          <BrandAreaLinks slug="celestia" />
        </div>
      </section>
    </>
  );
}
