// node tests/test.mjs — chạy trọn đường tạo issue và Project trên GitHub giả, không cần mạng.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { calc } from '../scripts/hours.mjs'

const H = path.dirname(fileURLToPath(import.meta.url)), ex = JSON.parse(fs.readFileSync(path.join(H, '../config.example.json'), 'utf8'))
const base = () => [
  { no: 1, parent: null, title: 'Epic', labels: ['epic'], level: 'Epic', who: 'PL', status: 'In Progress' },
  { no: 2, parent: 1, title: 'Nhóm', labels: ['nhom'], level: 'Nhóm', who: 'BE', status: 'Todo' },
  { no: 3, parent: 2, title: 'Luật giờ lái', labels: ['code', 'gio-lai-2024'], level: 'Việc', swp: 4, sprint: 1, who: 'BE', status: 'Done', closed: true },
  { no: 4, parent: 2, title: 'Thiết kế', labels: ['thiet-ke'], level: 'Việc', swp: 3, sprint: 2, who: 'BRSE', status: 'Todo' },
]
let n = 0; const ok = (t, f) => { f(); n++; console.log('đạt:', t) }
const setup = (public_ = false) => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'swp-')), F = { d, i: path.join(d, 'issues.json'), c: path.join(d, 'config.json'), db: path.join(d, 'db.json') }
  fs.writeFileSync(F.i, JSON.stringify(calc(base(), ex))); fs.writeFileSync(F.c, JSON.stringify({ ...ex, project: { ...ex.project, public: public_ } })); return F
}
const run = (F, mode) => { const r = spawnSync(process.execPath, [path.join(H, '../scripts/push.mjs'), F.i, F.c, mode], { encoding: 'utf8', env: { ...process.env, GH_EXE: process.execPath, GH_PRE: path.join(H, 'fake-gh.mjs'), FAKE_DB: F.db, PUSH_NO_WAIT: '1' } }); return { s: r.status, o: r.stdout + r.stderr } }
const db = (F) => JSON.parse(fs.readFileSync(F.db, 'utf8')), edit = (f, fn) => { const j = JSON.parse(fs.readFileSync(f, 'utf8')); fn(j); fs.writeFileSync(f, JSON.stringify(j)) }

ok('giờ theo nhãn, có hệ số, cha bằng tổng con', () => { const a = calc(base(), ex); assert.deepEqual(a.map((x) => x.hours), [34.5, 34.5, 24, 10.5]); assert.equal(a[0].swp, 7) })
ok('việc có hai đơn giá thì dừng', () => { const a = base(); a[3].labels.push('code'); assert.throws(() => calc(a, ex), /đúng một nhãn/) })
ok('việc chưa có đơn giá hoặc SWP thì dừng', () => { let a = base(); a[3].labels = []; assert.throws(() => calc(a, ex), /đúng một nhãn/); a = base(); delete a[3].swp; assert.throws(() => calc(a, ex), /chưa có SWP/) })

const F = setup()
ok('xem trước không chạm GitHub', () => { const r = run(F, 'dry'); assert.equal(r.s, 0, r.o); assert.match(r.o, /riêng tư/); assert.ok(!fs.existsSync(F.db)) })
ok('tạo issue, Project, đọc lại 0 lệch', () => { for (const m of ['issues', 'project', 'verify']) { const r = run(F, m); assert.equal(r.s, 0, r.o); if (m === 'verify') assert.match(r.o, /4 mục; 2 việc; 7 SWP; 34.5 giờ; 0 chỗ lệch/) } assert.equal(db(F).public, false) })
ok('chạy lại không sinh trùng, không ghi thừa', () => { const w = db(F).writes; run(F, 'issues'); run(F, 'project'); assert.equal(db(F).issues.length, 4); assert.equal(db(F).items.length, 4); assert.equal(db(F).writes, w) })
ok('đổi một chỗ thì chỉ ghi chỗ đó, giữ trạng thái người khác sửa', () => {
  edit(F.db, (d) => { d.items[3].val.Status = 'In Review' }); edit(F.i, (d) => { d[3].sprint = 1 }); const w = db(F).writes
  assert.equal(run(F, 'project').s, 0); assert.equal(db(F).writes, w + 1); assert.equal(db(F).items[3].val.Status, 'In Review'); assert.equal(db(F).items[3].val.Sprint, 'Sprint 1')
})
ok('đọc lại bắt được chỗ lệch', () => { const r = run(F, 'verify'); assert.equal(r.s, 1); assert.match(r.o, /#4 Status: In Review ≠ Todo/) })
ok('repo có issue lạ thì từ chối', () => { edit(F.db, (d) => d.issues.push({ number: 5 })); assert.match(run(F, 'issues').o, /issue hoặc PR lạ/) })
const G = setup(true)
ok('rớt mạng lúc tạo thì dừng, chạy lại làm tiếp', () => {
  fs.writeFileSync(G.db, JSON.stringify({ issues: [], labels: [], items: [], writes: 0, dropAt: 3 }))
  assert.notEqual(run(G, 'issues').s, 0); assert.equal(db(G).issues.length, 2); assert.equal(run(G, 'issues').s, 0); assert.equal(db(G).issues.length, 4)
})
ok('chỉ công khai khi config ghi rõ', () => { assert.equal(run(G, 'project').s, 0); assert.equal(db(G).public, true) })
ok('giờ trong file sai quy tắc thì không đẩy', () => { edit(G.i, (d) => { d[2].hours = 99 }); assert.match(run(G, 'project').o, /khác quy tắc/) })
for (const x of [F, G]) fs.rmSync(x.d, { recursive: true })
console.log(n, 'ca đạt')
