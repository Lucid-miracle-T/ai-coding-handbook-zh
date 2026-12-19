import assert from 'node:assert/strict'

/** @typedef {import('./types/content.js').Term} Term */
/** @typedef {import('./types/content.js').Catalog} Catalog */

/** @param {unknown} x @returns {x is string} */
const string = x => typeof x === 'string' && x.trim() === x && x.length > 0 && !/[<>\x00-\x1f]/.test(x)
/** @param {unknown} x @returns {x is Record<string, unknown>} */
const object = x => !!x && typeof x === 'object' && !Array.isArray(x)
/** @param {unknown} x @returns {x is string[]} */
const list = x => Array.isArray(x) && Array.from(x).every(string) && new Set(x).size===x.length
/** Keep in sync with the browser's search normalization. @param {string} s */
const normalize = s => s.normalize('NFKC').toLowerCase().replace(/[\s/_.-]+/g,'')

const termFields = ['slug','category','zh','en','aliases','simple','analogy','explanation','scenario','misconception','prompt','related','sources']
const sourceFields = ['title','url','status']
/** @param {Record<string, unknown>} value @param {string[]} allowed @param {string} name */
function rejectUnknown(value,allowed,name){
  for(const field of Object.keys(value)) assert(allowed.includes(field),name+' / unknown field: '+field)
}

/** @param {unknown} groups @returns {Catalog} */
export function validateCatalog(groups){
  assert(object(groups),'catalog')
  for(const [name,slugs] of Object.entries(groups)){
    assert(string(name) && list(slugs) && slugs.length,'category')
  }
  // Every own value was checked with list above.
  return /** @type {Catalog} */ (groups)
}

/** @param {unknown} rows @param {unknown} catalog @returns {Term[]} */
export function validate(rows,catalog) {
  const groups=validateCatalog(catalog)
  const all=Object.values(groups).flat()
  assert(Array.isArray(rows) && rows.length===all.length && rows.length,'term count')
  const records=/** @type {unknown[]} */ (rows)
  assert(records.every(object),'term object')
  const ids=new Set(records.map(t=>t.slug))
  assert.equal(ids.size,records.length,'duplicate slug')
  /** @type {Map<string,string>} */
  const names=new Map()
  for(const t of records){
    assert(string(t.slug) && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(t.slug),'slug')
    const slug=t.slug
    rejectUnknown(t,termFields,slug)
    /** @param {unknown} ok @param {string} k */
    const check=(ok,k)=>assert(ok,slug+' / '+k)
    assert(string(t.category) && Object.hasOwn(groups,t.category) && groups[t.category].includes(slug),slug+' / catalog')
    for(const k of ['simple','explanation','scenario','misconception']) check(string(t[k]),k)
    assert(string(t.zh) && string(t.en) && /[一-龥]/.test(t.zh) && /[a-z]/i.test(t.en),slug+' / names')
    check(t.analogy===null || string(t.analogy),'analogy')
    check(t.prompt===null || string(t.prompt),'prompt')
    assert(list(t.aliases) && list(t.related),slug+' / list')
    check(t.related.length && t.related.every(id=>ids.has(id)&&id!==slug),'related')
    for(const label of [slug,t.zh,t.en,...t.aliases]){
      const key=normalize(label)
      check(key.length,'empty normalized search name')
      const previous=names.get(key)
      check(previous===undefined || previous===slug,'search collision: '+label+' / '+previous)
      names.set(key,slug)
    }
    assert(Array.isArray(t.sources) && t.sources.length,slug+' / sources')
    const urls=new Set()
    for(const s of /** @type {unknown[]} */ (t.sources)){
      assert(object(s),slug+' / source object')
      rejectUnknown(s,sourceFields,slug+' / source')
      assert(string(s.url) && string(s.title) && (s.status==='verified'||s.status==='pending'),slug+' / source')
      const u=new URL(s.url)
      check(u.protocol==='https:' && !u.username && !u.password,'url')
      check(!urls.has(u.href),'duplicate source: '+u.href)
      urls.add(u.href)
    }
  }
  // All required fields and nested values have now been checked.
  return /** @type {Term[]} */ (rows)
}
