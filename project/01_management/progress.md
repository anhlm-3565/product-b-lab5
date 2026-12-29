# Progress

> Actual progress against the plan. **The planned dates live in `schedule.md`** and are never duplicated
> here — "variance against plan" records the conclusion only (`On track` / `N days behind` / `N days
> ahead`). Every ID must match `schedule.md`.
> A progress percentage with no backing from actuals stays **blank**; never fill one in by guesswork.
>
> 2027-01-15 時点の**演習用の模擬データ**。日数は営業日。
> 未完了の項目の差は、対策前の見込みと計画との差とする(計画日を過ぎた日数だけでは今後の遅れが見えないため)。

## 1. Overall Progress Summary

| Item | Content |
| --- | --- |
| Overall status | Delayed |
| Variance against plan | M-02、M-03、M-04 が 5 days behind、M-01 が 3 days behind(見込み) |
| Comment | スプリント1は67 SWP中33 SWP(49%)のみ完了。主因は当社側のテーブル構築の遅れ(P-001)。担当変更によりM-02〜M-04は計画日に戻せる。M-01は戻せない。スプリント2は作業量が過大(P-004) |
| Update date | 2027-01-15 |

## 2. Milestone Progress

| M-ID | Milestone | Status | Actual date | Variance against plan | Update date |
| --- | --- | --- | --- | --- | --- |
| M-01 | 共通API・ログイン・権限制御の完了 | Delayed |  | 3 days behind | 2027-01-15 |
| M-02 | 運転時間規制の完了(判定・公開阻止・出発時確認) | Delayed |  | 5 days behind | 2027-01-15 |
| M-03 | 入荷から出荷検査までの通し動作 | Delayed |  | 5 days behind | 2027-01-15 |
| M-04 | コア機能のシステムテスト完了 | Delayed |  | 5 days behind | 2027-01-15 |

## 3. WBS Progress

| WBS ID | Name | Status | Progress % | Actual date | Variance against plan | Blockers & related issue IDs | Comment | Update date |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E-01-S01 | 4環境向けAWSアカウントとネットワークの構築 | Delayed | 50% |  | 1 days behind |  | 1/2 タスク完了 | 2027-01-15 |
| E-01-S02 | アプリ実行・データ保存サービスの構築 | Delayed |  |  | 1 days behind |  | 未着手 | 2027-01-15 |
| E-01-S03 | ルールテストゲート付きCI/CDの構築 | Delayed |  |  | 1 days behind |  | 未着手 | 2027-01-15 |
| E-01-S04 | ターゲットデータベースの構築 | Delayed | 0% |  | 4 days behind | P-001 | 0/5 タスク完了 | 2027-01-15 |
| E-01-S05 | 共通API層の実装 | Delayed | 20% |  | 4 days behind |  | 1/5 タスク完了 | 2027-01-15 |
| E-01-S06 | サーバー側のログインと権限制御の実装 | Delayed | 0% |  | 3 days behind | P-002 | 0/5 タスク完了 | 2027-01-15 |
| E-01-S07 | React PWAの画面フレーム構築 | Delayed | 67% |  | 3 days behind |  | 2/3 タスク完了 | 2027-01-15 |
| E-01-S08 | 証憑ファイルのアップロード・ダウンロードAPIの実装 | Delayed |  |  | 3 days behind |  | 未着手 | 2027-01-15 |
| E-01-S09 | ログ・trace・運用アラートの構築 | Delayed |  |  | 1 days behind |  | 未着手 | 2027-01-15 |
| E-01-S10 | 日次バックグラウンド処理EV8の実装 | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-01-S11 | 顧客側承認者とフォームの不明点3件の明確化 | Done | 100% | 2027-01-15 | On track |  | 1/1 タスク完了 | 2027-01-15 |
| E-02-S01 | 契約参照APIの実装(MST-1、MST-2) | Delayed |  |  | 3 days behind |  | 未着手 | 2027-01-15 |
| E-02-S02 | 契約バージョン作成APIの実装(MST-3) | Delayed |  |  | 3 days behind |  | 未着手 | 2027-01-15 |
| E-02-S03 | 承認処理APPROVE_VERSIONの実装(MST-4) | Delayed |  |  | 3 days behind |  | 未着手 | 2027-01-15 |
| E-02-S04 | 顧客・SKU契約画面の実装 | Delayed |  |  | 3 days behind |  | 未着手 | 2027-01-15 |
| E-02-S05 | 承認者付きスクリプトによる初期マスタデータ投入 | Delayed |  |  | 2 days behind |  | 未着手 | 2027-01-15 |
| E-02-S06 | 旧顧客コードから現行コードへの変換関数の実装 | Delayed |  |  | 2 days behind |  | 未着手 | 2027-01-15 |
| E-02-S07 | 承認待ち申請一覧APIの仕様定義と実装 | Delayed |  |  | 2 days behind |  | 未着手 | 2027-01-15 |
| E-02-S08 | 賞味期限/消費期限と契約に関する質問4件の顧客への確認 | Done | 100% | 2027-01-14 | 3 days behind |  | 1/1 タスク完了 | 2027-01-15 |
| E-03-S01 | 入荷伝票の起票・参照とSKUルール取得APIの実装 | Delayed |  |  | 3 days behind |  | 未着手 | 2027-01-15 |
| E-03-S02 | 入荷明細記録処理RECEIVE_LINEの実装(RCV-3) | Delayed |  |  | 3 days behind |  | 未着手 | 2027-01-15 |
| E-03-S03 | タブレット入荷検品画面の実装 | Delayed |  |  | 3 days behind |  | 未着手 | 2027-01-15 |
| E-03-S04 | 入荷伝票完了確認APIの仕様定義と実装 | Delayed |  |  | 3 days behind |  | 未着手 | 2027-01-15 |
| E-04-S01 | ロットルールEVALUATE_LOTの実装 | Delayed | 60% |  | 2 days behind |  | 3/5 タスク完了 | 2027-01-15 |
| E-04-S02 | 引当処理ALLOCATE_ORDERの実装(ALC-1) | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-04-S03 | 注文明細と引当根拠の参照APIの実装 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-04-S04 | 引当画面の実装 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-04-S05 | 引当解除と注文明細取消への対応 | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-04-S06 | 実Postgres上での引当同時実行テスト | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-04-S07 | 日付逆転防止の基準となる過去3年分の納品履歴の投入 | Delayed |  |  | 3 days behind |  | 未着手 | 2027-01-15 |
| E-05-S01 | ピッキング時照合APIの実装(OUT-1) | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-05-S02 | 出荷検査処理OUTBOUND_CHECKの実装(OUT-2) | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-05-S03 | タブレットのピッキング・出荷検査画面の実装 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-06-S01 | ルート一覧・未割当注文明細APIの実装(RTE-1) | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-06-S02 | 下書きルート作成APIの実装(RTE-2) | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-06-S03 | ルート修正・取消APIの実装(RTE-3) | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-06-S04 | 地図サービス連携と走行時間の24時間保存 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-06-S05 | ルート公開処理PUBLISH_ROUTEの実装(RTE-5) | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-06-S06 | ルート作成画面の実装 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-07-S01 | 規定の再照合と運転時間に関する質問5件の顧客への確認 | Delayed | 0% |  | 11 days behind | P-003 | 0/1 タスク完了 | 2027-01-15 |
| E-07-S02 | 運転時間規定の初版の投入 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-07-S03 | 運転時間ルールエンジンDriverRuleEngineの実装 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-07-S04 | 運転時間チェックAPIの実装(RTE-4) | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-07-S05 | 違反ルートの公開阻止と計画時間の記録 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-07-S06 | 車両出発時の実休息時間の確認 | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-07-S07 | ドライバーのイベントに基づく実勤務日の算出 | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-07-S08 | ルート作成画面への運転時間の表示 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-07-S09 | 累計算出用の過去のドライバー勤務時間の投入 | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-07-S10 | 予期し得ない事象の記録の設計書作成 | Not started |  |  | On track |  |  | 2027-01-15 |
| E-07-S11 | 運転時間規定バージョン画面の設計書作成 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-07-S12 | 同時公開と運転時間のエンドツーエンドフローのテスト | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-08-S01 | ドライバーの当日ルートAPIの実装(DLV-1) | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-08-S02 | 出発処理DEPART_ROUTEの実装(DLV-2) | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-08-S03 | 運行記録・返品入力APIの実装(DLV-3) | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-08-S04 | POD記録処理RECORD_PODの実装(DLV-5) | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-08-S05 | 携帯端末の配送画面の実装 | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-08-S06 | オフライン時のPODキューの実装 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-08-S07 | オフライン後に不一致となったPODの処理 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-08-S08 | 実機の携帯端末でのオフラインテスト | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-08-S09 | 配送と出庫に関する質問3件の顧客への確認 | Delayed | 0% |  | 5 days behind | P-003 | 0/1 タスク完了 | 2027-01-15 |
| E-09-S01 | 温度ファイル受付・状態参照APIの実装(TMP-1、TMP-2) | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-09-S02 | 温度取込worker IMPORT_READINGSの実装 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-09-S03 | 逸脱記録のキュー・詳細APIの実装(DEV-1、DEV-2) | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-09-S04 | 逸脱記録のステップ遷移処理の実装(DEV-3) | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-09-S05 | アラート・逸脱記録画面の実装 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-09-S06 | 温度とトレーサビリティに関する質問4件の顧客への確認 | Delayed | 0% |  | 3 days behind | P-003 | 0/1 タスク完了 | 2027-01-15 |
| E-10-S01 | 検索処理TRACE_SEARCHの実装(TRC-1) | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-10-S02 | 3カラムのトレーサビリティ画面の実装 | Delayed |  |  | 2 days behind |  | 未着手 | 2027-01-15 |
| E-11-S01 | コア機能の受入シナリオの自動実行 | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-11-S02 | 30本のAPIと9ロールの権限マトリクス検証 | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-11-S03 | 同時80ユーザーの負荷テスト | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-11-S04 | セキュリティレビューと高レベル脆弱性の修正 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-11-S05 | データとシステムの復旧訓練 | Delayed |  |  | 1 days behind |  | 未着手 | 2027-01-15 |
| E-11-S06 | アクセシビリティ・タイムゾーン・日本語表記の確認 | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-12-S01 | マスタデータと温度しきい値の管理の設計書作成 | Not started |  |  | On track |  |  | 2027-01-15 |
| E-12-S02 | 入荷予約と隔離指示の設計書作成 | Not started |  |  | On track |  |  | 2027-01-15 |
| E-12-S03 | ロケーション・格納・在庫移動の設計書作成 | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-12-S04 | ブラインド棚卸と照合の設計書作成 | Not started |  |  | On track |  |  | 2027-01-15 |
| E-12-S05 | 在庫検索と隔離解除の設計書作成 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-12-S06 | 注文・ピッキングタスク・期限アラートの設計書作成 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-12-S07 | 返品とクレームの設計書作成 | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-12-S08 | ロット別温度とHACCP記録の設計書作成 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-12-S09 | 商品回収の設計書作成 | Delayed |  |  | 3 days behind |  | 未着手 | 2027-01-15 |
| E-12-S10 | レポートと証憑出力の設計書作成 | Delayed |  |  | 3 days behind |  | 未着手 | 2027-01-15 |
| E-12-S11 | ERPファイル連携・メール・監視画面の設計書作成 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-12-S12 | ログイン・権限制御・ホーム画面の設計書作成 | Delayed |  |  | 5 days behind |  | 未着手 | 2027-01-15 |
| E-12-S13 | ログ検索とデータ保持の設計書作成 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-12-S14 | 旧データ移行の設計書作成 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-12-S15 | 運用画面の設計書作成 | Delayed |  |  | 4 days behind |  | 未着手 | 2027-01-15 |
| E-12-S16 | ファイルと連携に関する質問3件の顧客への確認 | Done | 100% | 2027-01-13 | 3 days behind |  | 1/1 タスク完了 | 2027-01-15 |

## 4. Revision History

| Date | Updated by | Content |
| --- | --- | --- |
| 2027-01-15 | pm-report-project skill | 新規作成(模擬データ)。内容はPL承認済み |
