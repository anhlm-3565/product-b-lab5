# Risk List

> Risks are uncertainties that **have not happened yet but could**. Once one materializes it is registered
> as an issue in `problem-list.md` and the two are cross-linked — the risk row is never deleted.

## 1. Risks

| R-ID | Category | Risk content | Probability | Impact | Risk level | Response strategy | Countermeasure | Owner | Status | Related issue ID | Discovered on | Update date |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R-001 | Customer relations | 運転時間に関する5件の質問(出庫前後の時間、時間外の計算、荷下ろし中の休憩扱いなど)の回答が、設計時の仮定と異なる可能性がある。その場合、計算式の修正が発生しM-02が遅れる | medium | high | High | mitigate | 30分の打合せでルート例を使って確認する。期限までに回答がなければ仮定のまま進め、規定値は版管理テーブルで変更できるようにする | BrSE | Monitoring |  | 2026-12-29 | 2027-01-15 |
| R-002 | Team & staffing | 最長の作業経路が3月から6月初めまで1名のバックエンド担当(BE-C)に集中する。欠勤や遅れがM-03とM-04に直結する | medium | high | High | mitigate | スプリント10と11に空きのある担当(BE-B)が配送部分の設計を先に読み、一部を引き取る。2027-02-01に判断する | PL | Monitoring |  | 2026-12-29 | 2026-12-29 |
| R-003 | Budget & contract | SWPあたりの時間単価に実測値がない。実績が見積より大きい場合、全体の期間と費用が不足する | high | high | High | mitigate | タスクごとの実績時間を記録し、スプリント2終了後に単価を再計算する | PL | Monitoring |  | 2026-12-29 | 2026-12-29 |
| R-004 | Customer relations | 顧客が年初からのドライバー勤務時間表を提出できない可能性がある。その場合、月と年の累計が不足し、上限超過を見逃す | medium | high | High | avoid | 早期に表の有無を確認する。なければ年初からの本番稼働、または手入力と警告表示を選んでもらう | BrSE | Monitoring |  | 2026-12-29 | 2026-12-29 |
| R-005 | Budget & contract | 41画面の詳細設計が未作成のため、その実装工数が見積に含まれていない。後で追加費用が発生する | high | medium | High | accept | 設計(E-12)の完了後に見積を追加する。それまで総額の削減として説明しない | PL | Monitoring |  | 2026-12-29 | 2026-12-29 |

## 2. Judgement Criteria

> **Fixed definitions — never rewrite this section.**

**Categories (6)**: `Technical` / `Schedule` / `Budget & contract` / `Quality` / `Team & staffing` / `Customer relations`

**Risk level matrix** (probability × impact):

| | Impact: high | Impact: medium | Impact: low |
| --- | --- | --- | --- |
| **Probability: high** | High | High | Medium |
| **Probability: medium** | High | Medium | Low |
| **Probability: low** | Medium | Low | Low |

**Response strategies**: `avoid` (remove the cause) / `mitigate` (reduce probability or impact) / `transfer` (move it to another party) / `accept` (monitor and prepare a contingency).

## 3. Status Definitions

> **Fixed definitions — never rewrite this section.**

| Status | Meaning |
| --- | --- |
| Monitoring | Registered and being watched (the initial status) |
| Occurred (became an issue) | It materialized; a `P-xxx` was registered and cross-linked |
| Resolved | The countermeasure removed it |
| No action needed | Circumstances changed, or the impact turned out to be negligible |

## 4. Revision History

| Date | Updated by | Content |
| --- | --- | --- |
| 2026-12-29 | pm-track-risks-issues skill | 新規作成。5件のリスクと評価はPL承認済み |
