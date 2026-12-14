import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createInterface} from 'node:readline/promises'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',stdio:['ignore','pipe','inherit']}).trimEnd()
const npm=(...args)=>execFileSync(process.platform==='win32'?'cmd.exe':'npm',process.platform==='win32'?['/d','/c','npm.cmd',...args]:args,{cwd:'site',stdio:'inherit'})
const check=(v,m)=>{if(!v)throw Error(m)}
const target='git@github.com:ZhePeng-code/zhepeng-code.github.io.git'
function assertRepo(){
 check(git('branch','--show-current')==='main','请先切换到 main。')
 check(git('remote','get-url','--push','--all','origin')===target&&git('remote','get-url','origin')===target,'远程地址不匹配，停止。')
 check(!git('diff','--cached','--name-only'),'暂存区已有修改，请先单独处理。')
}
function snapshot(){
 const paths=git('ls-files','--modified','--others','--exclude-standard','-z','--deduplicate').split('\0').filter(Boolean).sort()
 return paths.map(p=>{
 const allowed=/^(?:publish\.(bat|mjs)|preview\.bat|README\.md|\.gitignore|\.github\/workflows\/pages\.yml|site\/(?:package(?:-lock)?\.json|astro\.config\.mjs|scripts\/check\.mjs|content\/[a-z0-9-]+\.md|static\/(?:CITATION\.cff|LICENSE|datasets\.csv|img\/[\w/-]+\.(?:png|jpe?g|webp|avif|gif)|img\/avatar\.svg)|src\/(?:[\w-]+\.(?:astro|css|ts)|content\.config\.ts|pages\/[\w.\[\]-]+\.(?:astro|ts))|templates\/[\w-]+\.md))$/
 check(allowed.test(p),'发现未获准发布的文件，请移出或单独审核 '+p)
 if(!fs.existsSync(p))return [p,'删除']
 check(fs.lstatSync(p).isFile(),'不支持文件链接 '+p)
 return [p,createHash('sha256').update(fs.readFileSync(p)).digest('hex')]
 })
}
async function run(){
 check(Number(process.versions.node.split('.')[0])>=24,'请安装 Node.js 24 LTS 或更高版本。')
 assertRepo()
 const before=snapshot()
 if(!fs.existsSync('site/node_modules/.bin/astro')||before.some(([p])=>p==='site/package-lock.json'&&git('ls-files','--',p)))npm('ci')
 npm('run','build')
 check(JSON.stringify(snapshot())===JSON.stringify(before),'构建期间文件发生变化，请重试。')
 console.log(git('-c','core.quotepath=false','status','--short','-uall'))
 if(process.argv.includes('--check'))return console.log('本地检查完成，未暂存、提交或推送。')
 git('fetch','origin','main')
 git('merge-base','--is-ancestor','origin/main','HEAD')
 const ahead=git('rev-list','--count','origin/main..HEAD')
 if(ahead!=='0'){
  check(ahead==='1'&&git('log','-1','--format=%s').startsWith('Publish research hub ')&&!before.length,'存在其他本地提交，请先人工核对。')
  console.log('上次待推送的提交',git('show','--stat','--oneline','HEAD'))
 }else if(!before.length)return console.log('没有新内容。')
 console.log('目标 '+target+' main。请确认 Pages 来源已切换为 GitHub Actions，并核对以上文件均可公开。')
 const rl=createInterface({input:process.stdin,output:process.stdout})
 const answer=await rl.question('输入 PUBLISH 继续，直接回车取消：')
 rl.close()
 if(answer!=='PUBLISH')return console.log('已取消。')
 assertRepo()
 check(JSON.stringify(snapshot())===JSON.stringify(before),'确认期间文件发生变化，请重试。')
 if(before.length){
  git('--literal-pathspecs','add','--',...before.map(([p])=>p))
  check(!git('diff','--name-only'),'工作区有新变动，请核对暂存区。')
  git('commit','-m','Publish research hub '+new Date().toISOString())
 }
 git('push','origin','HEAD:refs/heads/main')
 console.log('已推送。请查看 Actions 部署结果，成功后访问 https://zhepeng-code.github.io/')
}
run().catch(err=>{console.error('发布停止。',err.message,'如涉及 Git，请检查 SSH 权限、网络及远程分支是否领先。未执行强制推送。');process.exitCode=1})