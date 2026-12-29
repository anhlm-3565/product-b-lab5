// GitHub giả cho kiểm thử: đọc câu GraphQL từ stdin, giữ dữ liệu trong file FAKE_DB.
import fs from 'node:fs'
const DB = process.env.FAKE_DB, d = fs.existsSync(DB) ? JSON.parse(fs.readFileSync(DB, 'utf8')) : { issues: [], labels: [], items: [], fields: null, public: null, writes: 0 }
const { query: q, variables: v } = JSON.parse(fs.readFileSync(0, 'utf8')), i = v.i
const out = (data) => { fs.writeFileSync(DB, JSON.stringify(d)); console.log(JSON.stringify({ data })) }
const fail = (m) => { fs.writeFileSync(DB, JSON.stringify(d)); console.error(m); process.exit(1) }
const opts = (a) => a.map((o) => ({ id: 'o:' + o.name, name: o.name }))
if (q.includes('repository(owner')) out({ repository: { id: 'R', issues: { totalCount: d.issues.length }, pullRequests: { totalCount: 0 }, labels: { nodes: d.labels } } })
else if (q.includes('createLabel(')) { const l = { id: 'L' + d.labels.length, name: i.name }; d.labels.push(l); out({ createLabel: { label: l } }) }
else if (q.includes('createIssue(')) {
  if (d.dropAt === d.issues.length + 1) { delete d.dropAt; fail('wsarecv: connection reset') }
  const n = d.issues.length + 1; d.issues.push({ id: 'I' + n, number: n, title: i.title, state: 'OPEN', parent: i.parentIssueId ? { number: +i.parentIssueId.slice(1) } : null }); out({ createIssue: { issue: { id: 'I' + n, number: n } } })
} else if (q.includes('closeIssue(')) { d.issues[v.i.slice(1) - 1].state = 'CLOSED'; out({ closeIssue: {} }) }
else if (q.includes('createProjectV2(')) { d.fields = [{ id: 'f:Status', name: 'Status', options: opts([{ name: 'Todo' }, { name: 'Done' }]) }]; out({ createProjectV2: { projectV2: { id: 'P', number: 7, url: 'fake' } } }) }
else if (q.includes('updateProjectV2(')) { d.public = i.public; out({}) }
else if (q.includes('createProjectV2Field(')) { d.fields.push({ id: 'f:' + i.name, name: i.name, ...(i.singleSelectOptions ? { options: opts(i.singleSelectOptions) } : {}), ...(i.iterationConfiguration ? { configuration: { iterations: i.iterationConfiguration.iterations.map((t) => ({ id: 'o:' + t.title, title: t.title })), completedIterations: [] } } : {}) }); out({}) }
else if (q.includes('updateProjectV2Field(')) { d.fields.find((f) => f.id === i.fieldId).options = opts(i.singleSelectOptions); out({}) }
else if (q.includes('addProjectV2ItemById(')) { d.items.push({ id: 'T' + v.c, no: +v.c.slice(1), val: {} }); out({ addProjectV2ItemById: { item: { id: 'T' + v.c } } }) }
else if (q.includes('updateProjectV2ItemFieldValue(')) { for (const u of Object.values(v)) { d.items.find((t) => t.id === u.itemId).val[u.fieldId.slice(2)] = u.value.number ?? (u.value.singleSelectOptionId || u.value.iterationId).slice(2); d.writes++ } out({}) }
else if (q.includes('fields(first')) out({ node: { fields: { nodes: d.fields } } })
else if (q.includes('projectV2(number')) out({ repositoryOwner: { projectV2: { public: d.public, items: { pageInfo: { hasNextPage: false }, nodes: d.items.map((t) => ({ content: d.issues[t.no - 1], fieldValues: { nodes: Object.entries(t.val).map(([name, x]) => ({ field: { name }, ...(typeof x === 'number' ? { number: x } : { name: x }) })) } })) } } } })
else if (q.includes('repositoryOwner(')) out({ repositoryOwner: { id: 'O' } })
else fail('câu lạ: ' + q.slice(0, 100))
