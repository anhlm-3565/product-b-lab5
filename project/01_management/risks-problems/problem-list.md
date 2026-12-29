# Issue List

> Issues are problems, failures and blockers that **have already occurred**. Defects found in testing are
> registered here too (`pm-plan-test` §6 points at this file).
>
> 2027-01-15 時点の**演習用の模擬データ**。

## 1. Issues

| P-ID | Category | Issue content | Priority | Response plan | Owner | Deadline | Status | Originating risk ID | Discovered on | Update date |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P-001 | Schedule | データベーステーブルの構築([#24](https://github.com/anhlm-3565/product-b-lab5/issues/24))が4営業日遅れた。M-01が3営業日、M-02、M-03、M-04が各5営業日遅れる見込み | High | 外部キーを個別にレビューしてから統合する。[#32](https://github.com/anhlm-3565/product-b-lab5/issues/32)をスプリント5で空きのあるBE-Cへ移し、3つのマイルストーンを計画日に戻す | PL | 2027-01-18 | In progress |  | 2027-01-12 | 2027-01-15 |
| P-002 | Schedule | ログイン連携([#36](https://github.com/anhlm-3565/product-b-lab5/issues/36))がレビュー指摘の修正で2営業日遅れた。この遅れだけでもM-01が3営業日、M-02からM-04が1営業日遅れる | Medium | 1月18日にレビューを完了する。M-01の遅れは担当変更では回復できない | BE-B | 2027-01-18 | In progress |  | 2027-01-14 | 2027-01-15 |
| P-003 | Customer relations | 3件の質問グループ([#124](https://github.com/anhlm-3565/product-b-lab5/issues/124)、[#177](https://github.com/anhlm-3565/product-b-lab5/issues/177)、[#190](https://github.com/anhlm-3565/product-b-lab5/issues/190))が未回答。日程に顧客の確認期間を十分に見込んでいなかった | High | 運転時間は打合せで確認する(回答期限 2027-01-22)。配送と温度は再依頼する(回答期限 2027-01-20)。期限後は送付済みの仮定で進める | BrSE | 2027-01-22 | In progress |  | 2027-01-15 | 2027-01-15 |
| P-004 | Schedule | スプリント2の作業量が121 SWPで、スプリント1の実績33 SWPを大きく上回る | High | 2027-01-18の計画会議で最長経路の作業を優先し、他を後のスプリントへ移す。2027-01-29にマイルストーンを再計算する | PL | 2027-01-18 | Open |  | 2027-01-15 | 2027-01-15 |

## 2. Priority Guidelines

> **Fixed definitions — never rewrite this section.**

**Categories (6)**: the same 6 as `risk-list.md` §2.

| Priority | Guideline |
| --- | --- |
| High | Blocks the business or the project; no workaround; affects a milestone |
| Medium | There is a workaround, but it must be resolved within the phase |
| Low | Limited impact; may be handled when there is room |

## 3. Status Definitions

> **Fixed definitions — never rewrite this section.**

| Status | Meaning |
| --- | --- |
| Open | Registered; handling not started (the initial status) |
| In progress | Being handled |
| On hold | Deliberately deferred (state the reason in the response plan) |
| Resolved | Handling complete and confirmed |

## 4. Revision History

| Date | Updated by | Content |
| --- | --- | --- |
| 2027-01-15 | pm-track-risks-issues skill | 新規作成(模擬データ)。4件はPL承認済み |
