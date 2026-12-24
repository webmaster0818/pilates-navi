import type { Metadata } from "next";
import { STUDIO_SHOTS, STUDIO_SHOT_DATE } from "@/data-studio-shots";
import Link from "next/link";
import { notFound } from "next/navigation";
import idx from "@/data-studio-index.json";
import Breadcrumb from "@/components/Breadcrumb";
import { brandReview } from "@/components/brand-match";
import { UC_STORES, UC_STORES_CHECKED } from "@/data-uc-stores";
import StudioFelmat, { studioFelmatHtml } from "@/components/StudioFelmat";
import { studioMoshimoHtml } from "@/components/StudioMoshimo";
import { LAVA_MAT_ONLY, LAVA_MAT_ONLY_NOTE } from "@/components/lava-mat-only";

type Entry = {
  slug: string; name: string; rating?: number | null; count: number;
  address: string; mapsUri: string; website: string; area: string; areaName: string;
};

const entries = idx.entries as Entry[];

const STUDIO_IMGS = ["studio-reformer.jpg", "studio-mat.jpg", "studio-private.jpg", "studio-tower.jpg", "studio-entrance.jpg", "studio-detail.jpg"];
function hashCode(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

// ブランド判定は area / stats と共通(components/brand-match.ts)。
// 店舗ページでレビューへ案内するブランドは従来どおりの9社に限る(Rintosull・Pilates Mirror は未追加)。
const BRAND_REVIEWS = ["the-silk", "pilates-k", "zenplace", "club-pilates", "celestia", "bdc", "brest", "melmake", "urban-classic"].map(brandReview);

// URBAN CLASSIC PILATES の店舗は公式の最寄駅（data-uc-stores.ts・公式店舗ページのアクセス欄）を title と表に出す
function ucStore(slug: string) {
  return UC_STORES.find((s) => s.studio === slug);
}

// 公式サイトの店舗一覧に掲載がなく、店舗ページも開けない店舗（公式サイトで確認した事実だけを書く。閉店の告知は未確認のため「閉店」とは書かない）。
// 2026-12-16 ルルト仙台泉店：公式の店舗一覧・トップの店舗一覧（101店舗）に表示なし・店舗ページ 404・お知らせに告知なし。公式リンクは店舗一覧に差し替え（data-studio-index.json / data-places.json）
const OFFICIAL_UNLISTED: Record<string, string> = {
  "ピラティススタジオ『ルルト』仙台泉店-07bb":
    "2026年12月16日時点で、ルルト公式サイトの店舗一覧に仙台泉店の掲載はなく、店舗ページも表示されません。営業の状況は公式サイトの店舗一覧でご確認ください。本ページの評点・口コミ件数・所在地は2026年9月2日時点のものです。",
  // 2026-12-17 zen place 銀座四丁目：公式の店舗一覧・東京の一覧に掲載なし・店舗ページ 404（銀座二丁目・第2銀座リフォーマーは掲載あり）。閉店の告知は見つからないため書かない
  "zen-place-ピラティス-銀座四丁目-3318":
    "2026年12月17日時点で、zen place公式サイトの店舗一覧に銀座四丁目の掲載はなく、店舗ページも表示されません。営業の状況は公式サイトの店舗一覧でご確認ください。本ページの評点・口コミ件数・所在地は2026年9月2日時点のものです。",
};

export function generateStaticParams() {
  return entries.map((e) => ({ slug: e.slug }));
}

function escapedLength(s: string): number {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;").length;
}

// description は160字以内。店名が長い店だけ、後半の注記を短い文に切り替える
function studioDescription(e: (typeof entries)[number]): string {
  const head = `${e.areaName}のピラティススタジオ「${e.name}」のGoogleマップ実測データ(評点${e.rating ?? "—"}・口コミ${e.count.toLocaleString()}件・${idx.surveyedAt}取得)と所在地を掲載しています。`;
  const tails = [
    "評点・口コミ件数は取得時点の実数です。料金は変更されることが多いため、公式サイトでご確認ください。",
    "評点・口コミ件数は取得時点の実数です。料金は公式サイトでご確認ください。",
    "料金は公式サイトでご確認ください。",
  ];
  for (const t of tails) {
    // HTML 上では & などが実体参照になって長くなるので、その分も数える
    if (escapedLength(head + t) <= 160) return head + t;
  }
  return head + tails[tails.length - 1];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = entries.find((x) => x.slug === decodeURIComponent(slug));
  if (!e) return {};
  const uc = ucStore(e.slug);
  return {
    title: uc?.station
      ? `${e.name}(${uc.station}・${e.areaName})の口コミ評点【Googleマップ実測${e.count.toLocaleString()}件】`
      : `${e.name}(${e.areaName})の口コミ評点【Googleマップ実測${e.count.toLocaleString()}件】`,
    description: studioDescription(e),
  };
}

export default async function StudioPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = entries.find((x) => x.slug === decodeURIComponent(slug));
  if (!e) notFound();
  const brand = BRAND_REVIEWS.find((b) => b.match.test(e.name));
  const uc = ucStore(e.slug);
  const prHtml = studioFelmatHtml(e.website) ?? studioMoshimoHtml(e.slug);
  const cityAll = entries.filter((x) => x.area === e.area);
  const cityPeers = cityAll.filter((x) => x.slug !== e.slug).slice(0, 5);
  const rank = cityAll.findIndex((x) => x.slug === e.slug) + 1;
  const nationalRank = entries.findIndex((x) => x.slug === e.slug) + 1;
  const cityRatings = cityAll.map((x) => x.rating).filter((r): r is number => typeof r === "number");
  const cityAvgRating = cityRatings.length ? (cityRatings.reduce((a, b) => a + b, 0) / cityRatings.length) : null;
  const cityCounts = cityAll.map((x) => x.count).sort((a, b) => a - b);
  const cityMedianCount = cityCounts.length ? cityCounts[Math.floor(cityCounts.length / 2)] : null;
  const mapQuery = encodeURIComponent(`${e.name} ${e.address.replace("日本、", "")}`);
  // 条件が近いスタジオ: 同都市で口コミ規模が近い順(自分と上位表出分を除く)+同ブランド他店舗
  const similar = cityAll
    .filter((x) => x.slug !== e.slug && !cityPeers.slice(0, 5).some((p) => p.slug === x.slug))
    .sort((a, b) => Math.abs(a.count - e.count) - Math.abs(b.count - e.count))
    .slice(0, 5);
  // 口コミ件数順で前後のスタジオ(同都市)
  const nearStudios = cityAll
    .map((x, i) => ({ x, r: i + 1 }))
    .filter(({ r }) => r !== rank && Math.abs(r - rank) <= 2);
  const brandStores = brand
    ? entries.filter((x) => x.slug !== e.slug && brand.match.test(x.name)).slice(0, 6)
    : [];
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <Breadcrumb items={[{ name: "エリア別スタジオ一覧", href: "/area/" }, { name: `${e.areaName}のスタジオ`, href: `/area/${e.area}/` }, { name: e.name }]} />
      <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mt-4 mb-4">{e.name}</h1>
      <p className="text-gray-600 text-sm leading-relaxed mb-6">
        {e.areaName}エリアで実在確認できたピラティススタジオです。以下の評点・口コミ件数は{idx.surveyedAt}時点のGoogleマップ表示値をそのまま転記した実数で、当サイトによる評価ではありません。
      </p>

      {OFFICIAL_UNLISTED[e.slug] && (
        <p className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-gray-800">
          {OFFICIAL_UNLISTED[e.slug]}（<a href={e.website} target="_blank" rel="nofollow noopener" className="underline">公式サイトの店舗一覧</a>）
        </p>
      )}

      {LAVA_MAT_ONLY.has(e.name) && (
        <p className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-gray-800">
          {LAVA_MAT_ONLY_NOTE}（<a href={e.website} target="_blank" rel="nofollow noopener" className="underline">LAVA公式の店舗ページ</a>）
        </p>
      )}

      {STUDIO_SHOTS[e.slug] ? (
        <>
          <div className="mb-2 overflow-hidden rounded-xl border border-gray-200">
            <img
              src={`/studio-ss/${STUDIO_SHOTS[e.slug]}.jpg`}
              alt={`${e.name} 公式サイト`}
              className="w-full h-auto"
              loading="lazy"
            />
          </div>
          <p className="mb-6 text-xs text-gray-400">
            画像引用: <a href={e.website} target="_blank" rel="nofollow noopener" className="underline hover:text-gray-600">{e.name} 公式サイト</a>（{STUDIO_SHOT_DATE}時点）。店内の写真・最新の内容は公式サイトとGoogleマップでご確認ください。
          </p>
        </>
      ) : (
        <>
          <div className="mb-2 overflow-hidden rounded-xl">
            <img src={`/studio-img/${STUDIO_IMGS[hashCode(e.slug) % STUDIO_IMGS.length]}`} alt="ピラティススタジオのイメージ" className="w-full h-52 sm:h-64 object-cover" />
          </div>
          <p className="mb-6 text-xs text-gray-400">※イメージ画像です(実際の店舗の写真ではありません)。実際の店内写真はGoogleマップ・公式サイトでご確認ください。</p>
        </>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] text-sm border border-gray-200">
          <tbody className="align-top">
            <tr className="border-t border-gray-200"><th className="w-44 bg-gray-50 px-3 py-2 text-left font-medium">Googleマップ評点</th><td className="px-3 py-2">{e.rating ?? "—"}(5点満点・{idx.surveyedAt}取得)</td></tr>
            <tr className="border-t border-gray-200"><th className="bg-gray-50 px-3 py-2 text-left font-medium">口コミ件数</th><td className="px-3 py-2">{e.count.toLocaleString()}件({e.areaName}の収録スタジオ中 {rank}位)</td></tr>
            <tr className="border-t border-gray-200"><th className="bg-gray-50 px-3 py-2 text-left font-medium">所在地</th><td className="px-3 py-2">{e.address.replace("日本、", "")}</td></tr>
            {uc && (
              <tr className="border-t border-gray-200"><th className="bg-gray-50 px-3 py-2 text-left font-medium">最寄駅・アクセス</th><td className="px-3 py-2">{uc.access}(公式店舗ページの表記・{UC_STORES_CHECKED}確認)<br /><Link href="/review/urban-classic/#stores" className="underline text-[#7C3AED]">URBAN CLASSIC PILATES 全{UC_STORES.length}店舗の最寄駅一覧(都道府県別)</Link></td></tr>
            )}
            <tr className="border-t border-gray-200"><th className="bg-gray-50 px-3 py-2 text-left font-medium">口コミを読む</th><td className="px-3 py-2">{e.mapsUri ? <a href={e.mapsUri} target="_blank" rel="nofollow noopener" className="underline text-[#7C3AED]">Googleマップで口コミ本文を確認する</a> : "—"}</td></tr>
            <tr className="border-t border-gray-200"><th className="bg-gray-50 px-3 py-2 text-left font-medium">料金・体験</th><td className="px-3 py-2">{e.website ? <a href={e.website} target="_blank" rel="nofollow noopener" className="underline text-[#7C3AED]">公式サイトで最新の料金・体験情報を確認する</a> : "公式サイトの掲載が確認できないため、Googleマップからご確認ください"}{prHtml && <StudioFelmat html={prHtml} />}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-gray-400">※料金・キャンペーンは変更されることが多いため、当サイトでは掲載を控えています。ご利用前に、公式サイトにて最新情報をご確認ください。{prHtml ? "本ページの評点・口コミ件数は、提携の有無に関係なく実測データを転記したものです。「PR」と表示したリンクはプロモーション（広告）です。" : "本ページは実測データを転記したもので、提携関係を示すものではありません。"}</p>

      <h2 className="mt-10 text-lg font-bold text-gray-800">地図・場所</h2>
      <div className="mt-3 rounded-xl overflow-hidden border border-gray-200">
        <iframe
          src={`https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`}
          title={`${e.name}の地図`}
          className="w-full"
          style={{ height: 320, border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <p className="mt-2 text-xs text-gray-400">地図はGoogleマップのライブ表示です。最新の口コミ本文・写真・営業時間は地図内または<a href={e.mapsUri || `https://www.google.com/maps/search/${mapQuery}`} target="_blank" rel="nofollow noopener" className="underline">Googleマップ本体</a>でご確認ください。</p>

      <h2 className="mt-10 text-lg font-bold text-gray-800">{e.name}のデータ</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-gray-600 list-disc pl-6">
        <li>口コミ件数{e.count.toLocaleString()}件は、{e.areaName}の収録{cityAll.length}スタジオ中<strong>{rank}位</strong>・全国の収録{entries.length.toLocaleString()}スタジオ中<strong>{nationalRank}位</strong>です({idx.surveyedAt}実測)。</li>
        {typeof e.rating === "number" && cityAvgRating !== null && (
          <li>評点{e.rating}は{e.areaName}の収録スタジオ平均({cityAvgRating.toFixed(2)})と比べて{e.rating >= cityAvgRating ? "同等以上" : "低め"}です。ピラティススタジオの評点は高評価に偏りやすいため、口コミ件数と口コミ本文もあわせてご確認いただくことをおすすめします。</li>
        )}
        {cityMedianCount !== null && (
          <li>{e.areaName}の収録スタジオの口コミ件数の中央値は{cityMedianCount.toLocaleString()}件で、当スタジオの口コミ件数は中央値{e.count >= cityMedianCount ? "以上" : "未満"}です。</li>
        )}
      </ul>

      {brand && (
        <div className="mt-6 rounded-lg border border-[#7C3AED]/30 bg-[#7C3AED]/5 p-4 text-sm">
          このスタジオは、当サイトで詳細レビューを掲載しているブランドの店舗です：<Link href={brand.href} className="underline font-medium text-[#7C3AED]">{brand.label}</Link>
        </div>
      )}

      <h2 className="mt-10 text-lg font-bold text-gray-800">スタジオ選びの3つのチェックポイント</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-6 text-sm leading-relaxed text-gray-600">
        <li><strong>口コミ件数と内容</strong>：ピラティススタジオの評点は高評価に偏りやすいため、口コミ件数（利用者の多さの目安）と本文の具体性が判断材料になります。</li>
        <li><strong>マシンかマットか・グループかパーソナルか</strong>：同じピラティスでも、レッスンの内容は形式によって大きく異なります。目的（姿勢改善・ダイエット・リハビリ）に合う形式かどうか、体験レッスンでご確認いただくことをおすすめします。</li>
        <li><strong>通いやすさ</strong>：週1〜2回の継続を前提とするため、自宅・職場からの距離と予約の取りやすさが、継続のしやすさを左右します。</li>
      </ol>

      {cityPeers.length > 0 && (
        <>
          <h2 className="mt-10 text-lg font-bold text-gray-800">{e.areaName}の口コミ上位スタジオ</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[480px] text-sm border border-gray-200">
              <thead><tr className="bg-gray-50 text-left"><th className="px-3 py-2 font-medium">スタジオ</th><th className="px-3 py-2 font-medium whitespace-nowrap">評点</th><th className="px-3 py-2 font-medium whitespace-nowrap">口コミ件数</th></tr></thead>
              <tbody>
                {cityPeers.map((s) => (
                  <tr key={s.slug} className="border-t border-gray-200">
                    <td className="px-3 py-2"><Link href={`/studio/${s.slug}/`} className="underline text-[#7C3AED]">{s.name}</Link></td>
                    <td className="px-3 py-2">{s.rating ?? "—"}</td>
                    <td className="px-3 py-2">{s.count.toLocaleString()}件</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {similar.length > 0 && (
        <>
          <h2 className="mt-10 text-lg font-bold text-gray-800">条件が近いスタジオ({e.areaName}・口コミ規模順)</h2>
          <p className="mt-2 text-xs text-gray-400">同エリアの収録スタジオを、口コミ件数が当スタジオに近い順に自動で抽出して掲載しています。</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[480px] text-sm border border-gray-200">
              <thead><tr className="bg-gray-50 text-left"><th className="px-3 py-2 font-medium">スタジオ</th><th className="px-3 py-2 font-medium whitespace-nowrap">評点</th><th className="px-3 py-2 font-medium whitespace-nowrap">口コミ件数</th></tr></thead>
              <tbody>
                {similar.map((s) => (
                  <tr key={s.slug} className="border-t border-gray-200">
                    <td className="px-3 py-2"><Link href={`/studio/${s.slug}/`} className="underline text-[#7C3AED]">{s.name}</Link></td>
                    <td className="px-3 py-2">{s.rating ?? "—"}</td>
                    <td className="px-3 py-2">{s.count.toLocaleString()}件</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {brandStores.length > 0 && (
        <>
          <h2 className="mt-10 text-lg font-bold text-gray-800">同じブランドの他店舗</h2>
          <ul className="mt-3 flex flex-wrap gap-2 text-sm">
            {brandStores.map((s) => (
              <li key={s.slug}>
                <Link href={`/studio/${s.slug}/`} className="inline-block rounded-full border border-gray-200 px-4 py-1.5 hover:border-[#7C3AED] hover:text-[#7C3AED]">{s.name}<span className="ml-1 text-xs text-gray-400">({s.areaName})</span></Link>
              </li>
            ))}
          </ul>
        </>
      )}

      {nearStudios.length > 0 && (
        <>
          <h2 className="mt-10 text-lg font-bold text-gray-800">{e.areaName}で口コミ件数が前後のスタジオ</h2>
          <ul className="mt-3 space-y-1 text-sm">
            {nearStudios.map(({ x, r }) => (
              <li key={x.slug}>{r}位: <Link href={`/studio/${x.slug}/`} className="underline text-[#7C3AED]">{x.name}</Link>(口コミ{x.count.toLocaleString()}件)</li>
            ))}
          </ul>
        </>
      )}

      <p className="mt-10 text-sm">
        <Link href={`/area/${e.area}/`} className="underline text-[#7C3AED]">→ {e.areaName}のスタジオ一覧へ戻る</Link>
        <span className="mx-2 text-gray-300">|</span>
        <Link href="/" className="underline text-[#7C3AED]">→ おすすめピラティススタジオ比較</Link>
      </p>
    </div>
  );
}
