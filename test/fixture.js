// 在临时目录内运行，避免使用正式数据。
import {mkdtempSync,writeFileSync,copyFileSync,mkdirSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {resolve} from 'node:path'
const cwd=mkdtempSync('./.fixture-')
for(const f of ['LICENSE','build.js','app.js','style.css','validate.js','package.json'])copyFileSync(f,cwd+'/'+f)
mkdirSync(cwd+'/content')
import {groups,sample} from './sample.js'
writeFileSync(cwd+'/catalog.json',JSON.stringify(groups))
writeFileSync(cwd+'/content/terms.json',JSON.stringify(sample))
for(const f of ['build.js',resolve('test/core.test.js')])execFileSync(process.execPath,[f],{cwd,stdio:'inherit'})
