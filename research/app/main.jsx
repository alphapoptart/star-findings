import React from 'react'
import {createRoot} from 'react-dom/client'
import './style.css'
import initial from './public-notes.json'
const key='fieldlog-local-v1'
async function localStore(path,options){
 const saved=JSON.parse(localStorage.getItem(key)||'null')||{data:initial,rev:0}
 if(!options)return {json:()=>saved}
 const next=JSON.parse(options.body)
 if(next.rev!==saved.rev)return {ok:false,status:409}
 localStorage.setItem(key,JSON.stringify({...next,rev:next.rev+1}))
 return {ok:true}
}
import {useState,useEffect} from 'react'
import {FolderOpen,Database,FlaskConical,ScanEye,ArrowLeftRight,Lightbulb,Plus,Search,LayoutGrid,List,LockKeyhole,Menu,X,Pencil,Copy,Download,CheckCheck,ChevronRight,FileText,ListChecks,Scale,ShieldCheck,SlidersHorizontal,BookOpen} from 'lucide-react'
const seeds=[]
const decisions=['Open','Confirmed','Rejected'], systems=['Tower','Mini']
const spec={
Project:['Projects',FolderOpen,decisions],
Observation:['Observations',ScanEye,['Unverified','Verified','Rejected']],
Hypothesis:['Hypotheses',Scale,decisions],
Finding:['Findings',Lightbulb,decisions],
Dataset:['Datasets',Database,['Unchecked','Fully public']],
Test:['Tests',FlaskConical,['Planned','Running','Reported','Passed','Failed','Inconclusive']],
'Next step':['Next steps',ListChecks,['Open','Done']],
Handoff:['Handoffs',ArrowLeftRight,['Ready','Received','Completed']]}
const types=Object.keys(spec), labels=['River','Meteors','Stars','Waveforms','Sphere','Transit']
const valid=s=>{try{return ['https:','http:'].includes(new URL(s).protocol)}catch{return false}}
const count=(p,t)=>p.rows.filter(r=>r.type===t).length
function report(p){
return [p.name+' · '+p.status,p.question,p.reason,p.url,...types.slice(1,-1).flatMap(t=>p.rows.filter(r=>r.type===t&&(t!=='Next step'||r.status!=='Done')).slice(0,3).map(r=>[t+' ['+r.status+'] '+r.title,r.reason,r.url,t==='Test'&&r.method,r.output,r.against].filter(Boolean).join(' — ')))].filter(Boolean).join('\n\n')}
function Badge({status}){return <span className={'badge '+status}>{status}</span>}
export default function App(){
const [data,D]=useState(seeds),[rev,R]=useState(-1),[path,P]=useState(''),[query,Q]=useState(''),[filter,F]=useState(''),[list,L]=useState(false),[modal,M]=useState(null),[busy,B]=useState(false),[error,E]=useState(''),[menu,N]=useState(false),[copied,C]=useState(false)
useEffect(()=>{
function route(){window.scrollTo(0,0);P(decodeURIComponent(location.hash.slice(1)));Q('');F('');N(false);M(null);E('')}
route();window.addEventListener('hashchange',route)
localStore('/api').then(r=>r.json()).then(x=>{if(x.data)D(x.data);R(x.rev)}).catch(()=>R(-2))
return ()=>window.removeEventListener('hashchange',route)},[])
const [id,tab]=path.split('/'),p=data.find(x=>x.id===id),type=p?tab||'Overview':types.includes(id)?id:'Project',home=type==='Project'
const match=o=>JSON.stringify(o).toLowerCase().includes(query.toLowerCase().trim())&&(!filter||o.status===filter)
const shown=data.filter(match)
function open(x){E('');C(false);M(x)}
function edit(t,r,project=p){
open({type:t,status:spec[t][2][0],art:data.length%6,owner:project?.id,...(t==='Handoff'?{from:'Tower',notes:report(project)}:{}),...r})}
async function save(e){
e.preventDefault()
const {owner,...v}=modal
const a=data.find(x=>x.id===owner),proj=v.type==='Project'
const rows=a?.rows||[],src=rows.find(x=>x.id===v.source),linked=[a||{},...rows].filter(x=>x.source===v.id&&['Verified','Confirmed','Rejected'].includes(x.status))
const fail=s=>E(s)
if(!(proj?v.name:v.title)?.trim())return fail('Enter a title.')
if(v.type==='Test'&&v.status==='Reported'&&!v.output?.trim())return fail('Include the reported result.')
if(v.url&&!valid(v.url))return fail('Use a public HTTP or HTTPS link.')
if(v.type==='Dataset'&&v.status==='Fully public'&&(!valid(v.url)||!v.notes?.trim()))return fail('Include the public URL and how you checked unrestricted access.')
if(v.id&&linked.length&&(v.status!=='Fully public'||v.url!==rows.find(x=>x.id===v.id)?.url))return fail('Reopen linked decisions before changing this source.')
if(['Confirmed','Rejected','Verified'].includes(v.status)&&(!src||src.status!=='Fully public'||!v.reason?.trim()||!valid(v.url)))return fail('A decision needs a fully public dataset, an evidence URL and a rationale.')
if(!decision)delete v.reason
if(!v.id)v.id=crypto.randomUUID()
v.date=new Date().toISOString()
const replace=arr=>arr.some(x=>x.id===v.id)?arr.map(x=>x.id===v.id?v:x):[v,...arr]
const next=proj?replace(data).map(x=>({...x,rows:x.rows||[]})):data.map(x=>x.id===owner?{...x,rows:replace(x.rows)}:x)
B(true);E('')
try{const res=await localStore('/api',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({data:next,rev})})
if(!res.ok)return fail(res.status===409?'Newer edits exist. Copy your changes, reload and reapply them.':'Save failed. Keep this form open and retry.')
D(next);R(rev+1);M(null);Q('');F('');if(proj)location.hash=v.id
}catch{fail('Could not save to browser storage. Check available space and permissions.')}finally{B(false)}}
const nav=(t)=>{const [title,I]=spec[t];return <a key={t} className={(p?t==='Project':type===t)?'active':''} href={'#'+t} onClick={()=>N(false)}><I/>{title}</a>}
function record(r,a){
const src=a.rows.find(x=>x.id===r.source)
return <article key={r.id}>
<div className="line"><small>{p?r.type:<a href={'#'+a.id}>{a.name}</a>}</small><Badge status={r.status}/><button aria-label="Edit record" onClick={()=>edit(r.type,r,a)}><Pencil/></button></div>
<h3>{r.title}</h3>
{r.from&&<b>{r.from} to {systems.find(x=>x!==r.from)}</b>}
{['notes','method','output','support','against','reason'].map((k,i)=>r[k]&&<p key={k}><strong>{['Notes','Reproduction','Result','Supports','Challenges','Decision'][i]} · </strong>{r[k]}</p>)}
{src&&<p>Source · <a href={src.url} target="_blank" rel="noreferrer">{src.title}</a></p>}
{r.url&&<a href={r.url} target="_blank" rel="noreferrer">{r.url.includes('chatgpt.com/library')?'View private record':r.type==='Dataset'?'Open source':'View evidence'}</a>}
{r.date&&<small className="stamp">Saved {new Date(r.date).toLocaleDateString()}</small>}
{r.type==='Handoff'&&<button className="btn" onClick={()=>open({text:r.title+' · '+r.from+' to '+systems.find(x=>x!==r.from)+'\n\n'+r.notes,heading:'Handoff note'})}><FileText/>View note</button>}
</article>}
const entries=(p?[p]:data).flatMap(a=>a.rows.filter(r=>(type==='Overview'?['Next step','Observation','Finding','Test'].includes(r.type):r.type===type)&&match(r)).map(r=>record(r,a)))
const title=p?p.name:home?'Research projects':spec[type][0]
const m=modal,t=m?.type,isProject=t==='Project',decision=['Verified','Confirmed','Rejected'].includes(m?.status)
const field=(key,label,opts,required=false,placeholder='')=><label>{label}{Array.isArray(opts)?<select required={required} value={m[key]??''} onChange={e=>M({...m,[key]:e.target.value})}>{opts.map(o=><option key={o.id??o} value={o.id??o}>{o.title??o}</option>)}</select>:opts==='area'?<textarea required={required} placeholder={placeholder} value={m[key]??''} onChange={e=>M({...m,[key]:e.target.value})}/>:<input type={opts||'text'} required={required} placeholder={placeholder} value={m[key]??''} onChange={e=>M({...m,[key]:e.target.value})}/>}</label>
const add=p&&type!=='Overview'?type:'Project'
return <>
{menu&&<div className="shade" onClick={()=>N(false)}/>}
<aside className={menu?'visible':''}>
<a className="brand" href="#Project" onClick={()=>N(false)}><img src="./favicon.svg" alt=""/>Fieldlog</a>
<small>Workspace</small>{types.slice(0,5).map(nav)}
<small>Workflow</small>{types.slice(5).map(nav)}
<div className="person"><b>FL</b><div>Local edition<span><LockKeyhole/>Browser storage</span></div></div>
</aside>
<main><header><button className="hamb" onClick={()=>N(true)} aria-label="Open navigation"><Menu/></button><a href="#Project">Workspace</a><ChevronRight/>{p?<><a href="#Project">Projects</a><ChevronRight/>{p.name}</>:home?'Projects':title}<span className="right"><ShieldCheck/>Public data only</span></header>
<section>
<div className="line heading"><h1>{title}</h1>
{p?<><button className="btn" onClick={()=>edit('Project',p)}><Pencil/>Edit</button><button className="btn" onClick={()=>open({text:report(p),heading:'Research summary'})}><FileText/>Summary</button><button className="primary" onClick={()=>edit('Handoff')}><ArrowLeftRight/>Handoff</button></>:home&&<button className="primary" onClick={()=>edit('Project')}><Plus/>New project</button>}</div>
{home&&<div className="indexline"><span>Saves on this browser only · {data.length} projects</span><a href="https://github.com/alphapoptart/star-findings/tree/main/research" target="_blank" rel="noreferrer">GitHub research index</a></div>}
{p&&<div className="indexline"><span>Reported tests come from earlier work. Passed tests were checked as described.</span><a href={'#'+p.id+'/Dataset'}>Sources ({count(p,'Dataset')})</a></div>}
{rev===-2?<article>Unable to load your workspace. <button onClick={()=>location.reload()}>Reload</button></article>:rev<0?<p>Loading workspace…</p>:<>
{p&&<><p className="question">{p.question}</p><div className="line"><Badge status={p.status}/>{p.domain}{p.reason&&<a href={p.url}>{p.reason}</a>}</div>
<nav>{['Overview',...types.slice(1)].map(t=><a key={t} className={type===t?'sel':''} href={'#'+p.id+'/'+t}>{spec[t]?.[0]||t}</a>)}</nav></>}
{type==='Overview'?<div className="line toolbar"><h2>Research log</h2><button className="btn" onClick={()=>edit('Observation')}><Plus/>Observation</button></div>:<div className="line toolbar">
<div className="search"><Search/><input placeholder={'Search '+spec[type][0].toLowerCase()+'…'} value={query} onChange={e=>Q(e.target.value)}/></div>
<select aria-label="Filter by status" value={filter} onChange={e=>F(e.target.value)}><option value="">All statuses</option>{spec[type][2].map(v=><option key={v}>{v}</option>)}</select>
{home?<div className="switch">{[LayoutGrid,List].map((I,i)=><button key={i} aria-label={i?'List view':'Grid view'} className={!!i===list?'chosen':''} onClick={()=>L(!!i)}><I/></button>)}</div>:p&&<button className="primary" onClick={()=>edit(add)}><Plus/>Add {add.toLowerCase()}</button>}</div>}
{home?<div className={list?'cards list':'cards'}>{shown.map(a=><a className="card" href={'#'+a.id} key={a.id}>
<div className="cover">{a.name}</div>
<div className="info"><div className="line"><small>{a.domain}</small><Badge status={a.status}/></div><h2>{a.name}</h2><p>{a.question}</p>
<footer><Database/>{count(a,'Dataset')} dataset{count(a,'Dataset')===1?'':'s'}<FlaskConical/>{count(a,'Test')} test{count(a,'Test')===1?'':'s'}<ChevronRight/></footer></div></a>)}</div>:<div className={type==='Hypothesis'?'compare':''}>{entries}</div>}
{!(home?shown.length:entries.length)&&<article>{query||filter?'No matches. Try another search or status.':p?'No records yet. Add one to this project.':'Open a project to add records here.'}</article>}
</>}
</section></main>
{m&&<div className="overlay" onKeyDown={e=>{if(e.key==='Escape'&&!busy)M(null)}}><form role="dialog" aria-modal="true" onSubmit={save}>
<div className="line"><h2>{m.heading||((m.id?'Edit ':'New ')+t.toLowerCase())}</h2><button type="button" disabled={busy} onClick={()=>M(null)} aria-label="Close"><X/></button></div>
{m.heading?<><pre>{m.text}</pre><div className="line"><a className="btn" download="fieldlog.txt" href={'data:text/plain;charset=utf-8,'+encodeURIComponent(m.text)}><Download/>Download</a><button type="button" className="primary" onClick={async()=>{try{await navigator.clipboard.writeText(m.text);C(true)}catch{E('Select the text above to copy it manually.')}}}><Copy/>{copied?'Copied':'Copy'}</button></div></>:<>
{isProject?<>{field('name','Project name',null,true)}{field('domain','Research area',null,true)}{field('question','Research question','area',true)}{field('art','Cover illustration',labels.map((title,id)=>({id,title})))}</>:field('title',t==='Observation'?'Exact observation · include units, timing and precision':t==='Finding'?'Candidate finding':t==='Handoff'?'Task for the receiving system':t,t!=='Handoff'?'area':null,true)}
{field('status','Status',spec[t][2],true)}
{t==='Handoff'&&field('from','Sending system',systems.map((id,i)=>({id,title:id+' to '+systems[1-i]})))}
{!isProject&&field('notes',t==='Dataset'?'Version, access terms and public access check':t==='Handoff'?'Handoff note · add paths, checksums and commands':t==='Observation'?'Measurement context and provenance':'Notes','area',t==='Handoff')}
{t==='Test'&&<>{field('method','Exact inputs, command, environment and pass criteria','area',m.status!=='Planned')}{field('output','Observed output or error','area',['Passed','Failed','Reported'].includes(m.status))}</>}
{['Hypothesis','Finding'].includes(t)&&<>{field('support','Evidence for','area')}{field('against','Evidence against or falsifying test','area')}</>}
{!['Handoff','Next step'].includes(t)&&<>
{t!=='Dataset'&&field('source','Source dataset',[{id:'',title:'Select a dataset'},...(data.find(a=>a.id===m.owner)?.rows||[]).filter(x=>x.type==='Dataset').map(x=>({id:x.id,title:x.title+' · '+x.status}))],decision)}
{field('url',t==='Dataset'?'Public dataset URL':'Evidence URL','url',decision,'https://…')}
{decision&&<><p>Decisions require a fully public source and direct evidence.</p>{field('reason','What establishes this decision?','area',true)}</>}
</>}
<button className="primary save" disabled={busy||rev<0}>{busy?'Saving…':'Save '+t.toLowerCase()}</button></>}
{error&&<p role="alert">{error}</p>}
</form></div>}</>}

createRoot(document.getElementById("root")).render(<App/>)
