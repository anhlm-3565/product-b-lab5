// Đưa issues.json lên GitHub.  node push.mjs issues.json config.json [dry|issues|project|verify]
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { calc, total } from './hours.mjs'

const [f, c, mode = 'dry'] = process.argv.slice(2)
if (!f || !c || !['dry', 'issues', 'project', 'verify'].includes(mode)) { console.error('node push.mjs issues.json config.json [dry|issues|project|verify]'); process.exit(2) }
const cfg = JSON.parse(fs.readFileSync(c, 'utf8')), src = JSON.parse(fs.readFileSync(f, 'utf8')), D = calc(src, cfg)
const { owner, repo, levels, project: P0 } = cfg, N = P0.fields
const SF = path.resolve(path.dirname(c), cfg.state || 'push-state.json')
const st = fs.existsSync(SF) ? JSON.parse(fs.readFileSync(SF, 'utf8')) : {}
for (const k of ['issues', 'closed', 'items', 'values']) st[k] ??= {}
const save = () => fs.writeFileSync(SF, JSON.stringify(st))
const slow = process.env.PUSH_NO_WAIT ? 0 : 1, nap = (ms) => new Promise((r) => setTimeout(r, ms * slow))
const GH = process.env.GH_EXE || 'gh', PRE = process.env.GH_PRE ? [process.env.GH_PRE] : []

async function gql(query, variables = {}) {
  for (let i = 0; ; i++) {
    const r = spawnSync(GH, [...PRE, 'api', 'graphql', '--input', '-'], { input: JSON.stringify({ query, variables }), encoding: 'utf8', maxBuffer: 5e7 })
    if (r.error) throw r.error
    let j = {}; try { j = JSON.parse(r.stdout) } catch {}
    if (r.status === 0 && !j.errors) return j.data
    const msg = r.stderr + JSON.stringify(j.errors || '')
    if (i < 4 && /rate limit|secondary|submitted too quickly/i.test(msg)) { console.log('chờ giới hạn tốc độ'); await nap(60000); continue }
    // Rớt mạng: chỉ thử lại lệnh lặp được mà không sinh trùng
    if (i < 6 && /wsarecv|connection|timeout|EOF|no such host|50[234]/i.test(msg) && !/create[A-Z]\w+\(input/.test(query)) { console.log('rớt mạng, thử lại'); await nap(5000 * (i + 1)); continue }
    throw Error(msg.slice(0, 1500))
  }
}

// ---- kiểm dữ liệu trước khi chạm GitHub
const STAT = { Todo: 'GRAY', 'In Progress': 'YELLOW', 'In Review': 'BLUE', Blocked: 'RED', Done: 'GREEN' }
for (const x of D) {
  if (src[x.no - 1].hours !== x.hours || src[x.no - 1].swp !== x.swp) throw Error(`#${x.no}: giờ hoặc SWP trong file khác quy tắc, chạy hours.mjs --write trước`)
  if (!x.title || !levels.includes(x.level)) throw Error(`#${x.no}: thiếu tên hoặc sai cấp`)
  if (!x.who || !STAT[x.status]) throw Error(`#${x.no}: thiếu người làm hoặc sai trạng thái`)
  if (x.leaf && !(x.sprint >= 1)) throw Error(`#${x.no}: chưa xếp sprint`)
}
const who = [...new Set(D.map((x) => x.who))], last = Math.max(...D.filter((x) => x.leaf).map((x) => x.sprint))
const iters = Array.from({ length: last }, (_, i) => ({ title: `Sprint ${i + 1}`, startDate: new Date(Date.parse(cfg.sprint.start) + i * cfg.sprint.days * 864e5).toISOString().slice(0, 10), duration: cfg.sprint.days }))
const want = (x) => ({ [N.swp]: x.swp, [N.hours]: x.hours, [N.level]: x.level, [N.who]: x.who, Status: x.status, ...(x.leaf ? { [N.sprint]: `Sprint ${x.sprint}` } : {}) })

if (mode === 'dry') {
  const t = total(D)
  console.log(`Đích: ${owner}/${repo}, Project "${P0.title}", ${P0.public ? 'CÔNG KHAI' : 'riêng tư'}`)
  console.log(`${D.length} issue, ${t.n} việc nhỏ nhất, ${t.swp} SWP, ${t.hours} giờ; người làm: ${who.join(', ')}`)
  console.log(iters.map((x) => `${x.title} từ ${x.startDate}`).join('; '))
}

if (mode === 'issues') {
  const r = (await gql('query($o:String!,$r:String!){repository(owner:$o,name:$r){id issues{totalCount} pullRequests{totalCount} labels(first:100){nodes{id name}}}}', { o: owner, r: repo })).repository
  if (r.issues.totalCount !== Object.keys(st.issues).length || r.pullRequests.totalCount) throw Error('repo có issue hoặc PR lạ, số sẽ lệch')
  const lab = Object.fromEntries(r.labels.nodes.map((l) => [l.name, l.id]))
  for (const n of new Set(D.flatMap((x) => x.labels))) if (!lab[n]) lab[n] = (await gql('mutation($i:CreateLabelInput!){createLabel(input:$i){label{id}}}', { i: { repositoryId: r.id, name: n, color: cfg.labelColors?.[n] || 'ededed' } })).createLabel.label.id
  st.repo = r.id; save()
  for (const x of D) {
    if (st.issues[x.no]) continue
    const i = (await gql('mutation($i:CreateIssueInput!){createIssue(input:$i){issue{id number}}}', { i: { repositoryId: r.id, title: x.title, body: x.body || '', labelIds: x.labels.map((l) => lab[l]), ...(x.parent ? { parentIssueId: st.issues[x.parent] } : {}) } })).createIssue.issue
    if (i.number !== x.no) throw Error(`số lệch: cần #${x.no}, GitHub cho #${i.number}`)
    st.issues[x.no] = i.id; save(); await nap(1100)
  }
  for (const x of D.filter((q) => q.closed && !st.closed[q.no])) { await gql('mutation($i:ID!){closeIssue(input:{issueId:$i,stateReason:COMPLETED}){issue{id}}}', { i: st.issues[x.no] }); st.closed[x.no] = 1; save(); await nap(800) }
  console.log('xong issue', Object.keys(st.issues).length)
}

if (mode === 'project') {
  if (Object.keys(st.issues).length !== D.length) throw Error('chưa tạo đủ issue, chạy chế độ issues trước')
  if (!st.project) {
    const o = (await gql('query($o:String!){repositoryOwner(login:$o){id}}', { o: owner })).repositoryOwner.id
    st.project = (await gql('mutation($i:CreateProjectV2Input!){createProjectV2(input:$i){projectV2{id number url}}}', { i: { ownerId: o, title: P0.title, repositoryId: st.repo } })).createProjectV2.projectV2; save()
  }
  const P = st.project.id
  await gql('mutation($i:UpdateProjectV2Input!){updateProjectV2(input:$i){projectV2{public}}}', { i: { projectId: P, public: P0.public === true, shortDescription: P0.description || '' } })
  const fields = async () => Object.fromEntries((await gql('query($p:ID!){node(id:$p){... on ProjectV2{fields(first:50){nodes{... on ProjectV2FieldCommon{id name} ... on ProjectV2SingleSelectField{options{id name}} ... on ProjectV2IterationField{configuration{iterations{id title} completedIterations{id title}}}}}}}}', { p: P })).node.fields.nodes.map((q) => [q.name, q]))
  let F = await fields()
  const add = async (name, dataType, extra = {}) => { if (!F[name]) await gql('mutation($i:CreateProjectV2FieldInput!){createProjectV2Field(input:$i){projectV2Field{... on ProjectV2FieldCommon{id}}}}', { i: { projectId: P, name, dataType, ...extra } }) }
  const opt = (names, col) => ({ singleSelectOptions: names.map((n) => ({ name: n, color: col?.[n] || 'GRAY', description: '' })) })
  await add(N.swp, 'NUMBER'); await add(N.hours, 'NUMBER')
  await add(N.who, 'SINGLE_SELECT', opt(who)); await add(N.level, 'SINGLE_SELECT', opt(levels))
  await add(N.sprint, 'ITERATION', { iterationConfiguration: { startDate: iters[0].startDate, duration: cfg.sprint.days, iterations: iters } })
  if (!Object.keys(STAT).every((s) => F.Status.options.some((q) => q.name === s))) await gql('mutation($i:UpdateProjectV2FieldInput!){updateProjectV2Field(input:$i){projectV2Field{... on ProjectV2FieldCommon{id}}}}', { i: { fieldId: F.Status.id, ...opt(Object.keys(STAT), STAT) } })
  F = await fields()
  for (const x of D) { if (st.items[x.no]) continue; st.items[x.no] = (await gql('mutation($p:ID!,$c:ID!){addProjectV2ItemById(input:{projectId:$p,contentId:$c}){item{id}}}', { p: P, c: st.issues[x.no] })).addProjectV2ItemById.item.id; save(); await nap(500) }
  const id = (list, n, name) => { const o = list.find((q) => (q.name ?? q.title) === n); if (!o) throw Error(`trường ${name} thiếu lựa chọn ${n}`); return o.id }
  const val = (n, v) => (typeof v === 'number' ? { number: v } : F[n].configuration ? { iterationId: id([...F[n].configuration.iterations, ...F[n].configuration.completedIterations], v, n) } : { singleSelectOptionId: id(F[n].options, v, n) })
  let wrote = 0
  for (const x of D) {
    const w = want(x), old = st.values[x.no] || {}, ch = Object.entries(w).filter(([k, v]) => old[k] !== v)
    if (!ch.length) continue
    const vars = {}, decl = [], ops = ch.map(([k, v], i) => { vars['v' + i] = { projectId: P, itemId: st.items[x.no], fieldId: F[k].id, value: val(k, v) }; decl.push(`$v${i}:UpdateProjectV2ItemFieldValueInput!`); return `m${i}:updateProjectV2ItemFieldValue(input:$v${i}){projectV2Item{id}}` })
    await gql(`mutation(${decl.join(',')}){${ops.join(' ')}}`, vars); st.values[x.no] = w; save(); wrote += ch.length; await nap(700)
  }
  console.log('xong Project', st.project.url, '| ghi', wrote, 'giá trị')
}

if (mode === 'verify') {
  const no = st.project?.number ?? P0.number, got = {}
  if (!no) throw Error('không biết số Project: cần file state hoặc project.number')
  const Q = 'projectV2(number:$n){public items(first:50,after:$a){pageInfo{hasNextPage endCursor} nodes{content{... on Issue{number title state parent{number}}} fieldValues(first:20){nodes{... on ProjectV2ItemFieldNumberValue{number field{... on ProjectV2FieldCommon{name}}} ... on ProjectV2ItemFieldSingleSelectValue{name field{... on ProjectV2FieldCommon{name}}} ... on ProjectV2ItemFieldIterationValue{title field{... on ProjectV2FieldCommon{name}}}}}}}}'
  let after = null, bad = 0
  do {
    const p = (await gql(`query($o:String!,$n:Int!,$a:String){repositoryOwner(login:$o){... on User{${Q}} ... on Organization{${Q}}}}`, { o: owner, n: no, a: after })).repositoryOwner.projectV2
    if (!after) console.log('Project', p.public ? 'công khai' : 'riêng tư')
    for (const n of p.items.nodes) if (n.content?.number) got[n.content.number] = { ...n.content, ...Object.fromEntries(n.fieldValues.nodes.filter((q) => q.field).map((q) => [q.field.name, q.number ?? q.title ?? q.name])) }
    after = p.items.pageInfo.hasNextPage ? p.items.pageInfo.endCursor : null
  } while (after)
  const miss = (s) => { bad++; console.log(s) }
  for (const x of D) {
    const g = got[x.no]; if (!g) { miss(`#${x.no} không có trên Project`); continue }
    if ((g.parent?.number ?? null) !== (x.parent ?? null)) miss(`#${x.no} cha ${g.parent?.number} ≠ ${x.parent}`)
    for (const [k, v] of Object.entries({ title: x.title, state: x.closed ? 'CLOSED' : 'OPEN', ...want(x) })) if (g[k] !== v) miss(`#${x.no} ${k}: ${g[k]} ≠ ${v}`)
  }
  for (const n of Object.keys(got)) if (n > D.length) miss(`#${n} có trên Project, không có trong file`)
  const l = D.filter((x) => x.leaf && got[x.no]).map((x) => got[x.no])
  console.log(`${Object.keys(got).length} mục; ${l.length} việc; ${l.reduce((s, g) => s + (g[N.swp] || 0), 0)} SWP; ${l.reduce((s, g) => s + (g[N.hours] || 0), 0)} giờ; ${bad} chỗ lệch`)
  if (bad) process.exitCode = 1
}
