// 在临时目录内运行，避免使用正式数据。
import {mkdtempSync,writeFileSync,copyFileSync,mkdirSync,rmSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {resolve} from 'node:path'
import {groups,sample} from './sample.js'
const cwd=mkdtempSync('./.fixture-')
try {
  for(const f of ['LICENSE','LICENSE-CONTENT.md','skill-template.md','build.js','app.js','style.css','validate.js','package.json'])copyFileSync(f,cwd+'/'+f)
  mkdirSync(cwd+'/content')
  writeFileSync(cwd+'/catalog.json',JSON.stringify(groups))
  writeFileSync(cwd+'/content/terms.json',JSON.stringify(sample))
  for(const f of ['build.js',resolve('test/core.test.js')])execFileSync(process.execPath,[f],{cwd,stdio:'inherit'})
} finally {
  rmSync(cwd,{recursive:true,force:true})
}
