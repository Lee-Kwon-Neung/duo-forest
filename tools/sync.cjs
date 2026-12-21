'use strict'
// Standalone on Node.js. All state and backups are outside Tomcat and the Git tree.
const fs=require('node:fs'), path=require('node:path'),crypto=require('node:crypto'),os=require('node:os')
const {spawnSync}=require('node:child_process')
const root=path.resolve(__dirname,'..'), meta=path.join(root,'.git'), live='C:/Program Files/Apache Software Foundation/Tomcat 10.1/webapps/duo'
const kit=path.join(os.homedir(),'Documents/Codex/DuoStudio/GitHub')
const action=process.argv[2],gitExe=path.join(kit,'git/cmd/git.exe'),ghExe=path.join(kit,'bin/gh.exe')
process.env.GH_CONFIG_DIR=path.join(kit,'profile')
process.chdir(root)
const log=console.log,fail=m=>{throw Error(m)}
function run(bin,args,optional=false,input=null){
 const env={...process.env,GIT_TERMINAL_PROMPT:'0',GH_PROMPT_DISABLED:'1',GH_NO_UPDATE_NOTIFIER:'1'}
 for(const k of ['GIT_DIR','GIT_INDEX_FILE','GIT_WORK_TREE','GIT_OBJECT_DIRECTORY','GIT_COMMON_DIR','GIT_CONFIG_COUNT','GH_TOKEN','GITHUB_TOKEN'])delete env[k]
  if(bin===gitExe&&args.some(x=>['push','ls-remote','fetch'].includes(x))&&authHeader){
   env.GIT_CONFIG_COUNT='1';env.GIT_CONFIG_KEY_0='http.https://github.com/.extraheader';env.GIT_CONFIG_VALUE_0=authHeader
   for(let k of Object.keys(env))if(k.startsWith('GIT_TRACE')||k==='GIT_CURL_VERBOSE')delete env[k]
 }
 const r=spawnSync(bin,args,{env,windowsHide:true,input,maxBuffer:64*1024*1024,timeout:300000})
 if(r.error)fail(r.error.message)
 if(r.status!==0){if(optional)return null;fail((r.stderr.toString()||'실행 실패 '+args[0]).trim().replace(/https:\/\/[^/\s]+@/gi,'https://***@'))}
 return r.stdout
}
const opt=['-c','core.autocrlf=false','-c','core.hooksPath=.git/duo-no-hooks','-c','credential.helper=','-c','http.followRedirects=false']
const raw=(...a)=>run(gitExe,opt.concat(a)),git=(...a)=>raw(...a).toString().trimEnd(),gh=(...a)=>run(ghExe,a).toString().trim()
const list=b=>b.toString().split('\0').filter(Boolean)
const assets=new Set(JSON.parse(fs.readFileSync('tools/assets.json','utf8')))
const docs=/^(README|AGENTS|CHANGELOG|GAME_DESIGN|DEV_STATUS|DATABASE|TEST_REPORT|SIZE_REPORT)\.md$/
function allowed(n){
 if(n.includes('\\')||n.includes(':')||n.split('/').some(x=>!x||x==='..'||/[. ]$/.test(x)||/^(CON|AUX|PRN|NUL|COM[0-9]|LPT[0-9])(?:\.|$)/i.test(x)))return false
 if(docs.test(n)||/^(?:\.gitignore|\.gitattributes|(?:push|pull|rollback|check|apply|setup)\.bat|tools\/(?:sync.cjs|assets.json)|tests\/[\w-]+\.cjs|art\/(?:Fable.blend|sculpt.py))$/.test(n))return true
 if(!n.startsWith('webapp/'))return false
 let r=n.slice(7)
 if(!/^[a-zA-Z0-9가-힣_-][a-zA-Z0-9가-힣._\/-]*$/.test(r)||/(?:^|\/)(?:\.|WEB-INF|META-INF|node_modules|uploads?|backups?|temp|saves?|private|logs?|secrets?|tokens?|invite|wedding|credentials?|password|accounts?|\.env)(?:[./_-]|$)/i.test(r))return false
 return /\.(?:js|html|css|jsp)$/i.test(r)||assets.has(r)&&/\.(?:mp3|wav|webp|png|svg|md|txt)$/i.test(r)
}
function check(n,b){
 if(!allowed(n))fail('허용되지 않은 경로 '+n)
 if(!b)return
 if(b.length>25*1024*1024)fail('25 MiB 초과. LFS 적용 검토 필요 '+n)
 if(/\.(?:wav|webp|png|mp3|blend)$/.test(n))return
 let text=b.toString()
 if(text.includes('\ufffd')||text.includes('\0')||/(?:-----BEGIN (?:[A-Z ]+ )?PRIVATE KEY-----|gh[pousr]_[a-zA-Z0-9]{24,}|github_pat_[a-zA-Z0-9_]{18,}|sk-[A-Za-z0-9_-]{24,}|\bAKIA[A-Z0-9]{16}\b|https?:\/\/[^/\s"'<>]+:[^/\s"'<>]+@|jdbc:\w+:\/\/|(?:api[_-]?key|password|passwd|access[_-]?token|secret|authorization|invite[_-]?code)\s*[:=]\s*['"][^'"\r\n]{5,}['"])/i.test(text))fail('민감정보 또는 인코딩 확인 필요 '+n)
}
function ensure(base,n){
 check(n)
 let p=base
 for(const part of (base===live?n.slice(7):n).split('/')){
 p=path.join(p,part)
 let st=fs.lstatSync(p,{throwIfNoEntry:false});if(st?.isSymbolicLink())fail('링크 경로 차단 '+n)
 }
 return p
}
function walk(dir=live,rel='',files=[]){
 for(const e of fs.readdirSync(dir,{withFileTypes:true})){
 let r=rel+e.name
 if(/^(?:WEB-INF|META-INF|node_modules|private|uploads?|logs?|temp|backups?|saves?|\.|secrets?)(?:\/|$)/i.test(r)||e.name.startsWith('.'))continue
 if(e.isSymbolicLink())fail('배포 경로의 링크를 확인하세요 '+r)
 if(e.isDirectory())walk(path.join(dir,e.name),r+'/',files)
 else if(allowed('webapp/'+r))files.push('webapp/'+r)
 }
 return files
}
const jdbc='__DUO_LOCAL_JDBC__',jdbcPattern=/jdbc:[a-z0-9]+:\/\/[^"\r\n]+/gi
function read(base,n){
 let f=ensure(base,n);if(!fs.existsSync(f))return null
 let b=fs.readFileSync(f)
 if(base===live&&n.endsWith('.jsp'))b=Buffer.from(b.toString().replace(jdbcPattern,jdbc))
 check(n,b);return b
}
function materialize(n,b){
 if(!b||!n.endsWith('.jsp'))return b
 let f=ensure(live,n),local=fs.existsSync(f)?fs.readFileSync(f,'utf8').match(jdbcPattern)||[]:[]
 let i=0,s=b.toString().replaceAll(jdbc,()=>local[i++]||fail('로컬 JDBC 주소가 필요합니다 '+n))
 if(i!==local.length)fail('JDBC 설정 수 변경 차단 '+n)
 return Buffer.from(s)
}
function oid(b){return b&&crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')}
function tree(ref){
 let m=new Map(),seen=new Set()
 for(let item of list(raw('ls-tree','-rz',ref))){
 let [tag,n]=item.split('\t'),[mode,type,id]=tag.split(' ')
 if(type!=='blob'||!['100644','100755'].includes(mode)||seen.has(n.toLowerCase())||item.split('\t').length!==2)fail('특수 파일/중복 이름 차단 '+n)
 check(n);m.set(n,id);seen.add(n.toLowerCase())
 }
 return m
}
const blob=(n,id)=>{if(!id)return null;let b=raw('cat-file','blob',id);check(n,b);return b}
const status=()=>git('status','--porcelain=v1','--untracked-files=all')
function review(old){
 let a=new Map(),names=new Set([...walk(),...old.keys(),...list(raw('ls-files','-z','--cached','--others','--exclude-standard'))])
 for(let n of names){
 check(n)
 let repo=read(root,n),r=oid(repo),o=old.get(n)||null
 if(!n.startsWith('webapp/')){if(r!==o)a.set(n,{dest:'git',b:repo,from:o});continue}
 let src=read(live,n),s=oid(src)
 if(r===o&&s===o)continue
 if(r!==o&&s!==o&&s!==r)fail('양쪽에서 다르게 수정됨. 양쪽을 확인하세요 '+n)
 let dest=r===s?'git':r===o?'repo':'tomcat',b=dest==='repo'?src:repo
 if(!o&&dest==='repo'&&run(gitExe,opt.concat('check-ignore','--no-index',n),true))fail('제외 파일 '+n)
 a.set(n,{dest,b,from:o})
 }
 return a
}
function display(plan){
 log('\n변경 검토  '+plan.size+'개')
 for(let [n,c] of plan)log((c.b?(c.from?'수정':'추가'):'삭제')+' '+n+'  '+({tomcat:'→ Tomcat',repo:'→ 공유 폴더',git:'Git 기록'}[c.dest]))
 log('제외  WEB-INF 전체, 초대 코드, 웨딩 사진, 접속 설정, DB와 저장 파일, 임시 파일, 목록 밖 리소스')
 let ignored=list(raw('ls-files','--others','--ignored','--exclude-standard','-z'))
 if(ignored.length)log('공유 폴더 내부 제외 목록\n'+ignored.join('\n'))
}
function confirm(q){
 log('\n'+q+'  계속하려면 YES 입력')
 let a=Buffer.alloc(1),s=''
 while(fs.readSync(0,a,0,1,null)&&a[0]!==10)s+=a.toString()
 if(s.trim()!=='YES')fail('사용자가 취소했습니다.')
}
function write(f,b){
 if(!b){fs.unlinkSync(f);return}
 fs.mkdirSync(path.dirname(f),{recursive:true})
 let tmp=f+'.'+crypto.randomUUID()+'.tmp'
 try{fs.writeFileSync(tmp,b,{flag:'wx'});fs.renameSync(tmp,f)}finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp)}
}
function deploy(plan,finish){
 let dir=path.join(meta,'duo-backups',new Date().toISOString().replace(/[:.]/g,'-')),jobs=[],done=[]
 for(let [n,c] of plan){
 if(c.dest==='git')continue
 let base=c.dest==='repo'?root:live,f=ensure(base,n)
 if(oid(read(base,n))!==c.from)fail('검토 중 파일이 변경됐습니다 '+n)
 let b=base===live?materialize(n,c.b):c.b,prev=fs.existsSync(f)?fs.readFileSync(f):null
 jobs.push({n,f,b,prev})
 }
 if(jobs.length){
 fs.mkdirSync(dir,{recursive:true})
 for(let {n,prev} of jobs)if(prev)write(path.join(dir,n),prev)
 fs.writeFileSync(path.join(dir,'files.json'),JSON.stringify(jobs.map(x=>[x.n,x.f,oid(x.prev),oid(x.b)])))
 log('변경 전 백업 '+dir)
 }
 try{
 for(let j of jobs){
 if(oid(fs.existsSync(j.f)?fs.readFileSync(j.f):null)!==oid(j.prev))fail('동시 수정 차단 '+j.n)
 write(j.f,j.b);done.push(j)
 if(oid(fs.existsSync(j.f)?fs.readFileSync(j.f):null)!==oid(j.b))fail('복사 검증 실패 '+j.n)
 }
 finish()
 }catch(e){
 for(let j of done.reverse())try{if(oid(fs.existsSync(j.f)?fs.readFileSync(j.f):null)===oid(j.b))write(j.f,j.prev);else log('동시 수정 보존 '+j.f)}catch{log('백업 확인 필요 '+j.f)}
 throw e
 }
}

let authHeader,publicRepo=false
function remote(){
 const url=git('remote','get-url','origin')
 if(!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\.git$/.test(url)||git('remote','get-url','--push','--all','origin')!==url)fail('GitHub 원격 주소 확인 필요')
 let name=url.slice(19,-4)
 const info=JSON.parse(gh('api','repos/'+name))
 publicRepo=info.visibility==='public' && info.private===false && name.toLowerCase()==='lee-kwon-neung/duo-forest'
 if((!info.private&&!publicRepo)||info.full_name.toLowerCase()!==name.toLowerCase())fail('허용된 저장소가 아닙니다.')
  authHeader='Authorization: Basic '+Buffer.from('x-access-token:'+gh('auth','token','--hostname','github.com')).toString('base64')
 log((publicRepo?'Public · 누구나 볼 수 있습니다 · ':'Private · ')+info.full_name)
}
function fetchTip(){
 remote()
 if(!git('ls-remote','--heads','origin','refs/heads/main'))return null
 git('fetch','--no-tags','origin','refs/heads/main:refs/remotes/origin/main')
 return git('rev-parse','refs/remotes/origin/main')
}
function ancestor(a,b){return run(gitExe,opt.concat('merge-base','--is-ancestor',a,b),true)!==null}
function audit(range){
 let ids=new Set()
 for(let rev of git('rev-list',range).split('\n').filter(Boolean)){
 const files=tree(rev)
 for(let [n,id] of files)if(!ids.has(id)&&!/\.(wav|mp3|webp|blend|png)$/i.test(n)){if(oid(read(root,n))!==id)blob(n,id);ids.add(id)}
 }
 for(let row of git('rev-list','--objects',range,'--no-object-names').split('\n').filter(Boolean))ids.add(row)
 if(ids.size){
 let sizes=run(gitExe,opt.concat('cat-file','--batch-check=%(objectsize)'),false,[...ids].join('\n')+'\n').toString()
 if(sizes.trim().split('\n').some(v=>!Number.isFinite(+v)||+v>25*1024*1024))fail('공유 이력의 대형 파일을 검토하세요.')
 }
}
function upload(head,tip){
 if(tip===head)return log('이미 최신입니다.')
 if(tip&&!ancestor(tip,head))fail('원격에 다른 변경이 있습니다. 강제 업로드하지 않습니다.')
 let range=tip?tip+'..'+head:head
 audit(range);log(git('log','--oneline',range))
 if(tip)log(git('diff','--stat',tip,head))
 const wasPublic=publicRepo;confirm(publicRepo?'위 커밋과 파일이 인터넷에 공개됩니다. 업로드할까요?':'위 커밋을 비공개 저장소에 업로드할까요?')
 remote();if(publicRepo!==wasPublic)fail('공개 설정이 바뀌었습니다. 다시 확인하세요.');git('push','--porcelain','origin',head+':refs/heads/main')
 if(git('ls-remote','origin','refs/heads/main').split(/\s/)[0]!==head)fail('원격 결과 재확인 필요')
 git('branch','--set-upstream-to=origin/main','main')
 log('업로드 검증 완료 '+head.slice(0,10))
}
function setup(head){
 if(git('remote').split('\n').includes('origin'))return upload(head,fetchTip())
 let user=gh('api','user','--jq','.login'),repo=user+'/duo-forest'
 if(!/^[a-zA-Z0-9-]+$/.test(user))fail('GitHub 계정 확인 필요')
 confirm(repo+' 이름으로 새 Private 저장소를 만들까요?')
 gh('repo','create',repo,'--private')
 git('remote','add','origin','https://github.com/'+repo+'.git')
 upload(head,fetchTip())
}
function execute(){
 if(!fs.existsSync(meta)||!fs.existsSync(live+'/index.html'))fail('저장소 또는 Tomcat 경로를 확인하세요.')
 if(git('branch','--show-current')!=='main'||['MERGE_HEAD','REVERT_HEAD','CHERRY_PICK_HEAD','rebase-merge','rebase-apply','index.lock'].some(k=>fs.existsSync(path.join(meta,k))))fail('main 브랜치 또는 진행 중인 Git 작업을 확인하세요.')
 let head=git('rev-parse','--verify','HEAD'),old=tree(head),p=review(old)
 display(p)
 if(action==='check'){log(status()||'Git 작업 폴더 변경 없음');return}
 if(git('diff','--cached','--name-only'))fail('이미 스테이지된 변경이 있어 중단했습니다.')
 if(action==='setup'){if(status()||p.size)fail('최초 연결은 기준 커밋과 일치할 때만 가능합니다.');return setup(head)}
 if(action==='apply'||action==='push'){
 let tip=action==='push'?fetchTip():null
 if(tip&&!ancestor(tip,head))fail('원격이 앞서거나 분기됨. 변경을 보존하고 중단합니다.')
 if(p.size){
 confirm(action==='apply'?'위 변경을 로컬끼리 동기화할까요? GitHub에는 연결하지 않습니다.':'동기화하고 로컬 커밋을 만들까요?')
 let second=review(old)
 if(second.size!==p.size||[...p].some(([n,c])=>c.dest!==second.get(n)?.dest||oid(c.b)!==oid(second.get(n)?.b)))fail('검토 중 변경이 생겼습니다.')
 deploy(p,()=>{})
 if(action==='push'){
 for(let [n,c] of p)if(oid(read(root,n))!==oid(c.b))fail('작업 폴더가 변경됐습니다 '+n)
 git('add','-A','--',...p.keys())
 let idx=tree(git('write-tree'))
 for(let n of new Set([...old.keys(),...idx.keys(),...p.keys()])){
 let expected=p.has(n)?oid(p.get(n).b):old.get(n)||null
 if((idx.get(n)||null)!==expected)fail('인덱스가 검토 결과와 다릅니다 '+n)
 }
 git('commit','-m','Duo update '+new Date().toISOString().slice(0,16)+' · '+p.size+' files')
 head=git('rev-parse','HEAD')
 }
 }
 if(action==='push')return upload(head,tip)
 return log('로컬 반영 완료. GitHub 전송 없음.')
 }
 if(!['pull','rollback'].includes(action))fail('잘못된 동작')
 if(status()||p.size)fail('미반영 변경이 있습니다. 덮어쓰지 않고 중단합니다.')
 let target
 if(action==='pull'){
 target=fetchTip()
 if(!target)fail('원격 main이 없습니다.')
 if(target===head)return log('최신 버전입니다.')
 if(!ancestor(head,target))fail('로컬 커밋이 앞서거나 분기됐습니다. 자동 병합하지 않습니다.')
 }else{
 if(!run(gitExe,opt.concat('rev-parse','--verify','HEAD^'),true))fail('이전 커밋이 없습니다.')
 target=git('rev-parse','HEAD^')
 }
 let next=tree(target),changes=new Map()
 if(action==='pull')audit(head+'..'+target)
 for(let n of new Set([...old.keys(),...next.keys()])){
 let id=next.get(n),prev=old.get(n)
 if(id===prev)continue
 if(!prev&&fs.existsSync(ensure(root,n)))fail('추적되지 않은 로컬 파일 보호 '+n)
 let b=blob(n,id)
 if(n.startsWith('webapp/'))changes.set(n,{dest:'tomcat',from:prev||null,b})
 }
 log(git('diff','--stat',head,target))
 confirm(action==='rollback'?'한 단계 전 내용으로 복구 커밋을 만들까요? GitHub에는 전송하지 않습니다.':'검토한 최신 소스를 반영할까요?')
 if(status()||git('rev-parse','HEAD')!==head||review(old).size)fail('검토 중 변경이 생겼습니다.')
 if(action==='rollback')target=git('commit-tree',git('rev-parse',target+'^{tree}'),'-p',head,'-m','Restore previous version before '+head.slice(0,10))
 deploy(changes,()=>{git('merge','--ff-only',target)})
 if(review(tree(target)).size||status())fail('반영 후 변경이 발견됐습니다. 백업과 Git 상태를 확인하세요.')
 log('로컬 반영 검증 완료 '+target.slice(0,10))
}
function vault(open){
 const script=`
 $ErrorActionPreference='Stop'
 Add-Type -AssemblyName System.Security
 $f=Join-Path $env:GH_CONFIG_DIR 'hosts.yml'
 $v=Join-Path $env:GH_CONFIG_DIR 'auth.dpapi'
 if($env:DUO_OPEN -eq '1'){
   if((Test-Path -LiteralPath $v) -and !(Test-Path -LiteralPath $f)){
     $b=[Security.Cryptography.ProtectedData]::Unprotect([IO.File]::ReadAllBytes($v),$null,'CurrentUser')
     [IO.File]::WriteAllBytes($f,$b)
   }
 }elseif(Test-Path -LiteralPath $f){
   $b=[IO.File]::ReadAllBytes($f)
   if(!$b.Length){throw 'empty'}
   $tmp=$v+'.new'
   [IO.File]::WriteAllBytes($tmp,[Security.Cryptography.ProtectedData]::Protect($b,$null,'CurrentUser'))
   $c=[Security.Cryptography.ProtectedData]::Unprotect([IO.File]::ReadAllBytes($tmp),$null,'CurrentUser')
   if([Convert]::ToBase64String($b) -cne [Convert]::ToBase64String($c)){throw 'verify'}
   if(Test-Path -LiteralPath $v){[IO.File]::Replace($tmp,$v,$v+'.bak')}else{[IO.File]::Move($tmp,$v)}
   Remove-Item -LiteralPath $f
 }`
 const r=spawnSync('powershell.exe',['-NoProfile','-NonInteractive','-Command',script],{windowsHide:true,env:{...process.env,DUO_OPEN:open?'1':'0'}})
 if(r.status!==0)fail('GitHub 인증 파일 보호 처리 실패. profile 폴더를 확인하세요.')
}
if(require.main===module){
 const lock=path.join(meta,'duo-sync.lock')
 const needsProfile=['push','pull','setup','auth'].includes(action)
 let locked=false
 try{
  fs.mkdirSync(lock);locked=true
  if(needsProfile)vault(true)
  if(action==='auth')log(gh('api','user','--jq','.login'))
  else execute()
 }
 catch(e){console.error('\n[실패] '+(e.code==='EEXIST'&&!locked?'실행 중인 동기화 작업을 확인하세요.':e.message));process.exitCode=1}
 finally{
  if(locked){
   try{if(needsProfile)vault(false)}catch(e){console.error(e.message);process.exitCode=1}
   fs.rmdirSync(lock)
  }
 }
}
module.exports={walk,read,live,root,check,ensure,deploy,oid}

