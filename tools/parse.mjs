// Đọc backlog-1.txt, backlog-2.txt → danh sách issue có số thứ tự. Epic lấy #1..#12, issue theo thứ tự viết.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const D = path.dirname(fileURLToPath(import.meta.url))
export const RULE = {
  R1: '3 dải nhiệt', R2: 'Giờ lái xe tải 2024', R3: '賞味期限 / 消費期限', R4: 'Cấm đảo hạn', R5: 'Cửa sổ giao 1/3, 1/2', R6: 'Truy xuất gạo và bò',
}
export function load() {
  const epics = [], items = []
  let cur = null, ep = null
  for (const l of [1, 2].flatMap((i) => fs.readFileSync(`${D}/backlog-${i}.txt`, 'utf8').split(/\r?\n/))) {
    if (l[0] === '@') { const [k, t, d] = l.slice(1).split(' | '); ep = { key: k.trim(), title: t, desc: d, type: 'epic' }; epics.push(ep) }
    else if (l[0] === '#') {
      const p = l.slice(1).split('|').map((x) => x.trim())
      if (p.length !== 6) throw Error('sai cột: ' + l)
      const [key, title, role, rules, deps, spec] = p
      const sub = /[a-z]$/.test(key)
      cur = { key, title, role, epic: ep.key, parent: sub ? key.slice(0, -1) : ep.key, type: sub ? 'sub' : 'issue', rules: rules.split(/\s+/).filter(Boolean), deps: deps.split(',').map((x) => x.trim()).filter(Boolean), spec, scope: [], done: [] }
      items.push(cur)
    } else if (l[0] === '-') cur.scope.push(l.slice(2))
    else if (l[0] === '+') cur.done.push(l.slice(2))
    else if (l.trim()) throw Error('dòng lạ: ' + l)
  }
  let n = 0
  for (const e of epics) e.no = ++n
  for (const i of items) i.no = ++n
  const by = Object.fromEntries([...epics, ...items].map((x) => [x.key, x]))
  for (const i of items) {
    i.kids = items.filter((k) => k.parent === i.key).map((k) => k.key)
    i.leaf = !i.kids.length
    if (!by[i.parent]) throw Error('mất cha ' + i.key)
    for (const d of i.deps) if (!by[d]) throw Error(`${i.key} phụ thuộc lạ ${d}`)
    if (i.leaf && (!i.scope.length || !i.done.length)) throw Error('thiếu mô tả ' + i.key)
    if (!i.leaf) i.rules = [...new Set(i.kids.flatMap((k) => by[k].rules))].sort()
  }
  // vòng phụ thuộc
  const st = {}, go = (k, tr) => { if (st[k] === 1) throw Error('vòng ' + [...tr, k]); if (st[k]) return; st[k] = 1; for (const d of by[k].deps || []) { go(d, [...tr, k]); for (const c of by[d].kids || []) go(c, [...tr, k, d]) } st[k] = 2 }
  items.forEach((i) => go(i.key, []))
  return { epics, items, by }
}
export const body = (i, by) => {
  const n = (k) => `#${by[k].no}`
  if (i.type === 'epic') return `${i.desc}\n`
  const o = []
  if (!i.leaf) o.push(`Gồm ${i.kids.length} sub-issue. SWP và giờ trên Project là tổng của các sub-issue.`)
  else o.push('**Phạm vi**\n' + i.scope.map((x) => '- ' + x).join('\n'), '**Xong khi**\n' + i.done.map((x) => '- [ ] ' + x).join('\n'))
  o.push(`**Spec LAB-4:** ${i.spec}`)
  if (i.rules.length) o.push('**Ràng buộc đặc thù:** ' + i.rules.map((r) => RULE[r]).join(', '))
  if (i.deps.length) o.push('**Cần xong trước:** ' + i.deps.map(n).join(', '))
  return o.join('\n\n') + '\n'
}
if (process.argv[1].endsWith('parse.mjs')) {
  const { epics, items } = load(), lf = items.filter((x) => x.leaf)
  console.log(epics.length, 'epic', items.length, 'issue+sub', lf.length, 'việc chấm điểm', items.length - lf.length, 'issue cha')
  for (const e of epics) console.log(e.no, e.title, lf.filter((x) => x.epic === e.key).length)
  const scr = [...items.map((x) => x.spec).join(' ').matchAll(/SCR-(\d+)/g)].map((m) => m[1]); console.log('SCR', scr.length, new Set(scr).size)
  const q = [...items.map((x) => x.spec).join(' ').matchAll(/Q-L4-(\d+)/g)].map((m) => m[1]); console.log('Q', q.length, new Set(q).size)
}
