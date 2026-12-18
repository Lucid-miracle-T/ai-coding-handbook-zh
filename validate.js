import assert from 'node:assert/strict'
const string = x => typeof x === 'string' && x.trim() === x && x.length && !/[<>\x00-\x1f]/.test(x)
export function validate(rows, groups) {
  assert(groups && typeof groups==='object' && !Array.isArray(groups))
  for(const [name,slugs] of Object.entries(groups)){
    assert(string(name) && Array.isArray(slugs) && slugs.length && slugs.every(string),'category')
  }
  const all = Object.values(groups).flat()
  assert(Array.isArray(rows) && rows.length === all.length && rows.length)
  const ids = new Set(rows.map(t=>t.slug))
  assert.equal(ids.size, rows.length)
  for(const t of rows){
    const check = (ok,k)=>assert(ok, t.slug+' / '+k)
    check(string(t.category) && string(t.slug) && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(t.slug) && Object.hasOwn(groups,t.category) && groups[t.category].includes(t.slug),'catalog')
    for(const k of ['zh','en','simple','explanation','scenario','misconception']) check(string(t[k]),k)
    check(/[一-龥]/.test(t.zh) && /[a-z]/i.test(t.en),'names')
    check(t.analogy===null || string(t.analogy),'analogy')
    check(t.prompt===null || string(t.prompt),'prompt')
    for(const a of [t.aliases,t.related]) check(Array.isArray(a) && a.every(string) && new Set(a).size===a.length,'list')
    check(t.related.length && t.related.every(id=>ids.has(id)&&id!==t.slug),'related')
    check(Array.isArray(t.sources) && t.sources.length,'sources')
    for(const s of t.sources){
      check(string(s.url) && string(s.title) && ['verified','pending'].includes(s.status),'source')
      const u=new URL(s.url)
      check(u.protocol==='https:' && !u.username && !u.password,'url')
    }
  }
  return rows
}
