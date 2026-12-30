import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import AreaStudios from "@/components/AreaStudios";
import AreaAnswerBox from "@/components/AreaAnswerBox";
import { loadArea } from "@/components/area-data";
import { CLUBPILATES_PRICES as CP, THE_SILK_PRICES, ZENPLACE_PRICES as ZP, clubPilatesPlanText, fmtYen, RINTOSULL_JOIN_TEXT, RINTOSULL_TRIAL_TEXT, RINTOSULL_PRICES as RIN, rintosullStoreText, UC_ADMIN_FEE_TEXT } from "@/data-brand-facts";

const LISTED = loadArea("kawasaki").listed.length;

// 川崎市内の大手・チェーン6ブランド19店舗の公式店舗ページ(zen place の月額は同社公式の料金ページ)の記載(2026年10月28日に初回確認。2026年12月17日に12店舗の公式店舗ページと zen place 料金ページで、駅からの距離・体験・月額・入会金・運営管理費を再照合し、すべて一致)。
// 公式に記載のない値は書かない。m4 は「月4回」の月額(下の料金の目安の集計に使う)。CLUB PILATES は店舗ページに税込・税別の記載がない(ほかは税込)。
// 2026-12-26: 12店舗の公式店舗ページと zen place 料金ページで、駅からの距離・体験・月額・入会金・運営管理費を再照合（一致・値の訂正なし）
// 2026-12-28: 施主の許可（判断待ち 4/17＝A）を受け、12/26 の照合で見つかった市内の未掲載の公式6店舗を追加（ピラティスK 新百合ヶ丘店・zen place 溝の口・zen place 元住吉・
//   URBAN CLASSIC PILATES 登戸・Rintosull シティタワー武蔵小杉店・Rintosull 川崎ゼロゲート店）。各公式店舗ページで所在地・アクセス・体験・月額・入会時費用・営業時間・設備を確認。
//   Rintosull の2店舗は LAVA 店舗内のスタジオ（ご契約店舗は LAVA）で、12/28 のレッスンスケジュールにピラティスのレッスンが掲載されている（営業中）。川崎ゼロゲート店の月会費は 10,800円／15,800円（川崎店と異なる）。
//   既存12店舗も同日に各公式店舗ページで駅からの距離・体験・月額・入会金・運営管理費を再照合（一致・値の訂正なし）。ブランド数の記載「7ブランド」は誤り（6ブランド）のため、CHAINS から数える形に変更。
// 2026-12-30: 施主承認を受け、basi pilates の3店（川崎・武蔵小杉・新百合ヶ丘）を照合。zen place 公式の basi pilates の店舗URL
//   （/studios/basipilates-kawasaki・-musashikosugi・-shinyurigaoka）は 308 で zen place ピラティスの店舗ページ（/studios/pilates-kawasaki・-musashikosugi・-shinyurigaoka）に転送され、
//   川崎・武蔵小杉の店舗ページのデータは brand_type "pilates,basi"＝既に掲載の zen place ピラティス 川崎・武蔵小杉と同じスタジオのため二重に数えない（住所も同じ）。
//   新百合ヶ丘だけが未掲載のため zen place ピラティス 新百合ヶ丘として1店追加（18→19店。ブランド数は zen place のまま6）。店舗ページで所在地（川崎市麻生区上麻生1-7-14 パストラル新百合Ⅱ 1階）・
//   アクセス・GRADE 01・体験料金・営業時間（平日8:45-21:30／土日祝8:45-17:30）・設備（BASI Systems のリフォーマー等・男女別更衣室の鍵付きロッカー）・営業中（is_opened 1・2023/4/28開業）、
//   料金ページでグレード01の月額・設備運営管理費を確認。www.basipilates.jp はサーバー初期ページ（店舗情報なし）。
const CHAIN_CHECKED_AT = "2026年12月28日";
// 12/30 に追加した店舗（ほかの店舗の確認日は CHAIN_CHECKED_AT のまま）
const ADDED_CHECKED_NOTE = "。zen place ピラティス 新百合ヶ丘は2026年12月30日確認";
type Chain = { area: string; name: string; access: string; trial: string; monthly: string; m4: number; source: string };
const ZEN_PRICE = "https://www.zenplace.co.jp/price";
// Rintosull の LAVA 店舗内スタジオ（シティタワー武蔵小杉店・川崎ゼロゲート店）の店舗ページの月会費（税込）と、FAQ「入会手続きに必要な持ち物」の記載
const RIN_ZEROGATE = { m4: 10800, light: 15800 };
const RIN_CT_MUSASHIKOSUGI = { m4: 9800, light: 14800 };
const RIN_LAVA_JOIN_TEXT = `入会時に入会金 ${fmtYen(RIN.joinFee)}・登録金 ${fmtYen(RIN.registrationFee)}（税込・体験当日の入会では不要）と施設使用料 ${fmtYen(RIN.facilityFee)}（税込）。LAVA 店舗内の Rintosull スタジオのため、ご契約店舗は LAVA です`;
const RIN_LAVA_TRIAL = "店舗ページに「無料体験レッスン」「無料体験会」の案内があります（金額の表記はありません）";
const CHAINS: Chain[] = [
  {
    area: "川崎駅周辺",
    name: "ピラティススタジオ the SILK 川崎店",
    access: "京急川崎駅 徒歩2分／JR川崎駅 徒歩4分",
    trial: "50分の初回体験レッスン 期間限定0円（税込）。グループレッスンのみの店舗です",
    monthly: `月3回 ${fmtYen(THE_SILK_PRICES.light3.b)}／月4回 ${fmtYen(THE_SILK_PRICES.standard4.b)}／Full Day ${fmtYen(THE_SILK_PRICES.fullDay.b)}／Full ${fmtYen(THE_SILK_PRICES.full.b)}（税込）。通い放題プランはありません`,
    m4: THE_SILK_PRICES.standard4.b,
    source: "https://the-silk.co.jp/studios/kanagawa/kawasaki/",
  },
  {
    area: "川崎駅周辺",
    name: "URBAN CLASSIC PILATES 川崎",
    access: "JR川崎駅 徒歩4分",
    trial: "店舗ページに「無料体験予約」の案内があります（金額の表記はありません）",
    monthly: `マンスリー4 8,580円／マンスリー8 10,780円／レギュラー（通い放題・1日1回まで）12,980円（税込）。入会時に施設利用料 2,200円（税込）、${UC_ADMIN_FEE_TEXT}`,
    m4: 8580,
    source: "https://urbanclassic.jp/pilates-studio/kawasaki/",
  },
  {
    area: "川崎駅周辺",
    name: "CLUB PILATES 川崎",
    access: "JR川崎駅 徒歩8分",
    trial: CP.storeTrial,
    monthly: `${clubPilatesPlanText(CP.stores.kawasaki)}（店舗ページに税込・税別の記載なし）。入会金 ${fmtYen(CP.joinFee)}`,
    m4: CP.stores.kawasaki.m4,
    source: "https://clubpilates.co.jp/studio/kawasaki/",
  },
  {
    area: "川崎駅周辺",
    name: "ピラティスK 川崎店",
    access: "京急川崎駅 中央口 徒歩2分／JR川崎駅 徒歩5分",
    trial: "体験レッスン 0円",
    monthly: "月4回 13,420円／月8回 16,170円／プレミアム（毎日2レッスンまで）18,920円（税込）。施設維持費 月825円（税込）",
    m4: 13420,
    source: "https://pilates-k.jp/studio/kanagawa/kawasaki",
  },
  {
    area: "川崎駅周辺",
    name: "zen place ピラティス 川崎",
    access: "京急川崎駅 中央口 徒歩5分／JR川崎駅 中央東口 徒歩6分",
    trial: `マットグループ 初回体験1,000円（通常${fmtYen(ZP.trial.mat.g1)}〜）／マシングループ 初回体験3,000円（通常${fmtYen(ZP.trial.machine)}〜）`,
    monthly: `マット 月4回 ${fmtYen(ZP.mat4.g1)}・フリー ${fmtYen(ZP.matFree.g1)}（グレード01）／マシン（リフォーマーグループ）月4回 ${fmtYen(ZP.rg4)}（税込）。設備運営管理費 月${fmtYen(ZP.facilityFee)}（税込）`,
    m4: ZP.mat4.g1,
    source: "https://www.zenplace.co.jp/studios/pilates-kawasaki",
  },
  {
    area: "川崎駅周辺",
    name: "マシンピラティスRintosull 川崎店",
    access: "JR川崎駅 東口 徒歩5分／京急川崎駅 中央口改札 徒歩7分",
    trial: RINTOSULL_TRIAL_TEXT,
    monthly: `${rintosullStoreText(RIN.stores.kawasaki)}。運営管理費 月${fmtYen(RIN.adminFee)}（税込）。${RINTOSULL_JOIN_TEXT}`,
    m4: RIN.stores.kawasaki.m4,
    source: "https://rintosull.jp/shop/kanagawa/kawasaki/",
  },
  {
    area: "川崎駅周辺",
    name: "マシンピラティスRintosull 川崎ゼロゲート店（LAVA川崎ゼロゲート店内）",
    access: "JR川崎駅 中央東口 徒歩4分／京急川崎駅 中央口 徒歩5分",
    trial: RIN_LAVA_TRIAL,
    monthly: `${rintosullStoreText(RIN_ZEROGATE)}。運営管理費 月${fmtYen(RIN.adminFee)}（税込）。${RIN_LAVA_JOIN_TEXT}`,
    m4: RIN_ZEROGATE.m4,
    source: "https://rintosull.jp/shop/kanagawa/kawasaki_zero/",
  },
  {
    area: "武蔵小杉・新丸子",
    name: "CLUB PILATES 武蔵小杉",
    access: "武蔵小杉駅 中央2出口 徒歩1分",
    trial: CP.storeTrial,
    monthly: `${clubPilatesPlanText(CP.stores.musashikosugi)}（店舗ページに税込・税別の記載なし）。入会金 ${fmtYen(CP.joinFee)}`,
    m4: CP.stores.musashikosugi.m4,
    source: "https://clubpilates.co.jp/studio/musashikosugi/",
  },
  {
    area: "武蔵小杉・新丸子",
    name: "zen place ピラティス 武蔵小杉",
    access: "JR武蔵小杉駅 北口 徒歩1分／東急 武蔵小杉駅 中央口1 徒歩4分",
    trial: `マットグループ 初回体験1,000円（通常${fmtYen(ZP.trial.mat.g1)}〜）／マシングループ 初回体験3,000円（通常${fmtYen(ZP.trial.machine)}〜）`,
    monthly: `マット 月4回 ${fmtYen(ZP.mat4.g1)}・フリー ${fmtYen(ZP.matFree.g1)}（グレード01）／マシン（リフォーマーグループ）月4回 ${fmtYen(ZP.rg4)}（税込）。設備運営管理費 月${fmtYen(ZP.facilityFee)}（税込）`,
    m4: ZP.mat4.g1,
    source: "https://www.zenplace.co.jp/studios/pilates-musashikosugi",
  },
  {
    area: "武蔵小杉・新丸子",
    name: "URBAN CLASSIC PILATES 新丸子",
    access: "東急東横線・目黒線 新丸子駅 徒歩1分",
    trial: "店舗ページに「無料体験予約」の案内があります（金額の表記はありません）",
    monthly: `マンスリー4 8,580円／マンスリー8 10,780円／レギュラー（通い放題・1日1回まで）12,980円（税込）。入会時に施設利用料 2,200円（税込）、${UC_ADMIN_FEE_TEXT}`,
    m4: 8580,
    source: "https://urbanclassic.jp/pilates-studio/shinmaruko/",
  },
  {
    area: "武蔵小杉・新丸子",
    name: "マシンピラティスRintosull シティタワー武蔵小杉店（LAVAシティタワー武蔵小杉店内）",
    access: "東急 武蔵小杉駅 中央口2 徒歩4分／JR南武線 武蔵小杉駅 北改札 徒歩4分／JR横須賀線 武蔵小杉駅 新南改札 徒歩4分",
    trial: RIN_LAVA_TRIAL,
    monthly: `${rintosullStoreText(RIN_CT_MUSASHIKOSUGI)}。運営管理費 月${fmtYen(RIN.adminFee)}（税込）。${RIN_LAVA_JOIN_TEXT}`,
    m4: RIN_CT_MUSASHIKOSUGI.m4,
    source: "https://rintosull.jp/shop/kanagawa/ct_musashikosugi/",
  },
  {
    area: "元住吉",
    name: "zen place ピラティス 元住吉",
    access: "東急東横線 元住吉駅 東口 徒歩1分",
    trial: `マットグループ 初回体験1,000円（通常${fmtYen(ZP.trial.mat.g1)}〜）／マシングループ 初回体験3,000円（通常${fmtYen(ZP.trial.machine)}〜）`,
    monthly: `マット 月4回 ${fmtYen(ZP.mat4.g1)}・フリー ${fmtYen(ZP.matFree.g1)}（グレード01）／マシン（リフォーマーグループ）月4回 ${fmtYen(ZP.rg4)}（税込）。設備運営管理費 月${fmtYen(ZP.facilityFee)}（税込）`,
    m4: ZP.mat4.g1,
    source: "https://www.zenplace.co.jp/studios/pilates-motosumiyoshi",
  },
  {
    area: "溝の口",
    name: "CLUB PILATES 溝の口",
    access: "溝の口駅 徒歩3分／武蔵溝ノ口駅 徒歩3分／高津駅 徒歩5分",
    trial: CP.storeTrial,
    monthly: `${clubPilatesPlanText(CP.stores.mizonokuchi)}（店舗ページに税込・税別の記載なし）。入会金 ${fmtYen(CP.joinFee)}`,
    m4: CP.stores.mizonokuchi.m4,
    source: "https://clubpilates.co.jp/studio/mizonokuchi/",
  },
  {
    area: "溝の口",
    name: "ピラティスK 溝の口店",
    access: "東急田園都市線 溝の口駅 東口 徒歩3分／JR南武線 武蔵溝ノ口駅 北口 徒歩4分",
    trial: "体験レッスン 0円",
    monthly: "月4回 13,420円／月8回 16,170円／プレミアム（毎日2レッスンまで）18,920円（税込）。施設維持費 月825円（税込）",
    m4: 13420,
    source: "https://pilates-k.jp/studio/kanagawa/mizonokuchi",
  },
  {
    area: "溝の口",
    name: "zen place ピラティス 溝の口",
    access: "東急田園都市線・大井町線 溝の口駅 中央口 徒歩5分／JR 武蔵溝ノ口駅 中央口 徒歩6分",
    trial: `マットグループ 初回体験1,000円（通常${fmtYen(ZP.trial.mat.g1)}〜）／マシングループ 初回体験3,000円（通常${fmtYen(ZP.trial.machine)}〜）`,
    monthly: `マット 月4回 ${fmtYen(ZP.mat4.g1)}・フリー ${fmtYen(ZP.matFree.g1)}（グレード01）／マシン（リフォーマーグループ）月4回 ${fmtYen(ZP.rg4)}（税込）。設備運営管理費 月${fmtYen(ZP.facilityFee)}（税込）`,
    m4: ZP.mat4.g1,
    source: "https://www.zenplace.co.jp/studios/pilates-mizonokuchi",
  },
  {
    area: "宮前平",
    name: "CLUB PILATES 宮前平",
    access: "宮前平駅 徒歩2分（提携駐車場あり）",
    trial: CP.storeTrial,
    monthly: `${clubPilatesPlanText(CP.stores.miyamaedaira)}（店舗ページに税込・税別の記載なし）。入会金 ${fmtYen(CP.joinFee)}`,
    m4: CP.stores.miyamaedaira.m4,
    source: "https://clubpilates.co.jp/studio/miyamaedaira/",
  },
  {
    area: "登戸",
    name: "URBAN CLASSIC PILATES 登戸",
    access: "小田急線・JR南武線 登戸駅 徒歩5分／小田急線 向ヶ丘遊園駅 徒歩3分",
    trial: "店舗ページに「無料体験予約」の案内があります（金額の表記はありません）",
    monthly: `マンスリー4 8,580円／マンスリー8 10,780円／レギュラー（通い放題・1日1回まで）12,980円（税込）。入会時に施設利用料 2,200円（税込）、${UC_ADMIN_FEE_TEXT}`,
    m4: 8580,
    source: "https://urbanclassic.jp/pilates-studio/noborito/",
  },
  {
    area: "新百合ヶ丘",
    name: "ピラティスK 新百合ヶ丘店",
    access: "小田急線 新百合ヶ丘駅 南口 徒歩2分",
    trial: "体験レッスン 0円",
    monthly: "月4回 13,420円／月8回 16,170円／プレミアム（毎日2レッスンまで）18,920円（税込）。施設維持費 月825円（税込）",
    m4: 13420,
    source: "https://pilates-k.jp/studio/kanagawa/shin-yurigaoka",
  },
  {
    area: "新百合ヶ丘",
    name: "zen place ピラティス 新百合ヶ丘",
    access: "小田急線 新百合ヶ丘駅 南口 徒歩3分",
    trial: `マットグループ 初回体験1,000円（通常${fmtYen(ZP.trial.mat.g1)}〜）／マシングループ 初回体験3,000円（通常${fmtYen(ZP.trial.machine)}〜）`,
    monthly: `マット 月4回 ${fmtYen(ZP.mat4.g1)}・フリー ${fmtYen(ZP.matFree.g1)}（グレード01）／マシン（リフォーマーグループ）月4回 ${fmtYen(ZP.rg4)}（税込）。設備運営管理費 月${fmtYen(ZP.facilityFee)}（税込）`,
    m4: ZP.mat4.g1,
    source: "https://www.zenplace.co.jp/studios/pilates-shinyurigaoka",
  },
];
const M4_MIN = Math.min(...CHAINS.map((c) => c.m4));
const M4_MAX = Math.max(...CHAINS.map((c) => c.m4));
const BRANDS = new Set(CHAINS.map((c) => new URL(c.source).hostname)).size;
const AREAS = [...new Set(CHAINS.map((c) => c.area))].map((a) => ({ a, n: CHAINS.filter((c) => c.area === a).length }));
const yen = (n: number) => n.toLocaleString();
const M4_MIN_NAMES = CHAINS.filter((c) => c.m4 === M4_MIN).map((c) => c.name).join("・");
const M4_MAX_NAMES = CHAINS.filter((c) => c.m4 === M4_MAX).map((c) => c.name).join("・");

export const metadata: Metadata = {
  title: `川崎のピラティス・マシンピラティス料金｜おすすめ${LISTED}店を武蔵小杉・溝の口まで比較`,
  description: `川崎のピラティススタジオ${LISTED}店を、Googleマップの評点・口コミ件数で比較しています。川崎駅・武蔵小杉・溝の口などの大手${CHAINS.length}店舗の月4回の月額（${yen(M4_MIN)}円〜${yen(M4_MAX)}円・公式確認）と駅からの距離も掲載しています。`,
  alternates: { canonical: "https://pilatest.com/area/kawasaki/" },
};

export default function AreaPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <Breadcrumb items={[{ name: "川崎のピラティススタジオ" }]} />
      <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-4 mt-4">
        川崎のピラティス・マシンピラティスの料金とおすすめ{LISTED}店【Google口コミ実測データで比較】
      </h1>
      <p className="mb-6 text-sm text-gray-700 leading-relaxed">
        川崎駅・武蔵小杉・溝の口・登戸・新百合ヶ丘などにある大手{CHAINS.length}店舗の月4回プランの月額は<strong>{yen(M4_MIN)}円〜{yen(M4_MAX)}円</strong>です。
        最も安いのは{M4_MIN_NAMES}、最も高いのは{M4_MAX_NAMES}で、入会金・管理費は含みません（CLUB PILATES は店舗ページに税込・税別の表記がなく、ほかの店舗は税込です。各公式店舗ページ {CHAIN_CHECKED_AT}確認{ADDED_CHECKED_NOTE}。店舗ごとの条件は表に記載しています）。
        {CHAINS.length}店舗とも各店舗の最寄り駅から徒歩1〜8分です。店舗ごとの駅からの距離・体験・月額は、下の「川崎駅・武蔵小杉・溝の口の大手ピラティススタジオの料金とアクセス」の表に掲載しています。
      </p>
      <AreaAnswerBox area="kawasaki" areaName="川崎" ward={true} places={["武蔵小杉", "溝の口"]} />

      <section className="mb-10 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6" aria-label="川崎の大手ピラティススタジオの料金とアクセス">
        <h2 className="text-lg sm:text-xl font-bold text-gray-800">川崎駅・武蔵小杉・溝の口の大手ピラティススタジオの料金とアクセス</h2>
        <p className="mt-2 text-sm text-gray-700 leading-relaxed">
          川崎市内の大手・チェーン{BRANDS}ブランド{CHAINS.length}店舗について、駅からの距離・体験・月額を各公式店舗ページで{CHAIN_CHECKED_AT}に確認しました（zen place ピラティス 新百合ヶ丘は2026年12月30日に確認。
          {AREAS.map((x, i) => `${i > 0 ? "、" : ""}${x.a} ${x.n}店`).join("")}）。
          月4回の月額は<strong>{yen(M4_MIN)}円〜{yen(M4_MAX)}円</strong>です（各店舗の月4回プランの最低額で集計。zen place はマットグループの額です。CLUB PILATES は店舗ページに税込・税別の表記がなく、ほかの店舗は税込です。入会金・管理費などは含みません）。
          体験は、CLUB PILATES・ピラティスK・Rintosull が無料、the SILK が期間限定で0円です。
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-xs sm:text-sm border border-gray-200 rounded-xl">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-2 font-semibold">エリア</th>
                <th className="p-2 font-semibold">店舗</th>
                <th className="p-2 font-semibold">アクセス</th>
                <th className="p-2 font-semibold">体験</th>
                <th className="p-2 font-semibold">月額</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {CHAINS.map((c) => (
                <tr key={c.name} className="align-top">
                  <td className="p-2 whitespace-nowrap">{c.area}</td>
                  <td className="p-2 font-semibold">{c.name}</td>
                  <td className="p-2">{c.access}</td>
                  <td className="p-2">{c.trial}</td>
                  <td className="p-2">{c.monthly}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[11px] text-gray-500 leading-relaxed">
          出典：
          {CHAINS.map((c, i) => (
            <span key={c.source}>
              {i > 0 && "／"}
              <a href={c.source} target="_blank" rel="noopener noreferrer nofollow" className="underline">{c.name} 公式</a>
            </span>
          ))}
          ／<a href={ZEN_PRICE} target="_blank" rel="noopener noreferrer nofollow" className="underline">zen place 料金ページ</a>
          （{CHAIN_CHECKED_AT}確認{ADDED_CHECKED_NOTE}）。CLUB PILATES の入会時には、入会金のほかに事務手数料2,200円（税込）がかかると、川崎・武蔵小杉・宮前平の各店舗ページに記載されています（溝の口の店舗ページには記載がありません）。zen place の月額は店舗ページに記載がないため、料金ページのグレード01（5店舗とも店舗ページの表記はグレード01）の額です。zen place ピラティス 川崎・武蔵小杉は、basi pilates の川崎・武蔵小杉と同じスタジオです（zen place 公式の basi pilates の店舗ページは、これらの店舗ページに転送されます）。Rintosull の川崎ゼロゲート店・シティタワー武蔵小杉店は LAVA 店舗内のスタジオで、ご契約店舗は LAVA になると各店舗ページに記載されています。料金・キャンペーンは変更される場合があるため、ご利用前に公式サイトにて最新情報をご確認ください。
        </p>
      </section>

      <AreaStudios area="kawasaki" areaName="川崎" />
    </div>
  );
}
