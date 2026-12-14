import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {gunzipSync} from 'node:zlib'
import {load} from 'cheerio'
import {parse} from 'yaml'
import {parse as csv} from 'csv-parse/sync'

function ensure(ok,msg){if(!ok)throw Error(msg)}
function files(dir){
 ensure(!fs.lstatSync(dir).isSymbolicLink(),'拒绝目录链接 '+dir)
 return fs.readdirSync(dir,{withFileTypes:true}).flatMap(f=>{
  const path=dir+'/'+f.name
  ensure(!f.isSymbolicLink(),'拒绝链接 '+path)
  return f.isDirectory()?files(path):[path]
 })
}
const deny=/(?:^|[\/\\])(?:\.?private|_drafts|\.env)(?:[\/\\.]|$)|status:\s*['"]?(?:private|draft)\b|PZ_PRIVATE_ONLY/i
const hash=b=>createHash('sha256').update(b).digest('hex')
const local=new Set()
if(fs.existsSync('../private'))for(const file of files('../private'))local.add(hash(fs.readFileSync(file)))
function inspect(file){
 let b=fs.readFileSync(file)
 ensure(!local.has(hash(b))&&!deny.test(file),'疑似私有文件 '+file)
 if(b[0]===31&&b[1]===139)b=gunzipSync(b)
 ensure(!deny.test(b.toString()),'私有标记 '+file)
}
const tracked=execFileSync('git',['-C','..','ls-files','-z'],{encoding:'utf8'}).split('\0')
ensure(!tracked.some(p=>deny.test(p)),'发现受版本控制的私有路径')
const items=new Map()
const ids=new Set(csv(fs.readFileSync('static/datasets.csv'),{columns:true}).map(d=>d.id))
for(const p of files('content')){
 ensure(/^content\/[a-z0-9]+(-[a-z0-9]+)*\.md$/.test(p),'使用小写英文、数字和连字符 '+p)
 inspect(p)
 const id=p.slice(8,-3)
 const data=parse(fs.readFileSync(p,'utf8').split(/^---\s*$/m)[1]||'')
 ensure(data?.status==='public'&&data.title&&data.type&&data.description&&/^\d{4}-\d\d-\d\d$/.test(data.date)&&new Date(data.date).toISOString().startsWith(data.date),'检查必填字段和公开状态 '+p)
 ensure(!ids.has(id)&&(!['resume-algo','resume-backend'].includes(id)||data.type==='cv')&&(data.type!=='cv'||id.startsWith('resume-')),'保留或重复 URL '+id)
 items.set(id,data)
}
for(const [id,d] of items)for(const key of d.related||[])ensure(items.has(key),'无效关联 '+id+' → '+key)
for(const p of files('static')){
 ensure(/^static\/(datasets\.csv|LICENSE|CITATION\.cff|img\/[a-zA-Z0-9_/-]+\.(png|jpe?g|webp|gif|avif)|img\/avatar\.svg)$/.test(p),'未允许的资源 '+p)
 inspect(p)
}
for(const p of files('src'))inspect(p)
console.log('公开内容与隐私预检通过',items.size)
if(!process.argv[2])process.exit(0)
const paths=files('dist')
const pages=new Map()
for(const p of paths){
 inspect(p)
 if(p.endsWith('.html'))pages.set(p,load(fs.readFileSync(p,'utf8')))
}
for(const p of ['rss.xml','sitemap-index.xml','pagefind/pagefind.js','404.html',...Array.from(ids,id=>'datasets/'+id+'/index.html')])ensure(paths.includes('dist/'+p),'缺少 '+p)
for(const [p,$] of pages){
 const base=new URL(p.slice(4),'https://zhepeng-code.github.io')
 for(const el of $('[href],[src]')){
 const raw=el.attribs.href??el.attribs.src
 const url=new URL(raw,base)
 ensure(raw&&['https:','http:','mailto:','tel:','data:'].includes(url.protocol),'链接格式错误 '+p)
 if(url.origin!==base.origin)continue
 const to='dist'+decodeURIComponent(url.pathname)+(url.pathname.endsWith('/')?'index.html':'')
 ensure(paths.includes(to),'断链 '+p+' → '+raw)
 if(url.hash&&pages.has(to))ensure(pages.get(to)('[id]').toArray().some(n=>n.attribs.id===decodeURIComponent(url.hash.slice(1))),'无效锚点 '+p+' '+raw)
 }
}
console.log('产物、链接与隐私检查通过',pages.size,'HTML',paths.length,'files')