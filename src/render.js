function render(D,page,en=false,proof=false){
const {settings:s,prof:p,life}=D, z=(a,b)=>en?b:a, e=a=>String(a??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;"),v=(o,k='title')=>e(en&&o[k+'En']||o[k]), H=(file,lang=en)=>file+(lang?'-en':'')+'.html',L=(file,label,cl='',hash='')=>`<a class="${cl}" href="${H(file)+hash}">${label}</a>`,map=(a,f)=>a.map(f).join(''),body=o=>'<p>'+v(o,'body')+'</p>',img=(a,b,c='')=>`<img src="${e(a)}" alt="${b}" class="${c}">`,k=a=>'<div class="eyebrow">'+a+'</div>'
const nav={index:['首頁','Home'],about:['實驗室','About'],professor:['指導教授','Professor'],research:['研究領域','Research'],publications:['學術成果','Publications'],resources:['設備與軟體','Facilities'],news:['實驗室動態','Lab life'],join:['加入我們','Join us'],contact:['聯絡','Contact']}
const areas={'骨科創傷':'Orthopedics','脊椎':'Spine','牙科':'Dental','顱顏重建':'Craniofacial','醫材開發':'Devices','研究方法':'Methods','生醫材料':'Biomaterials'}, area=a=>e(z(a,areas[a]||a))
let papers=[...D.papers.items].sort((a,b)=>b.year-a.year),R=D.research.items,F=D.equipment.items,N=[...D.news.items].sort((a,b)=>b.date.localeCompare(a.date)),j=papers.filter(a=>a.kind=='Journal').length
const mail=`<a href="mailto:${e(s.email)}">${e(s.email)} ↗</a>`,cv=''
const head=(label=nav[page]?.[+en])=>`<div class="mast"><div class="wrap">${k('BIA LAB　 /　'+nav[page][1])}<h1>${label}</h1></div></div>`
const section=(a,c='')=>`<section class="wrap ${c}">${a}</section>`,title=(a,b='')=>`<div class="row"><h2>${a}</h2>${b}</div>`
function slot(src,cap,size='1800 × 1200',portrait=false){return src?`<figure>${img(src,cap)}<figcaption>${cap}</figcaption></figure>`:proof?`<div class="blank ${portrait?'vert':''}"><b>${cap}</b>${portrait?z('直式','Portrait')+' 4:5':z('橫式','Landscape')+' 3:2'}　${size} px</div>`:''}
function pics(o){return '<div class="pics">'+map(v(o,'captions').split('／'),(cap,i)=>slot(o['img'+(i+1)],cap))+'</div>'}
const doi=x=>x?`<a class="doi" target="_blank" rel="noopener" href="https://doi.org/${e(x)}">DOI　${e(x)} ↗</a>`:''
const kind=x=>x.kind==='Journal'?z('期刊論文','Journal'):z('研討會論文','Conference')
const ref=x=>`${x.authors.replaceAll('*','')}. ${x.title}. ${x.venue}${x.doi?'. https://doi.org/'+x.doi:''}`
function paper(a,i){return `<article class="paper" data-year="${a.year}" data-area="${e(a.area)}" data-kind="${a.kind}" data-key="${e(a.area+' '+areas[a.area])}" data-ref="${e(ref(a))}" data-bib="${e('@'+(a.kind==='Journal'?'article':'inproceedings')+'{BIA'+a.year+'_'+i+',\n  title = {'+a.title+'},\n  author = {'+a.authors.replaceAll('*','').replace(/,\s*| and /g,' and ')+'},\n  year = {'+a.year+'},\n  '+(a.kind==='Journal'?'journal':'booktitle')+' = {'+a.venue.replace(/, (vol\.|pp\.|\d+\(|20\d\d).*$/i,'')+'},\n  note = {'+a.venue+'}'+(a.doi?',\n  doi = {'+a.doi+'}':'')+'\n}')}" ><aside>${a.year}<small>${kind(a)}</small></aside><div><small>${area(a.area)}</small><h3>${e(a.title)}</h3><p>${e(a.authors)}</p><em>${e(a.venue)}</em><div class="links">${doi(a.doi)}<button class="copy">${z('複製引用','Copy citation')}</button></div></div></article>`}
const feature=map(R.map((a,i)=>[a,i]).filter(([a])=>a.featured),([a,i])=>L('research',`<small>${area(a.area)}</small><h3>${v(a)}</h3><b>↗</b>`,'feature','#r'+i))
const stats='<div class="stats wrap">'+map([[2007,'創立年份','Established'],[R.length,'研究主題','Topics'],[j,'期刊論文','Journal papers'],[papers.length-j,'國際研討會論文','Conference papers']],([n,a,b])=>`<div><strong>${n}</strong>${z(a,b)}</div>`)+'</div>'
const patents=[...(D.patents.items||[])].sort((a,b)=>b.year-a.year)
const records=[...papers,...patents.map(a=>({...a,kind:'Patent'}))].sort((a,b)=>b.year-a.year)
function record(a,i){
 if(a.kind!=='Patent')return paper(a,i)
 const name=en&&a.titleEn?a.titleEn:a.title
 const status=a.status==='已公告'?z('已公告','Granted'):z('申請公開','Published application')
 const source=[a.country,status,a.number,a.holder].filter(Boolean).join(' · ')
 const cite=a.authors+'. '+name+'. '+source+' ('+a.year+').'+(a.url?' '+a.url:'')
 const bib='@misc{BIAPatent'+a.year+'_'+i+',\n  title = {'+name+'},\n  author = {'+a.authors.replace(/[,，、]\s*/g,' and ')+'},\n  year = {'+a.year+'},\n  howpublished = {'+source+'}'+(a.url?',\n  url = {'+a.url+'}':'')+'\n}'
 return `<article class="paper" data-kind="Patent" data-year="${e(a.year)}" data-area="${e(a.area)}" data-key="${e([a.title,a.titleEn,a.area,areas[a.area],a.number,a.holder,'專利 patent'].join(' '))}" data-ref="${e(cite)}" data-bib="${e(bib)}" data-number="${e(a.number)}" data-holder="${e(a.holder)}"><aside>${e(a.year)}<small>${z('專利','Patent')}</small></aside><div><small>${area(a.area)}</small><h3>${e(name)}</h3><p>${e(a.authors)}</p><em>${e(source)}</em><div class="links">${a.url?`<a class="patent-link" href="${e(a.url)}" target="_blank" rel="noopener">${z('查看專利','Patent record')} ↗</a>`:''}<button class="copy">${z('複製引用','Copy citation')}</button></div></div></article>`
}
const opts=arr=>map(arr,([value,label])=>`<option value="${e(value)}">${e(label)}</option>`)
const notices=list=>map(list,a=>`<article class="news"><small>${e(a.date)}</small><div><h3>${v(a)}</h3>${body(a)}${a.img1?img(a.img1,v(a)):''}</div></article>`)
let main=''
switch(page){
case 'index':
let name=v(s).replace('生物力學創新應用實驗室','生物力學<br>創新應用實驗室').replace('Biomechanics Innovation &amp; Application Lab','Biomechanics<br>Innovation &amp;<br>Application Lab')
main=`<div class="hero"><div class="wrap split"><div>${k(v(s,'school'))}<h1>${name}</h1><p>${v(s,'intro')}</p><div class="links">${L('research',z('探索研究','Our research')+'　→','btn')}${L('join',z('加入我們','Join us')+'　↗')}</div></div><figure>${img(s.hero,v(s,'credit'))}<figcaption>${v(s,'credit')}</figcaption></figure></div></div>${stats}`+section(k('Research highlights')+title(z('精選研究','Featured studies'),L('research',z('所有研究','All studies')+' →'))+feature)+`<div class="tint">${section(k('Principal Investigator')+`<div class="profile compact">${img(p.photo,v(p))}<div><h2>${v(p)}</h2>${body(p)}${L('professor',z('學經歷與代表作','Profile and papers')+' →')}</div></div>`)}</div>`+section(title(z('近期發表','Recent publications'),L('publications',z('查詢論文','Browse')+' →'))+map(papers.filter(a=>a.kind==='Journal').slice(0,3),paper))+(N.length?section(title(z('最新消息','News'))+notices(N.slice(0,3))):'');break
case 'about':main=head(z('認識 BIA Lab','About BIA Lab'))+section(`<div class="split"><div><h2>${z('從臨床問題到實驗驗證','From a clinical question to a bench test')}</h2>${body(p)}<p>${v(s,'mission')}</p>${L('research',z('研究領域','Research')+' →')}</div>${slot(s.img1,z('團隊或研究環境','Team or workspace'),'1600 × 2000',true)}</div>`)+stats+section(title(z('研究團隊','People'))+`<div class="profile compact">${img(p.photo,v(p))}<div><h3>${v(p)}</h3><p>${v(s,'school')}</p>${L('professor',z('指導教授介紹','Meet the PI')+' →')}</div></div>`+map(D.members.items,a=>`<div class="news">${a.photo?img(a.photo,v(a)):''}<div><h3>${v(a)}</h3>${v(a,'role')}${body(a)}</div></div>`)+L('join',z('學生招募資訊','Student opportunities')+' →'));break
case 'professor':main=section(`<div class="profile">${img(p.photo,v(p))}<div>${k('Principal Investigator')}<h1>${v(p)}</h1><h3>${z('Ting-Sheng Lin, Ph.D.','林鼎勝 教授')}</h3><p>${v(s,'school')}</p>${body(p)}<div class="links">${cv}${mail}</div></div></div>`)+section(title(z('研究專長','Research interests'))+'<p>'+v(p,'interests')+'</p>'+map(['學歷','經歷'],(a,i)=>`<h2>${z(a,i?'Professional experience':'Education')}</h2>`+map(D.timeline.items.filter(x=>x.kind===a),x=>`<div class="line"><b>${e(x.period)}</b><span>${v(x)}</span></div>`))+'<h2>'+z('學會會員','Society memberships')+'</h2>'+map(p.societies.split('／'),a=>'<p>'+e(a)+'</p>')+title(z('代表性論文','Selected publications'),L('publications',z('全部論文','All papers')+' →'))+map(papers.filter(a=>a.featured),paper));break
case 'research':main=head()+section(`<div class="links">${L('publications',z('學術成果','Publications'))}${L('publications',z('專利','Patents')+' →','','?kind=Patent')}</div>`+'<div class="tabs">'+map(['',...new Set(R.map(a=>a.area))],(a,i)=>`<button data-filter="${e(a)}" aria-pressed="${!i}">${area(a)||z('全部','All')}</button>`)+'</div>'+map(R,(a,i)=>`<article class="study" id="r${i}" data-area="${e(a.area)}"><small>${String(i+1).padStart(2,'0')}　 /　${area(a.area)}</small><div><h3>${v(a)}</h3>${body(a)}${map((a.doi||'').split(/\s+/),doi)}${L('publications',z('查詢相關論文','Related papers')+' →','',a.area==='研究方法'?'?q=finite%20element':'?area='+encodeURIComponent(a.area))}</div>${pics(a)}</article>`));break
case 'publications':main=head()+section(`<div id="kinds" class="tabs">${map([['',z('全部成果','All results')],['Journal',z('期刊論文','Journals')],['Conference',z('研討會論文','Conferences')],['Patent',z('專利','Patents')]],([id,label])=>`<button type="button" data-kind="${id}" aria-pressed="${!id}">${label}</button>`)}</div><div class="filters"><input id="query" aria-label="Search" placeholder="${z('搜尋題名、作者、專利號或 DOI','Title, inventor, patent no. or DOI')}"><select aria-label="Type" id="kind">${opts([['',z('全部類型','All types')],['Journal',z('期刊','Journal')],['Conference',z('研討會','Conference')],['Patent',z('專利','Patents')]])}</select><select aria-label="Year" id="year">${opts([['',z('全部年份','All years')],...[...new Set(records.map(a=>a.year))].map(a=>[a,a])])}</select><select aria-label="Area" id="area">${opts([['',z('全部領域','All areas')],...Object.entries(areas).map(([a,b])=>[a,z(a,b)])])}</select><button id="reset">${z('清除','Reset')}</button></div><div class="row"><b id="count" aria-live="polite"></b><div class="links"><button id="csv">CSV ↓</button><button id="bib">BibTeX ↓</button></div></div><small>${z('論文星號代表通訊作者。統計僅計本站已收錄項目。','An asterisk denotes a corresponding author. Counts cover listed records only.')}</small><div id="graph"></div><p id="noResults" role="status" hidden></p>`+map(records,record)+(D.projects.items.length?title(z('研究計畫','Projects'))+map(D.projects.items,a=>'<h3>'+v(a)+'</h3>'+e(a.period)+body(a)):''));break
case 'resources':main=head()+section(map(F,(a,i)=>`<article class="study"><small>FACILITY　 /　0${i+1}</small><div><h3>${v(a)}</h3>${body(a)}</div>${pics(a)}</article>`));break
case 'news':main=head()+section(notices(N)+title(v(life))+body(life)+pics(life)+title(z('國際研討會發表','International conferences'))+map(papers.filter(a=>a.kind==='Conference').slice(0,4),paper)+L('publications',z('歷年研討會論文','Conference archive')+' →','','?kind=Conference'));break
case 'join':main=head('Join BIA Lab')+section('<div class="split"><div>'+map(D.join.items,a=>'<h3>'+v(a)+'</h3>'+body(a))+'<h3>'+z('預約面談','Arrange a meeting')+'</h3><p>'+z('請來信說明就讀年級、有興趣的題目及方便面談的時間。','Email your current year, research interests and availability.')+'</p>'+mail+'</div>'+slot(s.img2,z('學生實作或研究討論','Students at work'),'1200 × 1500',true)+'</div>');break
case 'contact':main=head(z('聯絡實驗室','Contact the lab'))+section(`<h2>${v(s)}</h2><p>${v(s,'school')}</p>`+map([[z('聯絡人','Contact'),v(p)],[z('電子郵件','Email'),mail],[z('電話','Phone'),e(s.phone)],[z('地址','Address'),v(s,'address')]],([a,b])=>'<div class="line"><b>'+a+'</b><span>'+b+'</span></div>')+'<h2>'+z('臨床與產學合作','Clinical and industry collaboration')+'</h2><p>'+z('歡迎來信說明臨床問題、設計構想或預計進行的力學測試。初次聯絡請勿附上可辨識患者身分的資料。','Tell us about a clinical question, design idea or mechanical test. Please exclude identifiable patient information from initial inquiries.')+'</p>'+mail);break
}
return `<!doctype html><html lang="${z('zh-Hant','en')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nav[page][+en]} | ${v(s)} · BIA Lab</title><meta name="description" content="${nav[page][+en]} — ${v(s,'intro')}"><link rel="alternate" hreflang="${en?'zh-Hant':'en'}" href="${H(page,!en)}"><link rel="stylesheet" href="style.css"></head><body><header><div class="wrap top">${L('index',img('assets/logo.png',v(s)),'logo')}<button id="menu" aria-expanded="false">☰ ${z('選單','Menu')}</button><nav>${map(Object.keys(nav).slice(1),a=>L(a,nav[a][+en],a===page?'current':''))}<a class="academy" href="https://biomech-isu.github.io/BIA-Academy/" target="_blank" rel="noopener noreferrer" hreflang="zh-Hant" aria-label="${z('高中生專區（另開分頁）','For Teens (Chinese, opens in a new tab)')}">${z('高中生專區','For Teens')} <span aria-hidden="true">↗</span></a></nav><a class="lang" href="${H(page,!en)}">${en?'中文':'EN'}</a></div></header><main>${main}</main><footer><div class="wrap row"><div><b>BIA Lab</b><br>${v(s,'school')}<br>${v(s,'address')}</div><div>${mail}<br>${e(s.phone)}<br>${L('contact',z('合作洽詢','Collaborate'))}　<a href="https://app.pagescms.org/" target="_blank" rel="noopener">${z('管理登入','Admin')} ↗</a></div></div></footer><script src="site.js?patents"></script></body></html>`
}
function generate(files,proof=false){
const txt=f=>new TextDecoder().decode(files[f]),data={},schema=JSON.parse(txt('schema.json')),out={},seen=new Set()
const put=(name,text)=>out[name]=new TextEncoder().encode(text)
for(const [key,m] of Object.entries(schema)){
const d=data[key]=JSON.parse(txt('content/'+key+'.json'))
if(key==='patents'&&d.items==null)d.items=[]
for(const [i,row] of (m.list?d.items:[d]).entries()){
if(key==='patents'){
 if(row.url&&!/^https:\/\/[^\s]+$/i.test(row.url))throw Error('專利連結請使用 https')
 const id='patent:'+String(row.country).trim()+':'+String(row.number).toUpperCase().replace(/\s/g,'')
 if(seen.has(id))throw Error('專利號重複 '+id)
 seen.add(id)
}
for(let f of m.fields){
let x=row[f.name],err=()=>{throw Error(m.name+' #'+(i+1)+'　請檢查'+f.label)}
if((!x||!String(x).trim())&&f.required)err()
if(!x)continue
if(f.type==='select'&&!f.options.values.includes(x))err()
if(f.name==='year'&&!/^(19|20)\d\d$/.test(x))err()
if(f.name==='date'&&!/^\d{4}-\d\d-\d\d$/.test(x))err()
if(f.name==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x))err()
if(f.name==='doi'&&!x.trim().split(/\s+/).every(t=>/^10\.\d{4,9}\/\S+$/.test(t)))err()
if(f.type==='image'||f.type==='file'){
x=row[f.name]=x.replace(/^\//,'');if(!/^(assets|uploads)\//.test(x)||x.includes('..')||!files[x]||!(f.type==='file'?/\.pdf$/i:/\.(png|webp|jpe?g)$/i).test(x))err();out[x]=files[x]}
}
if(key==='papers'){for(let x of [row.doi,row.title].filter(Boolean)){x=x.trim().toLowerCase();if(seen.has(x))throw Error('論文重複 '+x);seen.add(x)}}
}}
out['assets/logo.png']=files['assets/logo.png']
for(let n of ['site.js','style.css'])out[n]=files['src/'+n]
for(let p of 'index about professor research publications resources news join contact'.split(' '))for(let en of [false,true])put(p+(en?'-en':'')+'.html',render(data,p,en,proof))
put('.nojekyll','');return out
}
if(typeof module!=='undefined')module.exports=generate
