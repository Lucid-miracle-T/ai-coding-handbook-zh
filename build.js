import {readFileSync,writeFileSync,mkdirSync,copyFileSync,rmSync} from 'node:fs'
import {validate,validateCatalog} from './validate.js'
/** @param {string} p @returns {unknown} */
const read=p=>JSON.parse(readFileSync(p,'utf8'))
const groups=validateCatalog(read('catalog.json'))
const rows=validate(read('content/terms.json'),groups)
/** @param {string} id */
const bySlug=id=>{
  const term=rows.find(x=>x.slug===id)
  if(!term)throw new Error('Missing term: '+id)
  return term
}
const terms=Object.values(groups).flat().map(bySlug)
/** @param {string} s */
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
/** @template T @param {T[]} a @param {(value:T,index:number)=>string} f */
const map=(a,f)=>a.map(f).join('')
/** @param {number} n */
const num=n=>String(n).padStart(2,'0')
/** @param {import('./types/content.js').Term} t */
const name=t=>esc(t.zh)+' <span lang="en">'+esc(t.en)+'</span>'
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist')
copyFileSync('LICENSE','dist/LICENSE.txt')
writeFileSync('dist/.nojekyll','')
for(const file of ['style.css','app.js'])copyFileSync(file,'dist/'+file)
/** @param {string} body @param {import('./types/content.js').Term} [t] */
function page(body,t){
  const base=t?'../../':'./'
  const dir=t?'dist/terms/'+t.slug:'dist'
  mkdirSync(dir,{recursive:true})
  writeFileSync(dir+'/index.html',`<!doctype html>
<html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t?esc(t.zh)+' · ':''}AI 编程手册</title><link rel="stylesheet" href="${base}style.css"><script defer src="${base}app.js"></script>
<body id="top"><header><a href="${base}"><b aria-hidden="true">&lt;/&gt;</b> AI 编程手册</a><small>v0.2.0 · 公开测试</small></header>
<main>${body}</main><footer><a href="https://github.com/Lucid-miracle-T/ai-coding-handbook-zh">AI 编程手册贡献者</a><a href="https://github.com/Lucid-miracle-T/ai-coding-handbook-zh#agent-skill">安装 Agent Skill</a><a rel="license" href="https://creativecommons.org/licenses/by/4.0/deed.zh-hans">原创内容 CC BY 4.0</a><a href="https://github.com/Lucid-miracle-T/ai-coding-handbook-zh/blob/main/LICENSE">代码 MIT</a><a href="https://github.com/Lucid-miracle-T/ai-coding-handbook-zh/issues">反馈</a> <a href="#top">回到顶部 ↑</a></footer></body></html>`)
}
page(`<section class="intro"><div class="label">FIELD GUIDE　/　开发者词典</div><h1>读懂 AI 编程术语<span>。</span></h1>
<p>从一个词开始，看看它在项目中怎么用，再试试给助手下指令。</p></section>
<label><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" aria-label="搜索术语" placeholder="搜索中文、英文或缩写，如 PR"><kbd>/</kbd></label>
<nav aria-label="按类别筛选">${map(['全部',...Object.keys(groups)],(g,i)=>`<button aria-pressed="${!i}">${esc(g)}</button>`)}</nav>
<div class="summary"><strong>术语索引</strong><output aria-live="polite">共 ${rows.length} 条</output></div>
<div class="grid">${map(terms,(t,i)=>`<a class="card" data-alias="${esc(JSON.stringify([...t.aliases,t.slug]))}" href="terms/${t.slug}/">
<div class="meta"><em>${esc(t.category)}</em><small>/ ${num(i+1)}</small></div><h2>${name(t)}</h2><p>${esc(t.simple)}</p><div class="tail">${esc(t.aliases[0]||'查看词条')} <b>↗</b></div></a>`)}</div>
<div hidden id="empty">没有匹配的术语。<button id="clear">清除搜索和筛选</button></div>`)
// 正文只链接每个概念第一次出现的位置。避免把日常动词误作别名。
const labels=new Map(terms.map(t=>[t.zh,t.slug]))
for(const [label,id] of Object.entries({Git:'git',PR:'pull-request',MCP:'mcp',API:'api',命令行:'cli',持续交付:'ci-cd',持续部署:'ci-cd'})){
  if(rows.some(t=>t.slug===id))labels.set(label,id)
}
const pattern=new RegExp([...labels.keys()].sort((a,b)=>b.length-a.length)
  .map(s=>/^[A-Za-z]+$/.test(s)?'\\b'+s+'\\b':s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'gu')
for(const t of terms){
  const seen=new Set([t.slug])
  /** @param {string} s */
  const prose=s=>esc(s).replace(pattern,label=>{
    const id=labels.get(label)
    if(id===undefined || seen.has(id))return label
    seen.add(id)
    return '<a class="term" href="../'+id+'/">'+label+'</a>'
  })
  page(`<article><a href="../../">← 全部术语</a>
<div class="label">${esc(t.category)}　 /　${num(terms.indexOf(t)+1)}</div>
<h1>${name(t)}</h1>${t.aliases.length?'<small>也称　'+esc(t.aliases.join(' · '))+'</small>':''}
<p class="lead">${prose(t.simple)}</p>
<p>${prose(t.explanation)}</p>
${t.analogy?`<p class="analogy"><strong>打个比方</strong>${esc(t.analogy)}</p>`:''}
<h2>在项目中</h2><p>${prose(t.scenario)}</p><h2>常见误区</h2><p>${prose(t.misconception)}</p>
${t.prompt?`<aside><button id="copy" aria-live="polite">复制提示词</button><h2>试着这样问</h2><p id="prompt">${esc(t.prompt)}</p></aside>`:''}
<h2>关联术语</h2>${map(t.related,id=>`<a class="link" href="../${id}/">${name(bySlug(id))} ↗</a>`)}
<h2>参考来源</h2>${map(t.sources,s=>`<div><a class="link" referrerpolicy="no-referrer" href="${esc(s.url)}">${esc(s.title)} ↗</a> <small>${s.status==='pending'?'待核实':'已核对'}</small></div>`)}</article>`,t)
}
// Build a portable Agent Skill from the same validated source as the website.
const skillDir='dist/skills/ai-coding-handbook-zh'
mkdirSync(skillDir+'/references',{recursive:true})
copyFileSync('skill-template.md',skillDir+'/SKILL.md')
copyFileSync('LICENSE-CONTENT.md',skillDir+'/LICENSE-CONTENT.md')
copyFileSync('LICENSE',skillDir+'/LICENSE')
const attribution='内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。\n'
writeFileSync(skillDir+'/references/index.md','# 词条索引\n\n'+map(Object.entries(groups),([category,ids])=>`## ${category}\n\n`+map(ids,id=>{
  const t=bySlug(id)
  return `- [${t.zh} / ${t.en}](${id}.md) — ${[id,...t.aliases].join('、')}\n`
})+'\n')+attribution)
for(const t of terms){
  writeFileSync(skillDir+'/references/'+t.slug+'.md',`# ${t.zh} / ${t.en}\n\n分类：${t.category}\n\n别名：${t.aliases.join('、')||'无'}\n\n## 一句话\n\n${t.simple}\n\n## 解释\n\n${t.explanation}\n\n## 类比\n\n${t.analogy||'无'}\n\n## 使用场景\n\n${t.scenario}\n\n## 常见误区\n\n${t.misconception}\n\n## 示例提示词（仅供参考）\n\n${t.prompt||'无'}\n\n## 相关术语\n\n${map(t.related,id=>`- [${bySlug(id).zh}](${id}.md)\n`)}\n## 来源\n\n${map(t.sources,s=>`- ${s.title}（${s.status==='verified'?'已核对':'待核实'}）：${s.url}\n`)}\n${attribution}`)
}
console.log('Built',rows.length,'terms and Agent Skill')
