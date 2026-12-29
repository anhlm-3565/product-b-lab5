// SWP → giờ → xếp lịch từng ngày theo người và phụ thuộc → sprint
import fs from 'node:fs'
import { load } from './parse.mjs'
export const RATE = { code: 5, infra: 4.5, qa: 4.5, doc: 3.5 }, R2X = 1.2, HPD = 6
export const kind = (i) => (i.role === 'BRSE' ? 'doc' : i.role === 'QA-A' ? 'qa' : i.role === 'INF-A' ? 'infra' : 'code')
export const hours = (swp, i) => Math.round(swp * RATE[kind(i)] * (i.rules.includes('R2') ? R2X : 1) * 2) / 2
// phần giờ của riêng người làm, không gồm người khác soát
export const OWN = { code: 3.75, infra: 3.5, qa: 3.5, doc: 2.5 }
const iso = (d) => d.toISOString().slice(0, 10)
export const START = '2027-01-04', OFF = ['2027-02-04', '2027-02-05', '2027-02-08', '2027-02-09', '2027-02-10', '2027-04-16', '2027-04-30', '2027-05-03']
export const days = []
for (let d = new Date(START + 'T00:00Z'); days.length < 260; d = new Date(+d + 864e5)) if (d.getUTCDay() % 6 && !OFF.includes(iso(d))) days.push(iso(d))
export const sprintOf = (day) => Math.floor((new Date(day + 'T00:00Z') - new Date(START + 'T00:00Z')) / 864e5 / 14) + 1
export const sprintRange = (n) => { const a = new Date(+new Date(START + 'T00:00Z') + (n - 1) * 14 * 864e5); return [iso(a), iso(new Date(+a + 11 * 864e5))] }
// Sprint 1 giả lập: ngày xong thật (hoặc dự kiến mới) khác kế hoạch. busy = ngày người đó rảnh tay
export const SIM = {
  status: { '1.1a': 'Done', '1.5a': 'Done', '1.7a': 'Done', '1.7b': 'Done', '4.1a': 'Done', '4.1b': 'Done', '4.1d': 'Done', '12.16': 'Done', 2.8: 'Done', 1.11: 'Done', '1.6a': 'In Review', '4.1c': 'In Review', '1.4a': 'In Progress', 7.1: 'Blocked', 8.9: 'Blocked', 9.6: 'Blocked', '1.1b': 'In Progress' },
  doneOn: { '4.1a': '2027-01-06', '1.5a': '2027-01-08', '1.7a': '2027-01-08', '1.1a': '2027-01-12', '4.1d': '2027-01-12', '12.16': '2027-01-13', 2.8: '2027-01-14', '1.7b': '2027-01-15', '4.1b': '2027-01-15', 1.11: '2027-01-15' },
  newEnd: { '1.4a': '2027-01-18', '1.6a': '2027-01-18', '4.1c': '2027-01-18', '5.3a': '2027-01-20', 8.9: '2027-01-20', 9.6: '2027-01-20', 7.1: '2027-01-22' },
}
const endOf = (day) => (days.indexOf(day) + 1) * HPD
// actual: true hoặc danh sách số issue trễ được áp. change: đổi người, bỏ phụ thuộc
export function plan(actual = false, change = () => {}) {
  // dự báo giữ đúng thứ tự việc của kế hoạch, chỉ đẩy lùi
  const seq = actual || change.length ? Object.fromEntries(plan().lf.map((x) => [x.key, x.start])) : null
  const { epics, items, by } = load()
  const swp = JSON.parse(fs.readFileSync(new URL('./swp.json', import.meta.url), 'utf8'))
  change(by)
  const lf = items.filter((i) => i.leaf)
  for (const i of lf) { i.score = swp[i.no]; i.swp = i.score.swp; i.hours = hours(i.swp, i) }
  const leaves = (k) => (by[k].leaf ? [k] : by[k].kids)
  for (const i of lf) i.need = [...new Set([...i.deps, ...(by[i.parent].deps || [])].flatMap(leaves))].filter((k) => k !== i.key)
  for (const i of items.filter((x) => !x.leaf)) { i.swp = i.kids.reduce((s, k) => s + by[k].swp, 0); i.hours = i.kids.reduce((s, k) => s + by[k].hours, 0) }
  for (const e of epics) { const l = lf.filter((x) => x.epic === e.key); e.n = l.length; e.swp = l.reduce((s, x) => s + x.swp, 0); e.hours = l.reduce((s, x) => s + x.hours, 0) }
  // ưu tiên: đường phụ thuộc phía sau dài nhất
  const memo = {}, tail = (k) => (memo[k] ??= by[k].hours + Math.max(0, ...lf.filter((x) => x.need.includes(k)).map((x) => tail(x.key))))
  lf.forEach((i) => tail(i.key))
  const ask = (i) => (/^(Làm rõ|Đối chiếu)/.test(i.title) ? 1 : 0)
  const free = {}, done = {}, todo = new Set(lf.map((i) => i.key))
  while (todo.size) {
    const c = [...todo].map((k) => by[k]).filter((i) => i.need.every((d) => done[d] !== undefined))
    if (!c.length) throw Error('kẹt: ' + [...todo])
    // chọn việc bắt đầu sớm nhất, rồi việc có đuôi dài nhất
    c.forEach((i) => (i.at = Math.max(free[i.role] || 0, ...i.need.map((d) => done[d]))))
    c.sort((a, b) => a.at - b.at || ask(b) - ask(a) || memo[b.key] - memo[a.key] || a.no - b.no)
    if (seq) c.sort((a, b) => seq[a.key] - seq[b.key] || a.no - b.no)
    const i = c[0]
    i.start = i.at; i.end = i.at + i.hours; free[i.role] = i.end
    const real = (actual === true || (actual && actual.includes(i.key))) && (SIM.doneOn[i.key] || SIM.newEnd[i.key])
    if (real) { i.end = endOf(real); if (i.role !== 'BRSE') free[i.role] = Math.max(free[i.role], i.end) }
    done[i.key] = i.end; todo.delete(i.key)
    i.from = days[Math.floor(i.start / HPD)]; i.to = days[Math.ceil(i.end / HPD) - 1]; i.sprint = sprintOf(i.to)
  }
  for (const i of items.filter((x) => !x.leaf)) { const k = i.kids.map((q) => by[q]); i.sprint = Math.max(...k.map((x) => x.sprint)); i.to = k.map((x) => x.to).sort().at(-1); i.role = [...new Set(k.map((x) => x.role))].join(', ') }
  for (const e of epics) { const l = lf.filter((x) => x.epic === e.key); e.sprint = Math.max(...l.map((x) => x.sprint)); e.to = l.map((x) => x.to).sort().at(-1) }
  return { epics, items, by, lf }
}
if (process.argv[1].endsWith('plan.mjs')) {
  const { epics, lf } = plan()
  const S = (a, f) => a.reduce((s, x) => s + f(x), 0)
  console.log('tổng', S(lf, (x) => x.swp), 'SWP', S(lf, (x) => x.hours), 'giờ')
  for (const e of epics) console.log(e.no, e.title, e.n, e.swp, e.hours, e.to)
  for (const r of [...new Set(lf.map((x) => x.role))]) { const l = lf.filter((x) => x.role === r); console.log(r, l.length, S(l, (x) => x.swp), S(l, (x) => x.hours), 'xong', l.map((x) => x.to).sort().at(-1)) }
  for (let n = 1; n <= Math.max(...lf.map((x) => x.sprint)); n++) { const l = lf.filter((x) => x.sprint === n); console.log('S' + n, sprintRange(n).join('→'), l.length, S(l, (x) => x.swp), S(l, (x) => x.hours)) }
  console.log('\nSPRINT 1-2'); for (const i of lf.filter((x) => x.sprint <= 2).sort((a, b) => a.start - b.start)) console.log(`S${i.sprint} #${i.no} ${i.key} ${i.role} ${i.from}→${i.to} ${i.swp}/${i.hours}h need ${i.need} | ${i.title}`)
}
