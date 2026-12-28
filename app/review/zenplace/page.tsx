import type { Metadata } from "next";
import BrandAreaLinks from "@/components/BrandAreaLinks";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { MONTHLY4_LOWEST, ZENPLACE_PRICES as ZP, fmtYen } from "@/data-brand-facts";

const ZP_FELMAT = '<a href="https://t.felmat.net/fmcl?ak=T98993.1.K142573W.P1361727" target="_blank" rel="nofollow noopener">zen place pilates</a><img src="https://t.felmat.net/fmimp/T98993.K142573W.P1361727" width="1" height="1" alt="" style="border:none;" />';

// felmat 10144 zen place yoga（2026-12-14 支給テキストリンクそのまま・改変禁止）。姉妹ブランドの節に設置。
const ZPY_FELMAT = '<a href="https://t.felmat.net/fmcl?ak=S101447.1.1145233L.P1361727" target="_blank" rel="nofollow noopener">zen place yoga</a><img src="https://t.felmat.net/fmimp/S101447.1145233L.P1361727" width="1" height="1" alt="" style="border:none;" />';

export const metadata: Metadata = {
  title: "zen place pilatesの口コミ・評判｜料金・体験レッスンの解説【2026年】",
  description:
    "zen place pilates（ゼンプレイス）の口コミ・評判、料金プラン、体験レッスンの流れ・予約方法を解説します。全国最大級の店舗数、マット/マシン両対応、他店舗の利用条件（同じグレードは無料）といった特徴を中立的な立場で紹介します（料金・特典は公式サイトでご確認ください）。",
};

/**
 * 「費用の手頃さ」の順位は MONTHLY4_LOWEST（月4回の月会費。CLUB PILATES 以外は税込）から算出する（直書きしない）。
 * 比べるのはグループ形式の月会費のみ（毎月の管理費・入会金は含めない）。
 */
function zenMatRank() {
  const group = MONTHLY4_LOWEST.filter((m) => m.kind === "group").sort((a, b) => a.yen - b.yen);
  const brands = group.filter((m, i) => group.findIndex((x) => x.slug === m.slug) === i);
  const zen = brands.find((m) => m.slug === "zenplace")!;
  return { brands, zen, rank: brands.indexOf(zen) + 1 };
}

/** 本文用の短い表記（例：グループ形式7ブランドの月4回の月会費で比べると3番目に低い金額です） */
function zenMatRankShort(): string {
  const { brands, rank } = zenMatRank();
  return `当サイトの料金比較に掲載しているグループ形式${brands.length}ブランドの月4回の月会費（管理費と入会金を除く。CLUB PILATES は店舗ページに税込・税別の記載がなく、ほかは税込）で比べると、${rank}番目に低い金額です`;
}

function zenMatRankText(): string {
  const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
  const { brands, zen, rank } = zenMatRank();
  const cheaper = brands.slice(0, rank - 1).map((m) => `${m.name} ${yen(m.yen)}`).join("、");
  return (
    `マットグループ月4回 ${yen(zen.yen)}（税込・グレード02のスタジオ）は、当サイトの料金比較に掲載しているグループ形式${brands.length}ブランドの月4回の月会費で比べると${rank}番目に低い金額です` +
    (cheaper ? `（より低いのは ${cheaper}）。` : "。") +
    `月会費のほかに設備運営管理費 月${yen(zen.monthlyExtraYen ?? 0)}がかかり、管理費・入会金は比較に含めていません（${zen.checkedAt}公式料金ページで確認）。`
  );
}

const faqs = [
  { q: "zen place pilatesの料金プランは？", a: `公式料金表（${ZP.checkedAt}確認・税込）では、マシンのグループレッスン（リフォーマーグループ）が月4回${fmtYen(ZP.rg4)}で、開催しているスタジオのみです。マットグループは月4回${fmtYen(ZP.mat4.g2)}〜、通い放題${fmtYen(ZP.matFree.g2)}〜です（グレード02のスタジオ。グレード01は月4回${fmtYen(ZP.mat4.g1)}・通い放題${fmtYen(ZP.matFree.g1)}）。料金は変更されることがあるため、申し込み前に公式サイトでご確認ください。` },
  { q: "zen place pilatesの口コミ・評判は良い？", a: "当サイトが2026年9月6日に取得したGoogleマップの口コミ（銀座・新宿・大阪ほか）では、通って3年・10年弱といった長く続けている方の声が中心で、インストラクターの知識への信頼や、仕事帰りに通える時間割への言及が多く見られました。音楽などの演出を評価する声はほとんどありませんでした。評価は通う店舗や目的によって異なります。" },
  { q: "体験レッスンはありますか？料金は？", a: `はい、体験レッスンを受けられます。公式料金表（${ZP.checkedAt}確認・税込）の1回あたりの通常料金は、マットグループが${fmtYen(ZP.trial.mat.g2)}〜${fmtYen(ZP.trial.mat.g1)}、マシングループが${fmtYen(ZP.trial.machine)}、プライベートが${fmtYen(ZP.trial.private.g2)}〜${fmtYen(ZP.trial.private.g1)}です。キャンペーンで変わることがあるため、申し込み前に公式サイトでご確認ください。` },
  { q: "男性も利用できますか？", a: "はい、zen place pilatesは男女兼用です。男性の利用者も一定数います。" },
  { q: "全店舗で相互利用できますか？", a: `公式サイトのよくある質問と料金表（${ZP.checkedAt}確認）では、所属スタジオと同じグレードの店舗であれば、ピラティス・ヨガとも他店舗利用料は無料です。グレードの異なるスタジオでは、条件が変わります。グレード01の会員はどちらのグレードでも無料です。グレード02のスタジオに所属する方がグレード01のスタジオでレッスンを受ける場合は1回${fmtYen(ZP.crossStudioFee.other)}（チケットで予約するプライベートレッスンは${fmtYen(ZP.crossStudioFee.privateTicket)}）がかかります（いずれも税込）。また、プライベート月2・月4のプランは、グレードの異なるスタジオでは利用できません。最新の条件は公式サイトでご確認ください。` },
  { q: "初心者でも大丈夫ですか？", a: "はい、初心者向けクラスが用意されています。レベル別にクラスが分かれているため、運動経験を問わず始めやすい環境です。" },
  { q: "オンラインレッスンはありますか？", a: "公式情報では、自宅から参加できるオンラインレッスンが提供されています。内容・対象プランは公式サイトでご確認ください。" },
  { q: "マット・マシンのどちらを選べばよいですか？", a: "マットは自重中心で手軽に始めやすく、マシン（リフォーマー等）は負荷や可動域をサポートしながら効率よく鍛えられるのが特徴です。zen placeは両方に対応しているため、目的や体調に合わせて選べます。" },
  { q: "予約方法・キャンセルについて教えてください。", a: "公式サイトから最寄り店舗・日時・レッスン形式を選んで予約します。キャンセルの可否・期限・ペナルティはプランや店舗の規約によるため、入会・予約前に公式サイトの利用規約をご確認ください。" },
  { q: "どんな効果が期待できますか？", a: "体幹強化、姿勢改善、柔軟性向上が期待できるとされています。腰回りや姿勢の悩みの改善を目的に通う方もいますが、効果には個人差があります。" },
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

const prices = [
  { plan: "マシングループ 月4回", price: `月額 ${fmtYen(ZP.rg4)}（税込）`, note: "リフォーマーのグループレッスン（RG4）。グレード共通で、開催しているスタジオのみです。" },
  { plan: "マットグループ 月4回", price: `月額 ${fmtYen(ZP.mat4.g2)}〜（税込）`, note: `グレード02のスタジオの料金です（グレード01は${fmtYen(ZP.mat4.g1)}）。` },
  { plan: "マットグループ 通い放題", price: `月額 ${fmtYen(ZP.matFree.g2)}〜（税込）`, note: `マットグループの回数制限なし。グレード02のスタジオの料金です（グレード01は${fmtYen(ZP.matFree.g1)}）。` },
  { plan: "プライベート 月4回", price: `月額 ${fmtYen(ZP.pv4.g2)}〜（税込）`, note: `マンツーマン指導です。グレード02のスタジオの料金です（グレード01は${fmtYen(ZP.pv4.g1)}）。` },
  { plan: "体験レッスン（各1回）", price: `マット ${fmtYen(ZP.trial.mat.g2)}〜／マシン ${fmtYen(ZP.trial.machine)}（税込）`, note: `通常料金です。マットグループのグレード01は${fmtYen(ZP.trial.mat.g1)}、プライベートは${fmtYen(ZP.trial.private.g2)}〜${fmtYen(ZP.trial.private.g1)}です。キャンペーンで変わることがあります。` },
];

export default function ZenPlaceReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "zen place pilates" }]} />

      <section className="bg-[#F5F3FF] py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">zen place pilatesの口コミ・料金・体験レッスンを解説</h1>
          <p className="mt-3 text-gray-600">マットとマシンの両方に対応し、所属店以外のスタジオも利用できる（グレードにより差額あり）ピラティススタジオの評判をまとめています。</p>
        </div>
      </section>

      {/* Screenshot */}
      <section className="pb-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm mb-8">
            <img src="/ss-zenplace.jpg" alt="zen place pilates 公式サイト" className="w-full h-auto" loading="lazy" />
            <p className="text-[10px] text-gray-400 p-2 text-right">画像引用: <a href="https://www.zenplace.co.jp/pilates/" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">公式サイト</a>より</p>
          </div>
        </div>
      </section>

      {/* 概要ボックス */}
      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-violet-50 border-l-4 border-[#7C3AED] rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">zen place pilatesの概要と向いている方</h2>
            <p className="text-sm text-gray-700 leading-relaxed">
              zen place pilatesは、<strong>全国150店舗（公式サイトの案内・ヨガのスタジオを含む）</strong>と<strong>同じグレードの他店舗を追加料金なしで利用できること</strong>、<strong>マット／マシン両対応</strong>を特徴とするピラティススタジオです。料金は<strong>マシンのグループ月4回{fmtYen(ZP.rg4)}（開催スタジオのみ）、マットのグループ月4回{fmtYen(ZP.mat4.g2)}〜・通い放題{fmtYen(ZP.matFree.g2)}〜（税込）</strong>です。マットのグループ料金は、{zenMatRankShort()}。<strong>男女兼用</strong>です。費用を抑えて長く続けたい方、出張や引っ越しがあっても通い続けたい方、マットとマシンを使い分けたい方に向いています。一方で、店舗数が多い分、設備や雰囲気に差があり、手厚い少人数指導を求める方には物足りない場合があります。
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-gray-700">
              <li className="flex items-start gap-2"><span className="text-[#7C3AED] font-bold">◎</span>費用を抑えて長く続けたい方／転勤・出張が多い方</li>
              <li className="flex items-start gap-2"><span className="text-[#7C3AED] font-bold">◎</span>マットとマシンを目的に応じて選びたい方／男性の方</li>
              <li className="flex items-start gap-2"><span className="text-gray-400 font-bold">△</span>少人数制の手厚い個別指導を最優先したい方</li>
            </ul>
            <p className="mt-4 text-xs text-gray-500">※料金・体験特典・店舗の情報は変動するため、申し込み前に<a href="https://www.zenplace.co.jp/" target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-gray-700">公式サイト</a>にて最新情報をご確認ください。</p>
          </div>
        </div>
      </section>

      {/* 基本情報テーブル */}
      <section className="pb-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">zen place pilatesの基本情報</h2>
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {[
                  ["スタジオ名", "zen place pilates（ゼンプレイス ピラティス）"],
                  ["月額料金", `マシングループ月4回 ${fmtYen(ZP.rg4)}（開催スタジオのみ）／マットグループ月4回 ${fmtYen(ZP.mat4.g2)}〜・通い放題 ${fmtYen(ZP.matFree.g2)}〜（税込・${ZP.checkedAt}公式料金表で確認）`],
                  ["店舗", "公式サイトの案内では全国150店舗（ヨガのスタジオを含む・2026年12月28日確認）／同じグレードの他店舗は利用料無料。異なるグレードは差額または対象外のプランあり"],
                  ["レッスン形式", "マットグループ / マシングループ / プライベート"],
                  ["対象", "男女兼用"],
                  ["特徴", "同じグレードの他店舗は利用料無料、マット・マシン両対応、オンラインレッスンあり"],
                  ["体験レッスン", `あり（1回の通常料金はマット${fmtYen(ZP.trial.mat.g2)}〜・マシン${fmtYen(ZP.trial.machine)}・プライベート${fmtYen(ZP.trial.private.g2)}〜、税込）`],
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
            <img src="/gen/mat-pilates.jpg" alt="マットピラティスのイメージ" className="w-full h-auto" loading="lazy" />
            <figcaption className="text-[11px] text-gray-400 p-2 text-right bg-gray-50">※イメージ画像です（特定スタジオの実写ではありません）</figcaption>
          </figure>
        </div>
      </section>

      {/* 料金セクション */}
      <section className="py-10 bg-[#F5F3FF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">zen place pilatesの料金プラン</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-5">
            zen place pilatesの料金は月額制（回数制・通い放題）が中心です。公式料金表（{ZP.checkedAt}確認）で確認できる代表的なプランは、マシンのグループレッスンが<strong>月4回・月額{fmtYen(ZP.rg4)}（税込）</strong>（開催しているスタジオのみ）、マットグループが<strong>月4回・月額{fmtYen(ZP.mat4.g2)}〜（税込）</strong>、<strong>通い放題・月額{fmtYen(ZP.matFree.g2)}〜（税込）</strong>です。マットの料金はスタジオのグレードによって異なる点にご注意ください。下表は<strong>目安</strong>です。店舗・時期・キャンペーンにより変動します。正確な金額は公式サイトにて最新情報をご確認ください。
          </p>
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#7C3AED] text-white">
                  <th className="text-left px-4 py-3 font-medium">プラン</th>
                  <th className="text-left px-4 py-3 font-medium">料金（目安）</th>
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
            ※公式料金表（{ZP.checkedAt}確認）の金額です。月会費のほかに設備運営管理費 月{fmtYen(ZP.facilityFee)}がかかります。料金比較は<a href="/price-comparison/" className="text-violet-600 underline">ピラティス料金比較</a>もあわせてご覧ください。
          </p>
        </div>
      </section>

      {/* 強み */}
      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">zen place pilatesの強み</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { title: "所属店以外のスタジオも利用可能", desc: "公式サイトで全国150店舗（ヨガのスタジオを含む）と案内されており、同じグレードの店舗は他店舗利用料なしで利用できるため、引っ越しや転勤があっても継続しやすい点が特徴です。" },
              { title: "選べるレッスン形式", desc: "マット・マシン・プライベートから、目的に応じてレッスン形式を選べます。" },
              { title: "費用の手頃さ", desc: zenMatRankText() },
            ].map((s) => (
              <div key={s.title} className="bg-[#F5F3FF] rounded-xl p-5">
                <h3 className="font-bold text-[#7C3AED] mb-2">{s.title}</h3>
                <p className="text-sm text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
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
              zen place pilatesのマットグループ月4回{fmtYen(ZP.mat4.g2)}〜（税込）は、{zenMatRankShort()}。料金のほかに、マットとマシンの両方に対応している点と、公式サイトで全国150店舗（ヨガのスタジオを含む）と案内されており、同じグレードの他店舗を追加料金なしで利用できる点が主な特徴です。特に出張や引っ越しが多い方、ライフスタイルの変化に合わせて柔軟に通いたい方に向いています。
            </p>
            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              ピラティスK（中目黒店を除く）やthe SILKは女性専用でマシンに特化しているため、男性の方やマットピラティスも受講したい方にはzen placeが選択肢になります。CLUB PILATESは国際ブランドとしての品質管理を特徴としていますが、料金面ではzen placeのほうが手頃です。BDC PILATESのような少人数制の手厚い指導を求める方には物足りない場合もありますが、レベル別のクラス編成でこの点を補っています。
            </p>
            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              編集部では、zen place pilatesを、初心者が始めるスタジオとしても、経験者が費用を抑えて長く通うスタジオとしても、バランスの取れた選択肢と評価しています。懸念点は、店舗によって設備や雰囲気に差がある点です。入会前に体験レッスンで実際の店舗を確認することをおすすめします。総合的に、幅広い方が最初に検討できるスタジオです。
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
                <li className="flex items-start gap-2"><span className="text-green-500">&#10003;</span>マットグループレッスン月4回{fmtYen(ZP.mat4.g2)}〜（税込）</li>
                <li className="flex items-start gap-2"><span className="text-green-500">&#10003;</span>同じグレードの他店舗は利用料無料</li>
                <li className="flex items-start gap-2"><span className="text-green-500">&#10003;</span>マット・マシン両対応／男女兼用</li>
                <li className="flex items-start gap-2"><span className="text-green-500">&#10003;</span>初心者からレベル別に対応</li>
              </ul>
            </div>
            <div className="bg-red-50 rounded-xl p-6">
              <h3 className="font-bold text-red-800 mb-3">デメリット</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2"><span className="text-red-400">&#8211;</span>店舗によって設備に差あり</li>
                <li className="flex items-start gap-2"><span className="text-red-400">&#8211;</span>人気の時間帯は予約が取りにくい場合あり</li>
                <li className="flex items-start gap-2"><span className="text-red-400">&#8211;</span>手厚い少人数指導には不向きな場合あり</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 体験レッスンの流れ・予約方法 */}
      <section className="py-10 bg-[#F5F3FF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">zen place pilatesの体験レッスンの流れ・予約方法</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            zen place pilatesは、公式サイトの案内では全国に150店舗（ヨガのスタジオを含む）があるスタジオで、入会前に<strong>体験レッスン</strong>を受けられます。マシン（リフォーマー等）とマットの両方に対応し、グループ・プライベートから選べます。同じグレードの他店舗は利用料無料で利用できるため、自宅・職場の近くなど複数店舗を使い分けたい方にも向いています。
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-gray-700 mb-4">
            <li><strong>予約する</strong>：公式サイトから最寄りスタジオと日時・レッスン形式（マット／マシン・グループ／プライベート）を選んで申し込みます。</li>
            <li><strong>来店・カウンセリング</strong>：動きやすい服装で来店し、目的や体の状態についてヒアリングを受けます。</li>
            <li><strong>体験レッスン</strong>：インストラクターの指導でマシン／マットを実際に体験します。</li>
            <li><strong>説明・入会案内</strong>：月額プランの説明を受けます。その場で入会しなくても問題ありません。</li>
          </ol>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <h3 className="text-sm font-bold text-gray-800 mb-2">予約・体験レッスン前の確認事項</h3>
            <ul className="space-y-1.5 text-xs text-gray-600">
              <li className="flex items-start gap-2"><span className="text-[#7C3AED]">・</span>体験レッスンの料金（マット／マシンで異なる）・入会金の扱い（公式のよくある質問では、入会金はグレードにより{fmtYen(ZP.joinFee.g2)}〜{fmtYen(ZP.joinFee.g1)}で、「体験当日のご入会なら入会金は無料」と案内されています。4か月以内に退会すると、無料になった入会金がかかります。2026年12月28日確認）</li>
              <li className="flex items-start gap-2"><span className="text-[#7C3AED]">・</span>通いたい店舗のグレード・月額料金（店舗で異なる）</li>
              <li className="flex items-start gap-2"><span className="text-[#7C3AED]">・</span>持ち物・ウェア／靴下のレンタルや購入の要否</li>
              <li className="flex items-start gap-2"><span className="text-[#7C3AED]">・</span>予約のキャンセル可否・期限・ペナルティの有無</li>
            </ul>
          </div>
          <p className="mt-4 text-sm text-gray-700">月額プランの詳細は<a href="/price-comparison/" className="text-violet-600 underline">ピラティス料金比較</a>もあわせてご覧ください。</p>
        </div>
      </section>

      {/* 口コミの傾向(編集部要約) */}
      <section className="py-10 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl font-bold text-gray-900 mb-4">口コミの傾向（実際の口コミをもとにした編集部の要約・2026年9月6日取得）</h2>
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-3 text-sm leading-relaxed text-gray-700">
            <p><span className="font-semibold text-emerald-700">評価されている点</span>：他ブランドとの明確な違いは、「通って3年」「10年弱」といった長期継続者の声が中心である点です。インストラクターの勉強量・知識の深さへの信頼、腰痛・股関節痛の改善など機能改善目的の評価、仕事帰りに通える時間割への言及が多く、口コミ全体から、ピラティスに真摯に取り組むスタジオであることがうかがえます。</p>
            <p><span className="font-semibold text-rose-700">気になる声</span>：音楽などの演出を評価する声はほとんどなく、娯楽性よりも学習・改善を重視するスタジオです。ダンス感覚で楽しく体を動かしたい方には、the SILKやピラティスKが合う可能性があります。</p>
            <p className="text-xs text-gray-400">※Googleマップ（銀座・新宿・大阪ほか）の直近の口コミをPlaces APIで取得し、編集部が内容を確認して傾向を要約したものです（本文の転載は行っていません）。個々の体験は店舗・時期により異なります。</p>
          </div>
        </div>
      </section>

      {/* 姉妹ブランド zen place yoga（2026-12-14 追記・公式 https://www.zenplace.co.jp/yoga を確認） */}
      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">姉妹ブランド「zen place yoga」：ヨガのスタジオ</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-5">
            zen placeは、ピラティスのスタジオとあわせてヨガのスタジオも展開しています。公式サイトで全国150店舗と案内している店舗数には、ヨガのスタジオも含まれています。ピラティスと並行してヨガも試したい方や、近くのスタジオがヨガ中心の店舗だった方は、あわせて比較できます。公式サイトの「zen placeのヨガ」のページに掲載されている内容は以下のとおりです（2026年12月14日確認）。
          </p>
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {[
                  ["ヨガの種類", "常温ヨガ・HOTヨガ（スタジオにより異なる）"],
                  ["レッスン形式", "マットグループレッスン（部位・目的別を含む20種類以上）／プライベートレッスン／オンラインライブレッスン（ヨガは常温のみ）"],
                  ["ピラティスとの関係", "ヨガのページで「姉妹スタジオではピラティスも受講可能」と案内。オンラインでは、全国のスタジオのマットグループレッスンを受講できると記載"],
                  ["掲載スタジオ", "13スタジオ（zen place yoga mix：茗荷谷・人形町・五反田・吉祥寺・二子玉川・横浜・千里中央・梅田／zen place hot yoga：銀座／zen place pilates & yoga：学芸大学・自由が丘第1・西葛西・三宮）"],
                  ["測定", "自律神経バランス（トータルパワー）分析の測定器を全スタジオに順次導入、身体動作AI解析は各スタジオで測定可能と記載"],
                  ["体験", "WEB・電話で体験予約が可能"],
                ].map(([label, value]) => (
                  <tr key={label} className="border-b border-gray-100 last:border-0">
                    <th className="bg-[#F5F3FF] text-left px-4 py-3 font-medium text-gray-700 w-1/3">{label}</th>
                    <td className="px-4 py-3 text-gray-600">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-gray-500 leading-relaxed">
            出典：<a href="https://www.zenplace.co.jp/yoga" target="_blank" rel="nofollow noopener" className="underline">zen place「zen placeのヨガ」</a>（2026年12月14日確認）。当ページではヨガのレッスン料金・体験料金は掲載していません。最新の料金は公式サイトでご確認ください。
          </p>
          <p className="mt-4 text-sm text-gray-700 text-center">
            ヨガの体験予約：<span className="font-semibold text-violet-700 underline" dangerouslySetInnerHTML={{ __html: ZPY_FELMAT }} />
            <span className="ml-2 text-[10px] text-gray-400 border border-gray-300 rounded px-1">PR</span>
          </p>
          <p className="mt-1 text-[10px] text-gray-400 text-center">※本リンクはプロモーション（PR）です。</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-10 bg-[#F5F3FF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">zen place pilatesに関するよくある質問</h2>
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

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-4">zen place pilatesの体験レッスンに申し込む</h2>
          <p className="text-gray-600 text-sm mb-6">スタジオの雰囲気やマシン／マットの使い心地は、体験レッスンでご確認いただけます。</p>
          <a href="https://www.zenplace.co.jp/" target="_blank" rel="noopener noreferrer nofollow" className="inline-block bg-[#7C3AED] text-white font-semibold px-8 py-3 rounded-lg hover:bg-[#6D28D9] transition-colors">
            公式サイトはこちら
          </a>
          {/* felmat 9899（2026-12-02 支給テキストリンクそのまま・改変禁止） */}
          <p className="mt-4 text-sm text-gray-700">
            体験予約の申し込みページ：<span className="font-semibold text-violet-700 underline" dangerouslySetInnerHTML={{ __html: ZP_FELMAT }} />
            <span className="ml-2 text-[10px] text-gray-400 border border-gray-300 rounded px-1">PR</span>
          </p>
          <p className="mt-1 text-[10px] text-gray-400">※本リンクはプロモーション（PR）です。</p>
          <div className="mt-10">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">他のスタジオも比較する</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { name: "ピラティスK", href: "/review/pilates-k/" },
                { name: "CLUB PILATES", href: "/review/club-pilates/" },
                { name: "the SILK", href: "/review/the-silk/" },
                { name: "BDC PILATES", href: "/review/bdc/" },
                { name: "Celestia", href: "/review/celestia/" },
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
          <p className="mt-6 text-sm text-gray-600">BDC PILATESとzen place pilatesの違いは<Link href="/compare/bdc-vs-zenplace/" className="underline text-[#7C3AED]">BDC vs zen place 比較</Link>で解説しています。</p>
          <p className="mt-6 text-xs text-gray-400">最終更新: 2026年12月27日</p>
          <BrandAreaLinks slug="zenplace" />
        </div>
      </section>
    </>
  );
}
