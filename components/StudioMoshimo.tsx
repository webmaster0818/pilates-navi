// 店舗ページ（/studio/[slug]/）に置く もしもアフィリエイト テキストリンク（2026-12-14 支給コード）。表示は StudioFelmat と共通（PR表記つき）
// 変更点は <a> の中身「（自由テキスト）」を店舗のブランド名に置換・href/img の先頭 "//" に "https:" を付与のみ（パラメータ改変なし）。
// 設置先は 12/14 の設置指示どおり店舗ページ単位（slug 一致）に限る。
const STORES: Record<string, string> = {
  "Forzaフィットネススタジオ北浦和店-b170":
    '<a href="https://af.moshimo.com/af/c/click?a_id=5984727&p_id=6412&pc_id=18118&pl_id=82293" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc>Forzaフィットネススタジオ 公式サイト</a><img src="https://i.moshimo.com/af/i/impression?a_id=5984727&p_id=6412&pc_id=18118&pl_id=82293" width="1" height="1" alt="" style="border:none;" loading="lazy">',
  "Rintosull-三宮店-cb58":
    '<a href="https://af.moshimo.com/af/c/click?a_id=5984735&p_id=5919&pc_id=16494&pl_id=75683" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc>Rintosull 公式サイト</a><img src="https://i.moshimo.com/af/i/impression?a_id=5984735&p_id=5919&pc_id=16494&pl_id=75683" width="1" height="1" alt="" style="border:none;" loading="lazy">',
};

export function studioMoshimoHtml(slug: string): string | null {
  return STORES[slug] ?? null;
}
