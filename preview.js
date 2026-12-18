import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
import {pathToFileURL} from 'node:url'
export const prefix='/ai-coding-handbook-zh/'
export function serve(port=0){
  return createServer(async(req,res)=>{
    let path=req.url.split('?')[0]
    if(path==='/'){res.writeHead(302,{location:prefix});return res.end()}
    if(path.endsWith('/'))path+='index.html'
    const file=path.slice(prefix.length)
    const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript'}[extname(file)]
    if(path.startsWith(prefix)&&mime&&/^[a-z0-9/-]+\.[a-z]+$/.test(file)){
      try {
        const body=await readFile('dist/'+file)
        res.setHeader('Content-Type',mime+'; charset=utf-8')
        return res.end(body)
      } catch {}
    }
    res.writeHead(404);res.end()
  }).listen(port,'127.0.0.1')
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
  serve(4173)
  console.log('http://127.0.0.1:4173'+prefix)
}
