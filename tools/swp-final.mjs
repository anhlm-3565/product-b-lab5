// Điểm người duyệt đã chốt → hiệu chỉnh → báo cáo HTML của skill
import fs from 'node:fs'
import { spawnSync } from 'node:child_process'
const [, , SK, OUT, PY, HTML] = process.argv
const picks = { '#124': [5, 'Phải đọc văn bản luật tiếng Nhật và chờ khách xác nhận từng giới hạn'], '#33': [1, 'Giữ nguyên'], '#159': [4, 'Giữ nguyên'], '#236': [10, 'Giữ nguyên'], '#22': [10, 'Giữ nguyên'] }
const env = { ...process.env, PYTHONUTF8: '1' }
const py = (a, cwd) => { const r = spawnSync(PY, a, { encoding: 'utf8', env, cwd, maxBuffer: 1e8 }); if (r.status) throw Error(r.stdout.slice(0, 1500) + r.stderr.slice(0, 1500)); return r.stdout }
const sel = JSON.parse(fs.readFileSync(`${OUT}/selected.json`, 'utf8'))
const fb = sel.representatives.map((q) => {
  const x = sel.issues.find((i) => i.issueRef === q.issueRef), [swp, rationale] = picks[q.issueRef]
  const [s, c] = JSON.parse(py(['-c', `import json;from core.schema import axes_for_swp;print(json.dumps(axes_for_swp(${swp},${x.initialScope},${x.initialComplexity})))`], `${SK}/scripts`))
  return { representative: { sourceType: 'file', issueRef: q.issueRef }, approvedScope: s, approvedComplexity: c, issueSpecific: false, rationale }
})
fs.writeFileSync(`${OUT}/feedback.json`, JSON.stringify(fb, null, 1))
const out = py([`${SK}/scripts/estimate_swp.py`, 'calibrate', `${OUT}/selected.json`, '--feedback', `${OUT}/feedback.json`])
fs.writeFileSync(`${OUT}/calibrated.json`, out)
if (fs.existsSync(HTML)) fs.rmSync(HTML)
console.log(py([`${SK}/scripts/estimate_swp.py`, 'render', `${OUT}/calibrated.json`, HTML]).trim())
const p = JSON.parse(out)
console.log(p.run.calibrationStatus, p.issues.length, 'việc', p.issues.reduce((s, x) => s + x.finalSWP, 0), 'SWP')
for (const x of p.issues) if (x.finalSWP !== x.initialSWP) console.log(x.issueRef, x.initialSWP, '→', x.finalSWP, x.calibration.status, x.title)
fs.writeFileSync(new URL('./swp.json', import.meta.url), JSON.stringify(Object.fromEntries(p.issues.map((x) => [x.issueRef.slice(1), { d: x.primaryDiscipline, w: x.workType, s0: x.initialScope, c0: x.initialComplexity, swp0: x.initialSWP, s: x.finalScope, c: x.finalComplexity, swp: x.finalSWP, conf: x.confidence, why: x.rationale }])), null, 1))
