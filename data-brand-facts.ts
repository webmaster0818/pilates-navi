// ブランド別の「サービス内容」「料金」の実査値(2026年9月30日、各公式サイトを実際に開いて確認)。
//
// ここに入れるのは、公式サイトに金額・条件が書かれていた項目だけ。
// 書かれていないものは "公式に記載なし" とし、推定額を入れない。
// 月額だけでは比べられない(入会金・毎月の固定費・体験料が別にかかる)ため、
// その3つを月額と並べて出すことを目的にしている。

export const FACTS_SURVEYED_AT = "2026年9月30日";

/** Celestia 体験料金の出典(料金ページと店舗別の体験案内ページで表記が異なるため両方を示す) */
// 2026-11-13: /lp/trial01/ のメイン画像に「体験無料！」「新店舗OPEN オープン記念キャンペーン実施中！」、本文に「無料体験レッスンまでの流れ」。
// 10/27 に記録した「OPEN特別キャンペーン（期間限定）」の文言は本文に無い。期間の記載なし。料金ページは「体験受付中 30分 3,000円」のまま。
// 2026-11-22: 料金ページ・店舗一覧・FAQ の下部「体験受付中！30分 3,000円」「無料体験ご予約はこちら！」、/lp/trial01/ のメイン画像
// （4d59f492…-715x1024.webp）「体験無料！」「新店舗OPEN オープン記念キャンペーン実施中！」、本文「無料体験レッスンまでの流れ」を再確認（変更なし・期間の記載なし）。
export const CELESTIA_TRIAL_SOURCES = {
  // 2026-12-04: 料金ページ「体験受付中！ 30分 3,000円」・予約ボタン「無料体験ご予約はこちら！」、体験案内ページの画像「体験無料！」「新店舗OPEN オープン記念キャンペーン実施中！」（期間の記載なし）、全16店舗ページの「無料体験」を再照合（一致）
  // 2026-12-13: 料金ページ「体験受付中！ 30分 3,000円」・予約ボタン「無料体験ご予約はこちら！」、体験案内ページの画像（4d59f492…・同じファイル）と本文「無料体験レッスンまでの流れ」を再確認（一致）
  checkedAt: "2026年12月13日",
  price: "https://celes-pilates.jp/price/",
  lp: "https://celes-pilates.jp/lp/trial01/",
};

/**
 * Celestia のレッスン形式・運営・店舗（公式サイト・2026年11月22日確認）。
 * - 形式：公式トップ「セミパーソナルレッスン（最大2名）」（従来の当サイト表記「約2名」を公式の表記に訂正）
 * - 男性：公式FAQ「Q：男性でも参加できますか？ A：男性のお客様も安心して気軽に通えます。」、公式トップ「男女問わず全ての方に寄り添い」
 * - 運営：公式の会社概要「株式会社Belle Vie」（法人窓口は chicken-golf.com のアドレス）。店舗ページの道順に「ChickenGolf内にCelestiaが入っております」等
 *   （仙台・横浜・京都・神戸三宮）。「チキンジム」との関係は公式に記載がないため書かない
 * - 店舗：/stores/ の16店舗（新宿・池袋・町田／札幌・仙台／船橋・横浜・松戸／名古屋栄／梅田・心斎橋・セブンパーク天美・姫路・神戸三宮・京都／福岡赤坂）。
 *   所在地は /lp/trial01/ の店舗一覧と町田・福岡赤坂・仙台・横浜・京都・名古屋栄・神戸三宮の店舗ページで確認
 * - 全店利用：公式トップ「会員様はご契約プランの回数内で、どの店舗でもお好きな日時にレッスンをご予約いただけます」
 * - 店舗ページ（仙台・横浜・京都・名古屋栄・神戸三宮）：料金の記載なし。予約ボタンは「無料体験ご予約はこちら！」
 * - 2026-12-07：/stores/ の16店舗（店舗名が上記と同じ）、公式トップ「セミパーソナルレッスン（最大2名）」「どの店舗でもお好きな日時にレッスンをご予約いただけます」、
 *   FAQ「男性のお客様も安心して気軽に通えます」、会社概要（/corporation/）「株式会社Belle Vie」・法人窓口 chicken-golf.com を再照合（一致）。
 *   お知らせ一覧の新しい店舗の告知は 7/1 松戸店OPEN が最新（閉店・移転の告知なし）
 */
export const CELESTIA_INFO = {
  checkedAt: "2026年12月7日",
  storesSource: "https://celes-pilates.jp/stores/",
  capacity: "最大2名",
  operator: "株式会社Belle Vie（公式サイトの会社概要。店舗は ChickenGolf の店舗内に併設）",
  male: "男性も利用できます（公式FAQ「男性のお客様も安心して気軽に通えます」）",
  storeRegions:
    "札幌・仙台・東京（池袋・新宿・町田）・横浜・千葉（船橋・松戸）・名古屋・京都・大阪（梅田・心斎橋・セブンパーク天美）・兵庫（神戸三宮・姫路）・福岡",
  stores: [
    { area: "池袋店", note: "東京都豊島区" },
    { area: "新宿店", note: "東京都新宿区" },
    { area: "町田店", note: "東京都町田市" },
    { area: "横浜店", note: "神奈川県横浜市" },
    { area: "船橋店", note: "千葉県船橋市" },
    { area: "松戸店", note: "千葉県松戸市" },
    { area: "札幌店", note: "北海道札幌市" },
    { area: "仙台店", note: "宮城県仙台市" },
    { area: "名古屋栄店", note: "愛知県名古屋市" },
    { area: "京都店", note: "京都府京都市" },
    { area: "梅田店", note: "大阪府大阪市" },
    { area: "心斎橋店", note: "大阪府大阪市" },
    { area: "セブンパーク天美店", note: "大阪府松原市" },
    { area: "神戸三宮店", note: "兵庫県神戸市中央区" },
    { area: "姫路店", note: "兵庫県姫路市" },
    { area: "福岡赤坂店", note: "福岡県福岡市" },
  ],
  /** 店舗ページに料金の記載がない店舗のエリアページ用表記 */
  storePageMonthly: "店舗ページに記載なし（ブランド全体の料金は公式料金ページに掲載）",
  storePageTrial: "店舗ページに料金の記載なし（無料体験の予約案内あり）",
};

/**
 * BDC PILATES の体験レッスン（2026年10月30日、公式サイトで確認。2026年11月15日に下記ページを再取得し同内容）。
 * - プライベート：/private_lessons「プライベート体験レッスン(60分)：10,000円(税込 11,000円)」。
 *   恵比寿・二子玉川のスタジオページも同額、大宮のスタジオページは「9,000円 (税込9,900円)」。
 *   銀座・銀座並木・池袋・吉祥寺・表参道のスタジオページには記載なし。
 * - グループ：/group_lessons「レッスンは55分間です」、FAQ「体験レッスン当日…レッスン時間は55分です」。
 *   体験料金：2026年11月28日、公式トップと全8スタジオのページのキャンペーン画像の alt に
 *   「体験レッスン料 通常3,700円（税込4,070円）が今だけ1,000円（税込1,100円）」と記載されていることを確認
 *   （11/15 時点は「記載なし」としていたが、alt 内の通常料金を見落としていた）。テキスト本文・FAQ・グループレッスンのページには記載なし。
 * - 2026-11-28: プライベート（/private_lessons・恵比寿・大宮）の金額も再照合（一致）。
 * - 2026-12-09: 公式トップ・恵比寿・大宮のキャンペーン画像 alt の通常3,700円（税込4,070円）、/private_lessons の10,000円（税込11,000円）、
 *   恵比寿 10,000円（税込11,000円）・大宮 9,000円（税込9,900円）を再照合（一致）。
 */
// 2026-12-13: 公式トップ全8スタジオ欄の画像 alt 通常3,700円（税込4,070円）、/private_lessons 10,000円（税込11,000円）、恵比寿・二子玉川 10,000円（税込11,000円）・大宮 9,000円（税込9,900円）、FAQ「レッスン時間は55分」を再照合（一致）
export const BDC_TRIAL = {
  checkedAt: "2026年12月13日",
  /** グループ体験の通常料金（公式トップ・各スタジオページのキャンペーン画像 alt の「通常」の額） */
  groupFee: "3,700円（税込4,070円）",
  groupFeeYen: 4070,
  groupFeeSource: "https://bdcpilates.com/",
  privateMinutes: 60,
  privateFee: "10,000円（税込11,000円）",
  privateFeeOmiya: "9,000円（税込9,900円）",
  privateSource: "https://bdcpilates.com/private_lessons",
  omiyaSource: "https://bdcpilates.com/omiya",
  groupMinutes: 55,
  groupSource: "https://bdcpilates.com/group_lessons",
};

/**
 * BDC PILATES のスペシャルキャンペーン（公式トップ・全8スタジオのページ・2026年11月28日確認）。
 * 「11/30（月）まで 体験申込みで適用 グループコース」「限定20名」（スタジオ別）。
 * 体験レッスン料 通常3,700円（税込4,070円）→ 1,000円（税込1,100円）。体験当日の入会で体験料をキャッシュバック（0円）・入会金0円などの特典あり。
 * endsAt を過ぎると isCampaignActive() が false になり、キャンペーンの記載が消える（判定はビルド時）。
 */
// 2026-12-09: 公式トップの全8スタジオ欄が「スペシャルキャンペーン 12/28（月）まで 体験申込みで適用 グループコース」「限定15名」に更新。
//   体験レッスン料 通常3,700円（税込4,070円）→1,000円（税込1,100円）は画像 alt で同額（恵比寿・大宮のページも同じ alt）。期限と人数を更新
// 2026-12-11: 公式トップ全8スタジオ欄「12/28（月）まで」「限定15名」（残り8〜11名）・画像 alt の通常4,070円→1,100円を再確認（一致）
// 2026-12-13: 公式トップ全8スタジオ欄「12/28（月）まで」「限定15名」（残り4〜8名）・画像 alt の通常4,070円→1,100円を再確認（一致）
export const BDC_TRIAL_CAMPAIGN = {
  checkedAt: "2026年12月13日",
  source: "https://bdcpilates.com/",
  fee: "1,000円（税込1,100円）",
  /** 一覧・本文に添える条件（括弧の入れ子を避けるため「・」で区切る） */
  conditionText: "2026年12月28日までの体験申込み・グループコース・各スタジオ限定15名",
  endsAt: "2026-12-28T23:59:59+09:00",
};

/**
 * the SILK 公式料金ページ（https://the-silk.co.jp/price/）のグループレッスン月会費（税込）。
 * 2026年4月1日改定でエリアA/Bの2区分。別途、施設利用料 毎月700円（税込）。2026年11月1日確認。
 * Full は「毎月1〜末日までの間で毎日1グループレッスン受講可能」、
 * Full (Day) は「平日(月〜金)OPEN〜15時までに開始するグループレッスンを毎日一回受講可能」。
 */
export const THE_SILK_PRICES = {
  // 2026-11-27 に公式料金ページで全8金額と施設利用料を再照合（一致）
  // 2026-12-08 に公式料金ページで全8金額・施設利用料700円・エリアA利用時550円を再照合（一致）
  checkedAt: "2026年12月8日",
  source: "https://the-silk.co.jp/price/",
  light3: { a: 13280, b: 12280 },
  standard4: { a: 15280, b: 14370 },
  full: { a: 22280, b: 19980 },
  fullDay: { a: 19280, b: 17780 },
  facilityFee: 700,
};

/**
 * the SILK 公式トップ（https://the-silk.co.jp/）の体験当日入会限定の入会特典。2026年11月14日確認。
 * 11/11 確認時の期間（11/13予約締切）が、11/14 確認時は 11/30 予約締切・12/14 来店期限に延びていた（5周年記念キャンペーン）。
 * endsAt を過ぎると isCampaignActive() が false になり、ページから特典の記載が消える。
 * output: 'export' の静的書き出しのため判定はビルド時。期限後に再ビルドされるまで旧HTMLが残る点に注意。
 */
export const THE_SILK_JOIN_CAMPAIGN = {
  checkedAt: "2026年11月14日",
  source: "https://the-silk.co.jp/",
  periodText: "2026年10月1日〜11月30日（11月30日までに予約完了、12月14日までに来店）",
  // 予約受付の締切（11/30）の日本時間終わり。来店期限（12/14）ではなく予約締切で切る
  endsAt: "2026-11-30T23:59:59+09:00",
  detail: "グループレッスンは月会費 最大3か月50%OFF（Standard 4・Full・Full (Day)が対象、Light 3は対象外。50%OFFの月数は継続契約の期間により1〜3か月）、入会金 通常10,000円→0円、登録手数料 通常1,000円→0円など",
};

/** キャンペーンが掲載期限内か（ビルド時に判定） */
export const isCampaignActive = (c: { endsAt: string }, now: Date = new Date()) =>
  now.getTime() <= new Date(c.endsAt).getTime();

/**
 * 公式サイトの店舗一覧に掲載されている店舗数（当サイトのGoogleマップ収録数と差が大きいブランドのみ）。
 * Celestia：新宿・池袋・町田・札幌・仙台・船橋・横浜・松戸・名古屋栄・梅田・心斎橋・セブンパーク天美・姫路・神戸三宮・京都・福岡赤坂の16店舗。
 * 当サイトの収録（2026年9月2日時点のGoogleマップ取得分）は8店舗。
 */
export const OFFICIAL_STORE_COUNT: Record<string, { n: number; checkedAt: string; source: string }> = {
  celestia: { n: CELESTIA_INFO.stores.length, checkedAt: CELESTIA_INFO.checkedAt, source: CELESTIA_INFO.storesSource },
};

/** 円表記（例：12,280円） */
export const fmtYen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

/**
 * URBAN CLASSIC PILATES の運営管理費（各店舗ページの料金表の下の注記）。
 * 2026-10-28 時点は「3ヶ月目の月会費より」。2026-11-21 に公式店舗一覧の全102店舗ページで
 * 「※4ヶ月目の月会費より、運営管理費として毎月480円（税込）」を確認（全店同じ）。
 * 同日、全102店舗で施設利用料「2,000円（税込2,200円）」と料金表画像 alt の月会費3種（税込8,580円・10,780円・12,980円）も同じ。
 * 同じ運営会社の BREST は11/21時点も店舗ページに「3ヶ月目の月会費より」とあるため、こちらは使わない。
 */
export const UC_ADMIN_FEE = {
  yen: 480,
  /** 何か月目の月会費から運営管理費がかかるか */
  startMonth: 4,
  checkedAt: "2026年11月21日",
  source: "https://urbanclassic.jp/pilates-studio/",
};
/** 「4か月目の月会費から運営管理費 月480円（税込）」 */
export const UC_ADMIN_FEE_TEXT = `${UC_ADMIN_FEE.startMonth}か月目の月会費から運営管理費 月${fmtYen(UC_ADMIN_FEE.yen)}（税込）`;

/**
 * zen place 公式料金ページ（https://www.zenplace.co.jp/price）の料金（税込）。2026年11月3日確認。
 * 2026年11月25日：料金ページで下記の全項目を再照合し、すべて同額（値の訂正なし）。サイト表示の zen place 料金の確認日はこの checkedAt から出す。
 *   同日、よくある質問（入会金 22,000円〜33,000円・体験当日の入会で入会金無料）と体験キャンペーン（マットグループ 1,000円・マシングループ 3,000円）も同表記を確認。
 * スタジオはグレード01／02の2区分（g1／g2）。
 * - マットグループ 月4：グレード01 10,450円／グレード02 9,625円
 * - マットグループ フリー（無制限）：グレード01 16,940円／グレード02 14,960円
 * - RG4 リフォーマーグループ 月4回：グレード共通 15,400円（「スタジオにより開催の有無があります」）
 * - 設備運営管理費：グレード共通 550円／月。入会金：グレード01 33,000円／グレード02 22,000円
 * - 体験：マットグループ1回 3,300円／2,200円、マシングループ1回 グレード共通 5,000円、プライベート1回 9,900円／8,250円
 * - スタジオ利用料（グレード02会員がグレード01スタジオで受講）：プライベート（チケット利用）1,500円・その他 500円
 * - 2026年12月7日：料金ページでマット月4・フリー・RG4・設備運営管理費550円・入会金・体験料金（マット1回／マシン1回／プライベート1回）・
 *   スタジオ利用料を再照合し、すべて同額（値の訂正なし）。
 * - 2026年12月13日：料金ページでマット月4・フリー・RG4・設備運営管理費550円・入会金・体験料金・スタジオ利用料を再照合し、すべて同額（値の訂正なし）。
 */
export const ZENPLACE_PRICES = {
  checkedAt: "2026年12月13日",
  source: "https://www.zenplace.co.jp/price",
  mat4: { g1: 10450, g2: 9625 },
  matFree: { g1: 16940, g2: 14960 },
  rg4: 15400,
  facilityFee: 550,
  joinFee: { g1: 33000, g2: 22000 },
  trial: { mat: { g1: 3300, g2: 2200 }, machine: 5000, private: { g1: 9900, g2: 8250 } },
  crossStudioFee: { privateTicket: 1500, other: 500 },
};
const ZP = ZENPLACE_PRICES;

/**
 * CLUB PILATES の料金。全国共通の料金ページは無く、公式の各店舗ページ（https://clubpilates.co.jp/studio/<店舗>/）の
 * 「料金プラン」欄に店舗ごとの額が載っている。
 * - 2026年10月26日：店舗ページ88件中85件で確認
 * - 2026年11月12日：店舗ページ90件中88件で再確認（赤坂薬院・江の島は料金プラン欄なし）。範囲・最多額・入会金・下記店舗の額はすべて同額。
 *   2026年11月13日からサイト表示の確認日・件数はこの日の値（checkedAt・checkedCount）。月会費は「税込」と書かず「店舗ページに税込・税別の記載なし」とする。
 *   月4回 13,090円は44店舗、月4回13,090円・月8回24,090円・通い放題37,290円の組み合わせは39店舗。
 *   事務手数料2,200円（税込）の記載は88件中59件。月会費の欄に税込・税別の表記がある店舗ページは無い（入会金はキャンペーン欄に「5,500（税込）」）。
 * - 2026年12月2日：公式スタジオ一覧（https://clubpilates.co.jp/studio/）の88店舗ページを全件照合。月会費プランの掲載は86件
 *   （江の島は料金プラン欄なし、赤坂薬院は体験・入会金のみで月会費プランの掲載なし）。範囲（月4回 10,890〜17,050円／月8回 14,190〜26,290円／
 *   通い放題 17,490〜40,590円）・最多額（13,090円 44店舗／24,090円 39店舗／37,290円 39店舗）・入会金5,500円（87件）・
 *   「30分の体験レッスン 無料」（87件）・下記13店舗の額はすべて11/12と同額。3プランとも最多額の組み合わせは39→38店舗、
 *   事務手数料2,200円（税込）の記載は86件中56件。月会費の欄に税込・税別の表記がある店舗ページは引き続き無い。
 *   公式トップ・/about/・/classes/ で「30分間の無料体験クラス」「4段階のレベル」「8種類のクラス」「最大12名」「全員が認定資格」「世界最大級」を確認（一致）。
 */
// 2026-12-13：公式スタジオ一覧の89ページ（12/1 GRAND OPEN の草加トーブイコートが加わり88→89。浦和は日本語URLと /urawa/ の2件）を全件照合。
//   月会費プランの掲載は87件（江の島は料金プラン欄なし、赤坂薬院は体験・入会金のみ）。範囲・最多額（13,090円 44店舗／24,090円 39店舗／37,290円 39店舗）・
//   3プランとも最多額の組み合わせ38店舗（吉祥寺ほか）・下記13店舗の額はすべて12/2と同額。入会金5,500円と「30分の体験レッスン 無料」は88件、
//   事務手数料2,200円（税込）の記載は87件中57件。草加トーブイコートは月4回11,990円・月8回21,890円・通い放題36,190円（範囲内）。公式トップ「30分間の無料体験クラス」も一致。
/** 2026年12月13日に照合した店舗ページの件数（pagesWithPrice＝月会費プランの掲載があった件数） */
const CP_PAGES = { total: 89, withPrice: 87 };
export const CLUBPILATES_PRICES = {
  checkedAt: "2026年12月13日",
  /** checkedAt に照合した店舗ページの件数（料金プラン欄があった件数） */
  checkedCount: `${CP_PAGES.total}件中${CP_PAGES.withPrice}件`,
  pagesTotal: CP_PAGES.total,
  pagesWithPrice: CP_PAGES.withPrice,
  firstCheckedAt: "2026年10月26日",
  source: "https://clubpilates.co.jp/studio/",
  m4: { min: 10890, max: 17050, mode: 13090 },
  m8: { min: 14190, max: 26290, mode: 24090 },
  unlimited: { min: 17490, max: 40590, mode: 37290 },
  joinFee: 5500,
  adminFee: 2200,
  /** 最も多い3プランの組み合わせ（月4回・月8回・通い放題がいずれも mode の額）の店舗数と例（2026年11月12日確認） */
  modeCombo: { count: 38, example: "吉祥寺店" },
  /** 店舗ページ「はじめての方」欄の体験（2026年11月12日・13日確認。11/19 に吉祥寺・西院・千葉・久屋大通で同表記） */
  storeTrial: "30分の体験レッスン 無料",
  /** 公式トップの体験の案内（2026年10月26日確認。11/19 トップに「30分間の無料体験クラス」） */
  officialTrial: "30分の無料体験クラス",
  /** 体験クラスの時間（分）。公式トップ「30分間の無料体験クラス」（2026年11月24日にも同表記） */
  trialMinutes: 30,
  /** officialTrial を公式トップで確認した日（レビューFAQの表示）と、体験料金一覧（TRIAL_FEES）の確認日 */
  // 2026-11-27: 公式トップ「30分間の無料体験クラスを開催しております」を再確認（一致）
  // 2026-12-02: 公式トップ・/about/・/classes/ で同表記を再確認（一致）
  // 2026-12-09: 公式トップ「30分間の無料体験クラスを開催しております」を再確認（一致）
  // 2026-12-13: 公式トップ「30分間の無料体験クラスを開催しております」を再確認（一致）
  officialTrialCheckedAt: "2026年12月13日",
  trialFeesCheckedAt: "2026年12月13日",
  /** storeTrial を店舗ページ（西院・烏丸御池）で確認した日（BRAND_FACTS の体験欄の表示） */
  // 2026-12-02: 店舗ページ88件中87件（江の島以外）で「30分の体験レッスン 無料」を確認
  // 2026-12-09: 西院・烏丸御池の店舗ページ「はじめての方 30分の体験レッスン 無料」を再確認（一致）
  // 2026-12-13: 店舗ページ89件中88件（江の島以外）で「30分の体験レッスン 無料」を確認（西院・烏丸御池を含む）
  storeTrialCheckedAt: "2026年12月13日",
  /**
   * 当日入会限定キャンペーンの掲載状況（各店舗ページ「お得なキャンペーン開催中！」欄に当日入会の条件があるもの）。
   * - 2026年10月31日：公式のスタジオページ88件を確認し、35件に掲載
   * - 2026年12月3日：公式スタジオ一覧の88店舗（浦和は日本語URLと /urawa/ の2件が同一店舗）を全件確認し、30件に掲載。
   *   掲載店舗：赤坂薬院・浅草吾妻橋・代官山・府中・福岡大橋・舟入・旗の台（特典はプライベートレッスン1回分）・広島府中・茨木・市川・神楽坂・
   *   川崎・吉祥寺・北四番丁・目白・南森町・みなとみらい・宮前平・武蔵小金井・武蔵境・那覇・練馬・西葛西・大阪城公園・大阪上本町・
   *   三軒茶屋・セルバテラス泉中央・豊洲・恵比寿ガーデンプレイス・横浜。
   *   キャンペーン欄はあるが当日入会の条件がない店舗は13件（有明ガーデンは「12月中に入会」、白島・香椎浜は先着順など）、欄が無い店舗は45件（江の島・町屋を含む）。
   *   Instagram 埋め込み投稿（福井・西宮北口の12月入会キャンペーン告知など）は数えていない。
   */
  sameDayCampaign: { checkedAt: "2026年12月3日", pages: 88, count: 30 },
  /**
   * 公式「クラブピラティスについて」（https://clubpilates.co.jp/about/）・クラス内容（/classes/）の記載。2026年11月24日確認。
   * 「初級から上級まで4段階のレベル」「8種類のクラス」「どのクラスも最大12名のグループレッスン」「インストラクターは、全員が認定資格を取得」
   */
  levels: 4,
  classTypes: 8,
  maxGroup: 12,
  /** 公式トップ・各ページの見出しの表記（「世界最大級のマシンピラティススタジオ」。2026年12月2日確認） */
  scaleLabel: "世界最大級",
  /** 個別店舗（エリアページで使用） */
  stores: {
    chiba: { m4: 11990, m8: 15290, unlimited: 18590 },
    kawasaki: { m4: 11990, m8: 19900, unlimited: 21890 },
    musashikosugi: { m4: 14190, m8: 26290, unlimited: 40590 },
    mizonokuchi: { m4: 13090, m8: 24090, unlimited: 37290 },
    miyamaedaira: { m4: 13090, m8: 24090, unlimited: 37290 },
    hisayaodori: { m4: 13090, m8: 16390, unlimited: 26090 },
    // 以下は各エリアページの店舗ページ確認値（2026年11月12日確認。上の6店舗を含め13店舗とも2026年12月2日・12月13日に再確認し同額）
    kitayobancho: { m4: 13090, m8: 15290, unlimited: 18590 },
    sendainagamachi: { m4: 13090, m8: 16390, unlimited: 19690 },
    selvaterraceizumichuo: { m4: 13090, m8: 15290, unlimited: 18590 },
    yokohama: { m4: 13090, m8: 24090, unlimited: 37290 },
    minatomirai: { m4: 14190, m8: 26290, unlimited: 40590 },
    karasumaoike: { m4: 11990, m8: 17490, unlimited: 29590 },
    saiin: { m4: 11990, m8: 17490, unlimited: 29590 },
  },
};
const CP = CLUBPILATES_PRICES;
/** 「月4回 X円／月8回 Y円／通い放題 Z円」 */
export const clubPilatesPlanText = (p: { m4: number; m8: number; unlimited: number }) =>
  `月4回 ${fmtYen(p.m4)}／月8回 ${fmtYen(p.m8)}／通い放題 ${fmtYen(p.unlimited)}`;

/**
 * Rintosull の料金（公式料金ページ https://rintosull.jp/price/ と各店舗ページ）。
 * - 2026年11月13日：料金ページで3プランの月会費・運営管理費・入会金・登録金・施設使用料を照合（サイト表示の確認日はこの日の値）
 * - 2026年11月16日：料金ページ（4・フルタイム 8,800〜10,800円／ライト・フルタイム 10,800〜15,800円／プレミアム 16,800円・運営管理費680円・
 *   入会金5,000円・登録金5,000円・施設使用料2,500円・キャンペーン 月1,980円・3か月目に5,940円）と、エリアページ掲載の10店舗の店舗ページ
 *   （千葉・フレスポ仙台東照宮・川崎・関内・三宮・金沢増泉・名古屋駅前・栄・京都四条烏丸・京都駅前）の月会費を再確認。すべて同額。
 * - 2026年11月23日：料金ページで3プランの月会費・運営管理費680円・入会金/登録金 各5,000円（体験当日入会で0円）・施設使用料2,500円・
 *   1回券 3,500〜3,700円・レンタル（ウェア上下各410円・ソックス200円・フェイスタオル110円・水500ml 140円・レッスンセット500円・
 *   ウォーター込み570円）・水素水1,200円/月（専用バッグ1,270円）・安心サポート600円/月・無料体験会0円（所要時間 約45分）・
 *   キャンペーン（期間「11月末まで」・3ヶ月間 16,800円→1,980円・3ヶ月目にまとめて5,940円・特別価格終了後12ヶ月間の継続・
 *   過去5ヶ月以内の体験会受講者は対象外）を照合。上記10店舗の店舗ページ（月会費・「無料体験会 0円」・持ち物欄の入会時費用・
 *   栄店を除く9店舗のキャンペーン欄）も再確認。すべて一致（値の変更なし）。直書きをこの定数の参照に置き換え（表示不変）。
 *   表示の確認日は従来の値のまま。
 */
// 2026-12-06: 料金ページで3プランの月会費（8,800〜10,800／10,800〜15,800／16,800）・利用可能店舗（1店舗／2店舗／系列全店）・運営管理費680円・
//   施設使用料2,500円・入会金/登録金 各5,000円（体験当日入会で0円）・1回券3,500〜3,700円・レンタル・水素水1,200円（バッグ1,270円）・安心サポート600円・
//   無料体験会0円（約45分）を照合し一致。金沢増泉（8,800/13,800）・川崎（9,800/14,800）の店舗ページも一致。
//   キャンペーンは「12月末まで」・通い放題［16,800円/月］→［2,980円/月］・3ヶ月目にまとめて8,940円に変わっていた（料金ページ・金沢増泉・京都四条烏丸・京都駅前の店舗ページで確認）。
// 2026-12-13: 料金ページで3プランの月会費・利用可能店舗・運営管理費680円・施設使用料2,500円・入会金/登録金 各5,000円（体験当日入会で0円）・1回券・レンタル・
//   水素水1,200円（バッグ1,270円）・安心サポート600円・無料体験会0円（約45分）・キャンペーン（12月末まで・2,980円・3ヶ月目8,940円）を照合し一致。
//   エリアページ掲載10店舗の店舗ページの月会費（9店舗 8,800/13,800・川崎 9,800/14,800）・持ち物欄（施設使用料2,500円※LAVA・Rintosull入会歴で0円、
//   入会金・登録金はキャンペーン入会で不要）・栄店（LAVAコラボ）の FAQ も一致。料金ページ・店舗ページに「ずっと割 月額料金が最大1,000円割引」の表示あり（条件の記載なし・未掲載）
export const RINTOSULL_PRICES = {
  checkedAt: "2026年12月13日",
  source: "https://rintosull.jp/price/",
  /** マンスリー4・フルタイム（店舗により異なる） */
  m4: { min: 8800, max: 10800 },
  /** ライト・フルタイム（店舗により異なる） */
  light: { min: 10800, max: 15800 },
  /** プレミアム フリー・フルタイム */
  premium: 16800,
  adminFee: 680,
  facilityFee: 2500,
  joinFee: 5000,
  registrationFee: 5000,
  /**
   * ピラティススタートキャンペーンの特別価格（月額）と3か月目の請求額。
   * months＝特別価格の月数（利用開始月を含む）、commitMonths＝特別価格終了後の継続条件の月数、
   * trialExcludeMonths＝「過去○ヶ月以内にRintosullの体験会を受講」した方は対象外、periodOfficial＝公式の期間表記
   */
  campaign: { monthly: 2980, total: 8940, months: 3, commitMonths: 12, trialExcludeMonths: 5, periodOfficial: "12月末まで" },
  /** 無料体験会（料金ページ・店舗ページ「無料体験会 0円」・所要時間 約45分） */
  trial: 0,
  trialMinutes: 45,
  /** 1回券（レッスン）税込/回 */
  ticket: { min: 3500, max: 3700 },
  /** 都度レンタル（税込）：ウェア上下各・ソックス・フェイスタオル・水500ml・レッスンセット・レッスンセット＋ウォーター */
  rental: { wear: 410, socks: 200, towel: 110, water: 140, lessonSet: 500, lessonSetWater: 570 },
  /** 月額オプション（税込）：水素水・水素水専用バッグ（登録時）・安心サポート */
  options: { hydrogenWater: 1200, hydrogenBag: 1270, support: 600 },
  /** 店舗ページの月会費（m4＝4・フルタイム、light＝ライト・フルタイム） */
  stores: {
    /** 千葉・フレスポ仙台東照宮・関内・三宮・金沢増泉・名古屋駅前・栄・京都四条烏丸・京都駅前 */
    standard: { m4: 8800, light: 13800 },
    kawasaki: { m4: 9800, light: 14800 },
  },
};
/** 店舗ページ・料金ページの体験表記「無料体験会」 */
export const RINTOSULL_TRIAL_LABEL = "無料体験会";
/** 「無料体験会 0円」 */
export const RINTOSULL_TRIAL_TEXT = `${RINTOSULL_TRIAL_LABEL} ${fmtYen(RINTOSULL_PRICES.trial)}`;

/**
 * Rintosull の入会時費用（2026年11月13日、公式料金ページと金沢増泉・京都四条烏丸・京都駅前の店舗ページで確認。11月23日に再確認・一致）。
 * 料金ページ：入会金 通常5,000円（税込）・マンスリーメンバー登録金 通常5,000円（税込）、体験当日入会で各0円。
 * 店舗ページの持ち物欄：施設使用料2,500円（過去にLAVA・Rintosull入会歴があれば0円）・入会金5,000円・登録金5,000円（キャンペーン入会の場合は不要）。
 */
export const RINTOSULL_JOIN_TEXT =
  `入会時に入会金 ${fmtYen(RINTOSULL_PRICES.joinFee)}・登録金 ${fmtYen(RINTOSULL_PRICES.registrationFee)}（税込・体験当日の入会やキャンペーンでの入会では不要）と施設使用料 ${fmtYen(RINTOSULL_PRICES.facilityFee)}（過去にLAVA・Rintosullへの入会歴がある方は0円）（2026年12月13日確認）`;

/**
 * LAVA店舗内のRintosullスタジオ（LAVAコラボ店舗）の入会時費用（2026年11月13日、栄店の店舗ページで確認。11月23日に再確認・一致）。
 * FAQ「入会手続きに必要な持ち物」：入会金5,000円（税込）※・登録金5,000円（税込）※・施設使用料2,500円（税込）、
 * 「※」は体験当日に入会する場合は無料。LAVA・Rintosull入会歴による施設使用料0円の記載はこのページに無い。
 * 2026-11-13: 千葉・川崎・関内・フレスポ仙台東照宮・三宮・名古屋駅前の6店舗ページの持ち物欄は RINTOSULL_JOIN_TEXT と同じ記載（一致）。
 */
export const RINTOSULL_JOIN_TEXT_LAVA_COLLAB =
  `入会時に入会金 ${fmtYen(RINTOSULL_PRICES.joinFee)}・登録金 ${fmtYen(RINTOSULL_PRICES.registrationFee)}（税込・体験当日の入会では不要）と施設使用料 ${fmtYen(RINTOSULL_PRICES.facilityFee)}（税込）（店舗ページ・2026年12月13日確認）`;

/**
 * Rintosull の当サイト実測値（2026年9月2日に取得した Googleマップの表示値。公式の店舗数ではない）。
 * stores＝実測データ全体（1,936店）での店舗数、statsStores 等＝店舗詳細ページのある1,412店ベース（/stats/ の集計方法）。
 * 評点は表示桁のまま文字列で持つ。
 */
export const RINTOSULL_SITE_STATS = {
  dbDate: "2026年9月2日",
  stores: 58,
  ratingAvg: "4.74",
  ratingMedian: "4.80",
  ratingMin: "3.8",
  ratingMax: "5.0",
  /** 評点4.8以上の店舗数／評点のある店舗数 */
  high48: 33,
  rated: 56,
  reviews: 8811,
  reviewMedian: 142,
  reviewMax: 335,
  statsStores: 55,
  statsRatingAvg: "4.73",
  statsReviews: 8810,
};
/** 「月4回 X円／通い放題 Y円・Z円（税込・プラン別）」 */
export const rintosullStoreText = (p: { m4: number; light: number }) =>
  `月4回 ${fmtYen(p.m4)}／通い放題 ${fmtYen(p.light)}・${fmtYen(RINTOSULL_PRICES.premium)}（税込・プラン別）`;

/**
 * Rintosull 公式の各店舗ページ「開催中のキャンペーン」欄（ピラティススタートキャンペーン）。
 * 2026年11月12日に金沢増泉店・京都四条烏丸店・京都駅前店の店舗ページで同じ内容を確認。
 * 期間は「11月末まで」。endsAt を過ぎるとエリアページから記載が消える（判定はビルド時）。
 * 2026-11-17: 公式料金ページと金沢増泉・京都四条烏丸（/shop/kyoto/kyotoshijo/）・京都駅前の店舗ページで再確認。
 *   「キャンペーン期間：11月末まで」・通い放題コース［16,800円/月］→特別価格［1,980円/月］・3ヶ月目にまとめて5,940円・
 *   運営管理費 毎月680円・特別価格終了後12ヶ月間の継続が条件。すべて同じ（開催中）。料金は RINTOSULL_PRICES を参照する。
 *   表示の確認日は従来の値のまま。
 * 2026-12-06: 料金ページと金沢増泉・京都四条烏丸・京都駅前の店舗ページで「キャンペーン期間：12月末まで」・［16,800円/月］→特別価格［2,980円/月］・
 *   3ヶ月目にまとめて8,940円・特別価格終了後12ヶ月間の継続・運営管理費680円を確認（11月の 1,980円／5,940円から変更）。期限を 12/31 に更新。
 */
// 2026-12-12: 料金ページ・公式トップ・京都四条烏丸・京都駅前の店舗ページで「キャンペーン期間：12月末まで」・［16,800円/月］→［2,980円/月］・
//   3ヶ月目にまとめて8,940円・運営管理費680円・施設使用料2,500円を再確認（一致）。確認日を12月12日に更新。
//   エリアページ掲載のほか7店舗（千葉・フレスポ仙台東照宮・川崎・関内・三宮・金沢増泉・名古屋駅前）のキャンペーン欄も同表記・月会費も一致。栄店（LAVAコラボ）はキャンペーン欄なし（従来どおり）。
export const RINTOSULL_START_CAMPAIGN = {
  checkedAt: "2026年12月12日",
  periodText: "2026年12月31日まで",
  endsAt: "2026-12-31T23:59:59+09:00",
  detail:
    `体験当日に店舗で登録した場合、利用開始月を含む3か月間、対象ブランド全店通い放題コース（通常 月${fmtYen(RINTOSULL_PRICES.premium)}）が月${fmtYen(RINTOSULL_PRICES.campaign.monthly)}（税込）になります（特別価格期間の月額は3か月目にまとめて${fmtYen(RINTOSULL_PRICES.campaign.total)}の請求）。過去5か月以内に Rintosull の体験会を受けた方や、系列ブランドでマンスリー登録をしている方などは対象外です。特別価格の終了後12か月間の継続が適用の条件で、別途 運営管理費 月${fmtYen(RINTOSULL_PRICES.adminFee)}がかかります`,
};

/**
 * Celestia の料金（公式料金ページ https://celes-pilates.jp/price/ の料金画像）。
 * - 2026年10月26日：5枚の料金画像で確認（サイト表示の確認日はこの日の値）。11月13日に再確認（一致）
 * - 2026年11月16日：料金画像5枚（Celestia_price-2.jpg 月4回・Celestia_price.jpg 月6回・Celestia_price-4.jpg 月8回・
 *   Celestia_HP_ticket-9.jpg 月2回・7c2ee79c282c4fc2ab0b0dc73ea53310.jpg 通い放題）と料金ページ本文「体験受付中 30分 3,000円」を再確認。すべて同額（いずれも「税込み」表記）。
 * - 2026年11月22日：同じ5枚の料金画像（月2回 20,000円・1回あたり10,000円／月4回 33,000円・8,250円／月6回 47,000円・7,833円／
 *   月8回 53,000円・6,625円／通い放題 66,000円）と「体験受付中 30分 3,000円」を再確認し一致。表示の確認日をこの日に更新。
 *   公式トップの「1回あたり6,000円～」は対応するプランの記載がないため使わない。入会金は利用規約第14条（返金不可の定めのみ・金額の記載なし）
 * - 2026年11月23日：料金画像5枚と「体験受付中 30分 3,000円」を再確認し一致。「6,000円～」の出どころを確認：
 *   公式トップ（https://celes-pilates.jp/）の料金欄に「月額定額制」「月2回から」の説明に続けて「1回あたり6,000円～」（プランの指定なし）。
 *   体験ページ（https://celes-pilates.jp/lp/trial01/）の画像 a7f291ee337b020b280a4398818dd3da.webp「3 通いやすい価格設定」にも
 *   「※料金例：1回あたり6,000円〜」（根拠のプランの記載なし）。料金ページの1回あたり最安は月8回の6,625円で、回数券・都度払いのプランは
 *   料金ページ・FAQ・利用規約に記載がない。同じ体験ページの画像 b7b1e8c01a3036978fb527decc7331cf.webp に「OPEN特別キャンペーン 期間限定 2大特典」
 *   （特典1 初回体験レッスン無料／特典2 体験後に入会した方は全プラン10%OFF・期間の記載なし）が表示されている（11/13 の「本文に無い」は本文テキストの話で、画像には掲載）。
 *   10%OFF を月8回に当てると5,962円で6,000円に近いが、公式の説明がないため推測にとどまる。「6,000円～」と10%OFF はサイトに載せない。
 * - 2026年12月7日：料金ページの料金画像5枚（同じファイル名・Last-Modified は2025年のまま）で月2回 20,000円・月4回 33,000円・月6回 47,000円・
 *   月8回 53,000円・通い放題 66,000円（いずれも税込み）と1回あたりの額、本文「体験受付中！ 30分 3,000円」を再確認し一致（値の訂正なし）。
 * - 2026年12月13日：料金ページの料金画像5枚（同じファイル名・Last-Modified は2025年のまま）で月2回 20,000円・月4回 33,000円・月6回 47,000円・
 *   月8回 53,000円・通い放題 66,000円（いずれも税込み）と1回あたりの額、本文「体験受付中！ 30分 3,000円」を再確認し一致。/stores/ の16店舗も同じ。
 */
export const CELESTIA_PRICES = {
  checkedAt: "2026年12月13日",
  source: "https://celes-pilates.jp/price/",
  m2: 20000,
  m4: 33000,
  m6: 47000,
  m8: 53000,
  unlimited: 66000,
  /** 料金画像に記載の「1回あたり」 */
  perLesson: { m2: 10000, m4: 8250, m6: 7833, m8: 6625 },
  /** 料金ページ本文「体験受付中 30分 3,000円」 */
  trial: 3000,
};
const CEL = CELESTIA_PRICES;
const RIN = RINTOSULL_PRICES;

/**
 * ピラティスK 公式料金ページ（https://pilates-k.jp/price）のマンスリープラン（税込）。
 * 「ご利用のスタジオにより受講料が異なります」と記載があり、金額は全店舗の下限〜上限。2026年10月30日確認。
 * 2026年11月26日：料金ページで月4（¥11,220〜¥13,420）・月8（¥15,070〜¥16,170）・プレミアム（¥17,820〜¥18,920）・
 *   施設維持費 ¥825/月・初期費用 ¥13,530（入会金 ¥5,500）・「¥0から体験可能」を再照合し、すべて一致（値の訂正なし）。
 *   サイト表示のピラティスKの料金確認日はこの checkedAt から出す（BRAND_FACTS["pilates-k"] も参照）。
 * 2026年12月6日：料金ページで月4・月8・プレミアム・施設維持費 ¥825・初期費用 ¥13,530（入会金 ¥5,500）を再照合（一致・値の訂正なし）。
 *   新たに各プランの施設維持費欄に「※ただし2027年2月度会費より東京都23区内のみ¥1,210（税込）を別途頂戴しております。」の注記（銀座店ページにも同文）。
 *   トップは「¥0から体験可能 ※一部店舗は除く」。スタジオ一覧（/studio/）は176スタジオ（うち pilates K_smart 3）で全カードが「体験 ¥0」。
 *   料金ページの割引プランは画像8枚（alt：体験当日入会プラン・START VALUE PLAN・START VALUEずっ得PLAN・のりかえ割プラン・のりかえ割ずっ得プラン・初月半額プラン・いっしょ割プラン・定期購入トクトクプラン。期限の記載は画像内のため未掲載）。
 */
export const PILATES_K_PRICES = {
  checkedAt: "2026年12月6日",
  source: "https://pilates-k.jp/price",
  monthly4: "11,220円〜13,420円",
  monthly8: "15,070円〜16,170円",
  /** マンスリープレミアムメンバー（毎日2レッスンまで） */
  premium: "17,820円〜18,920円",
  maintenance: "825円",
  /** 施設維持費の注記（公式料金ページの文言どおり） */
  maintenance23ku: "2027年2月度会費より東京都23区内の店舗は1,210円（税込）",
  /** 公式スタジオ一覧（https://pilates-k.jp/studio/）の掲載数 */
  studios: 176,
  studiosSmart: 3,
  studiosSource: "https://pilates-k.jp/studio/",
};

export type BrandFacts = {
  /** レッスン形態 */
  style: string;
  /** グループ/セミパーソナル/パーソナル */
  format: string;
  /** 男女可 or 女性専用 */
  gender: string;
  /** 月額(公式表記) */
  monthly: string;
  /** 入会金 */
  joinFee: string;
  /** 月額以外に毎月かかる固定費 */
  monthlyExtra: string;
  /** 体験レッスン */
  trial: string;
  /** 出典URL */
  source: string;
  /** カード・一覧用の短い月額表記(任意) */
  monthlyShort?: string;
  /** 月額・体験を公式で照合した日（エリアページの概要表に表示。未設定なら FACTS_SURVEYED_AT） */
  checkedAt?: string;
};

export const BRAND_FACTS: Record<string, BrandFacts> = {
  "pilates-k": {
    style: "マシンピラティス", format: "グループ", gender: "女性専用",
    monthly: `マンスリー4メンバー（月4回）・マンスリー8メンバー（月8回）・マンスリープレミアムメンバー（毎日2レッスンまで）などのマンスリープラン（公式料金ページ・${PILATES_K_PRICES.checkedAt}確認）`,
    joinFee: "5,500円（初期費用は入会時13,530円）",
    monthlyExtra: `施設維持費 825円／月（${PILATES_K_PRICES.maintenance23ku}）`,
    trial: "0円から体験可能（一部店舗を除く）",
    source: "https://pilates-k.jp/price",
    // 2026-11-13: 公式料金ページでマンスリー4/8/プレミアム（毎日2レッスン）・「¥0から体験可能」を照合（一致）。11-26 にも同じ項目を再照合（一致）
    checkedAt: PILATES_K_PRICES.checkedAt,
    // 公式料金ページ「マンスリー4メンバー ¥11,220〜¥13,420（税込）」2026年10月28日確認・11月2日再確認（同額）
    monthlyShort: "月4回 11,220円〜（税込・店舗により異なる）",
  },
  "the-silk": {
    style: "マシンピラティス", format: "グループ＋プライベート", gender: "女性専用",
    monthly: "月3回／月4回／フルデイ／フル（2026年4月1日改定・エリアA/Bの2区分）",
    // 2026-12-08: 公式5周年特設ページ（/5thAnniversary/）の体験・入会特典の画像「入会金 通常10,000円」「登録手数料 通常1,000円」（体験当日の入会で各0円・3か月の継続が条件・特典の期間の記載なし）。料金ページには記載なし
    joinFee: "通常10,000円＋登録手数料 通常1,000円（公式5周年特設ページの入会特典欄の表記。体験当日の入会では各0円になる特典が案内されています〈3か月の継続が条件〉。料金ページには記載がありません・2026年12月8日確認）",
    monthlyExtra: `施設利用料 ${fmtYen(THE_SILK_PRICES.facilityFee)}／月（エリアB会員がエリアA店舗を使う場合は1回550円）`,
    trial: "グループレッスンの体験は0円（公式サイトの予約ボタンに「¥0体験」「無料体験予約」と表記）。パーソナル体験の料金は公式に記載なし（2026年12月8日確認）",
    source: "https://the-silk.co.jp/price/",
    // 公式料金ページ「Light 3 月3回 エリアB ¥12,280（税込）」（THE_SILK_PRICES・別途施設利用料700円/月）
    monthlyShort: `月3回 ${fmtYen(THE_SILK_PRICES.light3.b)}〜（税込・エリアにより異なる）`,
    // 2026-11-27: 公式料金ページで4プラン×エリアA/Bの月会費・施設利用料700円・エリアA利用時550円、料金ページに入会金の記載がないこと、トップの「グループ：¥0体験」を再照合（一致）
    // 2026-12-08: 同じ項目を再照合（一致）。トップの予約ボタン alt「グループ：¥0体験」「パーソナル：手ぶら体験」（パーソナル体験の金額は記載なし）
    checkedAt: "2026年12月8日",
  },
  "rintosull": {
    style: "マシンピラティス", format: "グループ", gender: "女性専用",
    monthly: `${fmtYen(RIN.m4.min)}〜${fmtYen(RIN.premium)}（税込・コース・店舗により変動）`,
    // 2026-11-13: 公式料金ページ「入会金 通常価格5,000円（税込）」「マンスリーメンバー登録金 通常価格5,000円（税込）」（体験当日入会で各0円）、
    // 店舗ページの持ち物欄「施設使用料2,500円※1／入会金5,000円・登録金5,000円※2」（※1 過去にLAVA・Rintosull入会歴があれば0円、※2 キャンペーン入会の場合は不要）を確認
    joinFee: `入会金 ${fmtYen(RIN.joinFee)}＋マンスリーメンバー登録金 ${fmtYen(RIN.registrationFee)}（税込・体験当日の入会やキャンペーンでの入会では0円）、入会時の施設使用料 ${fmtYen(RIN.facilityFee)}（過去にLAVA・Rintosullへの入会歴がある方は0円）（公式料金ページ・店舗ページ・2026年12月13日確認）`,
    monthlyExtra: `運営管理費 ${fmtYen(RIN.adminFee)}／月`,
    // 2026-12-08: 公式料金ページから「LAVAコラボ店舗の体験料金はキャンペーン期間により異なる」旨の注記がなくなり、LAVA栄店内の栄店の店舗ページも「無料体験レッスン」「無料体験会」と記載
    trial: `${RINTOSULL_TRIAL_TEXT}（公式料金ページ・2026年12月13日確認）`,
    source: "https://rintosull.jp/price/",
    // 2026-11-13: 公式料金ページで 4・フルタイム 8,800〜10,800円／ライト 10,800〜15,800円／プレミアム 16,800円（税込）を照合（一致）。11-27 にも同じ月額と運営管理費680円・入会金5,000円・登録金5,000円・施設使用料2,500円・無料体験会0円を再照合（一致）
    // 2026-12-13: 料金ページで3プランの月額・運営管理費・入会金・登録金・施設使用料・無料体験会0円、店舗ページの持ち物欄を再照合（一致）
    checkedAt: "2026年12月13日",
  },
  "bdc": {
    style: "マシンピラティス", format: "グループ＋プライベート", gender: "男女可",
    // 2026-12-13: 月3回12,375円は二子玉川・池袋・吉祥寺・大宮の4スタジオのタブに掲載（11/17 お知らせ「大宮店に月3回プランが新登場」）
    monthly: "グループ 月4回16,280円／月6回23,100円／月8回29,260円、プライベート 月1回11,000円／月2回20,900円（税込・全店共通。一部店舗は月3回12,375円もあり・2026年12月13日確認）",
    joinFee: "入会金11,000円・事務手数料2,200円（税込・2026年12月13日確認）",
    monthlyExtra: "施設維持費 770円／月（税込・2026年12月13日確認）",
    trial: `グループレッスンの体験は${BDC_TRIAL.groupMinutes}分 通常${BDC_TRIAL.groupFee}（公式トップ・各スタジオページの記載）。${isCampaignActive(BDC_TRIAL_CAMPAIGN) ? `キャンペーン期間中は${BDC_TRIAL_CAMPAIGN.fee}（${BDC_TRIAL_CAMPAIGN.conditionText}）。` : ""}プライベートレッスンの体験は${BDC_TRIAL.privateMinutes}分 ${BDC_TRIAL.privateFee}（公式「プライベートレッスン」ページ・恵比寿・二子玉川スタジオのページの記載。大宮スタジオのページは${BDC_TRIAL.privateFeeOmiya}）（${BDC_TRIAL.checkedAt}確認）`,
    source: "https://bdcpilates.com/#pilates_plan",
    // 公式料金プラン欄 2026年10月28日確認
    monthlyShort: "グループ月4回 16,280円・プライベート月1回 11,000円（税込）",
    // 2026-11-27: 公式トップの料金プラン欄で月額・入会金・事務手数料・施設維持費を再照合（一致）。
    // 2026-11-28: 体験欄を訂正（グループ体験の通常料金 3,700円（税込4,070円）が公式トップ・各スタジオページのキャンペーン画像 alt に記載）
    // 2026-12-05: 公式トップの料金プラン欄でグループ月4/6/8回・プライベート月1/2回・追加レッスン・入会金・事務手数料・施設維持費を再照合（一致）
    // 2026-12-13: 公式トップの料金プラン欄（全8スタジオのタブ）でグループ月3/4/6/8回・プライベート月1/2回・追加レッスン・入会金・事務手数料・施設維持費を再照合（一致）
    checkedAt: `月額 2026年12月13日・体験 ${BDC_TRIAL.checkedAt}`,
  },
  "pilates-mirror": {
    style: "マシンピラティス（天井の鏡・30分レッスン）", format: "グループ＋パーソナル", gender: "女性専用（18歳以上）",
    // 2026-11-12: 公式トップ・店舗ページ（四条烏丸・山科・別府・茅ヶ崎ほか）で「18歳以上の女性が対象」「月会費 12,100円（税込）」「体験レッスン お一人様1回限り無料」を確認
    monthly: "12,100円（税込・月6回まで、7回目以降は1回1,100円）。2026年11月度に11,000円から改定（公式・2026年12月4日確認）",
    joinFee: "11,000円",
    monthlyExtra: "公式に記載なし",
    trial: "無料（お一人様1回限り。2026年12月4日に公式サイトで確認。10月30日時点は1回2,200円）",
    source: "https://www.konami.com/sportsclub/pilatesmirror/",
    // 2026-11-13: 公式トップで月会費12,100円・7回目以降1,100円・体験1回限り無料・18歳以上の女性を再確認（一致）。11-27・12-04 にも同じ項目と入会金11,000円を再照合（一致）
    checkedAt: "2026年12月4日",
  },
  "celestia": {
    style: "マシンピラティス", format: `セミパーソナル（${CELESTIA_INFO.capacity}）`, gender: "男女可",
    monthly: `月2回 ${fmtYen(CEL.m2)}／月4回 ${fmtYen(CEL.m4)}／月6回 ${fmtYen(CEL.m6)}／月8回 ${fmtYen(CEL.m8)}／通い放題 ${fmtYen(CEL.unlimited)}（税込み・公式料金ページの料金画像に記載・${CEL.checkedAt}確認）`,
    joinFee: `入会金あり（利用規約第14条）。金額は公式サイトに記載なし（${CEL.checkedAt}確認）`,
    monthlyExtra: "公式に記載なし",
    // 2026-11-13: 料金ページは「体験受付中！30分 3,000円」、同じページと京都店ページの予約ボタンは「無料体験ご予約はこちら！」。/lp/trial01/ の本文は「無料体験レッスンまでの流れ」、メイン画像は「体験無料！」「新店舗OPEN オープン記念キャンペーン実施中！」（期間の記載なし）
    trial: `公式サイトの料金ページでは「体験受付中 30分 ${fmtYen(CEL.trial)}」と記載されています。一方、体験案内ページ（/lp/trial01/）と料金ページ・店舗ページの予約ボタンには「無料体験」と記載されています。体験料金は予約時にご確認ください（${CELESTIA_TRIAL_SOURCES.checkedAt}確認）`,
    source: "https://celes-pilates.jp/price/",
    // 公式料金ページの料金画像で最低額（月2回）を2026年10月28日に再確認。11月13日に5枚の料金画像（月2・4・6・8回・通い放題）を再確認（一致）
    monthlyShort: `月2回 ${fmtYen(CEL.m2)}〜（税込）`,
    checkedAt: CEL.checkedAt,
  },
  "club-pilates": {
    style: "マシンピラティス（マット＋リフォーマー）", format: `グループ（最大${CP.maxGroup}名）・${CP.levels}段階レベル別`, gender: "男女可",
    monthly: `店舗ごとに設定（店舗ページに税込・税別の記載なし）。月4回 ${fmtYen(CP.m4.min)}〜${fmtYen(CP.m4.max)}／月8回 ${fmtYen(CP.m8.min)}〜${fmtYen(CP.m8.max)}／通い放題 ${fmtYen(CP.unlimited.min)}〜${fmtYen(CP.unlimited.max)}。最も多い設定は月4回 ${fmtYen(CP.m4.mode)}・月8回 ${fmtYen(CP.m8.mode)}・通い放題 ${fmtYen(CP.unlimited.mode)}（${CP.modeCombo.example}など${CP.modeCombo.count}店舗）。各店舗ページの料金プラン欄に記載（${CP.checkedAt}、店舗ページ${CP.checkedCount}で確認）`,
    joinFee: `入会金 ${fmtYen(CP.joinFee)}（税込）＋入会時の事務手数料 ${fmtYen(CP.adminFee)}（税込・多くの店舗ページに記載）。キャンペーンで0円になる店舗あり（${CP.checkedAt}確認）`,
    monthlyExtra: `店舗ページに記載なし（${CP.firstCheckedAt}確認）`,
    // 2026-11-13: 西院・烏丸御池の店舗ページ「はじめての方 30分の体験レッスン 無料」を確認
    trial: `${CP.storeTrial}（店舗ページの記載・${CP.storeTrialCheckedAt}確認）`,
    source: "https://clubpilates.co.jp/studio/",
    checkedAt: `月額 ${CP.checkedAt}・体験 ${CP.storeTrialCheckedAt}`,
    monthlyShort: `月4回 ${fmtYen(CP.m4.min)}〜（店舗により異なる・税込・税別の記載なし）`,
  },
};

/**
 * 一覧用の短い月額表記のうち、BRAND_FACTS に項目がないブランドの分。
 * BRAND_FACTS に足すと料金比較表・エリアページ・レビューの「主要事実」欄にも行が増えるため、分けて持つ。
 */
export const MONTHLY_SHORT_EXTRA: Record<string, { monthlyShort: string; perVisit?: string; checkedAt: string; source: string }> = {
  "zenplace": {
    monthlyShort: `マット月4回 ${fmtYen(ZP.mat4.g2)}〜・マシン月4回 ${fmtYen(ZP.rg4)}（税込）`,
    checkedAt: ZP.checkedAt,
    source: "https://www.zenplace.co.jp/price",
  },
  "melmake": {
    monthlyShort: "月2回 17,300円〜（税込・50分プライベート）",
    // 2026-12-08: 公式「コース・料金【ピラティス】」で50分/75分の全6金額・回数券・体験5,500円・入会金等33,000円・指名料550円を再照合（一致）
    // 2026-12-12: 同じ項目（17,300/33,000/47,100/22,800円・回数券9,050/11,800円・体験5,500円→当日入会0円・33,000円・550円）を再照合（一致）
    checkedAt: "2026年12月12日",
    source: "https://mermake.co.jp/menu-pilates/",
  },
  "brest": {
    // 店舗ページの料金表画像の alt（代官山：デイタイムM4 税込20,680円／呉服町：パーソナルM4 税込22,880円）
    monthlyShort: "月4回 20,680円〜（税込・東京のデイタイム。東京以外は22,880円〜）",
    // 店舗ページの FAQ「1レッスンあたり税込6,380円」
    perVisit: "1回 税込6,380円",
    // 2026-12-05: 全16店舗ページの料金表 alt（東京3店 20,680/25,080/41,580/47,080円・他13店 22,880円・南茨木は料金表なし）と FAQ 6,380円を再照合（一致）
    checkedAt: "2026年12月5日",
    source: "https://brest-gym.jp/studio/daikanyama/",
  },
  "urban-classic": {
    // 店舗ページの料金表画像の alt「マンスリー4 7,800円（税込8,580円）」（川崎店）
    monthlyShort: "月4回 8,580円〜（税込）",
    // 2026-12-05: 川崎店ページの料金表 alt 8,580/10,780/12,980円・施設利用料2,200円・4ヶ月目から運営管理費480円を再照合（一致）
    // 2026-12-08: 同じ項目を再照合（一致）。料金表の見出しは「永久割引価格」、料金画像は取り消し線の通常価格（税込9,680円ほか）と併記
    // 2026-12-12: 川崎・四条河原町・西院の店舗ページで料金表 alt 8,580/10,780/12,980円・施設利用料2,200円・4ヶ月目から運営管理費480円を再照合（一致）
    checkedAt: "2026年12月12日",
    source: "https://urbanclassic.jp/pilates-studio/kawasaki/",
  },
};

/** 一覧用の短い月額表記。公式で確認できていないブランドは金額を出さない。 */
export function monthlyShortOf(slug: string): string {
  return BRAND_FACTS[slug]?.monthlyShort ?? MONTHLY_SHORT_EXTRA[slug]?.monthlyShort ?? "公式で要確認";
}

/**
 * 月4回プランの月会費（税込・公式表記の最低額）。料金比較ページの「いちばん安い」はここから算出する（直書きしない）。
 * 月会費のみで比べ、毎月の管理費（monthlyExtraYen）と入会時費用（joinNote）は別に示す。
 * 月4回のプランがないブランド（ピラティスミラーは月6回のコース）は入れない。
 */
export type Monthly4 = {
  slug: string;
  name: string;
  /** 月4回の月会費（税込） */
  yen: number;
  plan: string;
  /** レッスン形式（マシン/マット・グループ等） */
  style: string;
  /** 金額の条件（店舗差など） */
  note?: string;
  kind: "group" | "personal";
  /** 月会費のほかに毎月かかる費用（税込）。公式に記載がないものは undefined */
  monthlyExtraYen?: number;
  monthlyExtraNote?: string;
  joinNote?: string;
  checkedAt: string;
  source: string;
};

export const MONTHLY4_LOWEST: Monthly4[] = [
  // 川崎店ページの料金表画像の alt「7,800円（税込8,580円）」・本文「入会時のみ、施設利用料として…税込2,200円」。運営管理費は UC_ADMIN_FEE（11/21 に「4ヶ月目の月会費より」へ変更を確認）
  { slug: "urban-classic", name: "URBAN CLASSIC PILATES", yen: 8580, plan: "マンスリー4", style: "マシンのサーキット形式・予約不要", note: "全店共通", kind: "group",
    monthlyExtraYen: UC_ADMIN_FEE.yen, monthlyExtraNote: `運営管理費 月${fmtYen(UC_ADMIN_FEE.yen)}（${UC_ADMIN_FEE.startMonth}か月目の月会費から）`, joinNote: "入会時の施設利用料 2,200円",
    checkedAt: "2026年12月12日", source: "https://urbanclassic.jp/pilates-studio/kawasaki/" },
  // 料金ページ「マンスリー4・フルタイム 月会費 8,800円(税込)~10,800円(税込) 店舗によって料金が異なります」「運営管理費として毎月680円」「施設使用料2,500円」
  { slug: "rintosull", name: "Rintosull", yen: RIN.m4.min, plan: "マンスリー4・フルタイム", style: "マシンのグループ", note: `店舗により${fmtYen(RIN.m4.max)}まで`, kind: "group",
    monthlyExtraYen: RIN.adminFee, monthlyExtraNote: `運営管理費 月${fmtYen(RIN.adminFee)}`, joinNote: `入会時の施設使用料 ${fmtYen(RIN.facilityFee)}、入会金 ${fmtYen(RIN.joinFee)}・登録金 ${fmtYen(RIN.registrationFee)}（体験当日の入会やキャンペーンでの入会では入会金・登録金は不要・12/13確認）`,
    checkedAt: RIN.checkedAt, source: "https://rintosull.jp/price/" },
  // 料金ページ「マットグループ月4回 グレード02 9,625円」「RG4 リフォーマーグループ 月4回 15,400円」「設備運営管理費 550円」「入会金 グレード02 22,000円」
  { slug: "zenplace", name: "zen place pilates", yen: ZP.mat4.g2, plan: "マットグループ 月4", style: "マットのグループ", note: `グレード02のスタジオ。グレード01のスタジオは${fmtYen(ZP.mat4.g1)}`, kind: "group",
    monthlyExtraYen: ZP.facilityFee, monthlyExtraNote: `設備運営管理費 月${fmtYen(ZP.facilityFee)}`, joinNote: `入会金 ${fmtYen(ZP.joinFee.g2)}（グレード02）`,
    checkedAt: ZP.checkedAt, source: ZP.source },
  { slug: "zenplace", name: "zen place pilates", yen: ZP.rg4, plan: "リフォーマーグループ 月4回", style: "マシンのグループ", note: "開催スタジオのみ", kind: "group",
    monthlyExtraYen: ZP.facilityFee, monthlyExtraNote: `設備運営管理費 月${fmtYen(ZP.facilityFee)}`,
    checkedAt: ZP.checkedAt, source: ZP.source },
  // 以下は BRAND_FACTS / MONTHLY_SHORT_EXTRA の確認値
  { slug: "club-pilates", name: "CLUB PILATES", yen: CP.m4.min, plan: "月4回", style: "マシンのグループ", note: "店舗ごとに設定。店舗ページに税込・税別の記載なし", kind: "group",
    joinNote: `入会金 ${fmtYen(CP.joinFee)}＋事務手数料 ${fmtYen(CP.adminFee)}`, checkedAt: CP.checkedAt, source: "https://clubpilates.co.jp/studio/" },
  { slug: "pilates-k", name: "ピラティスK", yen: 11220, plan: "マンスリー4メンバー", style: "マシンのグループ", note: "店舗により13,420円まで", kind: "group",
    monthlyExtraYen: 825, monthlyExtraNote: "施設維持費 月825円（2027年2月度会費より東京都23区内は1,210円）", joinNote: "入会金 5,500円",
    checkedAt: PILATES_K_PRICES.checkedAt, source: "https://pilates-k.jp/price" },
  // 料金ページ「Standard 4 月4回 エリアA ¥15,280／エリアB ¥14,370（税込）」「施設利用料として毎月700円（税込）」
  { slug: "the-silk", name: "the SILK", yen: THE_SILK_PRICES.standard4.b, plan: "Standard 4", style: "マシンのグループ", note: `エリアBの店舗。エリアAは${fmtYen(THE_SILK_PRICES.standard4.a)}`, kind: "group",
    monthlyExtraYen: THE_SILK_PRICES.facilityFee, monthlyExtraNote: `施設利用料 月${fmtYen(THE_SILK_PRICES.facilityFee)}`,
    checkedAt: THE_SILK_PRICES.checkedAt, source: THE_SILK_PRICES.source },
  { slug: "bdc", name: "BDC PILATES", yen: 16280, plan: "グループ 月4回", style: "マシンのグループ", kind: "group",
    monthlyExtraYen: 770, monthlyExtraNote: "施設維持費 月770円", joinNote: "入会金 11,000円＋事務手数料 2,200円",
    checkedAt: "2026年12月13日", source: "https://bdcpilates.com/#pilates_plan" },
  { slug: "brest", name: "BREST PILATES & BODYMAKE", yen: 20680, plan: "デイタイムM4", style: "パーソナル", note: "東京の店舗・平日12:30〜17:00", kind: "personal",
    checkedAt: "2026年12月5日", source: "https://brest-gym.jp/studio/daikanyama/" },
  { slug: "celestia", name: "Celestia", yen: CEL.m4, plan: "月4回", style: "セミパーソナル", kind: "personal",
    checkedAt: CEL.checkedAt, source: CEL.source },
  { slug: "melmake", name: "メルメイク", yen: 33000, plan: "プライベート4", style: "50分のプライベート", kind: "personal",
    checkedAt: "2026年12月12日", source: "https://mermake.co.jp/menu-pilates/" },
];

/**
 * 体験レッスンの料金（税込・通常料金の最低額）。各公式サイトで確認した値だけを入れる（2026年10月30日に初回確認、11月27日に再照合）。
 * 公式に金額の記載がないブランドは minYen: null（範囲の計算に使わない）。
 * TOP・/faq/ の「体験料の目安」はここから算出する（直書きしない）。
 */
export type TrialFee = {
  slug: string;
  name: string;
  /** 通常の体験料の最低額（税込）。公式に記載がなければ null */
  minYen: number | null;
  /** 表示用の補足 */
  text: string;
  /** 0円の対象範囲（一覧で名前に添える） */
  scope?: string;
  /** キャンペーン・条件付きの割引 */
  campaign?: string;
  /** 集計（minYen）に含めない別形態の体験料（例：グループの料金が不明なブランドのプライベート体験） */
  separateNote?: string;
  checkedAt: string;
  source: string;
};

export const TRIAL_FEES_CHECKED_AT = `2026年12月13日（Rintosull・CLUB PILATES・BDC・Celestia・zen place）・URBAN CLASSIC・メルメイクは12月12日・ピラティスミラーは12月11日・the SILKは12月8日・ピラティスKは12月6日・BREST は12月4日`;

export const TRIAL_FEES: TrialFee[] = [
  // 料金ページ「¥0 から体験可能」
  // 2026-11-27: 公式で再照合（一致）。料金ページ「¥ 0 から体験可能」
  { slug: "pilates-k", name: "ピラティスK", minYen: 0, text: "0円から", checkedAt: "2026年12月6日", source: "https://pilates-k.jp/price" },
  // トップページの予約ボタン画像 alt「グループ：¥0体験」（パーソナル体験の料金は記載なし）
  // 2026-11-27: 公式で再照合（一致）。トップの予約ボタン画像 alt「グループ：¥0体験」
  // 2026-12-08: 公式で再照合（一致）
  { slug: "the-silk", name: "the SILK", minYen: 0, text: "グループレッスン0円", scope: "グループレッスン", checkedAt: "2026年12月8日", source: "https://the-silk.co.jp/" },
  // 料金ページ「無料体験会 0円」
  // 2026-11-27: 公式で再照合（一致）。料金ページ「無料体験会 0 円」
  // 2026-12-08: 料金ページ「無料体験会 0 円」は一致。LAVAコラボ店舗の体験料金が異なる旨の注記は料金ページになくなり、LAVA栄店内の栄店の店舗ページも「無料体験レッスン」のため、但し書きと scope を外す
  // 2026-12-12: 料金ページ・京都四条烏丸・京都駅前・西院の店舗ページ「無料体験会 0 円」（一致）
  // 2026-12-13: 料金ページ「無料体験会 0 円」・エリアページ掲載10店舗の店舗ページ「無料体験会」（一致）
  { slug: "rintosull", name: "Rintosull", minYen: RIN.trial, text: `${RINTOSULL_TRIAL_LABEL}${fmtYen(RIN.trial)}`, checkedAt: "2026年12月13日", source: "https://rintosull.jp/price/" },
  // トップページ「30分間の無料体験クラスを開催しております」
  { slug: "club-pilates", name: "CLUB PILATES", minYen: 0, text: CP.officialTrial, checkedAt: CP.trialFeesCheckedAt, source: "https://www.clubpilates.co.jp/" },
  // 店舗ページ「無料体験予約はこちら」
  // 2026-11-27: 公式で再照合（一致）。川崎店ページ「無料体験予約はこちら」
  // 2026-12-08: 川崎店ページ「無料体験予約はこちら」・体験会バナー「参加費¥0」（一致）
  // 2026-12-12: 川崎・四条河原町・西院の店舗ページ「無料体験予約はこちら」・体験会バナー（banner_trial_taiken_pc.png）「参加費¥0」（一致）
  { slug: "urban-classic", name: "URBAN CLASSIC PILATES", minYen: 0, text: "無料体験", checkedAt: "2026年12月12日", source: "https://urbanclassic.jp/pilates-studio/kawasaki/" },
  // 2026-11-12: 公式トップ「体験レッスン お一人様1回限り無料」・店舗ページ「体験（お一人様１回まで）0円」（10/30 時点は 1回 2,200円）
  // 2026-11-20: 週1再確認。公式トップ「体験レッスン お一人様1回限り無料」・青葉台／阿佐ヶ谷の店舗ページ「体験（お１人様１回まで）0 円」（一致。2,200円の記載は店舗ページのコメントアウト内のみ）
  // 2026-11-27: 週1再確認。公式トップ「体験レッスン お一人様1回限り無料」・店舗ページ125件すべて「体験（お１人様１回まで）0 円」（一致。2,200円は店舗ページのコメントアウト内のみ）
  // 2026-12-04: 週1再確認。公式トップ料金欄「体験レッスン お一人様1回限り無料」・店舗ページ125件すべて「体験（お一人様１回まで）0 円」（一致。四条烏丸ほか125件の2,200円はコメントアウト内のみで表示なし）
  { slug: "pilates-mirror", name: "ピラティスミラー", minYen: 0, text: "無料（お一人様1回限り）", checkedAt: "2026年12月11日", source: "https://www.konami.com/sportsclub/pilatesmirror/" },
  // 料金ページ「体験料金 マットグループ1回 グレード01 3,300円／グレード02 2,200円、マシングループ1回 5,000円」
  { slug: "zenplace", name: "zen place pilates", minYen: ZP.trial.mat.g2, text: `マットグループ${fmtYen(ZP.trial.mat.g2)}〜${fmtYen(ZP.trial.mat.g1)}・マシングループ${fmtYen(ZP.trial.machine)}`, checkedAt: ZP.checkedAt, source: ZP.source },
  // 料金ページ「体験受付中！30分 3,000円」、体験案内ページ（/lp/trial01/）の画像は「体験無料！」「オープン記念キャンペーン実施中！」（期間の記載なし・2026-11-13確認）
  { slug: "celestia", name: "Celestia", minYen: CEL.trial, text: `30分${fmtYen(CEL.trial)}`, campaign: "体験案内ページでは「体験無料」の案内あり", checkedAt: CELESTIA_TRIAL_SOURCES.checkedAt, source: CELESTIA_TRIAL_SOURCES.price },
  // 店舗ページのキャンペーン画像「体験料 4,800円（税込5,280円）→ 455円（税込500円）」先着20名（2026-11-11 全16店舗ページで確認。10/30 時点は税込980円）
  // 2026-12-04: 公式の店舗ページ16件を再照合。営業中の店舗のキャンペーン画像（モニター会員募集・先行入会キャンペーン、先着20名）は「体験料 4,800円（税込5,280円）→ 455円（税込500円）」で一致。
  //   市川（オープン前先行入会キャンペーン・先着100名）は体験料 税込980円、南茨木はキャンペーン画像なし（この行は通常料金と先着20名のキャンペーン額のまま）
  { slug: "brest", name: "BREST PILATES & BODYMAKE", minYen: 5280, text: "5,280円", campaign: "先着20名のキャンペーン時500円", checkedAt: "2026年12月4日", source: "https://brest-gym.jp/studio/daikanyama/" },
  // 「50分の体験レッスン 5,500円（税込） 当日入会で5,500円→0円」（ホームページ限定）
  // 2026-11-27: 公式で再照合（一致）。「50分の体験レッスン 5,500 円（税込） 当日入会で5,500円→0円」（ホームページ限定）
  // 2026-12-12: 公式「50分の体験レッスン 5,500円（税込） 当日入会で5,500円→0円」（一致）
  { slug: "melmake", name: "メルメイク", minYen: 5500, text: "50分5,500円", campaign: "当日入会で0円", checkedAt: "2026年12月12日", source: "https://mermake.co.jp/menu-pilates/" },
  // グループの体験料金：トップ・FAQ・初めての方へ・グループレッスン・全8スタジオのページに記載なし（2026年10月30日確認）。
  // プライベート体験：/private_lessons「プライベート体験レッスン(60分)：10,000円(税込 11,000円)」、
  //   恵比寿・二子玉川「プライベートレッスンは10,000円 (税込11,000円)で体験いただけます」、大宮「9,000円 (税込9,900円)」。
  //   銀座・銀座並木・池袋・吉祥寺・表参道のページには記載なし。
  // 他ブランドの minYen は「そのブランドで最も安い体験」の額のため、グループの額が不明な BDC のプライベート体験は混ぜずに別記する。
  // 2026-11-28 訂正：公式トップ・全8スタジオページのキャンペーン画像 alt「体験レッスン料 通常3,700円（税込4,070円）が今だけ1,000円（税込1,100円）」
  //   （11/30まで・グループコース・各スタジオ限定20名）。通常料金の税込4,070円を minYen に入れ、キャンペーン価格は campaign に分けて書く。
  // 2026-12-09: 通常4,070円・キャンペーン1,100円を再照合（一致）。キャンペーンは 12/28まで・限定15名に更新（BDC_TRIAL_CAMPAIGN）
  { slug: "bdc", name: "BDC PILATES", minYen: BDC_TRIAL.groupFeeYen, text: `グループ${BDC_TRIAL.groupMinutes}分${fmtYen(BDC_TRIAL.groupFeeYen)}`, campaign: isCampaignActive(BDC_TRIAL_CAMPAIGN) ? `キャンペーン時1,100円・${BDC_TRIAL_CAMPAIGN.conditionText}` : undefined, checkedAt: BDC_TRIAL.checkedAt, source: BDC_TRIAL.groupFeeSource },
];

/** 体験料の範囲（目安）と母数。金額を確認できたブランドだけで計算する。 */
export function trialFeeSummary() {
  const known = TRIAL_FEES.filter((t) => t.minYen !== null) as (TrialFee & { minYen: number })[];
  const yens = known.map((t) => t.minYen);
  const free = known.filter((t) => t.minYen === 0);
  const paid = known.filter((t) => t.minYen > 0).sort((a, b) => a.minYen - b.minYen);
  const unknown = TRIAL_FEES.filter((t) => t.minYen === null);
  const fmt = (n: number) => n.toLocaleString("ja-JP");
  return {
    total: TRIAL_FEES.length,
    knownCount: known.length,
    min: fmt(Math.min(...yens)),
    max: fmt(Math.max(...yens)),
    free,
    paid,
    unknown,
    fmt,
    checkedAt: TRIAL_FEES_CHECKED_AT,
  };
}

/** /faq/ 用の短い一文 */
export function trialFeeShortText(): string {
  const s = trialFeeSummary();
  return `体験レッスンの料金は、当サイトが掲載する${s.total}ブランドのうち公式サイトで金額を確認できた${s.knownCount}ブランドで、通常${s.min}円〜${s.max}円（税込）が目安です。このうち${s.free.length}ブランドは0円で体験できます（${s.checkedAt}確認）。`;
}

/** TOP の FAQ 用の内訳つきの文 */
export function trialFeeLongText(): string {
  const s = trialFeeSummary();
  const free = s.free.map((t) => (t.scope ? `${t.name}（${t.scope}）` : t.name)).join("・");
  const paid = s.paid
    .map((t) => `${t.name} ${t.text}${t.campaign ? `（${t.campaign}）` : ""}`)
    .join("、");
  const unknown = s.unknown.map((t) => `${t.name}は${t.text}${t.separateNote ? `。なお、${t.separateNote}` : ""}。`).join("");
  return `当サイトが掲載する${s.total}ブランドのうち、公式サイトで体験料を確認できた${s.knownCount}ブランドでは、通常の体験料は${s.min}円〜${s.max}円（税込）が目安です（${s.checkedAt}確認）。0円で体験できるのは${free}の${s.free.length}ブランドです。有料のブランドは、${paid}です。${unknown}料金は店舗やキャンペーンにより異なるため、ご予約前に各公式サイトでご確認ください。`;
}

/**
 * グループレッスンの通い放題プラン（税込・各ブランドの最も安い額）。2026年11月2日までに各公式サイトで確認した値だけを入れる。
 * 数え方：月の回数に上限がなく、時間帯の制限がないプラン（1日1〜2回までの制限は含む）。平日昼だけのプラン（zen place のデイフリー・the SILK の Full Day）は入れない。
 * 通い放題のプランがないブランド（BDC は月8回まで・ピラティスミラーは月6回のコース）と、パーソナル・セミパーソナル（BREST・Celestia・メルメイク）は入れない。
 * TOP・/faq/ の「月額料金の相場」はここと MONTHLY4_LOWEST から算出する（直書きしない）。
 */
export type UnlimitedPlan = {
  slug: string;
  name: string;
  yen: number;
  plan: string;
  note?: string;
  checkedAt: string;
  source: string;
};

export const UNLIMITED_GROUP_LOWEST: UnlimitedPlan[] = [
  // 料金ページ「ライト・フルタイム 10,800円(税込)~15,800円(税込) 店舗によって料金が異なります」「通い放題」「1日1回」「ご利用可能店舗 Rintosull2店舗」（12/6 是正：旧表記「登録した1店舗」は誤り）
  { slug: "rintosull", name: "Rintosull", yen: RIN.light.min, plan: "ライト・フルタイム", note: `Rintosull 2店舗・1日1回まで。店舗により${fmtYen(RIN.light.max)}まで`, checkedAt: RIN.checkedAt, source: "https://rintosull.jp/price/" },
  // 川崎店ページの料金表画像の alt「レギュラー 11,800円（税込12,980円） 通い放題 ※１日１回まで」
  // 2026-12-07: 川崎店ページの料金表で再照合（一致）。画像 alt は「11,800円（税込12,980円）」、表の本文に「レギュラー 通い放題 ※１日１回まで」
  { slug: "urban-classic", name: "URBAN CLASSIC PILATES", yen: 12980, plan: "レギュラー", note: "1日1回まで・全店共通", checkedAt: "2026年12月12日", source: "https://urbanclassic.jp/pilates-studio/kawasaki/" },
  // 料金ページ「フリー マットグループ無制限 グレード01 16,940円／グレード02 14,960円（税込）」
  { slug: "zenplace", name: "zen place pilates", yen: ZP.matFree.g2, plan: "マットグループ フリー", note: `マットのグループ。グレード01のスタジオは${fmtYen(ZP.matFree.g1)}`, checkedAt: ZP.checkedAt, source: ZP.source },
  // BRAND_FACTS club-pilates の店舗ページ確認値（通い放題 17,490円〜40,590円）
  { slug: "club-pilates", name: "CLUB PILATES", yen: CP.unlimited.min, plan: "通い放題", note: `店舗ごとに設定。店舗により${fmtYen(CP.unlimited.max)}まで。店舗ページに税込・税別の記載なし`, checkedAt: CP.checkedAt, source: "https://clubpilates.co.jp/studio/" },
  // PILATES_K_PRICES.premium（マンスリープレミアムメンバー・毎日2レッスンまで）
  { slug: "pilates-k", name: "ピラティスK", yen: 17820, plan: "マンスリープレミアムメンバー", note: "毎日2レッスンまで。店舗により18,920円まで", checkedAt: PILATES_K_PRICES.checkedAt, source: PILATES_K_PRICES.source },
  // THE_SILK_PRICES.full（毎日1グループレッスン）
  { slug: "the-silk", name: "the SILK", yen: THE_SILK_PRICES.full.b, plan: "Full", note: `毎日1レッスンまで・エリアBの店舗。エリアAは${fmtYen(THE_SILK_PRICES.full.a)}`, checkedAt: THE_SILK_PRICES.checkedAt, source: THE_SILK_PRICES.source },
];

const jpDateNum = (s: string) => {
  const m = s.match(/(\d+)年(\d+)月(\d+)日/);
  return m ? Number(m[1]) * 10000 + Number(m[2]) * 100 + Number(m[3]) : 0;
};
const jpDateShort = (s: string) => s.replace(/^\d+年/, "");

/** 月額料金の相場（掲載ブランドの公式料金から算出）。月4回はブランドごとの最も安い月4回プランで数える。 */
export function monthlyFeeSummary() {
  const lowestBy = (rows: { slug: string; yen: number }[]) => {
    const m = new Map<string, number>();
    for (const r of rows) m.set(r.slug, Math.min(m.get(r.slug) ?? Infinity, r.yen));
    return [...m.values()].sort((a, b) => a - b);
  };
  const g4 = lowestBy(MONTHLY4_LOWEST.filter((r) => r.kind === "group"));
  const p4 = lowestBy(MONTHLY4_LOWEST.filter((r) => r.kind === "personal"));
  const un = lowestBy(UNLIMITED_GROUP_LOWEST);
  const dates = [...MONTHLY4_LOWEST, ...UNLIMITED_GROUP_LOWEST].map((r) => r.checkedAt).sort((a, b) => jpDateNum(a) - jpDateNum(b));
  return {
    total: TRIAL_FEES.length,
    g4: { n: g4.length, min: g4[0], max: g4[g4.length - 1] },
    p4: { n: p4.length, min: p4[0], max: p4[p4.length - 1] },
    un: { n: un.length, min: un[0], max: un[un.length - 1] },
    from: dates[0],
    to: dates[dates.length - 1],
  };
}

/** TOP・/faq/ 共通の「月額料金の相場」の答え */
export function monthlyFeeText(): string {
  const s = monthlyFeeSummary();
  const per = (n: number) => fmtYen(Math.round(n / 4));
  return `当サイトが掲載する${s.total}ブランドの公式料金（税込・${jpDateShort(s.from)}〜${jpDateShort(s.to)}確認）から、各ブランドで最も安いプランの月会費を集計すると、グループレッスンの月4回は${s.g4.n}ブランドで${fmtYen(s.g4.min)}〜${fmtYen(s.g4.max)}です（ピラティスミラーは月6回のコースのため含みません）。グループレッスンの通い放題（1日1〜2回までの制限を含み、平日昼だけのプランを除く）は${s.un.n}ブランドで${fmtYen(s.un.min)}〜${fmtYen(s.un.max)}です。パーソナル・セミパーソナルの月4回は${s.p4.n}ブランドで${fmtYen(s.p4.min)}〜${fmtYen(s.p4.max)}（1回あたり${per(s.p4.min)}〜${per(s.p4.max)}）です。同じブランドでも店舗やエリアで月会費が上がる場合があり、月会費のほかに管理費・入会金がかかるブランドもあります。`;
}
