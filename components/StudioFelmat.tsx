// 店舗ページ（/studio/[slug]/）に置く felmat テキストリンク（2026-12-04 支給コードそのまま・改変禁止。felmat 規約13条）。PR表記つき
// ブランド判定は店名ではなく公式サイトのドメインで行う（Dr.トレーニング・FIVE ELEMENT FIT・gooddays pilates 等の別ブランドを拾わないため）。
// DAYS PILATES のみ、支給コードの<a>内文言「デフォルト②」を「DAYS PILATES（デイズピラティス）公式サイト」に置換（<a>の中身だけ・規約13条の範囲。href・計測画像は支給のまま）。
const BRANDS: { key: string; site: RegExp; html: string }[] = [
  {
    key: "dr-pilates",
    site: /^https?:\/\/drpilates\.drtraining\.jp\//,
    html: '<a href="https://t.felmat.net/fmcl?ak=Z11979O.1.Z164554L.P1361727" target="_blank" rel="nofollow noopener">整えながら鍛えて、正しく動ける身体へ　パーソナルピラティススタジオ【Dr.PILATES（ドクターピラティス）】</a><img src="https://t.felmat.net/fmimp/Z11979O.Z164554L.P1361727" width="1" height="1" alt="" style="border:none;" />',
  },
  {
    key: "lucina",
    site: /^https?:\/\/(www\.)?(collagenstudio-lucina\.jp|lucina-pilates\.com)\//,
    html: '<a href="https://t.felmat.net/fmcl?ak=Q113418.1.21564097.P1361727" target="_blank" rel="nofollow noopener">ホットヨガ×コラーゲンスタジオ【Lucina(ルキナ)】</a><img src="https://t.felmat.net/fmimp/Q113418.21564097.P1361727" width="1" height="1" alt="" style="border:none;" />',
  },
  {
    // ELEMENT はピラティス店舗のページ（/element-top/pilates/）に限る
    key: "element",
    site: /^https?:\/\/element-gym\.com\/element-top\/pilates\//,
    html: '<a href="https://t.felmat.net/fmcl?ak=U11199J.1.V154352I.P1361727" target="_blank" rel="nofollow noopener">通い放題のパーソナルマシンピラティススタジオ 【ELEMENT（エレメント）】</a><img src="https://t.felmat.net/fmimp/U11199J.V154352I.P1361727" width="1" height="1" alt="" style="border:none;" />',
  },
  {
    key: "days-pilates",
    site: /^https?:\/\/(www\.)?dayspilates\.com\//,
    html: '<a href="https://t.felmat.net/fmcl?ak=A104588.1.Z1494092.P1361727" target="_blank" rel="nofollow noopener">DAYS PILATES（デイズピラティス）公式サイト</a><img src="https://t.felmat.net/fmimp/A104588.Z1494092.P1361727" width="1" height="1" alt="" style="border:none;" />',
  },
  {
    // 2026-12-15 承認 felmat 12015（サイトID 136172）。支給コードそのまま。公式ドメインの店舗（12/15 時点 38件）
    key: "luluto",
    site: /^https?:\/\/luluto\.kabushikigaisya-rigakubody\.co\.jp\//,
    html: '<a href="https://t.felmat.net/fmcl?ak=L12015F.1.E165311J.P1361727" target="_blank" rel="nofollow noopener">マンツーマン指導のマシン専用ピラティススタジオ【luluto（ルルト）】</a><img src="https://t.felmat.net/fmimp/L12015F.E165311J.P1361727" width="1" height="1" alt="" style="border:none;" />',
  },
];

export function studioFelmatHtml(website: string | undefined): string | null {
  if (!website) return null;
  return BRANDS.find((b) => b.site.test(website))?.html ?? null;
}

export default function StudioFelmat({ html }: { html: string }) {
  return (
    <span className="mt-1 block">
      <span className="underline text-[#7C3AED]" dangerouslySetInnerHTML={{ __html: html }} />
      <span className="ml-1 text-[10px] text-gray-500 border border-gray-300 rounded px-1 align-middle">PR</span>
    </span>
  );
}
