// Gộp 5 kết quả chấm → payload chuẩn của estimate-swp → in thẻ 5 issue mẫu
import fs from 'node:fs'
import { spawnSync } from 'node:child_process'
const [, , SK, OUT, PY] = process.argv
const sel = JSON.parse(fs.readFileSync(`${OUT}/selection.json`, 'utf8'))
const a = new Map()
for (let n = 1; n <= 5; n++) {
  const o = JSON.parse(fs.readFileSync(`${OUT}/out-00${n}.json`, 'utf8').replace(/^\uFEFF/, ''))
  const want = JSON.parse(fs.readFileSync(`${OUT}/batch-00${n}.json`, 'utf8')).issues.map((x) => x.issueRef)
  const got = o.assessments.map((x) => x.issueRef)
  if (want.length !== got.length || want.some((r) => !got.includes(r))) throw Error('lô ' + n + ' thiếu hoặc thừa: ' + want.filter((r) => !got.includes(r)))
  for (const x of o.assessments) a.set(x.issueRef, x)
  console.log('lô', n, got.length, 'việc', o.assessments.reduce((s, x) => s + x.initialSWP, 0), 'SWP')
}
const cal = { isRepresentative: false, selectionReasons: [], approvedScope: null, approvedComplexity: null, issueSpecific: false, matchedRuleId: null, scopeBandDelta: 0, complexityBandDelta: 0, saturated: false, status: 'unchanged' }
const issues = sel.selectedIssues.map((i) => { const x = a.get(i.issueRef); return { ...i, ...x, finalScope: x.initialScope, finalComplexity: x.initialComplexity, finalSWP: x.initialSWP, calibration: { ...cal } } })
const payload = {
  schemaVersion: '2.0', scoringModel: 'standard-work-point', scoringModelVersion: 'swp-matrix-v2',
  run: { sourceFamily: 'file', sourceLabel: 'Product B - LAB-5 backlog', sourceUrl: null, project: 'product-b-lab5', period: null, generatedAt: new Date().toISOString().slice(0, 19) + 'Z', calibrationStatus: 'pending', processingLevel: 'medium', selection: sel.selection },
  issues, parents: sel.selectedParents, representatives: [], corrections: [], calibrationRules: [],
  caveats: ['Takumi composition: confidence=fallback; ask-expert=not-needed'],
}
fs.writeFileSync(`${OUT}/payload.json`, JSON.stringify(payload))
const r = spawnSync(PY, [`${SK}/scripts/estimate_swp.py`, 'select', `${OUT}/payload.json`], { encoding: 'utf8', env: { ...process.env, PYTHONUTF8: '1' }, maxBuffer: 1e8 })
if (r.status) throw Error(r.stdout.slice(0, 1500) + r.stderr.slice(0, 500))
fs.writeFileSync(`${OUT}/selected.json`, r.stdout)
const p = JSON.parse(r.stdout)
console.log('tổng', p.issues.reduce((s, x) => s + x.initialSWP, 0), 'SWP')
const h = {}; p.issues.forEach((x) => (h[x.initialSWP] = (h[x.initialSWP] || 0) + 1)); console.log('phân bố', JSON.stringify(h))
for (const q of p.representatives) { const x = p.issues.find((y) => y.issueRef === q.issueRef); console.log(`\nMẪU ${x.issueRef} ${x.title} | S${x.initialScope} C${x.initialComplexity} = ${x.initialSWP} | ${q.selectionReasons} | ${x.confidence} | ${x.rationale} | ${x.gaps.join('; ')}`) }
console.log('\nBẢNG'); for (const x of p.issues) console.log(`${x.issueRef}\t${x.initialScope}x${x.initialComplexity}=${x.initialSWP}\t${x.primaryDiscipline}/${x.workType}\t${x.scopeSignature}|${x.complexitySignature}\t${x.confidence}\t${x.title}`)
