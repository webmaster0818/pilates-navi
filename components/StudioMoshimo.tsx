// 店舗ページ（/studio/[slug]/）に置く もしもアフィリエイト テキストリンク（2026-12-14 支給コード）。表示は StudioFelmat と共通（PR表記つき）
// 変更点は <a> の中身「（自由テキスト）」を店舗のブランド名に置換・href/img の先頭 "//" に "https:" を付与のみ（パラメータ改変なし）。
// 設置先は 12/14 の設置指示どおり店舗ページ単位（slug 一致）に限る。
const STORES: Record<string, string> = {
  "Forzaフィットネススタジオ北浦和店-b170":
    '<a href="https://af.moshimo.com/af/c/click?a_id=5984727&p_id=6412&pc_id=18118&pl_id=82293" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc>Forzaフィットネススタジオ 公式サイト</a><img src="https://i.moshimo.com/af/i/impression?a_id=5984727&p_id=6412&pc_id=18118&pl_id=82293" width="1" height="1" alt="" style="border:none;" loading="lazy">',
  "Rintosull-三宮店-cb58":
    '<a href="https://af.moshimo.com/af/c/click?a_id=5984735&p_id=5919&pc_id=16494&pl_id=75683" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc>Rintosull 公式サイト</a><img src="https://i.moshimo.com/af/i/impression?a_id=5984735&p_id=5919&pc_id=16494&pl_id=75683" width="1" height="1" alt="" style="border:none;" loading="lazy">',
};

// 2026-12-15: mi26rock「広げてください」(1582195459416531052)で Rintosull 5919 を全店舗ページに拡大。三宮店と同じコード（改変なし）。
// 対象は data-studio-index.json の website が rintosull.jp の店舗（12/15 時点 55件・三宮店を含む）。
const RINTOSULL_CODE = STORES["Rintosull-三宮店-cb58"];
const RINTOSULL_SLUGS = new Set<string>(["Rintosull-41cf", "Rintosull-三宮店-cb58", "Rintosull-大阪上本町店-9a0a", "Rintosullマルヤマクラス店-93de", "マシンピラティスRintosull-BiVi新さっぽろ店-e2a6", "マシンピラティスRintosull-さいたま新都心コクーンシティ1店-0bcb", "マシンピラティスRintosull-ながの東急店-90fe", "マシンピラティスRintosull-ゆめタウンサンピアン店-3050", "マシンピラティスRintosull-ゆめタウン廿日市店-8e07", "マシンピラティスRintosull-イオンタウン千種店-4cf0", "マシンピラティスRintosull-イオンタウン岐阜北方店-1551", "マシンピラティスRintosull-イオンモール各務原店-bcdc", "マシンピラティスRintosull-イオンモール天童店-82d8", "マシンピラティスRintosull-イオンモール徳島店-fdea", "マシンピラティスRintosull-グローボ蘇我店-dc9c", "マシンピラティスRintosull-パセオ野間大池店-4b08", "マシンピラティスRintosull-パークプレイス大分店-b8f1", "マシンピラティスRintosull-フレスポ仙台東照宮店-7b56", "マシンピラティスRintosull-モユク札幌店-08de", "マシンピラティスRintosull-京都四条烏丸店-e456", "マシンピラティスRintosull-京都桂店-ae87", "マシンピラティスRintosull-京都駅前店-86a8", "マシンピラティスRintosull-六甲道店-4829", "マシンピラティスRintosull-初台店-65b6", "マシンピラティスRintosull-千葉店-2a27", "マシンピラティスRintosull-博多店-3457", "マシンピラティスRintosull-吉塚店-36c3", "マシンピラティスRintosull-名古屋駅前店-d0e5", "マシンピラティスRintosull-名谷インター店-726b", "マシンピラティスRintosull-天文館店-056f", "マシンピラティスRintosull-天王寺店-95db", "マシンピラティスRintosull-天神店-d726", "マシンピラティスRintosull-岡山店-9ed0", "マシンピラティスRintosull-川崎店-5229", "マシンピラティスRintosull-市原店-5514", "マシンピラティスRintosull-広島パセーラ店-4f05", "マシンピラティスRintosull-広島八丁堀店-0f0f", "マシンピラティスRintosull-心斎橋店-56a5", "マシンピラティスRintosull-恵比寿東口店-848a", "マシンピラティスRintosull-新宿西口駅前店-03c3", "マシンピラティスRintosull-新潟万代シティBP2店-1bf6", "マシンピラティスRintosull-梅田店-ecd5", "マシンピラティスRintosull-武蔵浦和店-8087", "マシンピラティスRintosull-水戸エクセルみなみ店-3076", "マシンピラティスRintosull-津田沼店-6f01", "マシンピラティスRintosull-神戸店-cc41", "マシンピラティスRintosull-稲毛店-90fd", "マシンピラティスRintosull-那覇新都心店-6a4e", "マシンピラティスRintosull-金山店-4d3e", "マシンピラティスRintosull-金沢増泉店-d228", "マシンピラティスRintosull-長田店-f026", "マシンピラティスRintosull-関内店-b65a", "マシンピラティスRintosull-高崎店-38b5", "マシンピラティスRintosull-高松店-62e4", "マシンピラティスRintosull-高田馬場店-6178"]);

export function studioMoshimoHtml(slug: string): string | null {
  return STORES[slug] ?? (RINTOSULL_SLUGS.has(slug) ? RINTOSULL_CODE : null);
}
