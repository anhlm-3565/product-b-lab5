// SWP → giờ.  node hours.mjs issues.json config.json [--write]
// Không có --write: chỉ so với giờ đang có trong file. Có --write: ghi giờ và tổng của issue cha vào file.
import fs from 'node:fs'
import { pathToFileURL } from 'node:url'

export function calc(issues, cfg) {
  const { rates, multipliers = {}, roundTo = 0.5 } = cfg.hours
  const out = issues.map((x) => ({ ...x })), kids = new Map()
  out.forEach((x, i) => {
    if (x.no !== i + 1) throw Error(`#${x.no}: số thứ tự không liền`)
    if (x.parent != null && !(x.parent >= 1 && x.parent < x.no)) throw Error(`#${x.no}: cha phải đứng trước con`)
    if (x.parent != null) kids.set(x.parent, [...(kids.get(x.parent) || []), x.no])
  })
  for (const x of out) {
    x.leaf = !kids.has(x.no)
    if (!x.leaf) continue
    const r = x.labels.filter((l) => l in rates)
    if (r.length !== 1) throw Error(`#${x.no}: cần đúng một nhãn có đơn giá, đang có ${r.length}`)
    if (!(x.swp > 0)) throw Error(`#${x.no}: chưa có SWP`)
    const m = x.labels.reduce((s, l) => s * (multipliers[l] ?? 1), 1)
    x.hours = Math.round((x.swp * rates[r[0]] * m) / roundTo) * roundTo
  }
  // con luôn đứng sau cha, nên đi ngược là cộng đủ mọi tầng
  for (const x of [...out].reverse()) if (!x.leaf) {
    x.swp = kids.get(x.no).reduce((s, k) => s + out[k - 1].swp, 0)
    x.hours = kids.get(x.no).reduce((s, k) => s + out[k - 1].hours, 0)
  }
  return out
}

export const total = (a) => { const l = a.filter((x) => x.leaf); return { n: l.length, swp: l.reduce((s, x) => s + x.swp, 0), hours: l.reduce((s, x) => s + x.hours, 0) } }

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [f, c, w] = process.argv.slice(2)
  if (!f || !c) { console.error('node hours.mjs issues.json config.json [--write]'); process.exit(2) }
  const src = JSON.parse(fs.readFileSync(f, 'utf8')), out = calc(src, JSON.parse(fs.readFileSync(c, 'utf8'))), t = total(out)
  const diff = out.filter((x, i) => x.hours !== src[i].hours || x.swp !== src[i].swp)
  console.log(`${t.n} việc; ${t.swp} SWP; ${t.hours} giờ; ${diff.length} issue khác file nguồn`)
  if (w === '--write') { fs.writeFileSync(f, JSON.stringify(out.map(({ leaf, ...x }) => x), null, 1)); console.log('đã ghi', f) }
  else if (diff.length) { diff.slice(0, 20).forEach((x) => console.log(`#${x.no}: ${src[x.no - 1].hours} → ${x.hours} giờ`)); process.exitCode = 1 }
}
