// backlog → ứng viên → selection.py → orchestration.py → tối đa 5 gói cho người chấm (nằm ngoài repo, ở thư mục làm việc tạm)
import fs from 'node:fs'
import { spawnSync } from 'node:child_process'
import { load, body, RULE } from './parse.mjs'
const [, , SK, OUT, PY] = process.argv
const { epics, items, by } = load()
const prov = { retrievedVia: 'local-file', detailStatus: 'full', fields: ['body', 'labels', 'title'], notes: [] }
const act = (i) => i.role === 'BRSE' ? 'document' : i.key === '11.3' ? 'performance-test' : i.role === 'QA-A' ? 'unit-test' : 'implement'
const mk = (x, issueType) => ({
  sourceType: 'file', issueRef: '#' + x.no, url: null, title: x.title, body: body(x, by),
  labels: [...(x.role ? ['team:' + x.role] : []), ...(x.rules || []).map((r) => 'rule:' + RULE[r])].sort(),
  issueType, state: 'open', status: 'Todo', sprints: [], milestones: [], functionRef: x.type === 'epic' ? null : by[x.parent].title,
  activityType: x.type === 'epic' || !x.leaf ? null : act(x), project: 'product-b-lab5', period: null,
  parentRef: x.parent ? '#' + by[x.parent].no : null, provenance: prov,
})
const cands = [...epics.map((e) => mk(e, 'epic')), ...items.map((i) => mk(i, i.leaf ? 'task' : 'user-story'))]
const run = (script, inp) => {
  const r = spawnSync(PY, [`${SK}/scripts/${script}`, '--stdin'], { input: JSON.stringify(inp), encoding: 'utf8', env: { ...process.env, PYTHONIOENCODING: 'utf-8', PYTHONUTF8: '1' }, maxBuffer: 1e8 })
  if (r.status) throw Error(script + ': ' + r.stdout.slice(0, 800) + r.stderr.slice(0, 800))
  return JSON.parse(r.stdout)
}
fs.mkdirSync(OUT, { recursive: true })
const sel = run('selection.py', { candidates: cands, options: { existingEstimateCheck: 'not-applicable' } })
fs.writeFileSync(`${OUT}/selection.json`, JSON.stringify(sel))
const contextFacts = [
  { fact: 'Mọi API, xử lý, bảng và màn hình được nhắc bằng mã đều đã có thiết kế chi tiết ở LAB-4 (hợp đồng API, từng bước xử lý, ca kiểm thử, wireframe), trừ issue ghi rõ là phải viết thiết kế.', citation: 'LAB-4 specs/README.md' },
  { fact: 'Hệ thống viết mới bằng NestJS, React PWA, Aurora PostgreSQL. Không sửa mã cũ.', citation: 'LAB-4 specs/_common/YUKI_COLD_CHAIN_DESIGN.md' },
  { fact: 'Kiểm thử đơn vị của phần nào nằm trong issue của phần đó. Issue QA chỉ gồm kiểm thử ghép và đầu cuối.', citation: 'LAB-5 task-breakdown.md mục 1' },
]
const plan = run('orchestration.py', { sourceFamily: 'file', level: 'medium', records: sel.selectedIssues, contextFacts })
console.log('chọn', sel.selectedIssues.length, 'việc,', sel.selectedParents.length, 'issue cha;', plan.mode, plan.batches.length, 'lô', plan.batches.map((b) => (b.issues || b).length).join(', '))
plan.batches.forEach((b, n) => {
  const issues = (b.issues || b).map(({ sourceType, issueRef, title, body, labels, activityType, functionRef }) => ({ sourceType, issueRef, title, body, labels, activityType, functionRef }))
  fs.writeFileSync(`${OUT}/batch-00${n + 1}.json`, JSON.stringify({ schemaVersion: '2.0', scoringModel: 'standard-work-point', scoringModelVersion: 'swp-matrix-v2', batchId: `batch-00${n + 1}`, issues, contextFacts }, null, 1))
})
