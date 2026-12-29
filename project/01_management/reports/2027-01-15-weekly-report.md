# Weekly Report (2027-01-11 – 2027-01-15)

> 演習用の模擬報告書。実在の顧客、案件、個人の情報は含まない。

## 1. Report Information

| Item | Content |
| --- | --- |
| Reporting period | 2027-01-11 – 2027-01-15 |
| Author | プロジェクトリーダー |
| Creation date | 2027-01-15 |

## 2. This Week's Summary

スプリント1は計画未達で終了しました。完了は計画の49%(67 SWP中33 SWP。SWPは作業の大きさを表す点数で、時間ではありません)です。
主な原因は当社側のデータベーステーブル構築の遅れで、お客様のご回答待ちによるマイルストーンの遅れは発生していません。
対策を行わない場合、M-01は3営業日、M-02からM-04は5営業日遅れます。担当変更により、M-02からM-04は計画日に戻せる見込みです。

## 3. Progress Status

| ID | Content | Status | Progress % | Comment |
| --- | --- | --- | --- | --- |
| M-01 | 共通API・ログイン・権限制御の完了 | Delayed |  | 見込み 2027-05-04(計画 2027-04-27、対策前) |
| M-02 | 運転時間規制の完了(判定・公開阻止・出発時確認) | Delayed |  | 見込み 2027-06-01(計画 2027-05-25、対策前) |
| M-03 | 入荷から出荷検査までの通し動作 | Delayed |  | 見込み 2027-07-06(計画 2027-06-29、対策前) |
| M-04 | コア機能のシステムテスト完了 | Delayed |  | 見込み 2027-08-20(計画 2027-08-13、対策前) |
| E-01-S01 | 4環境向けAWSアカウントとネットワークの構築 | Delayed | 50% | 1/2 タスク完了 |
| E-01-S04 | ターゲットデータベースの構築 | Delayed | 0% | 0/5 タスク完了 |
| E-01-S05 | 共通API層の実装 | Delayed | 20% | 1/5 タスク完了 |
| E-01-S06 | サーバー側のログインと権限制御の実装 | Delayed | 0% | 0/5 タスク完了 |
| E-01-S07 | React PWAの画面フレーム構築 | Delayed | 67% | 2/3 タスク完了 |
| E-01-S11 | 顧客側承認者とフォームの不明点3件の明確化 | Done | 100% | 1/1 タスク完了 |
| E-02-S08 | 賞味期限/消費期限と契約に関する質問4件の顧客への確認 | Done | 100% | 1/1 タスク完了 |
| E-04-S01 | ロットルールEVALUATE_LOTの実装 | Delayed | 60% | 3/5 タスク完了 |
| E-07-S01 | 規定の再照合と運転時間に関する質問5件の顧客への確認 | Delayed | 0% | 0/1 タスク完了 |
| E-08-S09 | 配送と出庫に関する質問3件の顧客への確認 | Delayed | 0% | 0/1 タスク完了 |
| E-09-S06 | 温度とトレーサビリティに関する質問4件の顧客への確認 | Delayed | 0% | 0/1 タスク完了 |
| E-12-S16 | ファイルと連携に関する質問3件の顧客への確認 | Done | 100% | 1/1 タスク完了 |

## 4. This Week's Results

- 4環境向けアカウント・権限・鍵保管先の構築([#14](https://github.com/anhlm-3565/product-b-lab5/issues/14)、2027-01-12完了)
- API呼び出し層と共通エラー挙動の実装([#44](https://github.com/anhlm-3565/product-b-lab5/issues/44)、2027-01-15完了)
- 顧客側承認者とフォームの不明点3件の明確化([#54](https://github.com/anhlm-3565/product-b-lab5/issues/54)、2027-01-15完了)
- 賞味期限/消費期限と契約に関する質問4件の顧客への確認([#71](https://github.com/anhlm-3565/product-b-lab5/issues/71)、2027-01-14完了)
- 温度逸脱ロットと隔離ロットの除外([#86](https://github.com/anhlm-3565/product-b-lab5/issues/86)、2027-01-15完了)
- 顧客別履歴による日付逆転防止チェック([#88](https://github.com/anhlm-3565/product-b-lab5/issues/88)、2027-01-12完了)
- ファイルと連携に関する質問3件の顧客への確認([#246](https://github.com/anhlm-3565/product-b-lab5/issues/246)、2027-01-13完了)

## 5. Next Week's Plan

- 業務テーブルと外部キーのmigration作成([#24](https://github.com/anhlm-3565/product-b-lab5/issues/24)、2027-01-18完了見込み)
- OIDCログインとRedisセッションの連携([#36](https://github.com/anhlm-3565/product-b-lab5/issues/36)、2027-01-18完了見込み)
- 契約に基づく1/3・1/2ルール(納品期限)の算出([#87](https://github.com/anhlm-3565/product-b-lab5/issues/87)、2027-01-18完了見込み)
- Terraformによる2アベイラビリティゾーン構成ネットワークの構築([#15](https://github.com/anhlm-3565/product-b-lab5/issues/15)、2027-01-19完了見込み)
- 引当単位のピッキングスキャン([#110](https://github.com/anhlm-3565/product-b-lab5/issues/110)、2027-01-20完了見込み)
- 配送と出庫に関する質問3件の顧客への確認([#177](https://github.com/anhlm-3565/product-b-lab5/issues/177)、2027-01-20完了見込み)
- 温度とトレーサビリティに関する質問4件の顧客への確認([#190](https://github.com/anhlm-3565/product-b-lab5/issues/190)、2027-01-20完了見込み)
- 待機上限と再試行付きの地図サービス呼び出し([#116](https://github.com/anhlm-3565/product-b-lab5/issues/116)、2027-01-21完了見込み)
- 当日の配送先一覧と出発ボタン([#164](https://github.com/anhlm-3565/product-b-lab5/issues/164)、2027-01-21完了見込み)
- 納品履歴移行と旧顧客コード変換の設計([#243](https://github.com/anhlm-3565/product-b-lab5/issues/243)、2027-01-21完了見込み)
- 30本のAPI一覧に基づく権限チェックの実装([#38](https://github.com/anhlm-3565/product-b-lab5/issues/38)、2027-01-22完了見込み)
- ロットルールの24ケースのCI組み込み([#89](https://github.com/anhlm-3565/product-b-lab5/issues/89)、2027-01-22完了見込み)
- 注文明細と引当根拠の参照APIの実装([#93](https://github.com/anhlm-3565/product-b-lab5/issues/93)、2027-01-22完了見込み)
- 規定の再照合と運転時間に関する質問5件の顧客への確認([#124](https://github.com/anhlm-3565/product-b-lab5/issues/124)、2027-01-22完了見込み)
- Aurora PostgreSQL・Redis・S3の構築([#17](https://github.com/anhlm-3565/product-b-lab5/issues/17)、2027-01-25完了見込み)
- 旧顧客コードから現行コードへの変換関数の実装([#69](https://github.com/anhlm-3565/product-b-lab5/issues/69)、2027-01-25完了見込み)
- 伝票の起票と3ステップの画面枠([#79](https://github.com/anhlm-3565/product-b-lab5/issues/79)、2027-01-25完了見込み)
- SKU・顧客・仕入先管理の設計([#216](https://github.com/anhlm-3565/product-b-lab5/issues/216)、2027-01-26完了見込み)
- 走行時間の24時間保存と手入力([#117](https://github.com/anhlm-3565/product-b-lab5/issues/117)、2027-01-27完了見込み)
- 運行イベントの記録:到着・休憩・帰庫([#165](https://github.com/anhlm-3565/product-b-lab5/issues/165)、2027-01-27完了見込み)

2027-01-18の計画会議でスプリント2の作業量を見直すため、上記は変更になる場合があります。

## 6. Issues & Risks

| ID | Content | Status | Plan |
| --- | --- | --- | --- |
| P-001 | データベーステーブルの構築が4営業日遅れ | In progress | 1月18日に完了。後続作業の担当を変更し、M-02からM-04を計画日に戻す |
| P-002 | ログイン連携が2営業日遅れ | In progress | 1月18日にレビュー完了。M-01の遅れは残る |
| P-003 | 3件の質問グループが未回答。お客様の確認期間を日程に十分見込めていなかった | In progress | 運転時間は打合せで確認。配送・出庫と温度・トレーサビリティは、改めてご回答をお願いいたします |
| P-004 | スプリント2の作業量が過大 | Open | 1月18日の計画会議で優先順位を決め、1月29日に日程を再計算 |
| R-001 | 運転時間の回答が仮定と異なる場合、計算式の修正が必要 | Monitoring | 回答期限までに確認。期限後は仮定で進め、変更に備える |

## 7. Decisions & Items for Confirmation

お客様へのお願いは次の3点です。

1. 運転時間に関する5件の質問について、30分の打合せの設定(1月18日の週)と、1月22日までのご回答
2. 配送と出庫、温度とトレーサビリティに関する質問への、1月20日までのご回答
3. 運転時間の窓口となるご担当者1名の指名

## 8. Other Shared Information

- 1月11日は日本の祝日のため、お客様の回答期間の営業日に数えていません。
- 2月4日から2月10日はベトナムの旧正月休暇(予定)です。
