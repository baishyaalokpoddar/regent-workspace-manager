/* Local-only data model; v1 storage key retained for seamless upgrade. */
const KEY='regentManagerV1';
const STATUS=['Pending','In progress','On hold','Completed'];
const PRIORITY=['High','Medium','Low'];
const PLATFORMS=['ChatGPT','Gemini','Qwen','Claude','Kimi','Website'];
const DEFAULT_FOLDERS=['Daily Work Management','Internship Projects','Internship Projects / Vietnam','Internship Projects / Thailand','Internship Projects / Greece','Internship Projects / Germany','Partnership & Business Development','Sales & Marketing','CV & Documentation','Automation & Technical Support','Personal & Learning'];
const DEFAULT_SETTINGS={name:'Regent AI & Web Manager',theme:'light',autoTrack:true};
function fresh(){return {version:2,folders:[...DEFAULT_FOLDERS],chats:{},ignored:[],settings:{...DEFAULT_SETTINGS}};}
function str(v,n=10000){return typeof v==='string'?v.slice(0,n):'';}
function safeURL(value){try{if(typeof value!=='string'||value.length>16000)return null;const u=new URL(value.trim());if(!['https:','http:'].includes(u.protocol)||u.username||u.password)return null;return u;}catch{return null;}}
function platformOf(u){const h=u.hostname;return ['chatgpt.com','chat.openai.com'].includes(h)?'ChatGPT':h==='gemini.google.com'?'Gemini':['chat.qwen.ai','qwen.ai','www.qwen.ai','tongyi.aliyun.com'].includes(h)?'Qwen':h==='claude.ai'?'Claude':['kimi.com','www.kimi.com','kimi.moonshot.cn','kimi.ai','www.kimi.ai'].includes(h)?'Kimi':'Website';}
function chatURL(value){const u=safeURL(value);if(!u||u.protocol!=='https:'||u.port)return null;const platform=platformOf(u);let m;const p=u.pathname.replace(/\/$/,'');let id,url;
if(platform==='ChatGPT'){m=p.match(/^\/(?:g\/[\w-]+\/)?c\/([\w-]{8,128})$/);if(m){id=m[1];url='https://chatgpt.com'+p;}}
if(platform==='Gemini'){m=p.match(/^\/(?:u\/\d+\/)?app\/([\w-]{6,128})$/);if(m){id='Gemini:'+p;url=u.origin+p;}}
if(platform==='Claude'){m=p.match(/^\/chat\/([\w-]{8,128})$/);if(m){id='Claude:'+m[1];url=u.origin+p;}}
if(platform==='Qwen'||platform==='Kimi'){m=p.match(/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?(?:chat|c|conversation|session)\/([\w-]{8,128})$/i);if(m){id=platform+':'+u.hostname+p;url=u.origin+p;}else if(/^\/(?:[a-z]{2}\/)?(?:chat|c|conversation)?\/?$/i.test(u.pathname)){const q=u.searchParams.get('chatId')||u.searchParams.get('chat_id')||u.searchParams.get('conversation_id')||u.searchParams.get('session_id');if(q&&/^[\w-]{8,128}$/.test(q)){id=platform+':'+u.hostname+':'+q;url=u.href;}}}
return id&&safeId(id)?{id,url,platform,kind:'chat'}:null;}
function linkURL(value){const u=safeURL(value);if(!u)return null;return chatURL(u.href)||{id:'link:'+u.href,url:u.href,platform:platformOf(u),kind:'link'};}
function safeId(id){return typeof id==='string'&&id.length<=16010&&(/^[\w-]{8,128}$/.test(id)&&!['constructor','__proto__','prototype'].includes(id)||/^(Gemini|Claude|Qwen|Kimi|link):.+$/.test(id));}
function titleFrom(v){const t=str(v,300).trim().replace(/\s*[-–|]\s*(ChatGPT|Gemini|Qwen|Claude|Kimi)\s*$/i,'').trim();return /^(ChatGPT|New chat|OpenAI|Google Gemini|Gemini|Qwen|Claude|Kimi)$/i.test(t)?'':t;}
function cleanFolder(v){return str(v,120).split('/').map(x=>x.trim()).filter(Boolean).join(' / ');}
function date(v){return typeof v==='string'&&Number.isFinite(Date.parse(v))?new Date(v).toISOString():'';}
function cleanSettings(v){return {name:str(v?.name,80).trim()||DEFAULT_SETTINGS.name,theme:['light','dark','system'].includes(v?.theme)?v.theme:'light',autoTrack:v?.autoTrack!==false};}
function cleanRecord(r){const u=linkURL(r?.url);if(!u)return null;return {...u,title:str(r.title,300).trim()||(u.kind==='chat'?'Untitled conversation':new URL(u.url).hostname),customTitle:r.customTitle===true,folder:cleanFolder(r.folder),tags:[...new Set((Array.isArray(r.tags)?r.tags:[]).map(t=>str(t,60).trim().replace(/[\r\n]/g,' ')).filter(Boolean))].slice(0,30),priority:PRIORITY.includes(r.priority)?r.priority:'Medium',status:STATUS.includes(r.status)?r.status:'Pending',checkpoint:str(r.checkpoint),nextAction:str(r.nextAction),pinned:r.pinned===true,created:date(r.created)||new Date().toISOString(),visited:date(r.visited),updated:date(r.updated),checkpointAt:date(r.checkpointAt)};}
function normalize(data){if(!data||![1,2].includes(data.version)||!Array.isArray(data.folders)||!data.chats||typeof data.chats!=='object'||Array.isArray(data.chats))throw Error('Invalid Regent Manager backup.');const out={version:2,folders:[...new Set(data.folders.map(cleanFolder).filter(Boolean))],chats:{},ignored:[...new Set((Array.isArray(data.ignored)?data.ignored:[]).filter(safeId))],settings:cleanSettings(data.settings)};for(const r of Object.values(data.chats)){const c=cleanRecord(r);if(!c)throw Error('Backup contains an invalid or unsupported URL.');if(out.chats[c.id])throw Error('Backup contains duplicate URLs.');out.chats[c.id]=c;if(c.folder&&!out.folders.includes(c.folder))out.folders.push(c.folder);}out.ignored=out.ignored.filter(id=>!out.chats[id]);return out;}
if(typeof module!=='undefined')module.exports={fresh,chatURL,linkURL,normalize,cleanRecord,titleFrom,cleanFolder,safeId,cleanSettings};
