// Sinh hồ sơ PM tiếng Nhật trong project/01_management theo khung của nhóm skill pm-*. PL đã chốt mốc, nguồn lực, rủi ro, tiến độ.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { plan, SIM, days } from './plan.mjs'
const T = path.dirname(fileURLToPath(import.meta.url)), O = path.dirname(T) + '/project/01_management'
const L = JSON.parse(fs.readFileSync(`${T}/links.json`, 'utf8')), JA = JSON.parse(fs.readFileSync(`${T}/ja.json`, 'utf8'))
const { epics, items, by, lf } = plan(), F = plan(true), P0 = '2026-12-29', NOW = '2027-01-15'
const S = (a, f) => a.reduce((s, x) => s + f(x), 0), ja = (k) => { if (!JA[k]) throw Error('chưa dịch ' + k); return JA[k] }
const wbs = (k) => { const x = by[k]; if (x.type === 'epic') return 'E-' + k.slice(1); const [e, n] = (x.type === 'sub' ? x.parent : k).split('.'); return `E-${e.padStart(2, '0')}-S${n.padStart(2, '0')}` }
const url = (k) => `[#${by[k].no}](${L.repo}/issues/${by[k].no})`, wd = (a, b) => days.indexOf(b) - days.indexOf(a)
const tb = (h, rows) => `| ${h.join(' | ')} |\n|${h.map(() => ' --- ').join('|')}|\n` + rows.map((r) => { if (r.length !== h.length) throw Error('lệch cột ' + r); return `| ${r.join(' | ')} |` }).join('\n')
const w = (f, t) => { if (/undefined|NaN/.test(t)) throw Error('hỏng ' + f); fs.mkdirSync(path.dirname(`${O}/${f}`), { recursive: true }); fs.writeFileSync(`${O}/${f}`, t.trim() + '\n') }
const leaves = (k) => (by[k].leaf ? [k] : by[k].kids), lo = (P, k) => leaves(k).map((q) => P.by[q].from).sort()[0], hi = (P, k) => leaves(k).map((q) => P.by[q].to).sort().at(-1)
const st = (k) => SIM.status[k] || 'Todo'
const stories = items.filter((x) => x.type === 'issue')
const MS = [
  ['M-01', '共通API・ログイン・権限制御の完了', stories.filter((x) => ['1.5', '1.6'].includes(x.key)), '共通エラー形式、二重送信防止、監査ログ、OIDCログイン、ロール別権限がすべて結合環境で動作する', 'フェーズ1'],
  ['M-02', '運転時間規制の完了(判定・公開阻止・出発時確認)', stories.filter((x) => ['7.4', '7.5', '7.6', '7.7', '7.8', '7.12'].includes(x.key)), '運転時間の判定APIが動作し、違反ルートを公開できず、出発時に実休息時間を再確認できる。規則21ケースのCI組み込み(E-07-S03)は2027-05-28完了予定で、本マイルストーンには含めない', 'フェーズ2'],
  ['M-03', '入荷から出荷検査までの通し動作', stories.filter((x) => ['E03', 'E04', 'E05'].includes(x.epic)), '入荷、引当、ピッキング、出荷検査が一連で動作する', 'フェーズ2'],
  ['M-04', 'コア機能のシステムテスト完了', stories.filter((x) => x.epic === 'E11'), '受入シナリオ、負荷、セキュリティ、復旧の各テストが完了する', 'フェーズ4'],
].map(([id, n, s, c, ph]) => ({ id, n, s, c, ph, a: s.map((x) => hi({ by }, x.key)).sort().at(-1), b: s.map((x) => hi(F, x.key)).sort().at(-1) }))
const msOf = (x) => MS.find((m) => m.s.includes(x))?.id || ''
const ep = (l) => lf.filter((x) => l.includes(x.epic)), R = (l) => [l.map((x) => x.from).sort()[0], l.map((x) => x.to).sort().at(-1)]
const PH = [
  ['フェーズ1 基盤とマスタ', ['E01', 'E02'], '共通API、画面フレーム、契約承認', 'M-01'],
  ['フェーズ2 コア業務(入荷・引当・出荷検査・ルート・運転時間)', ['E03', 'E04', 'E05', 'E06', 'E07'], '入荷、引当、ピッキング、ルート作成、運転時間判定', 'M-02, M-03'],
  ['フェーズ3 配送・温度・トレーサビリティ', ['E08', 'E09', 'E10'], 'POD、温度逸脱記録、トレーサビリティ検索', ''],
  ['フェーズ4 システムテスト', ['E11'], 'テスト結果報告書', 'M-04'],
  ['未設計機能の設計', ['E12'], '画面設計書、テーブル設計書', ''],
]
const FN = { E01: 'F-059', E02: 'F-001–F-005', E03: 'F-007–F-010', E04: 'F-017–F-022, F-024', E05: 'F-026, F-027', E06: 'F-033, F-036', E07: 'F-034, F-035, F-038', E08: 'F-028–F-032, F-037', E09: 'F-039–F-042', E10: 'F-045–F-048' }
const dep = (x) => [...new Set([x.key, ...x.kids].flatMap((k) => by[k].deps).map(wbs))].filter((k) => k !== wbs(x.key)).join(', ')
const rows = epics.flatMap((e) => { const r = R(ep([e.key])); return [[wbs(e.key), 'Epic', `**${ja(e.key)}**`, FN[e.key] || '', r[0], r[1], '', ''], ...stories.filter((x) => x.epic === e.key).map((x) => [wbs(x.key), 'Story', ja(x.key), '', lo({ by }, x.key), hi({ by }, x.key), msOf(x), dep(x)])] })
w('schedule.md', `
# Schedule

> The plan baseline. Actual progress against it is recorded in \`progress.md\` (owned by \`pm-report-project\`).
> 前提条件と制約は [PREMISE.md](../../PREMISE.md) に記載する(ベトナム語)。
> **The WBS goes down to the Story level only.** Tasks live in \`task-list.md\` (owned by \`pm-create-tasks\`).

## 1. Master Schedule (by phase)

${tb(['Phase', 'Performed by', 'Start date (planned)', 'End date (planned)', 'Main deliverables', 'Related milestone ID'], [['要件定義・基本設計(LAB-1〜LAB-4で完了)', 'Sun*', '完了済み', '2026-12-29', 'LAB-4 設計書 0.1.0', ''], ...PH.map(([n, l, d, m]) => [n, 'Sun*', ...R(ep(l)), d, m]), ['受入テスト(UAT)・データ移行・本番切替', '共同', 'TBD', 'TBD', '本計画の対象外。未設計機能の設計完了後に計画する', '']])}

## 2. Milestones

${tb(['M-ID', 'Milestone', 'Planned date', 'Completion condition', 'Related phase'], MS.map((m) => [m.id, m.n, m.a, m.c, m.ph]))}

## 3. WBS (Epic / Story)

> **Epic = function group, Story = function.** Never split an Epic by phase, and never add Task rows.
> Story IDs inherit their parent Epic (\`E-01\` → \`E-01-S01\`).

${tb(['WBS ID', 'Type', 'Name', 'Related F-ID', 'Start date (planned)', 'End date (planned)', 'Related milestone ID', 'Dependencies'], rows)}

**Cross-cutting notes**: 体制は8名(バックエンド3、フロントエンド2、インフラ1、QA1、BrSE1)、実働1日6時間、2週間スプリント。工数の合計は${S(lf, (x) => x.hours).toLocaleString('en-US')}時間。システムテスト(E-11)と設計(E-12)は工程だが、課題で一覧管理するためエピックとして扱う。F-IDはエピック単位で記載する。E-12は詳細設計がない残り31機能を対象とし、画面はGitHub IssueのSCR番号で対応付ける。

## 4. Revision History

${tb(['Date', 'Updated by', 'Content'], [[P0, 'pm-plan-schedule skill', '新規作成。マイルストーンと体制はPL承認済み']])}
`)
const SV = { Done: 'Done', 'In Review': 'In review', 'In Progress': 'In progress', Blocked: 'On hold', Todo: 'Not started' }
const cm = { '1.4a': '57テーブル中45テーブル完了。外部キーを修正中(P-001)', '1.6a': 'レビュー中(P-002)', '4.1c': 'レビュー中', 7.1: '顧客の回答待ち(P-003)', 8.9: '顧客の回答待ち(P-003)', 9.6: '顧客の回答待ち(P-003)' }
const task = lf.map((x, i) => [`T-${String(i + 1).padStart(3, '0')}`, url(x.key), ja(x.key), wbs(x.key), x.role, SV[st(x.key)], x.from, x.to, SIM.status[x.key] ? SIM.doneOn[x.key] || NOW : P0, cm[x.key] || ''])
w('task-list.md', `
# Task List

> The aggregated view of the work. The details of each task live in its GitHub Issue; this file is the
> index plus the state. Tasks are always children of a Story in \`schedule.md\` §3 — never orphans.
>
> 状態は ${NOW} 時点の**演習用の模擬データ**。担当者は役割の略号で表す。

## 1. Tasks

${tb(['T-ID', 'GitHub Issue', 'Task name', 'Related WBS ID', 'Assignee', 'Status', 'Start date', 'End date', 'Update date', 'Comment'], task)}

## 2. Status Definitions

${tb(['Status', 'Meaning'], [['Not started', 'The Issue is registered; work has not begun'], ['In progress', 'Work is under way'], ['In review', 'Implementation is done and under review'], ['Done', 'Merged / accepted, and the Issue is closed'], ['On hold', 'Blocked (state the blocker in the comment)']])}

## 3. Conventions

- **T-IDs** are numbered sequentially, zero-padded to three digits (\`T-001\`, \`T-002\`, …), continuing from
  one past the highest existing ID. This is the only ID series this skill mints.
- **Task names and WBS IDs are inherited verbatim** from \`schedule.md\` §3 and the story details.
- **Duplicate prevention** works on the pair (task name + related WBS ID). A matching row is never created
  twice; reuse the existing row's Issue URL.
- If Issue creation failed, leave "GitHub Issue" blank and put \`Issue not created\` in the comment, to be
  filled in on a re-run.
- 開始日と終了日は計画値。GitHub Issueの題名と本文はベトナム語、本表のタスク名は日本語訳。

## 4. Revision History

${tb(['Date', 'Updated by', 'Content'], [[P0, 'pm-create-tasks skill', `新規作成。${lf.length}タスク、作成範囲はPL承認済み`]])}
`)
const risk = [
  ['R-001', 'Customer relations', '運転時間に関する5件の質問(出庫前後の時間、時間外の計算、荷下ろし中の休憩扱いなど)の回答が、設計時の仮定と異なる可能性がある。その場合、計算式の修正が発生しM-02が遅れる', 'medium', 'high', 'High', 'mitigate', '30分の打合せでルート例を使って確認する。期限までに回答がなければ仮定のまま進め、規定値は版管理テーブルで変更できるようにする', 'BrSE'],
  ['R-002', 'Team & staffing', '最長の作業経路が3月から6月初めまで1名のバックエンド担当(BE-C)に集中する。欠勤や遅れがM-03とM-04に直結する', 'medium', 'high', 'High', 'mitigate', 'スプリント10と11に空きのある担当(BE-B)が配送部分の設計を先に読み、一部を引き取る。2027-02-01に判断する', 'PL'],
  ['R-003', 'Budget & contract', 'SWPあたりの時間単価に実測値がない。実績が見積より大きい場合、全体の期間と費用が不足する', 'high', 'high', 'High', 'mitigate', 'タスクごとの実績時間を記録し、スプリント2終了後に単価を再計算する', 'PL'],
  ['R-004', 'Customer relations', '顧客が年初からのドライバー勤務時間表を提出できない可能性がある。その場合、月と年の累計が不足し、上限超過を見逃す', 'medium', 'high', 'High', 'avoid', '早期に表の有無を確認する。なければ年初からの本番稼働、または手入力と警告表示を選んでもらう', 'BrSE'],
  ['R-005', 'Budget & contract', '41画面の詳細設計が未作成のため、その実装工数が見積に含まれていない。後で追加費用が発生する', 'high', 'medium', 'High', 'accept', '設計(E-12)の完了後に見積を追加する。それまで総額の削減として説明しない', 'PL'],
]
const LV = { 'high high': 'High', 'high medium': 'High', 'medium high': 'High', 'medium medium': 'Medium' }
risk.forEach((r) => { if (LV[r[3] + ' ' + r[4]] !== r[5]) throw Error('sai mức ' + r[0]) })
w('risks-problems/risk-list.md', `
# Risk List

> Risks are uncertainties that **have not happened yet but could**. Once one materializes it is registered
> as an issue in \`problem-list.md\` and the two are cross-linked — the risk row is never deleted.

## 1. Risks

${tb(['R-ID', 'Category', 'Risk content', 'Probability', 'Impact', 'Risk level', 'Response strategy', 'Countermeasure', 'Owner', 'Status', 'Related issue ID', 'Discovered on', 'Update date'], risk.map((r) => [...r, 'Monitoring', '', P0, r[0] === 'R-001' ? NOW : P0]))}

## 2. Judgement Criteria

> **Fixed definitions — never rewrite this section.**

**Categories (6)**: \`Technical\` / \`Schedule\` / \`Budget & contract\` / \`Quality\` / \`Team & staffing\` / \`Customer relations\`

**Risk level matrix** (probability × impact):

| | Impact: high | Impact: medium | Impact: low |
| --- | --- | --- | --- |
| **Probability: high** | High | High | Medium |
| **Probability: medium** | High | Medium | Low |
| **Probability: low** | Medium | Low | Low |

**Response strategies**: \`avoid\` (remove the cause) / \`mitigate\` (reduce probability or impact) / \`transfer\` (move it to another party) / \`accept\` (monitor and prepare a contingency).

## 3. Status Definitions

> **Fixed definitions — never rewrite this section.**

${tb(['Status', 'Meaning'], [['Monitoring', 'Registered and being watched (the initial status)'], ['Occurred (became an issue)', 'It materialized; a `P-xxx` was registered and cross-linked'], ['Resolved', 'The countermeasure removed it'], ['No action needed', 'Circumstances changed, or the impact turned out to be negligible']])}

## 4. Revision History

${tb(['Date', 'Updated by', 'Content'], [[P0, 'pm-track-risks-issues skill', '新規作成。5件のリスクと評価はPL承認済み']])}
`)
const s1 = lf.filter((x) => x.sprint === 1), sp1 = S(s1, (x) => x.swp), dn = s1.filter((x) => st(x.key) === 'Done'), ds = S(dn, (x) => x.swp), s2 = S(lf.filter((x) => x.sprint === 2), (x) => x.swp)
w('risks-problems/problem-list.md', `
# Issue List

> Issues are problems, failures and blockers that **have already occurred**. Defects found in testing are
> registered here too (\`pm-plan-test\` §6 points at this file).
>
> ${NOW} 時点の**演習用の模擬データ**。

## 1. Issues

${tb(['P-ID', 'Category', 'Issue content', 'Priority', 'Response plan', 'Owner', 'Deadline', 'Status', 'Originating risk ID', 'Discovered on', 'Update date'], [
  ['P-001', 'Schedule', `データベーステーブルの構築(${url('1.4a')})が4営業日遅れた。M-01が3営業日、M-02、M-03、M-04が各5営業日遅れる見込み`, 'High', `外部キーを個別にレビューしてから統合する。${url('1.5d')}をスプリント5で空きのあるBE-Cへ移し、3つのマイルストーンを計画日に戻す`, 'PL', '2027-01-18', 'In progress', '', '2027-01-12', NOW],
  ['P-002', 'Schedule', `ログイン連携(${url('1.6a')})がレビュー指摘の修正で2営業日遅れた。この遅れだけでもM-01が3営業日、M-02からM-04が1営業日遅れる`, 'Medium', '1月18日にレビューを完了する。M-01の遅れは担当変更では回復できない', 'BE-B', '2027-01-18', 'In progress', '', '2027-01-14', NOW],
  ['P-003', 'Customer relations', `3件の質問グループ(${['7.1', '8.9', '9.6'].map(url).join('、')})が未回答。日程に顧客の確認期間を十分に見込んでいなかった`, 'High', '運転時間は打合せで確認する(回答期限 2027-01-22)。配送と温度は再依頼する(回答期限 2027-01-20)。期限後は送付済みの仮定で進める', 'BrSE', '2027-01-22', 'In progress', '', NOW, NOW],
  ['P-004', 'Schedule', `スプリント2の作業量が${s2 + sp1 - ds} SWPで、スプリント1の実績${ds} SWPを大きく上回る`, 'High', '2027-01-18の計画会議で最長経路の作業を優先し、他を後のスプリントへ移す。2027-01-29にマイルストーンを再計算する', 'PL', '2027-01-18', 'Open', '', NOW, NOW],
])}

## 2. Priority Guidelines

> **Fixed definitions — never rewrite this section.**

**Categories (6)**: the same 6 as \`risk-list.md\` §2.

${tb(['Priority', 'Guideline'], [['High', 'Blocks the business or the project; no workaround; affects a milestone'], ['Medium', 'There is a workaround, but it must be resolved within the phase'], ['Low', 'Limited impact; may be handled when there is room']])}

## 3. Status Definitions

> **Fixed definitions — never rewrite this section.**

${tb(['Status', 'Meaning'], [['Open', 'Registered; handling not started (the initial status)'], ['In progress', 'Being handled'], ['On hold', 'Deliberately deferred (state the reason in the response plan)'], ['Resolved', 'Handling complete and confirmed']])}

## 4. Revision History

${tb(['Date', 'Updated by', 'Content'], [[NOW, 'pm-track-risks-issues skill', '新規作成(模擬データ)。4件はPL承認済み']])}
`)
const blk = { 1.4: 'P-001', 1.6: 'P-002', 7.1: 'P-003', 8.9: 'P-003', 9.6: 'P-003' }
const vr = (n) => (n > 0 ? `${n} days behind` : 'On track')
const prog = stories.map((x) => {
  const l = leaves(x.key), d = l.filter((k) => st(k) === 'Done').length, n = Math.max(0, wd(hi({ by }, x.key), hi(F, x.key))), run = l.some((k) => SIM.status[k]), all = d === l.length
  const s = all ? 'Done' : n > 0 ? 'Delayed' : run ? 'In progress' : 'Not started'
  return { s, row: [wbs(x.key), ja(x.key), s, run ? `${Math.round(d / l.length * 100)}%` : '', all ? l.map((k) => SIM.doneOn[k]).sort().at(-1) : '', vr(n), blk[x.key] || '', run ? `${d}/${l.length} タスク完了` : n > 0 ? '未着手' : '', NOW] }
})
w('progress.md', `
# Progress

> Actual progress against the plan. **The planned dates live in \`schedule.md\`** and are never duplicated
> here — "variance against plan" records the conclusion only (\`On track\` / \`N days behind\` / \`N days
> ahead\`). Every ID must match \`schedule.md\`.
> A progress percentage with no backing from actuals stays **blank**; never fill one in by guesswork.
>
> ${NOW} 時点の**演習用の模擬データ**。日数は営業日。
> 未完了の項目の差は、対策前の見込みと計画との差とする(計画日を過ぎた日数だけでは今後の遅れが見えないため)。

## 1. Overall Progress Summary

${tb(['Item', 'Content'], [['Overall status', 'Delayed'], ['Variance against plan', `${MS.slice(1).map((m) => m.id).join('、')} が ${wd(MS[1].a, MS[1].b)} days behind、M-01 が ${wd(MS[0].a, MS[0].b)} days behind(見込み)`], ['Comment', `スプリント1は${sp1} SWP中${ds} SWP(${Math.round(ds / sp1 * 100)}%)のみ完了。主因は当社側のテーブル構築の遅れ(P-001)。担当変更によりM-02〜M-04は計画日に戻せる。M-01は戻せない。スプリント2は作業量が過大(P-004)`], ['Update date', NOW]])}

## 2. Milestone Progress

${tb(['M-ID', 'Milestone', 'Status', 'Actual date', 'Variance against plan', 'Update date'], MS.map((m) => [m.id, m.n, 'Delayed', '', vr(wd(m.a, m.b)), NOW]))}

## 3. WBS Progress

${tb(['WBS ID', 'Name', 'Status', 'Progress %', 'Actual date', 'Variance against plan', 'Blockers & related issue IDs', 'Comment', 'Update date'], prog.map((p) => p.row))}

## 4. Revision History

${tb(['Date', 'Updated by', 'Content'], [[NOW, 'pm-report-project skill', '新規作成(模擬データ)。内容はPL承認済み']])}
`)
const wk = '2027-01-11', dw = dn.filter((x) => SIM.doneOn[x.key] >= wk), nx = lf.filter((x) => { const f = F.by[x.key]; return f.from <= '2027-01-22' && st(x.key) !== 'Done' && f.to >= '2027-01-18' }).sort((a, b) => (F.by[a.key].to < F.by[b.key].to ? -1 : 1))
w(`reports/${NOW}-weekly-report.md`, `
# Weekly Report (${wk} – ${NOW})

> 演習用の模擬報告書。実在の顧客、案件、個人の情報は含まない。

## 1. Report Information

${tb(['Item', 'Content'], [['Reporting period', `${wk} – ${NOW}`], ['Author', 'プロジェクトリーダー'], ['Creation date', NOW]])}

## 2. This Week's Summary

スプリント1は計画未達で終了しました。完了は計画の${Math.round(ds / sp1 * 100)}%(${sp1} SWP中${ds} SWP。SWPは作業の大きさを表す点数で、時間ではありません)です。
主な原因は当社側のデータベーステーブル構築の遅れで、お客様のご回答待ちによるマイルストーンの遅れは発生していません。
対策を行わない場合、M-01は${wd(MS[0].a, MS[0].b)}営業日、M-02からM-04は${wd(MS[1].a, MS[1].b)}営業日遅れます。担当変更により、M-02からM-04は計画日に戻せる見込みです。

## 3. Progress Status

${tb(['ID', 'Content', 'Status', 'Progress %', 'Comment'], [...MS.map((m) => [m.id, m.n, 'Delayed', '', `見込み ${m.b}(計画 ${m.a}、対策前)`]), ...prog.filter((p) => p.row[3]).map((p) => [p.row[0], p.row[1], p.s, p.row[3], p.row[7]])])}

## 4. This Week's Results

${dw.map((x) => `- ${ja(x.key)}(${url(x.key)}、${SIM.doneOn[x.key]}完了)`).join('\n')}

## 5. Next Week's Plan

${nx.map((x) => `- ${ja(x.key)}(${url(x.key)}、${F.by[x.key].to}完了見込み)`).join('\n')}

2027-01-18の計画会議でスプリント2の作業量を見直すため、上記は変更になる場合があります。

## 6. Issues & Risks

${tb(['ID', 'Content', 'Status', 'Plan'], [
  ['P-001', 'データベーステーブルの構築が4営業日遅れ', 'In progress', '1月18日に完了。後続作業の担当を変更し、M-02からM-04を計画日に戻す'],
  ['P-002', 'ログイン連携が2営業日遅れ', 'In progress', '1月18日にレビュー完了。M-01の遅れは残る'],
  ['P-003', '3件の質問グループが未回答。お客様の確認期間を日程に十分見込めていなかった', 'In progress', '運転時間は打合せで確認。配送・出庫と温度・トレーサビリティは、改めてご回答をお願いいたします'],
  ['P-004', 'スプリント2の作業量が過大', 'Open', '1月18日の計画会議で優先順位を決め、1月29日に日程を再計算'],
  ['R-001', '運転時間の回答が仮定と異なる場合、計算式の修正が必要', 'Monitoring', '回答期限までに確認。期限後は仮定で進め、変更に備える'],
])}

## 7. Decisions & Items for Confirmation

お客様へのお願いは次の3点です。

1. 運転時間に関する5件の質問について、30分の打合せの設定(1月18日の週)と、1月22日までのご回答
2. 配送と出庫、温度とトレーサビリティに関する質問への、1月20日までのご回答
3. 運転時間の窓口となるご担当者1名の指名

## 8. Other Shared Information

- 1月11日は日本の祝日のため、お客様の回答期間の営業日に数えていません。
- 2月4日から2月10日はベトナムの旧正月休暇(予定)です。
`)
const seen = new Set(task.map((r) => r[3])); if (stories.some((x) => !seen.has(wbs(x.key)))) throw Error('Story không có task')
console.log(`WBS ${epics.length} epic ${stories.length} story | ${task.length} task | xong tuần ${dw.length}, tuần sau ${nx.length}`)
console.log(prog.filter((p) => p.row[3]).map((p) => p.row.slice(0, 8).join(' | ')).join('\n'))
