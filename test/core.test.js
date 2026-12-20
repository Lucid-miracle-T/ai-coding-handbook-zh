import test from 'node:test'
import assert from 'node:assert/strict'
import {validate} from '../validate.js'
import {serve,prefix} from '../preview.js'
import {chromium} from 'playwright-core'
import {once} from 'node:events'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {groups,sample} from './sample.js'
test('valid fixture and rejected mutations',()=>{
  validate(sample,groups)
  for(const change of [{simple:''},{analogy:'<img>'},{slug:'git'},{related:['bad']},{prompt:''},{sources:[]},{category:'其他'},{zh:'<b>'},{sources:[{title:'x',url:'javascript:void(0)',status:'verified'}]}])
    assert.throws(()=>validate([sample[0],{...sample[1],...change}],groups))
})
const data=existsSync('content/terms.json')?JSON.parse(readFileSync('content/terms.json')):sample
test('generated Skill matches validated handbook content',()=>{
  const dir='dist/skills/ai-coding-handbook-zh/'
  const read=file=>readFileSync(dir+file,'utf8')
  assert.match(read('SKILL.md'),/^---\r?\nname: ai-coding-handbook-zh\r?\ndescription: .+/)
  assert(read('SKILL.md').includes('references/index.md'))
  assert(existsSync(dir+'LICENSE-CONTENT.md'))
  assert(existsSync(dir+'LICENSE'))
  assert.deepEqual(readdirSync(dir+'references').sort(),['index.md',...data.map(t=>t.slug+'.md')].sort())
  const index=read('references/index.md')
  for(const t of data){
    assert(index.includes(`](${t.slug}.md)`))
    const term=read('references/'+t.slug+'.md')
    for(const value of [t.zh,t.en,t.simple,t.explanation,t.scenario,t.misconception,t.analogy,t.prompt,...t.aliases].filter(Boolean))assert(term.includes(value),t.slug)
    for(const id of t.related)assert(term.includes(`](${id}.md)`))
    for(const s of t.sources)assert(term.includes(s.url))
  }
})
test('reject markup even when both catalog and entries agree',()=>{
  const bad='<img src=x onerror=alert(1)>'
  assert.throws(()=>validate(sample.map(t=>({...t,category:bad})),{[bad]:sample.map(t=>t.slug)}),/category/)
})
test('project prefix, responsive navigation, search and clipboard',async t=>{
  const server=serve()
  t.after(()=>server.close())
  await once(server,'listening')
  const root='http://127.0.0.1:'+server.address().port+prefix
  const channel=process.env.BROWSER_CHANNEL
  const executablePath=process.env.BROWSER_EXECUTABLE
  assert(!(channel && executablePath),'Choose BROWSER_CHANNEL or BROWSER_EXECUTABLE, not both')
  const browser=await chromium.launch({channel,executablePath})
  t.after(()=>browser.close())
  const page=await browser.newPage({permissions:['clipboard-read','clipboard-write']})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(!r.ok())errors.push(r.url())})
  const fit=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),page.url())
  for(const width of [1280,320]){
    await page.setViewportSize({width,height:820})
    await page.goto(root)
    await fit()
    assert.equal(await page.locator('.card').count(),data.length)
    assert.equal(await page.locator('.grid').evaluate(e=>getComputedStyle(e).display),'grid')
    const input=page.locator('input')
    const pr=data.find(x=>x.slug==='pull-request')
    for(const q of [pr.zh,'Pull Request','pr','ＰＲ','P-R']){
      await input.fill(q)
      assert(await page.locator('a[href="terms/pull-request/"]').isVisible())
    }
    assert.equal(await page.locator('.card:visible').count(),1,'PR should not match protocol or product')
    for(const item of data){
      for(const q of [item.zh,item.en,...item.aliases]){
        await input.fill(q)
        assert(await page.locator('a[href="terms/'+item.slug+'/"]').isVisible(),q)
      }
    }
    await input.fill('xxxxx123')
    await page.click('#clear')
    await page.getByRole('button',{name:'开发基础'}).click()
    assert.equal(await page.locator('.card:visible').count(),data.filter(x=>x.category==='开发基础').length)
    await page.locator('a[href="terms/pull-request/"]').click()
    const example=data.find(t=>t.prompt)
    assert(example)
    if(!pr.prompt)await page.goto(root+'terms/'+example.slug+'/')
    await page.click('#copy')
    await page.getByRole('button',{name:'已复制'}).waitFor()
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),pr.prompt||example.prompt)
    await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:undefined}))
    await page.click('#copy')
    await page.getByRole('button',{name:'请手动复制'}).waitFor()
    assert.equal(await page.evaluate(()=>getSelection().toString()),pr.prompt||example.prompt)
    await page.locator('article>a').first().click()
    assert.equal(page.url(),root)
    for(const item of data){
      await page.goto(root+'terms/'+item.slug+'/')
      await fit()
      assert((await page.textContent('h1')).includes(item.zh))
      assert.equal(await page.textContent('.lead'),item.simple)
      assert.equal(await page.locator('.analogy').count(),item.analogy?1:0)
      const links=await page.locator('a.term').evaluateAll(els=>els.map(a=>a.href))
      assert.equal(links.length,new Set(links).size)
      for(const url of links)assert(data.some(x=>x.slug!==item.slug && url===root+'terms/'+x.slug+'/'),url)
      if(item.slug==='integration-test'){
        await page.getByRole('link',{name:'数据库',exact:true}).click()
        assert.equal(page.url(),root+'terms/database/')
        await page.goBack()
      }
      if(item.prompt)assert.equal(await page.textContent('#prompt'),item.prompt)
      assert.deepEqual(await page.locator('a.link[href^="../"]').evaluateAll(els=>els.map(a=>a.href)),item.related.map(id=>root+'terms/'+id+'/'))
    }
  }
  assert.deepEqual(errors,[])
})
