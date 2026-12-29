# Task List

> The aggregated view of the work. The details of each task live in its GitHub Issue; this file is the
> index plus the state. Tasks are always children of a Story in `schedule.md` §3 — never orphans.
>
> 状態は 2027-01-15 時点の**演習用の模擬データ**。担当者は役割の略号で表す。

## 1. Tasks

| T-ID | GitHub Issue | Task name | Related WBS ID | Assignee | Status | Start date | End date | Update date | Comment |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T-001 | [#14](https://github.com/anhlm-3565/product-b-lab5/issues/14) | 4環境向けアカウント・権限・鍵保管先の構築 | E-01-S01 | INF-A | Done | 2027-01-04 | 2027-01-11 | 2027-01-12 |  |
| T-002 | [#15](https://github.com/anhlm-3565/product-b-lab5/issues/15) | Terraformによる2アベイラビリティゾーン構成ネットワークの構築 | E-01-S01 | INF-A | In progress | 2027-01-12 | 2027-01-18 | 2027-01-15 |  |
| T-003 | [#17](https://github.com/anhlm-3565/product-b-lab5/issues/17) | Aurora PostgreSQL・Redis・S3の構築 | E-01-S02 | INF-A | Not started | 2027-01-18 | 2027-01-22 | 2026-12-29 |  |
| T-004 | [#18](https://github.com/anhlm-3565/product-b-lab5/issues/18) | API・worker向けECSとALBの構築 | E-01-S02 | INF-A | Not started | 2027-01-22 | 2027-02-01 | 2026-12-29 |  |
| T-005 | [#19](https://github.com/anhlm-3565/product-b-lab5/issues/19) | CloudFront・WAF・TLS証明書の構築 | E-01-S02 | INF-A | Not started | 2027-03-16 | 2027-03-22 | 2026-12-29 |  |
| T-006 | [#21](https://github.com/anhlm-3565/product-b-lab5/issues/21) | CIでのビルド・テスト・ライブラリスキャンの構築 | E-01-S03 | INF-A | Not started | 2027-02-11 | 2027-02-15 | 2026-12-29 |  |
| T-007 | [#22](https://github.com/anhlm-3565/product-b-lab5/issues/22) | リリース・承認者・前版へのロールバックの構築 | E-01-S03 | INF-A | Not started | 2027-02-23 | 2027-03-04 | 2026-12-29 |  |
| T-008 | [#24](https://github.com/anhlm-3565/product-b-lab5/issues/24) | 業務テーブルと外部キーのmigration作成 | E-01-S04 | BE-A | In progress | 2027-01-04 | 2027-01-12 | 2027-01-15 | 57テーブル中45テーブル完了。外部キーを修正中(P-001) |
| T-009 | [#25](https://github.com/anhlm-3565/product-b-lab5/issues/25) | 更新禁止ルールとデータクリーンアップ用アカウントのmigration作成 | E-01-S04 | BE-A | Not started | 2027-02-01 | 2027-02-03 | 2026-12-29 |  |
| T-010 | [#26](https://github.com/anhlm-3565/product-b-lab5/issues/26) | 温度テーブルの月次パーティション作成 | E-01-S04 | BE-A | Not started | 2027-03-31 | 2027-04-02 | 2026-12-29 |  |
| T-011 | [#27](https://github.com/anhlm-3565/product-b-lab5/issues/27) | 賞味期限/消費期限・温度・トレーサビリティの境界値データ作成 | E-01-S04 | QA-A | Not started | 2027-02-03 | 2027-02-15 | 2026-12-29 |  |
| T-012 | [#28](https://github.com/anhlm-3565/product-b-lab5/issues/28) | 配送と運転時間上限付近のルートの境界値データ作成 | E-01-S04 | QA-A | Not started | 2027-02-15 | 2027-02-17 | 2026-12-29 |  |
| T-013 | [#30](https://github.com/anhlm-3565/product-b-lab5/issues/30) | エラー形式・入力チェック・追跡IDの実装 | E-01-S05 | BE-B | Done | 2027-01-04 | 2027-01-07 | 2027-01-08 |  |
| T-014 | [#31](https://github.com/anhlm-3565/product-b-lab5/issues/31) | 二重送信防止の実装 | E-01-S05 | BE-A | Not started | 2027-02-23 | 2027-02-26 | 2026-12-29 |  |
| T-015 | [#32](https://github.com/anhlm-3565/product-b-lab5/issues/32) | 上書き防止と期限付きロック待ちの実装 | E-01-S05 | BE-A | Not started | 2027-03-04 | 2027-03-08 | 2026-12-29 |  |
| T-016 | [#33](https://github.com/anhlm-3565/product-b-lab5/issues/33) | 監査ログ記録関数の実装 | E-01-S05 | BE-A | Not started | 2027-03-23 | 2027-03-24 | 2026-12-29 |  |
| T-017 | [#34](https://github.com/anhlm-3565/product-b-lab5/issues/34) | outboxキューとworkerの実装 | E-01-S05 | BE-A | Not started | 2027-03-24 | 2027-03-31 | 2026-12-29 |  |
| T-018 | [#36](https://github.com/anhlm-3565/product-b-lab5/issues/36) | OIDCログインとRedisセッションの連携 | E-01-S06 | BE-B | In review | 2027-01-07 | 2027-01-14 | 2027-01-15 | レビュー中(P-002) |
| T-019 | [#37](https://github.com/anhlm-3565/product-b-lab5/issues/37) | CSRF対策とロール別MFA必須化の実装 | E-01-S06 | BE-B | Not started | 2027-04-23 | 2027-04-27 | 2026-12-29 |  |
| T-020 | [#38](https://github.com/anhlm-3565/product-b-lab5/issues/38) | 30本のAPI一覧に基づく権限チェックの実装 | E-01-S06 | BE-B | Not started | 2027-01-14 | 2027-01-19 | 2026-12-29 |  |
| T-021 | [#39](https://github.com/anhlm-3565/product-b-lab5/issues/39) | ドライバー携帯端末のデバイス証明書検証 | E-01-S06 | BE-B | Not started | 2027-01-21 | 2027-01-26 | 2026-12-29 |  |
| T-022 | [#40](https://github.com/anhlm-3565/product-b-lab5/issues/40) | ドライバー向け12時間セッションと端末IDの紐付けの実装 | E-01-S06 | BE-B | Not started | 2027-01-26 | 2027-01-29 | 2026-12-29 |  |
| T-023 | [#42](https://github.com/anhlm-3565/product-b-lab5/issues/42) | 画面フレーム・ロール別メニュー・共通文言の構築 | E-01-S07 | FE-A | Done | 2027-01-04 | 2027-01-07 | 2027-01-08 |  |
| T-024 | [#43](https://github.com/anhlm-3565/product-b-lab5/issues/43) | 共通UIコンポーネント群の構築 | E-01-S07 | FE-A | Not started | 2027-01-28 | 2027-02-02 | 2026-12-29 |  |
| T-025 | [#44](https://github.com/anhlm-3565/product-b-lab5/issues/44) | API呼び出し層と共通エラー挙動の実装 | E-01-S07 | FE-A | Done | 2027-01-07 | 2027-01-13 | 2027-01-15 |  |
| T-026 | [#46](https://github.com/anhlm-3565/product-b-lab5/issues/46) | S3へのファイルアップロードAPIの実装(DLV-4) | E-01-S08 | BE-B | Not started | 2027-03-10 | 2027-03-16 | 2026-12-29 |  |
| T-027 | [#47](https://github.com/anhlm-3565/product-b-lab5/issues/47) | 証憑ファイル閲覧APIの仕様定義と実装 | E-01-S08 | BE-B | Not started | 2027-04-12 | 2027-04-19 | 2026-12-29 |  |
| T-028 | [#49](https://github.com/anhlm-3565/product-b-lab5/issues/49) | ログ・traceの収集とダッシュボードの構築 | E-01-S09 | INF-A | Not started | 2027-02-15 | 2027-02-23 | 2026-12-29 |  |
| T-029 | [#50](https://github.com/anhlm-3565/product-b-lab5/issues/50) | アラート設定と当番者の呼び出し | E-01-S09 | INF-A | Not started | 2027-03-22 | 2027-03-24 | 2026-12-29 |  |
| T-030 | [#52](https://github.com/anhlm-3565/product-b-lab5/issues/52) | 期限切れバージョンの切り替えと十分なパーティションの確保 | E-01-S10 | BE-A | Not started | 2027-04-07 | 2027-04-09 | 2026-12-29 |  |
| T-031 | [#53](https://github.com/anhlm-3565/product-b-lab5/issues/53) | 冪等キー・outbox・参照されないファイルのクリーンアップ | E-01-S10 | BE-A | Not started | 2027-05-18 | 2027-05-24 | 2026-12-29 |  |
| T-032 | [#54](https://github.com/anhlm-3565/product-b-lab5/issues/54) | 顧客側承認者とフォームの不明点3件の明確化 | E-01-S11 | BRSE | Done | 2027-01-15 | 2027-01-15 | 2027-01-15 |  |
| T-033 | [#55](https://github.com/anhlm-3565/product-b-lab5/issues/55) | 契約参照APIの実装(MST-1、MST-2) | E-02-S01 | BE-B | Not started | 2027-01-29 | 2027-02-03 | 2026-12-29 |  |
| T-034 | [#56](https://github.com/anhlm-3565/product-b-lab5/issues/56) | 契約バージョン作成APIの実装(MST-3) | E-02-S02 | BE-B | Not started | 2027-02-03 | 2027-02-16 | 2026-12-29 |  |
| T-035 | [#58](https://github.com/anhlm-3565/product-b-lab5/issues/58) | 承認権限チェックと自己承認の防止 | E-02-S03 | BE-B | Not started | 2027-02-16 | 2027-02-19 | 2026-12-29 |  |
| T-036 | [#59](https://github.com/anhlm-3565/product-b-lab5/issues/59) | 申請のロックと理由付き却下の記録 | E-02-S03 | BE-B | Not started | 2027-02-19 | 2027-02-23 | 2026-12-29 |  |
| T-037 | [#60](https://github.com/anhlm-3565/product-b-lab5/issues/60) | バージョン承認と有効期間の設定 | E-02-S03 | BE-B | Not started | 2027-02-23 | 2027-03-01 | 2026-12-29 |  |
| T-038 | [#61](https://github.com/anhlm-3565/product-b-lab5/issues/61) | 契約確定時の保留中注文明細の解放 | E-02-S03 | BE-B | Not started | 2027-03-01 | 2027-03-02 | 2026-12-29 |  |
| T-039 | [#62](https://github.com/anhlm-3565/product-b-lab5/issues/62) | 入荷数量差異の承認・却下処理 | E-02-S03 | BE-B | Not started | 2027-03-31 | 2027-04-06 | 2026-12-29 |  |
| T-040 | [#64](https://github.com/anhlm-3565/product-b-lab5/issues/64) | 契約一覧とバージョン履歴 | E-02-S04 | FE-A | Not started | 2027-01-20 | 2027-01-25 | 2026-12-29 |  |
| T-041 | [#65](https://github.com/anhlm-3565/product-b-lab5/issues/65) | 新版作成フォーム・旧版との比較・承認 | E-02-S04 | FE-A | Not started | 2027-03-01 | 2027-03-05 | 2026-12-29 |  |
| T-042 | [#67](https://github.com/anhlm-3565/product-b-lab5/issues/67) | 作成者・承認者を持ち再実行可能な投入フレームの実装 | E-02-S05 | BE-B | Not started | 2027-04-06 | 2027-04-12 | 2026-12-29 |  |
| T-043 | [#68](https://github.com/anhlm-3565/product-b-lab5/issues/68) | SKU・取引先・ロケーション・車両・ドライバー・温度しきい値の投入 | E-02-S05 | BE-B | Not started | 2027-04-20 | 2027-04-23 | 2026-12-29 |  |
| T-044 | [#69](https://github.com/anhlm-3565/product-b-lab5/issues/69) | 旧顧客コードから現行コードへの変換関数の実装 | E-02-S06 | BE-B | Not started | 2027-01-19 | 2027-01-21 | 2026-12-29 |  |
| T-045 | [#70](https://github.com/anhlm-3565/product-b-lab5/issues/70) | 承認待ち申請一覧APIの仕様定義と実装 | E-02-S07 | BE-B | Not started | 2027-04-27 | 2027-05-04 | 2026-12-29 |  |
| T-046 | [#71](https://github.com/anhlm-3565/product-b-lab5/issues/71) | 賞味期限/消費期限と契約に関する質問4件の顧客への確認 | E-02-S08 | BRSE | Done | 2027-01-08 | 2027-01-11 | 2027-01-14 |  |
| T-047 | [#72](https://github.com/anhlm-3565/product-b-lab5/issues/72) | 入荷伝票の起票・参照とSKUルール取得APIの実装 | E-03-S01 | BE-B | Not started | 2027-03-02 | 2027-03-05 | 2026-12-29 |  |
| T-048 | [#74](https://github.com/anhlm-3565/product-b-lab5/issues/74) | 期限種別とトレーサビリティ区分による入荷ルールのチェック | E-03-S02 | BE-B | Not started | 2027-03-08 | 2027-03-10 | 2026-12-29 |  |
| T-049 | [#75](https://github.com/anhlm-3565/product-b-lab5/issues/75) | 温度照合と合格分・隔離分の分割 | E-03-S02 | BE-B | Not started | 2027-03-16 | 2027-03-19 | 2026-12-29 |  |
| T-050 | [#76](https://github.com/anhlm-3565/product-b-lab5/issues/76) | 伝票明細・不変ロット・在庫の記録 | E-03-S02 | BE-B | Not started | 2027-03-19 | 2027-03-25 | 2026-12-29 |  |
| T-051 | [#77](https://github.com/anhlm-3565/product-b-lab5/issues/77) | 承認待ち差異の記録と入荷時の二重送信防止 | E-03-S02 | BE-B | Not started | 2027-03-25 | 2027-03-31 | 2026-12-29 |  |
| T-052 | [#79](https://github.com/anhlm-3565/product-b-lab5/issues/79) | 伝票の起票と3ステップの画面枠 | E-03-S03 | FE-A | Not started | 2027-01-18 | 2027-01-20 | 2026-12-29 |  |
| T-053 | [#80](https://github.com/anhlm-3565/product-b-lab5/issues/80) | 商品明細検品フォーム:SKUに応じた入力欄の切り替え | E-03-S03 | FE-A | Not started | 2027-03-25 | 2027-03-31 | 2026-12-29 |  |
| T-054 | [#81](https://github.com/anhlm-3565/product-b-lab5/issues/81) | 商品明細検品フォーム:温度・写真・仮温度帯 | E-03-S03 | FE-A | Not started | 2027-03-31 | 2027-04-02 | 2026-12-29 |  |
| T-055 | [#82](https://github.com/anhlm-3565/product-b-lab5/issues/82) | ロット作成・隔離の結果表示と差異承認 | E-03-S03 | FE-A | Not started | 2027-04-06 | 2027-04-09 | 2026-12-29 |  |
| T-056 | [#83](https://github.com/anhlm-3565/product-b-lab5/issues/83) | 入荷伝票完了確認APIの仕様定義と実装 | E-03-S04 | BE-B | Not started | 2027-05-04 | 2027-05-06 | 2026-12-29 |  |
| T-057 | [#85](https://github.com/anhlm-3565/product-b-lab5/issues/85) | 消費期限と賞味期限の分岐の分離 | E-04-S01 | BE-C | Done | 2027-01-04 | 2027-01-06 | 2027-01-06 |  |
| T-058 | [#86](https://github.com/anhlm-3565/product-b-lab5/issues/86) | 温度逸脱ロットと隔離ロットの除外 | E-04-S01 | BE-C | Done | 2027-01-13 | 2027-01-14 | 2027-01-15 |  |
| T-059 | [#87](https://github.com/anhlm-3565/product-b-lab5/issues/87) | 契約に基づく1/3・1/2ルール(納品期限)の算出 | E-04-S01 | BE-C | In review | 2027-01-11 | 2027-01-13 | 2027-01-15 | レビュー中 |
| T-060 | [#88](https://github.com/anhlm-3565/product-b-lab5/issues/88) | 顧客別履歴による日付逆転防止チェック | E-04-S01 | BE-C | Done | 2027-01-06 | 2027-01-08 | 2027-01-12 |  |
| T-061 | [#89](https://github.com/anhlm-3565/product-b-lab5/issues/89) | ロットルールの24ケースのCI組み込み | E-04-S01 | QA-A | Not started | 2027-01-14 | 2027-01-20 | 2026-12-29 |  |
| T-062 | [#91](https://github.com/anhlm-3565/product-b-lab5/issues/91) | データロックとルールエンジンへの入力読み込み | E-04-S02 | BE-C | Not started | 2027-03-08 | 2027-03-11 | 2026-12-29 |  |
| T-063 | [#92](https://github.com/anhlm-3565/product-b-lab5/issues/92) | FEFO・FIFOによるロット選定と全量引当または引当なし | E-04-S02 | BE-C | Not started | 2027-03-12 | 2027-03-18 | 2026-12-29 |  |
| T-064 | [#93](https://github.com/anhlm-3565/product-b-lab5/issues/93) | 注文明細と引当根拠の参照APIの実装 | E-04-S03 | BE-C | Not started | 2027-01-14 | 2027-01-18 | 2026-12-29 |  |
| T-065 | [#95](https://github.com/anhlm-3565/product-b-lab5/issues/95) | 注文明細一覧とフィルター | E-04-S04 | FE-A | Not started | 2027-01-25 | 2027-01-28 | 2026-12-29 |  |
| T-066 | [#96](https://github.com/anhlm-3565/product-b-lab5/issues/96) | 引当実行とロット別5ステップ根拠の表示 | E-04-S04 | FE-A | Not started | 2027-03-18 | 2027-03-24 | 2026-12-29 |  |
| T-067 | [#98](https://github.com/anhlm-3565/product-b-lab5/issues/98) | 引当解除・注文明細取消APIの仕様定義 | E-04-S05 | BRSE | Not started | 2027-03-19 | 2027-03-22 | 2026-12-29 |  |
| T-068 | [#99](https://github.com/anhlm-3565/product-b-lab5/issues/99) | 引当解除・注文明細取消APIの実装 | E-04-S05 | BE-C | Not started | 2027-06-17 | 2027-06-23 | 2026-12-29 |  |
| T-069 | [#100](https://github.com/anhlm-3565/product-b-lab5/issues/100) | 実Postgres上での引当同時実行テスト | E-04-S06 | QA-A | Not started | 2027-03-23 | 2027-03-26 | 2026-12-29 |  |
| T-070 | [#102](https://github.com/anhlm-3565/product-b-lab5/issues/102) | 納品履歴ファイルの移行と顧客コード・SKUの変換 | E-04-S07 | BE-C | Not started | 2027-01-21 | 2027-01-28 | 2026-12-29 |  |
| T-071 | [#103](https://github.com/anhlm-3565/product-b-lab5/issues/103) | 行数照合と投入未完了時の本番稼働ロック | E-04-S07 | BE-C | Not started | 2027-01-28 | 2027-02-01 | 2026-12-29 |  |
| T-072 | [#104](https://github.com/anhlm-3565/product-b-lab5/issues/104) | ピッキング時照合APIの実装(OUT-1) | E-05-S01 | BE-C | Not started | 2027-03-18 | 2027-03-22 | 2026-12-29 |  |
| T-073 | [#106](https://github.com/anhlm-3565/product-b-lab5/issues/106) | 車両確認・5ステップ再実行・不合格時の商品戻し | E-05-S02 | BE-C | Not started | 2027-03-22 | 2027-03-26 | 2026-12-29 |  |
| T-074 | [#107](https://github.com/anhlm-3565/product-b-lab5/issues/107) | 商品温度の確認とピッキング済み分の隔離 | E-05-S02 | BE-C | Not started | 2027-06-23 | 2027-06-29 | 2026-12-29 |  |
| T-075 | [#108](https://github.com/anhlm-3565/product-b-lab5/issues/108) | 車両温度の確認と合格結果の記録 | E-05-S02 | BE-C | Not started | 2027-04-27 | 2027-05-04 | 2026-12-29 |  |
| T-076 | [#110](https://github.com/anhlm-3565/product-b-lab5/issues/110) | 引当単位のピッキングスキャン | E-05-S03 | FE-A | Not started | 2027-01-13 | 2027-01-15 | 2026-12-29 |  |
| T-077 | [#111](https://github.com/anhlm-3565/product-b-lab5/issues/111) | 積込前検査と不合格対応 | E-05-S03 | FE-A | Not started | 2027-05-04 | 2027-05-06 | 2026-12-29 |  |
| T-078 | [#112](https://github.com/anhlm-3565/product-b-lab5/issues/112) | ルート一覧・未割当注文明細APIの実装(RTE-1) | E-06-S01 | BE-A | Not started | 2027-01-21 | 2027-01-25 | 2026-12-29 |  |
| T-079 | [#113](https://github.com/anhlm-3565/product-b-lab5/issues/113) | 下書きルート作成APIの実装(RTE-2) | E-06-S02 | BE-A | Not started | 2027-01-25 | 2027-01-29 | 2026-12-29 |  |
| T-080 | [#114](https://github.com/anhlm-3565/product-b-lab5/issues/114) | ルート修正・取消APIの実装(RTE-3) | E-06-S03 | BE-A | Not started | 2027-05-25 | 2027-05-31 | 2026-12-29 |  |
| T-081 | [#116](https://github.com/anhlm-3565/product-b-lab5/issues/116) | 待機上限と再試行付きの地図サービス呼び出し | E-06-S04 | BE-A | Not started | 2027-01-12 | 2027-01-15 | 2026-12-29 |  |
| T-082 | [#117](https://github.com/anhlm-3565/product-b-lab5/issues/117) | 走行時間の24時間保存と手入力 | E-06-S04 | BE-A | Not started | 2027-01-15 | 2027-01-21 | 2026-12-29 |  |
| T-083 | [#119](https://github.com/anhlm-3565/product-b-lab5/issues/119) | ドライバー・車両・注文明細のロックと条件チェック | E-06-S05 | BE-A | Not started | 2027-02-26 | 2027-03-04 | 2026-12-29 |  |
| T-084 | [#120](https://github.com/anhlm-3565/product-b-lab5/issues/120) | 公開版とバージョン履歴の記録 | E-06-S05 | BE-A | Not started | 2027-03-17 | 2027-03-23 | 2026-12-29 |  |
| T-085 | [#122](https://github.com/anhlm-3565/product-b-lab5/issues/122) | 注文明細の配送先への割り付けと車両・ドライバーの選択 | E-06-S06 | FE-B | Not started | 2027-02-03 | 2027-02-16 | 2026-12-29 |  |
| T-086 | [#123](https://github.com/anhlm-3565/product-b-lab5/issues/123) | 公開・理由付き修正・版の履歴 | E-06-S06 | FE-B | Not started | 2027-03-23 | 2027-03-26 | 2026-12-29 |  |
| T-087 | [#124](https://github.com/anhlm-3565/product-b-lab5/issues/124) | 規定の再照合と運転時間に関する質問5件の顧客への確認 | E-07-S01 | BRSE | On hold | 2027-01-04 | 2027-01-07 | 2027-01-15 | 顧客の回答待ち(P-003) |
| T-088 | [#125](https://github.com/anhlm-3565/product-b-lab5/issues/125) | 運転時間規定の初版の投入 | E-07-S02 | BE-A | Not started | 2027-02-15 | 2027-02-16 | 2026-12-29 |  |
| T-089 | [#127](https://github.com/anhlm-3565/product-b-lab5/issues/127) | タイムライン構築・シフト分割・勤務日の算出 | E-07-S03 | BE-A | Not started | 2027-02-03 | 2027-02-15 | 2026-12-29 |  |
| T-090 | [#128](https://github.com/anhlm-3565/product-b-lab5/issues/128) | 連続運転4時間と累計30分休憩のチェック | E-07-S03 | BE-A | Not started | 2027-05-06 | 2027-05-11 | 2026-12-29 |  |
| T-091 | [#129](https://github.com/anhlm-3565/product-b-lab5/issues/129) | ルート重複・拘束時間・勤務間休息のチェック | E-07-S03 | BE-A | Not started | 2027-05-11 | 2027-05-14 | 2026-12-29 |  |
| T-092 | [#130](https://github.com/anhlm-3565/product-b-lab5/issues/130) | 2日平均運転時間のチェック | E-07-S03 | BE-A | Not started | 2027-05-14 | 2027-05-18 | 2026-12-29 |  |
| T-093 | [#131](https://github.com/anhlm-3565/product-b-lab5/issues/131) | 2週・月・年の累計と時間外労働960時間のチェック | E-07-S03 | BE-A | Not started | 2027-04-02 | 2027-04-07 | 2026-12-29 |  |
| T-094 | [#132](https://github.com/anhlm-3565/product-b-lab5/issues/132) | 運転時間の21ケースのCI組み込みと限界値ケースの追加 | E-07-S03 | QA-A | Not started | 2027-05-25 | 2027-05-28 | 2026-12-29 |  |
| T-095 | [#133](https://github.com/anhlm-3565/product-b-lab5/issues/133) | 運転時間チェックAPIの実装(RTE-4) | E-07-S04 | BE-A | Not started | 2027-02-16 | 2027-02-23 | 2026-12-29 |  |
| T-096 | [#135](https://github.com/anhlm-3565/product-b-lab5/issues/135) | 運転時間規制違反ルートの公開阻止 | E-07-S05 | BE-A | Not started | 2027-03-08 | 2027-03-12 | 2026-12-29 |  |
| T-097 | [#136](https://github.com/anhlm-3565/product-b-lab5/issues/136) | 公開時の当日計画時間の記録 | E-07-S05 | BE-A | Not started | 2027-03-12 | 2027-03-17 | 2026-12-29 |  |
| T-098 | [#137](https://github.com/anhlm-3565/product-b-lab5/issues/137) | 車両出発時の実休息時間の確認 | E-07-S06 | BE-A | Not started | 2027-04-22 | 2027-04-27 | 2026-12-29 |  |
| T-099 | [#138](https://github.com/anhlm-3565/product-b-lab5/issues/138) | ドライバーのイベントに基づく実勤務日の算出 | E-07-S07 | BE-A | Not started | 2027-04-27 | 2027-05-06 | 2026-12-29 |  |
| T-100 | [#140](https://github.com/anhlm-3565/product-b-lab5/issues/140) | タイムラインの描画と違反区間の赤色表示 | E-07-S08 | FE-B | Not started | 2027-02-23 | 2027-02-26 | 2026-12-29 |  |
| T-101 | [#141](https://github.com/anhlm-3565/product-b-lab5/issues/141) | 合計時間・残り時間・公開ロック理由の表示 | E-07-S08 | FE-B | Not started | 2027-03-17 | 2027-03-22 | 2026-12-29 |  |
| T-102 | [#143](https://github.com/anhlm-3565/product-b-lab5/issues/143) | 過去の勤務時間投入の設計書作成 | E-07-S09 | BRSE | Not started | 2027-04-07 | 2027-04-09 | 2026-12-29 |  |
| T-103 | [#144](https://github.com/anhlm-3565/product-b-lab5/issues/144) | ドライバーの過去勤務時間の投入スクリプト作成 | E-07-S09 | BE-A | Not started | 2027-04-09 | 2027-04-15 | 2026-12-29 |  |
| T-104 | [#145](https://github.com/anhlm-3565/product-b-lab5/issues/145) | 過去の合計時間の照合とデータ不足ドライバーの警告 | E-07-S09 | BE-A | Not started | 2027-04-15 | 2027-04-22 | 2026-12-29 |  |
| T-105 | [#146](https://github.com/anhlm-3565/product-b-lab5/issues/146) | 予期し得ない事象の記録の設計書作成 | E-07-S10 | BRSE | Not started | 2027-03-05 | 2027-03-11 | 2026-12-29 |  |
| T-106 | [#147](https://github.com/anhlm-3565/product-b-lab5/issues/147) | 運転時間規定バージョン画面の設計書作成 | E-07-S11 | BRSE | Not started | 2027-05-10 | 2027-05-12 | 2026-12-29 |  |
| T-107 | [#149](https://github.com/anhlm-3565/product-b-lab5/issues/149) | 2名同時のルート公開テスト | E-07-S12 | QA-A | Not started | 2027-03-17 | 2027-03-23 | 2026-12-29 |  |
| T-108 | [#150](https://github.com/anhlm-3565/product-b-lab5/issues/150) | ルート作成から翌日までの運転時間フローのテスト | E-07-S12 | QA-A | Not started | 2027-05-14 | 2027-05-25 | 2026-12-29 |  |
| T-109 | [#151](https://github.com/anhlm-3565/product-b-lab5/issues/151) | ドライバーの当日ルートAPIの実装(DLV-1) | E-08-S01 | BE-C | Not started | 2027-03-26 | 2027-03-31 | 2026-12-29 |  |
| T-110 | [#153](https://github.com/anhlm-3565/product-b-lab5/issues/153) | データロックとゲート3での5ステップ再実行 | E-08-S02 | BE-C | Not started | 2027-03-31 | 2027-04-07 | 2026-12-29 |  |
| T-111 | [#154](https://github.com/anhlm-3565/product-b-lab5/issues/154) | 車両が出発できない場合の不合格品の戻し | E-08-S02 | BE-C | Not started | 2027-04-13 | 2027-04-15 | 2026-12-29 |  |
| T-112 | [#155](https://github.com/anhlm-3565/product-b-lab5/issues/155) | 出庫時の在庫引き落としと移動記録 | E-08-S02 | BE-C | Not started | 2027-05-04 | 2027-05-07 | 2026-12-29 |  |
| T-113 | [#156](https://github.com/anhlm-3565/product-b-lab5/issues/156) | ルート・注文明細の状態変更と出発イベントの記録 | E-08-S02 | BE-C | Not started | 2027-05-07 | 2027-05-11 | 2026-12-29 |  |
| T-114 | [#157](https://github.com/anhlm-3565/product-b-lab5/issues/157) | 運行記録・返品入力APIの実装(DLV-3) | E-08-S03 | BE-C | Not started | 2027-04-07 | 2027-04-13 | 2026-12-29 |  |
| T-115 | [#159](https://github.com/anhlm-3565/product-b-lab5/issues/159) | ロック・重複防止・証憑ハッシュ値 | E-08-S04 | BE-C | Not started | 2027-05-12 | 2027-05-17 | 2026-12-29 |  |
| T-116 | [#160](https://github.com/anhlm-3565/product-b-lab5/issues/160) | 車上渡し・軒先渡しに応じた証憑チェック | E-08-S04 | BE-C | Not started | 2027-05-17 | 2027-05-19 | 2026-12-29 |  |
| T-117 | [#161](https://github.com/anhlm-3565/product-b-lab5/issues/161) | ゲート4での日付逆転防止チェックと不一致PODのマーク付け | E-08-S04 | BE-C | Not started | 2027-05-19 | 2027-05-24 | 2026-12-29 |  |
| T-118 | [#162](https://github.com/anhlm-3565/product-b-lab5/issues/162) | POD・納品履歴・返品の記録 | E-08-S04 | BE-C | Not started | 2027-05-27 | 2027-06-02 | 2026-12-29 |  |
| T-119 | [#164](https://github.com/anhlm-3565/product-b-lab5/issues/164) | 当日の配送先一覧と出発ボタン | E-08-S05 | FE-B | Not started | 2027-01-13 | 2027-01-18 | 2026-12-29 |  |
| T-120 | [#165](https://github.com/anhlm-3565/product-b-lab5/issues/165) | 運行イベントの記録:到着・休憩・帰庫 | E-08-S05 | FE-B | Not started | 2027-01-18 | 2027-01-22 | 2026-12-29 |  |
| T-121 | [#166](https://github.com/anhlm-3565/product-b-lab5/issues/166) | ステップ形式のPOD記録:数量・証憑・確認 | E-08-S05 | FE-B | Not started | 2027-06-02 | 2027-06-08 | 2026-12-29 |  |
| T-122 | [#168](https://github.com/anhlm-3565/product-b-lab5/issues/168) | PODの暗号化と端末内保存 | E-08-S06 | FE-B | Not started | 2027-06-09 | 2027-06-11 | 2026-12-29 |  |
| T-123 | [#169](https://github.com/anhlm-3565/product-b-lab5/issues/169) | 順序を保った再同期とPOD重複の防止 | E-08-S06 | FE-B | Not started | 2027-06-11 | 2027-06-18 | 2026-12-29 |  |
| T-124 | [#170](https://github.com/anhlm-3565/product-b-lab5/issues/170) | 未送信POD画面と8時間のカウントダウン | E-08-S06 | FE-B | Not started | 2027-06-24 | 2027-06-29 | 2026-12-29 |  |
| T-125 | [#172](https://github.com/anhlm-3565/product-b-lab5/issues/172) | 不一致PODの処理と納品実績取消の設計書作成 | E-08-S07 | BRSE | Not started | 2027-06-02 | 2027-06-04 | 2026-12-29 |  |
| T-126 | [#173](https://github.com/anhlm-3565/product-b-lab5/issues/173) | 不一致PODの処理と納品実績取消のAPI実装 | E-08-S07 | BE-C | Not started | 2027-06-30 | 2027-07-06 | 2026-12-29 |  |
| T-127 | [#175](https://github.com/anhlm-3565/product-b-lab5/issues/175) | 配送先での通信切断と再送信のテスト | E-08-S08 | QA-A | Not started | 2027-07-08 | 2027-07-14 | 2026-12-29 |  |
| T-128 | [#176](https://github.com/anhlm-3565/product-b-lab5/issues/176) | 電池切れ・メモリ不足・端末時刻誤りのテスト | E-08-S08 | QA-A | Not started | 2027-07-30 | 2027-08-05 | 2026-12-29 |  |
| T-129 | [#177](https://github.com/anhlm-3565/product-b-lab5/issues/177) | 配送と出庫に関する質問3件の顧客への確認 | E-08-S09 | BRSE | On hold | 2027-01-11 | 2027-01-13 | 2027-01-15 | 顧客の回答待ち(P-003) |
| T-130 | [#178](https://github.com/anhlm-3565/product-b-lab5/issues/178) | 温度ファイル受付・状態参照APIの実装(TMP-1、TMP-2) | E-09-S01 | BE-C | Not started | 2027-04-19 | 2027-04-23 | 2026-12-29 |  |
| T-131 | [#180](https://github.com/anhlm-3565/product-b-lab5/issues/180) | 温度ファイルの行単位の読み込みとチェック | E-09-S02 | BE-C | Not started | 2027-04-23 | 2027-04-27 | 2026-12-29 |  |
| T-132 | [#181](https://github.com/anhlm-3565/product-b-lab5/issues/181) | 中断・再開が可能な測定値のバッチ単位記録 | E-09-S02 | BE-C | Not started | 2027-05-24 | 2027-05-27 | 2026-12-29 |  |
| T-133 | [#182](https://github.com/anhlm-3565/product-b-lab5/issues/182) | 測定時刻に応じたしきい値の選択と超過ごとの記録起票 | E-09-S02 | BE-C | Not started | 2027-06-02 | 2027-06-07 | 2026-12-29 |  |
| T-134 | [#183](https://github.com/anhlm-3565/product-b-lab5/issues/183) | しきい値超過時点のロット位置の再現 | E-09-S02 | BE-C | Not started | 2027-06-14 | 2027-06-17 | 2026-12-29 |  |
| T-135 | [#184](https://github.com/anhlm-3565/product-b-lab5/issues/184) | 影響ロットの隔離と引当中注文明細の戻し | E-09-S02 | BE-C | Not started | 2027-07-06 | 2027-07-12 | 2026-12-29 |  |
| T-136 | [#185](https://github.com/anhlm-3565/product-b-lab5/issues/185) | 逸脱記録のキュー・詳細APIの実装(DEV-1、DEV-2) | E-09-S03 | BE-C | Not started | 2027-06-07 | 2027-06-09 | 2026-12-29 |  |
| T-137 | [#186](https://github.com/anhlm-3565/product-b-lab5/issues/186) | 逸脱記録のステップ遷移処理の実装(DEV-3) | E-09-S04 | BE-C | Not started | 2027-06-09 | 2027-06-14 | 2026-12-29 |  |
| T-138 | [#188](https://github.com/anhlm-3565/product-b-lab5/issues/188) | ファイル取込と15分キュー | E-09-S05 | FE-B | Not started | 2027-01-25 | 2027-01-29 | 2026-12-29 |  |
| T-139 | [#189](https://github.com/anhlm-3565/product-b-lab5/issues/189) | 記録詳細・温度グラフ・4ステップの処理 | E-09-S05 | FE-B | Not started | 2027-06-18 | 2027-06-24 | 2026-12-29 |  |
| T-140 | [#190](https://github.com/anhlm-3565/product-b-lab5/issues/190) | 温度とトレーサビリティに関する質問4件の顧客への確認 | E-09-S06 | BRSE | On hold | 2027-01-13 | 2027-01-15 | 2027-01-15 | 顧客の回答待ち(P-003) |
| T-141 | [#192](https://github.com/anhlm-3565/product-b-lab5/issues/192) | 5種類のコードによるロット検索と入荷元・在庫・納品先顧客の紐付け | E-10-S01 | BE-B | Not started | 2027-06-02 | 2027-06-08 | 2026-12-29 |  |
| T-142 | [#193](https://github.com/anhlm-3565/product-b-lab5/issues/193) | インデックス作成と3年分データでの計測 | E-10-S01 | BE-B | Not started | 2027-06-09 | 2027-06-11 | 2026-12-29 |  |
| T-143 | [#194](https://github.com/anhlm-3565/product-b-lab5/issues/194) | 3カラムのトレーサビリティ画面の実装 | E-10-S02 | FE-B | Not started | 2027-01-29 | 2027-02-03 | 2026-12-29 |  |
| T-144 | [#196](https://github.com/anhlm-3565/product-b-lab5/issues/196) | 入荷・引当・出荷検査のシナリオ | E-11-S01 | QA-A | Not started | 2027-05-06 | 2027-05-14 | 2026-12-29 |  |
| T-145 | [#197](https://github.com/anhlm-3565/product-b-lab5/issues/197) | ルート作成・配送・PODのシナリオ | E-11-S01 | QA-A | Not started | 2027-06-09 | 2027-06-16 | 2026-12-29 |  |
| T-146 | [#198](https://github.com/anhlm-3565/product-b-lab5/issues/198) | 温度・トレーサビリティ・バックグラウンド処理のシナリオ | E-11-S01 | QA-A | Not started | 2027-06-25 | 2027-07-02 | 2026-12-29 |  |
| T-147 | [#200](https://github.com/anhlm-3565/product-b-lab5/issues/200) | マトリクスから生成する権限テスト一式の作成 | E-11-S02 | QA-A | Not started | 2027-06-17 | 2027-06-24 | 2026-12-29 |  |
| T-148 | [#201](https://github.com/anhlm-3565/product-b-lab5/issues/201) | 自身が作成した内容を自己承認できないことの確認 | E-11-S02 | QA-A | Not started | 2027-08-05 | 2027-08-10 | 2026-12-29 |  |
| T-149 | [#203](https://github.com/anhlm-3565/product-b-lab5/issues/203) | production規模のデータと負荷シナリオの作成 | E-11-S03 | QA-A | Not started | 2027-07-05 | 2027-07-08 | 2026-12-29 |  |
| T-150 | [#204](https://github.com/anhlm-3565/product-b-lab5/issues/204) | 負荷実行・ボトルネック特定・再計測 | E-11-S03 | QA-A | Not started | 2027-07-14 | 2027-07-23 | 2026-12-29 |  |
| T-151 | [#206](https://github.com/anhlm-3565/product-b-lab5/issues/206) | コード・ライブラリ・アプリケーションのスキャン | E-11-S04 | BE-B | Not started | 2027-07-05 | 2027-07-08 | 2026-12-29 |  |
| T-152 | [#207](https://github.com/anhlm-3565/product-b-lab5/issues/207) | ログイン・ファイル・端末内キューの手動レビュー | E-11-S04 | BE-B | Not started | 2027-07-08 | 2027-07-16 | 2026-12-29 |  |
| T-153 | [#208](https://github.com/anhlm-3565/product-b-lab5/issues/208) | 重大・高レベル脆弱性の修正 | E-11-S04 | BE-B | Not started | 2027-07-19 | 2027-07-27 | 2026-12-29 |  |
| T-154 | [#210](https://github.com/anhlm-3565/product-b-lab5/issues/210) | Auroraの特定時点への復旧訓練 | E-11-S05 | INF-A | Not started | 2027-02-01 | 2027-02-11 | 2026-12-29 |  |
| T-155 | [#211](https://github.com/anhlm-3565/product-b-lab5/issues/211) | 予備リージョンでのアプリ再構築訓練 | E-11-S05 | INF-A | Not started | 2027-03-05 | 2027-03-16 | 2026-12-29 |  |
| T-156 | [#213](https://github.com/anhlm-3565/product-b-lab5/issues/213) | 8画面のアクセシビリティ確認 | E-11-S06 | QA-A | Not started | 2027-07-26 | 2027-07-30 | 2026-12-29 |  |
| T-157 | [#214](https://github.com/anhlm-3565/product-b-lab5/issues/214) | タイムゾーン確認と日本人による文言チェックの依頼 | E-11-S06 | QA-A | Not started | 2027-08-11 | 2027-08-13 | 2026-12-29 |  |
| T-158 | [#216](https://github.com/anhlm-3565/product-b-lab5/issues/216) | SKU・顧客・仕入先管理の設計 | E-12-S01 | BRSE | Not started | 2027-01-21 | 2027-01-26 | 2026-12-29 |  |
| T-159 | [#217](https://github.com/anhlm-3565/product-b-lab5/issues/217) | ロケーション・車両・ドライバー・温度しきい値バージョン管理の設計 | E-12-S01 | BRSE | Not started | 2027-02-03 | 2027-02-17 | 2026-12-29 |  |
| T-160 | [#218](https://github.com/anhlm-3565/product-b-lab5/issues/218) | 入荷予約と隔離指示の設計書作成 | E-12-S02 | BRSE | Not started | 2027-03-11 | 2027-03-16 | 2026-12-29 |  |
| T-161 | [#220](https://github.com/anhlm-3565/product-b-lab5/issues/220) | ロケーション別在庫と格納の設計 | E-12-S03 | BRSE | Not started | 2027-02-17 | 2027-02-22 | 2026-12-29 |  |
| T-162 | [#221](https://github.com/anhlm-3565/product-b-lab5/issues/221) | 在庫移動の設計 | E-12-S03 | BRSE | Not started | 2027-05-12 | 2027-05-13 | 2026-12-29 |  |
| T-163 | [#222](https://github.com/anhlm-3565/product-b-lab5/issues/222) | ブラインド棚卸と照合の設計書作成 | E-12-S04 | BRSE | Not started | 2027-03-16 | 2027-03-18 | 2026-12-29 |  |
| T-164 | [#223](https://github.com/anhlm-3565/product-b-lab5/issues/223) | 在庫検索と隔離解除の設計書作成 | E-12-S05 | BRSE | Not started | 2027-03-22 | 2027-03-25 | 2026-12-29 |  |
| T-165 | [#225](https://github.com/anhlm-3565/product-b-lab5/issues/225) | 注文明細の手動作成とピッキングタスク集約の設計 | E-12-S06 | BRSE | Not started | 2027-04-20 | 2027-04-22 | 2026-12-29 |  |
| T-166 | [#226](https://github.com/anhlm-3565/product-b-lab5/issues/226) | 期限アラートと顧客別納品履歴の設計 | E-12-S06 | BRSE | Not started | 2027-03-25 | 2027-03-30 | 2026-12-29 |  |
| T-167 | [#227](https://github.com/anhlm-3565/product-b-lab5/issues/227) | 返品とクレームの設計書作成 | E-12-S07 | BRSE | Not started | 2027-04-22 | 2027-04-26 | 2026-12-29 |  |
| T-168 | [#229](https://github.com/anhlm-3565/product-b-lab5/issues/229) | ロット別温度タイムラインの設計 | E-12-S08 | BRSE | Not started | 2027-04-27 | 2027-04-29 | 2026-12-29 |  |
| T-169 | [#230](https://github.com/anhlm-3565/product-b-lab5/issues/230) | 日次HACCP記録の設計 | E-12-S08 | BRSE | Not started | 2027-04-29 | 2027-05-05 | 2026-12-29 |  |
| T-170 | [#231](https://github.com/anhlm-3565/product-b-lab5/issues/231) | 商品回収の設計書作成 | E-12-S09 | BRSE | Not started | 2027-03-30 | 2027-04-02 | 2026-12-29 |  |
| T-171 | [#233](https://github.com/anhlm-3565/product-b-lab5/issues/233) | 運用レポートと運転時間レポートの設計 | E-12-S10 | BRSE | Not started | 2027-02-22 | 2027-02-26 | 2026-12-29 |  |
| T-172 | [#234](https://github.com/anhlm-3565/product-b-lab5/issues/234) | 監査用出力とSHA-256付き保管の設計 | E-12-S10 | BRSE | Not started | 2027-04-02 | 2027-04-07 | 2026-12-29 |  |
| T-173 | [#236](https://github.com/anhlm-3565/product-b-lab5/issues/236) | ERPファイル3系統の連携フローとダッシュボードの設計 | E-12-S11 | BRSE | Not started | 2027-01-26 | 2027-02-03 | 2026-12-29 |  |
| T-174 | [#237](https://github.com/anhlm-3565/product-b-lab5/issues/237) | メール送信と宛先の設計 | E-12-S11 | BRSE | Not started | 2027-05-13 | 2027-05-17 | 2026-12-29 |  |
| T-175 | [#239](https://github.com/anhlm-3565/product-b-lab5/issues/239) | ログイン・共用端末ロック・ロール割当の設計 | E-12-S12 | BRSE | Not started | 2027-03-01 | 2027-03-05 | 2026-12-29 |  |
| T-176 | [#240](https://github.com/anhlm-3565/product-b-lab5/issues/240) | ホーム画面と承認待ちタスクの設計 | E-12-S12 | BRSE | Not started | 2027-05-05 | 2027-05-07 | 2026-12-29 |  |
| T-177 | [#241](https://github.com/anhlm-3565/product-b-lab5/issues/241) | ログ検索とデータ保持の設計書作成 | E-12-S13 | BRSE | Not started | 2027-04-09 | 2027-04-14 | 2026-12-29 |  |
| T-178 | [#243](https://github.com/anhlm-3565/product-b-lab5/issues/243) | 納品履歴移行と旧顧客コード変換の設計 | E-12-S14 | BRSE | Not started | 2027-01-15 | 2027-01-21 | 2026-12-29 |  |
| T-179 | [#244](https://github.com/anhlm-3565/product-b-lab5/issues/244) | 確認署名と2回のリハーサルの設計 | E-12-S14 | BRSE | Not started | 2027-04-14 | 2027-04-20 | 2026-12-29 |  |
| T-180 | [#245](https://github.com/anhlm-3565/product-b-lab5/issues/245) | 運用画面の設計書作成 | E-12-S15 | BRSE | Not started | 2027-05-17 | 2027-05-19 | 2026-12-29 |  |
| T-181 | [#246](https://github.com/anhlm-3565/product-b-lab5/issues/246) | ファイルと連携に関する質問3件の顧客への確認 | E-12-S16 | BRSE | Done | 2027-01-07 | 2027-01-08 | 2027-01-13 |  |

## 2. Status Definitions

| Status | Meaning |
| --- | --- |
| Not started | The Issue is registered; work has not begun |
| In progress | Work is under way |
| In review | Implementation is done and under review |
| Done | Merged / accepted, and the Issue is closed |
| On hold | Blocked (state the blocker in the comment) |

## 3. Conventions

- **T-IDs** are numbered sequentially, zero-padded to three digits (`T-001`, `T-002`, …), continuing from
  one past the highest existing ID. This is the only ID series this skill mints.
- **Task names and WBS IDs are inherited verbatim** from `schedule.md` §3 and the story details.
- **Duplicate prevention** works on the pair (task name + related WBS ID). A matching row is never created
  twice; reuse the existing row's Issue URL.
- If Issue creation failed, leave "GitHub Issue" blank and put `Issue not created` in the comment, to be
  filled in on a re-run.
- 開始日と終了日は計画値。GitHub Issueの題名と本文はベトナム語、本表のタスク名は日本語訳。

## 4. Revision History

| Date | Updated by | Content |
| --- | --- | --- |
| 2026-12-29 | pm-create-tasks skill | 新規作成。181タスク、作成範囲はPL承認済み |
