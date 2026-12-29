// Đưa issues.json lên GitHub: nhãn, issue, quan hệ cha con, Project và các trường. Chạy lại được: bước đã xong ghi trong push-state.json.
// node tools/push.mjs <chủ> <repo> [dry|issues|project|verify]     Cần gh đã đăng nhập, có quyền repo và project.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
import { sprintRange } from './plan.mjs'
const T = path.dirname(fileURLToPath(import.meta.url)), [owner, repo, mode = 'dry'] = process.argv.slice(2)
const D = JSON.parse(fs.readFileSync(`${T}/issues.json`, 'utf8')), SF = `${T}/push-state.json`
const st = fs.existsSync(SF) ? JSON.parse(fs.readFileSync(SF, 'utf8')) : { issues: {}, items: {}, set: {} }
const save = () => fs.writeFileSync(SF, JSON.stringify(st))
const nap = (ms) => new Promise((r) => setTimeout(r, ms))
const GH = process.env.GH_EXE || 'gh'
async function gql(query, variables = {}) {
  for (let i = 0; ; i++) {
    const r = spawnSync(GH, ['api', 'graphql', '--input', '-'], { input: JSON.stringify({ query, variables }), encoding: 'utf8', maxBuffer: 5e7 })
    if (r.error) throw r.error
    let j = {}; try { j = JSON.parse(r.stdout) } catch {}
    if (r.status === 0 && !j.errors) return j.data
    const msg = r.stderr + JSON.stringify(j.errors || '')
    if (i < 4 && /rate limit|secondary|submitted too quickly/i.test(msg)) { console.log('chờ giới hạn tốc độ'); await nap(60000); continue }
    // Rớt mạng: chỉ thử lại câu lặp được mà không sinh trùng (đọc, thêm mục, ghi giá trị trường).
    if (i < 6 && /wsarecv|connection|timeout|EOF|no such host|50[234]/i.test(msg) && !/create[A-Z]\w+\(input/.test(query)) { console.log('rớt mạng, thử lại'); await nap(5000 * (i + 1)); continue }
    throw Error(msg.slice(0, 1500)) // lỗi khác thì dừng, không thử lại, để khỏi tạo trùng
  }
}
const LB = { epic: '5319e7', nhom: 'bfd4f2', code: '0e8a16', 'ha-tang': '006b75', 'kiem-thu': 'fbca04', 'thiet-ke': 'c5def5', 'lam-ro': 'd876e3', 'gio-lai-2024': 'b60205', '3-dai-nhiet': '1d76db', 'loai-han': 'e99695', 'dao-han': 'f9d0c4', 'cua-so-giao': 'fef2c0', 'truy-xuat': 'd4c5f9' }
const S = [...new Set(D.map((x) => x.sprint).filter(Boolean))].sort((a, b) => a - b)
const day = (a, b) => (new Date(b) - new Date(a)) / 864e5
const iters = S.map((n) => ({ title: `Sprint ${n}`, startDate: sprintRange(n)[0] })).map((x, i, a) => ({ ...x, duration: a[i + 1] ? day(x.startDate, a[i + 1].startDate) : 14 }))
const who = [...new Set(D.map((x) => x.who))], STAT = { Todo: 'GRAY', 'In Progress': 'YELLOW', 'In Review': 'BLUE', Blocked: 'RED', Done: 'GREEN' }

D.forEach((x, i) => { if (x.no !== i + 1) throw Error('số issue không liền'); if (x.parent && x.parent >= x.no) throw Error('cha phải tạo trước con #' + x.no); x.labels.forEach((l) => { if (!LB[l]) throw Error('nhãn lạ ' + l) }); if (!(x.swp > 0 && x.hours > 0)) throw Error('thiếu điểm hoặc giờ #' + x.no) })
if (mode === 'dry') console.log(D.length, 'issue;', who.join(' '), '\n', iters.map((x) => `${x.title} ${x.startDate} ${x.duration} ngày`).join('\n '))

if (mode === 'issues') {
  const r = (await gql('query($o:String!,$r:String!){repository(owner:$o,name:$r){id issues{totalCount} pullRequests{totalCount} labels(first:100){nodes{id name}}}}', { o: owner, r: repo })).repository
  if (r.issues.totalCount !== Object.keys(st.issues).length || r.pullRequests.totalCount) throw Error('repo có issue hoặc PR lạ, số sẽ lệch')
  const lab = Object.fromEntries(r.labels.nodes.map((l) => [l.name, l.id]))
  for (const [n, c] of Object.entries(LB)) if (!lab[n]) lab[n] = (await gql('mutation($i:CreateLabelInput!){createLabel(input:$i){label{id}}}', { i: { repositoryId: r.id, name: n, color: c } })).createLabel.label.id
  st.repo = r.id
  for (const x of D) {
    if (st.issues[x.no]) continue
    const i = (await gql('mutation($i:CreateIssueInput!){createIssue(input:$i){issue{id number}}}', { i: { repositoryId: r.id, title: x.title, body: x.body, labelIds: x.labels.map((l) => lab[l]), ...(x.parent ? { parentIssueId: st.issues[x.parent] } : {}) } })).createIssue.issue
    if (i.number !== x.no) throw Error(`số lệch: cần #${x.no}, GitHub cho #${i.number}`)
    st.issues[x.no] = i.id; save(); if (x.no % 25 === 0) console.log('issue', x.no); await nap(1100)
  }
  for (const x of D.filter((q) => q.closed && !st.set['c' + q.no])) { await gql('mutation($i:ID!){closeIssue(input:{issueId:$i,stateReason:COMPLETED}){issue{id}}}', { i: st.issues[x.no] }); st.set['c' + x.no] = 1; save(); await nap(800) }
  console.log('xong issue', Object.keys(st.issues).length)
}

if (mode === 'project') {
  if (!st.project) {
    const o = (await gql('query($o:String!){user(login:$o){id}}', { o: owner })).user.id
    const p = (await gql('mutation($i:CreateProjectV2Input!){createProjectV2(input:$i){projectV2{id number url}}}', { i: { ownerId: o, title: 'Product B · Yuki Cold Logistics · LAB-5', repositoryId: st.repo } })).createProjectV2.projectV2
    st.project = p; save()
  }
  const P = st.project.id
  await gql('mutation($i:UpdateProjectV2Input!){updateProjectV2(input:$i){projectV2{public}}}', { i: { projectId: P, public: false, shortDescription: 'Backlog và Sprint 1 giả lập. Khách hàng giả định.', readme: `Bài LAB-5, đề Product B. Tài liệu: https://github.com/${owner}/${repo}\nLAB-1 đến LAB-4: https://github.com/${owner}/product-b-cold-chain\n\nEpic và issue cha mang tổng của việc con. Cộng SWP hoặc giờ thì lọc trường Cấp = Việc.` } })
  const fields = async () => Object.fromEntries((await gql('query($p:ID!){node(id:$p){... on ProjectV2{fields(first:50){nodes{... on ProjectV2FieldCommon{id name} ... on ProjectV2SingleSelectField{options{id name}} ... on ProjectV2IterationField{configuration{iterations{id title} completedIterations{id title}}}}}}}}', { p: P })).node.fields.nodes.map((f) => [f.name, f]))
  let F = await fields()
  const add = async (name, dataType, extra = {}) => { if (!F[name]) await gql('mutation($i:CreateProjectV2FieldInput!){createProjectV2Field(input:$i){projectV2Field{... on ProjectV2FieldCommon{id}}}}', { i: { projectId: P, name, dataType, ...extra } }) }
  const opt = (names, col) => ({ singleSelectOptions: names.map((n) => ({ name: n, color: col?.[n] || 'GRAY', description: '' })) })
  await add('SWP', 'NUMBER'); await add('Giờ ước tính', 'NUMBER')
  await add('Người làm (giả định)', 'SINGLE_SELECT', opt(who)); await add('Cấp', 'SINGLE_SELECT', opt(['Epic', 'Nhóm', 'Việc'], { Epic: 'PURPLE', Nhóm: 'BLUE', Việc: 'GREEN' }))
  await add('Sprint', 'ITERATION', { iterationConfiguration: { startDate: iters[0].startDate, duration: 14, iterations: iters } })
  if (!F.Status.options.some((q) => q.name === 'Blocked')) await gql('mutation($i:UpdateProjectV2FieldInput!){updateProjectV2Field(input:$i){projectV2Field{... on ProjectV2FieldCommon{id}}}}', { i: { fieldId: F.Status.id, ...opt(Object.keys(STAT), STAT) } })
  F = await fields()
  for (const x of D) { if (st.items[x.no]) continue; st.items[x.no] = (await gql('mutation($p:ID!,$c:ID!){addProjectV2ItemById(input:{projectId:$p,contentId:$c}){item{id}}}', { p: P, c: st.issues[x.no] })).addProjectV2ItemById.item.id; save(); await nap(500) }
  const O = (f, n) => { const o = F[f].options.find((q) => q.name === n); if (!o) throw Error(f + ' thiếu ' + n); return { singleSelectOptionId: o.id } }
  const it = Object.fromEntries([...F.Sprint.configuration.iterations, ...F.Sprint.configuration.completedIterations].map((q) => [q.title, q.id]))
  await nap(5000)
  for (const x of D) {
    if (st.set['f' + x.no]) continue
    const v = [['SWP', { number: x.swp }], ['Giờ ước tính', { number: x.hours }], ['Cấp', O('Cấp', x.level)], ['Người làm (giả định)', O('Người làm (giả định)', x.who)], ['Status', O('Status', x.status)]]
    if (x.level === 'Việc') v.push(['Sprint', { iterationId: it[`Sprint ${x.sprint}`] }])
    const vars = {}, decl = [], ops = v.map(([f, val], i) => { vars['v' + i] = { projectId: P, itemId: st.items[x.no], fieldId: F[f].id, value: val }; decl.push(`$v${i}:UpdateProjectV2ItemFieldValueInput!`); return `m${i}:updateProjectV2ItemFieldValue(input:$v${i}){projectV2Item{id}}` })
    await gql(`mutation(${decl.join(',')}){${ops.join(' ')}}`, vars); st.set['f' + x.no] = 1; save(); await nap(700); if (x.no % 25 === 0) console.log('trường', x.no)
  }
  console.log('xong Project', st.project.url)
}

if (mode === 'verify') {
  const got = {}; let after = null
  do {
    const c = (await gql('query($p:ID!,$a:String){node(id:$p){... on ProjectV2{public items(first:50,after:$a){pageInfo{hasNextPage endCursor} nodes{content{... on Issue{number title state parent{number}}} fieldValues(first:20){nodes{... on ProjectV2ItemFieldNumberValue{number field{... on ProjectV2FieldCommon{name}}} ... on ProjectV2ItemFieldSingleSelectValue{name field{... on ProjectV2FieldCommon{name}}} ... on ProjectV2ItemFieldIterationValue{title field{... on ProjectV2FieldCommon{name}}}}}}}}}}', { p: st.project.id, a: after })).node
    if (!after) console.log('Project công khai:', c.public, '(chủ đích: riêng tư)')
    for (const n of c.items.nodes) got[n.content.number] = { ...n.content, ...Object.fromEntries(n.fieldValues.nodes.filter((f) => f.field).map((f) => [f.field.name, f.number ?? f.title ?? f.name])) }
    after = c.items.pageInfo.hasNextPage ? c.items.pageInfo.endCursor : null
  } while (after)
  let bad = 0
  for (const x of D) {
    const g = got[x.no] || {}, want = { title: x.title, SWP: x.swp, 'Giờ ước tính': x.hours, 'Cấp': x.level, 'Người làm (giả định)': x.who, Status: x.status, Sprint: x.level === 'Việc' ? `Sprint ${x.sprint}` : undefined, state: x.closed ? 'CLOSED' : 'OPEN' }
    if ((g.parent?.number ?? null) !== x.parent) { bad++; console.log(`#${x.no} cha ${g.parent?.number} ≠ ${x.parent}`) }
    for (const [k, v] of Object.entries(want)) if (g[k] !== v) { bad++; console.log(`#${x.no} ${k}: ${g[k]} ≠ ${v}`) }
  }
  const lf = Object.values(got).filter((g) => g['Cấp'] === 'Việc')
  console.log(Object.keys(got).length, 'mục;', lf.length, 'việc;', lf.reduce((s, g) => s + g.SWP, 0), 'SWP;', lf.reduce((s, g) => s + g['Giờ ước tính'], 0), 'giờ;', bad, 'chỗ lệch')
}
