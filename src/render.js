function render(D,page,en=false,proof=false,person=null){
const {settings:s,prof:p,life}=D, z=(a,b)=>en?b:a, e=a=>String(a??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;"),v=(o,k='title')=>e(en&&o[k+'En']||o[k]), H=(file,lang=en)=>file+(lang?'-en':'')+'.html',L=(file,label,cl='',hash='')=>`<a class="${cl}" href="${H(file)+hash}">${label}</a>`,map=(a,f)=>a.map(f).join(''),body=o=>'<p>'+v(o,'body')+'</p>',img=(a,b,c='')=>`<img src="${e(a)}" alt="${b}" class="${c}">`,k=a=>'<div class="eyebrow">'+a+'</div>'
const nav={index:['首頁','Home'],about:['實驗室','About'],professor:['指導教授','Professor'],people:['成員與校友','People'],research:['研究領域','Research'],publications:['學術成果','Publications'],resources:['設備與軟體','Facilities'],news:['實驗室動態','Lab life'],join:['加入我們','Join us'],contact:['聯絡','Contact']}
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
function directory(){
 const t=D.mentoring, grads=+t.masters + +t.phds, total=grads + +t.current
 const roles={'博士生':'PhD','碩士生':'Master’s','大學部專題生':'Undergraduate','研究助理':'Research assistant','博士後研究員':'Postdoc','訪問學者':'Visiting scholar','交換生':'Exchange student','其他':'Other','在學':'Current','已畢業':'Alumni','已離開':'Former','在職':'Staff','訪問中':'Visiting'}
 const tr=a=>e(en?roles[a]||areas[a]||a:a), members=D.members.items
 const bars=(data)=>{const max=Math.max(1,...data.map(x=>+x.count))
 return map(data,x=>`<div class="scaleRow"><span>${R.some(r=>r.area===x.label)?L('research',tr(x.label)+' ↗','','#r'+R.findIndex(r=>r.area===x.label)):tr(x.label)}</span><span class="track"><i style="width:${100*x.count/max}%"></i></span><b>${+x.count}</b></div>`)}
 const metrics=[[total,z('指導研究生','Graduate students mentored')],[t.current,z('目前在學','Current students')],[t.masters,z('碩士畢業','Master’s graduates')],[t.phds,z('博士畢業','PhD graduates')]]
 const avatar=a=>a.photo?img(a.photo,v(a)):`<span class="monogram" aria-hidden="true">${e(Array.from(en&&a.titleEn||a.title)[0])}</span>`
 const study=a=>a.body||a.bodyEn?`<p>${v(a,'body')}</p>`:''
 const profile=a=>H('member-'+a._id)
 const note=a=>[tr(a.role),tr(a.status),e(a.year)].filter(Boolean).join('　')
 const group=a=>['在學','在職','訪問中'].includes(a.status)?'current':'alumni'
 const labels={department:['系所','Department'],start:['入學年度','Entry year'],methods:['研究方法','Methods'],keywords:['關鍵字','Keywords'],abstract:['研究摘要','Abstract'],advisor:['共同指導教授','Co-advisor'],conference:['研討會','Conferences'],award:['獲獎紀錄','Awards'],path:['畢業去向','Career path'],industry:['產業','Industry'],employer:['現職單位','Organization'],job:['職稱','Position'],education:['後續升學','Further study'],story:['校友分享','Reflections'],advice:['給學弟妹的話','Advice'],updated:['更新日期','Updated']}
 if(person){
 const a=person, related=R.map((r,i)=>[r,i]).filter(([r])=>a.area&&r.area===a.area)
 const pubs=map((a.doi||'').trim().split(/\s+/).filter(Boolean),id=>{const match=papers.find(x=>x.doi?.toLowerCase()===id.toLowerCase());return `<p>${match?e(match.title)+'<br>':''}${doi(id)}</p>`})
 const ip=map((a.patent||'').split('；').map(n=>n.trim()).filter(Boolean),n=>{let x=D.patents.items.find(r=>r.number.replace(/\s/g,'')===n.replace(/\s/g,''));return `<p>${L('publications',e(n)+(x?'　'+v(x):''),'','?kind=Patent&q='+encodeURIComponent(n))}</p>`})
 return section(`${L('people',z('← 返回成員名錄','← Back to directory'),'','#directory')}<div class="profile compact">${avatar(a)}<div><small>${note(a)}</small><h1>${v(a)}</h1>${a.area?k(tr(a.area)):''}${study(a)}<div class="links">${map(['thesis','linkedin','orcid','scholar'].filter(n=>a[n]),n=>`<a href="${e(a[n])}">${{thesis:z('學位論文','Thesis'),linkedin:'LinkedIn',orcid:'ORCID',scholar:'Google Scholar'}[n]} ↗</a>`)}</div></div></div>${map(Object.keys(labels).filter(n=>a[n]),n=>`<div class="line"><b>${z(...labels[n])}</b><span>${e(a[n])}</span></div>`)}${a.figure?`<figure class="resultFig">${img(a.figure,e(a.caption||a.title))}<figcaption>${e(a.caption)}</figcaption></figure>`:''}${pubs||ip?title(z('研究成果','Publications and patents'))+pubs+ip:''}${related.length?title(z('同領域研究案例','Related work in this field'))+map(related,([r,i])=>L('research',v(r)+' ↗','feature','#r'+i)):''}`)
 }
 const years=[...(t.years||[])].sort((a,b)=>a.label-b.label)
 const sorted=[...members].sort((a,b)=>group(b).localeCompare(group(a))||(+b.year||0)-(+a.year||0))
 const filter=(key,label)=>!sorted.some(a=>a[key])?'':`<select aria-label="${label}" data-select="${key}"><option value="">${label}</option>${map([...new Set(sorted.map(a=>a[key]).filter(Boolean))].sort().reverse(),x=>`<option value="${e(x)}">${tr(x)}</option>`)}</select>`
 const dir=members.length?`<div class="tabs" id="group">${map([['',z('全部','All')],['current',z('現任成員','Current')],['alumni',z('歷屆成員','Former members')]],([id,l])=>`<button data-group="${id}" aria-pressed="${!id}">${l}</button>`)}</div><div class="filters"><input type="search" id="findPeople" aria-label="${z('搜尋成員','Find people')}" placeholder="${z('姓名、題目或關鍵字','Name, topic or keyword')}">${filter('role',z('全部身分','All roles'))}${filter('year',z('畢業年度','All years'))}${filter('area',z('研究領域','All fields'))}${filter('industry',z('產業','Industries'))}<button id="clearPeople">${z('清除篩選','Reset')}</button></div><div class="row"><span id="found" role="status"></span><div class="tabs"><button id="cards" aria-pressed="true">${z('卡片','Cards')}</button><button id="rows" aria-pressed="false">${z('列表','List')}</button></div></div><div id="members">${map(sorted,a=>`<a class="member" href="${profile(a)}" data-info="${e(JSON.stringify({...a,group:group(a)}))}">${avatar(a)}<div><small>${note(a)}</small><h3>${v(a)} ↗</h3></div><div>${a.area?k(tr(a.area)):''}${study(a)}</div></a>`)}</div>`:`<p>${z('校友可透過下方表單提供研究題目、畢業年度與近況。經本人同意及實驗室審核後，才會列入公開名錄。','Alumni can submit a thesis title, graduation year and updates below. Profiles are listed after consent and lab review.')}</p>`
 const jobs=new Map()
 for(let a of members.filter(a=>a.status==='已畢業'&&a.industry))jobs.set(a.industry,(jobs.get(a.industry)||0)+1)
 const update=`<details class="update"><summary>${z('校友資料更新與撤下申請','Update or remove your profile')}</summary><p>${z('請填寫希望變更的內容，並註明可公開的範圍。按下按鈕後，請在郵件程式確認並寄出，實驗室審核後再更新。','Specify the changes and what you agree to publish. Review and send the email in your mail app for lab approval.')}</p><label>${z('變更內容','Requested changes')}<textarea id="changes" rows="4" maxlength="650"></textarea></label><div class="links"><a class="btn" id="draft" href="mailto:${e(s.email)}?subject=BIA%20Alumni">${z('建立郵件草稿','Prepare email')}</a>${mail}</div></details>`
 const explore=section(`<div class="mentorIntro"><div>${k('BIOMECHANICS INNOVATION & APPLICATION')}<h2>${z('從研究題目認識團隊','Meet the team through our research')}</h2><p>${z('林教授指導的研究生從臨床問題出發，透過力學試驗、電腦模擬與醫材設計，探討骨折固定、脊椎與牙科生物力學。','Students mentored by Prof. Lin combine mechanical testing, simulation and medical device design to investigate fracture fixation, spine and dental biomechanics.')}</p><div class="links">${L('professor',z('指導教授','Professor')+' →')}${L('research',z('研究案例','Research')+' →')}${L('join',z('加入實驗室','Join us')+' →')}</div></div><div>${map(R.map((r,i)=>[r,i]).filter(([r])=>r.featured).slice(0,3),([r,i])=>L('research','<small>'+area(r.area)+'</small><b>'+v(r)+'</b><span>↗</span>','feature','#r'+i))}</div></div>`)
 if(!t.asof)return head(z('成員與校友','People & Alumni'))+explore+section(`<div id="directory">${title(z('公開名錄','Public directory'))}${dir}</div>${update}`,'people')
 return head(z('成員與校友','People & Alumni'))+section(`<div class="row"><h2>${z('林教授歷屆指導學生','Students mentored by Prof. Lin')}</h2><small>${z('統計截至 ','As of ')}${e(t.asof)}</small></div><p>${z('統計涵蓋林教授歷年指導的研究生，包括實驗室成立前及共同指導的學生。','Includes students mentored before the lab was founded and those co-supervised with other faculty.')}</p><div class="stats peopleStats">${map(metrics,([n,l])=>`<div><strong>${+n}</strong>${l}</div>`)}</div><div class="charts"><div><h3>${z('歷年畢業人數','Graduates by year')}</h3><p>${z('依畢業年度統計，有紀錄的年度共 ','Years with recorded graduates: ')}${years.length}${z(' 年。','')}</p><div class="yearBars">${map(years,x=>`<div><b>${+x.count}</b><i style="height:${100*(+x.count)/Math.max(1,...years.map(y=>+y.count))}px"></i><span>${e(x.label)}</span></div>`)}</div></div><div><h3>${z('畢業論文研究領域','Theses by field')}</h3><p>${z('共 ','') }${grads}${z(' 篇，每篇按主要領域計一次。',' theses, one primary field each.')}</p>${bars(t.fields)}</div></div>${jobs.size?title(z('公開校友的產業分布','Industries reported by alumni'))+bars([...jobs].map(([label,count])=>({label,count}))):''}<div id="directory">${title(z('公開名錄','Public directory'),L('professor',z('認識林教授','Meet Prof. Lin')+' →'))}${dir}</div>${update}`,'people')
}

let main=''
switch(page){
case 'index':
let name=v(s).replace('生物力學創新應用實驗室','生物力學<br>創新應用實驗室').replace('Biomechanics Innovation &amp; Application Lab','Biomechanics<br>Innovation &amp;<br>Application Lab')
main=`<div class="hero"><div class="wrap split"><div>${k(v(s,'school'))}<h1>${name}</h1><p>${v(s,'intro')}</p><div class="links">${L('research',z('探索研究','Our research')+'　→','btn')}${L('join',z('加入我們','Join us')+'　↗')}</div></div><figure>${img(s.hero,v(s,'credit'))}<figcaption>${v(s,'credit')}</figcaption></figure></div></div>${stats}`+section(k('Research highlights')+title(z('精選研究','Featured studies'),L('research',z('所有研究','All studies')+' →'))+feature)+`<div class="tint">${section(k('Principal Investigator')+`<div class="profile compact">${img(p.photo,v(p))}<div><h2>${v(p)}</h2>${body(p)}${L('professor',z('學經歷與代表作','Profile and papers')+' →')}</div></div>`)}</div>`+section(title(z('近期發表','Recent publications'),L('publications',z('查詢論文','Browse')+' →'))+map(papers.filter(a=>a.kind==='Journal').slice(0,3),paper))+(N.length?section(title(z('最新消息','News'))+notices(N.slice(0,3))):'');break
case 'people':main=directory();break
case 'about':main=head(z('認識 BIA Lab','About BIA Lab'))+section(`<div class="split"><div><h2>${z('從臨床問題到實驗驗證','From a clinical question to a bench test')}</h2>${body(p)}<p>${v(s,'mission')}</p>${L('research',z('研究領域','Research')+' →')}</div>${slot(s.img1,z('團隊或研究環境','Team or workspace'),'1600 × 2000',true)}</div>`)+stats+section(title(z('研究團隊','People'))+`<div class="profile compact">${img(p.photo,v(p))}<div><h3>${v(p)}</h3><p>${v(s,'school')}</p>${L('professor',z('指導教授介紹','Meet the PI')+' →')}</div></div>`+L('people',z('成員與校友','People & Alumni')+' →','feature')+L('join',z('學生招募資訊','Student opportunities')+' →'));break
case 'professor':main=section(`<div class="profile">${img(p.photo,v(p))}<div>${k('Principal Investigator')}<h1>${v(p)}</h1><h3>${z('Ting-Sheng Lin, Ph.D.','林鼎勝 教授')}</h3><p>${v(s,'school')}</p>${body(p)}<div class="links">${cv}${mail}${L("people",z("歷屆指導學生","Students & Alumni")+" →")}</div></div></div>`)+section(title(z('研究專長','Research interests'))+'<p>'+v(p,'interests')+'</p>'+map(['學歷','經歷'],(a,i)=>`<h2>${z(a,i?'Professional experience':'Education')}</h2>`+map(D.timeline.items.filter(x=>x.kind===a),x=>`<div class="line"><b>${e(x.period)}</b><span>${v(x)}</span></div>`))+'<h2>'+z('學會會員','Society memberships')+'</h2>'+map(p.societies.split('／'),a=>'<p>'+e(a)+'</p>')+title(z('代表性論文','Selected publications'),L('publications',z('全部論文','All papers')+' →'))+map(papers.filter(a=>a.featured),paper));break
case 'research':main=head()+section(`<div class="links">${L('publications',z('學術成果','Publications'))}${L('publications',z('專利','Patents')+' →','','?kind=Patent')}</div>`+'<div class="tabs">'+map(['',...new Set(R.map(a=>a.area))],(a,i)=>`<button data-filter="${e(a)}" aria-pressed="${!i}">${area(a)||z('全部','All')}</button>`)+'</div>'+map(R,(a,i)=>`<article class="study" id="r${i}" data-area="${e(a.area)}"><small>${String(i+1).padStart(2,'0')}　 /　${area(a.area)}</small><div><h3>${v(a)}</h3>${body(a)}${map((a.doi||'').split(/\s+/),doi)}${L('publications',z('查詢相關論文','Related papers')+' →','',a.area==='研究方法'?'?q=finite%20element':'?area='+encodeURIComponent(a.area))}</div>${pics(a)}</article>`));break
case 'publications':main=head()+section(`<div id="kinds" class="tabs">${map([['',z('全部成果','All results')],['Journal',z('期刊論文','Journals')],['Conference',z('研討會論文','Conferences')],['Patent',z('專利','Patents')]],([id,label])=>`<button type="button" data-kind="${id}" aria-pressed="${!id}">${label}</button>`)}</div><div class="filters"><input id="query" aria-label="Search" placeholder="${z('搜尋題名、作者、專利號或 DOI','Title, inventor, patent no. or DOI')}"><select aria-label="Type" id="kind">${opts([['',z('全部類型','All types')],['Journal',z('期刊','Journal')],['Conference',z('研討會','Conference')],['Patent',z('專利','Patents')]])}</select><select aria-label="Year" id="year">${opts([['',z('全部年份','All years')],...[...new Set(records.map(a=>a.year))].map(a=>[a,a])])}</select><select aria-label="Area" id="area">${opts([['',z('全部領域','All areas')],...Object.entries(areas).map(([a,b])=>[a,z(a,b)])])}</select><button id="reset">${z('清除','Reset')}</button></div><div class="row"><b id="count" aria-live="polite"></b><div class="links"><button id="csv">CSV ↓</button><button id="bib">BibTeX ↓</button></div></div><small>${z('論文星號代表通訊作者。統計僅計本站已收錄項目。','An asterisk denotes a corresponding author. Counts cover listed records only.')}</small><div id="graph"></div><p id="noResults" role="status" hidden></p>`+map(records,record)+(D.projects.items.length?title(z('研究計畫','Projects'))+map(D.projects.items,a=>'<h3>'+v(a)+'</h3>'+e(a.period)+body(a)):''));break
case 'resources':main=head()+section(map(F,(a,i)=>`<article class="study"><small>FACILITY　 /　0${i+1}</small><div><h3>${v(a)}</h3>${body(a)}</div>${pics(a)}</article>`));break
case 'news':main=head()+section(notices(N)+title(v(life))+body(life)+pics(life)+title(z('國際研討會發表','International conferences'))+map(papers.filter(a=>a.kind==='Conference').slice(0,4),paper)+L('publications',z('歷年研討會論文','Conference archive')+' →','','?kind=Conference'));break
case 'join':main=head('Join BIA Lab')+section('<div class="split"><div>'+map(D.join.items,a=>'<h3>'+v(a)+'</h3>'+body(a))+'<h3>'+z('預約面談','Arrange a meeting')+'</h3><p>'+z('請來信說明就讀年級、有興趣的題目及方便面談的時間。','Email your current year, research interests and availability.')+'</p>'+mail+'</div>'+slot(s.img2,z('學生實作或研究討論','Students at work'),'1200 × 1500',true)+'</div>');break
case 'contact':main=head(z('聯絡實驗室','Contact the lab'))+section(`<h2>${v(s)}</h2><p>${v(s,'school')}</p>`+map([[z('聯絡人','Contact'),v(p)],[z('電子郵件','Email'),mail],[z('電話','Phone'),e(s.phone)],[z('地址','Address'),v(s,'address')]],([a,b])=>'<div class="line"><b>'+a+'</b><span>'+b+'</span></div>')+'<h2>'+z('臨床與產學合作','Clinical and industry collaboration')+'</h2><p>'+z('歡迎來信說明臨床問題、設計構想或預計進行的力學測試。初次聯絡請勿附上可辨識患者身分的資料。','Tell us about a clinical question, design idea or mechanical test. Please exclude identifiable patient information from initial inquiries.')+'</p>'+mail);break
}
return `<!doctype html><html lang="${z('zh-Hant','en')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${person?v(person)+" | ":""}${nav[page][+en]} | ${v(s)} · BIA Lab</title><meta name="description" content="${nav[page][+en]} — ${v(s,'intro')}"><link rel="alternate" hreflang="${en?'zh-Hant':'en'}" href="${H(person?"member-"+person._id:page,!en)}"><link rel="stylesheet" href="style.css?people1"></head><body><header><div class="wrap top">${L('index',img('assets/logo.png',v(s)),'logo')}<button id="menu" aria-expanded="false">☰ ${z('選單','Menu')}</button><nav>${map(Object.keys(nav).slice(1),a=>L(a,nav[a][+en],a===page?'current':''))}<a class="academy" href="https://biomech-isu.github.io/BIA-Academy/" target="_blank" rel="noopener noreferrer" hreflang="zh-Hant" aria-label="${z('高中生專區（另開分頁）','For Teens (Chinese, opens in a new tab)')}">${z('高中生專區','For Teens')} <span aria-hidden="true">↗</span></a></nav><a class="lang" href="${H(person?"member-"+person._id:page,!en)}">${en?'中文':'EN'}</a></div></header><main>${main}</main><footer><div class="wrap row"><div><b>BIA Lab</b><br>${v(s,'school')}<br>${v(s,'address')}</div><div>${mail}<br>${e(s.phone)}<br>${L('contact',z('合作洽詢','Collaborate'))}　<a href="https://app.pagescms.org/" target="_blank" rel="noopener">${z('管理登入','Admin')} ↗</a></div></div></footer><script src="site.js?people1"></script></body></html>`
}
function generate(files,proof=false){
const txt=f=>new TextDecoder().decode(files[f]),data={},schema=JSON.parse(txt('schema.json')),out={},seen=new Set()
const put=(name,text)=>out[name]=new TextEncoder().encode(text)
for(const [key,m] of Object.entries(schema)){
const d=data[key]=JSON.parse(txt('content/'+key+'.json'))
if(['members','patents'].includes(key)&&d.items==null)d.items=[]
for(const [i,row] of (m.list?d.items:[d]).entries()){
if(key==='members'){
 if(row.status==='已畢業'&&(!row.year||(['博士生','碩士生','大學部專題生'].includes(row.role)&&!row.body?.trim())))throw Error('畢業生請填年度，學生另填題目')
 for(const k of ['linkedin','thesis','scholar','orcid'])if(row[k]&&!/^https:\/\/[^\s]+$/i.test(row[k]))throw Error('請使用 https 網址')
 if(row.slug&&!/^[a-z0-9-]+$/.test(row.slug))throw Error('網址代號請填小寫英數或連字號')
 row._id=row.slug||Array.from([row.title,row.role,row.year||''].join(':')).map(ch=>ch.codePointAt(0).toString(36)).join('-')
 if(seen.has('profile:'+row._id))throw Error('姓名身分年度重複，請指定不同網址代號')
 seen.add('profile:'+row._id)
}
if(key==='patents'){
 if(row.url&&!/^https:\/\/[^\s]+$/i.test(row.url))throw Error('專利連結請使用 https')
 const id='patent:'+String(row.country).trim()+':'+String(row.number).toUpperCase().replace(/\s/g,'')
 if(seen.has(id))throw Error('專利號重複 '+id)
 seen.add(id)
}
for(let f of m.fields){
let x=row[f.name],err=()=>{throw Error(m.name+' #'+(i+1)+'　請檢查'+f.label)}
if((x==null||!String(x).trim())&&f.required)err()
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
const t=data.mentoring
if(t.asof){
const count=n=>/^\d+$/.test(String(n))
if(![t.masters,t.phds,t.current].every(count)||!/^\d{4}-\d{2}-\d{2}$/.test(t.asof))throw Error('請檢查人數或統計日期')
for(const key of ['years','fields']){
 let rows=t[key]??=[]
 if(rows.some(x=>!count(x.count)||!x.label||(key==='years'&&!/^\d{4}$/.test(x.label)))||new Set(rows.map(x=>String(x.label))).size!==rows.length||rows.reduce((n,x)=>n+Number(x.count),0)!==+t.masters + +t.phds)throw Error('請檢查畢業人數與分類加總 '+key)
}
}
for(const person of data.members.items)for(let en of [false,true])put('member-'+person._id+(en?'-en':'')+'.html',render(data,'people',en,proof,person))
out['assets/logo.png']=files['assets/logo.png']
for(let n of ['site.js','style.css'])out[n]=files['src/'+n]
for(let p of 'index about professor people research publications resources news join contact'.split(' '))for(let en of [false,true])put(p+(en?'-en':'')+'.html',render(data,p,en,proof))
put('.nojekyll','');return out
}
if(typeof module!=='undefined')module.exports=generate
