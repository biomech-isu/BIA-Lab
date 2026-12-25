(()=>{const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],en=document.documentElement.lang=='en'
$('#menu').onclick=ev=>ev.target.setAttribute('aria-expanded',$('nav').classList.toggle('open'))
all('[data-filter]').forEach(b=>b.onclick=()=>{all('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));all('.study').forEach(x=>x.hidden=!!b.dataset.filter&&x.dataset.area!==b.dataset.filter)})
all('.copy').forEach(b=>b.onclick=async()=>{let r=b.closest('article').dataset.ref;try{await navigator.clipboard.writeText(r);b.textContent=en?'Copied':'已複製'}catch{prompt(en?'Copy citation':'請複製引用',r)}})
if($('#draft')){
 const href=$('#draft').href
 $('#changes').oninput=()=>$('#draft').href=href+'&body='+encodeURIComponent($('#changes').value)
}
if($('#findPeople')){
 const box=$('#members'),list=all('.member'),filters=all('[data-select]'),search=$('#findPeople')
 let group=''
 const redraw=()=>{
 let n=0
 for(const el of list){
 let data=JSON.parse(el.dataset.info),hay=(el.textContent+' '+Object.values(data).join(' ')).toLowerCase()
 el.hidden=Boolean(group&&data.group!==group||filters.some(x=>x.value&&data[x.dataset.select]!==x.value)||search.value.trim().toLowerCase().split(/\s+/).some(q=>!hay.includes(q)))
 if(!el.hidden)n++
 }
 $('#found').textContent=en?n+' of '+list.length+' public profiles':'符合 '+n+' 人，共 '+list.length+' 筆公開資料'
 all('[data-group]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.group===group))
 }
 filters.forEach(x=>x.onchange=redraw);search.oninput=redraw
 all('[data-group]').forEach(b=>b.onclick=()=>{group=b.dataset.group;redraw()})
 $('#clearPeople').onclick=()=>{group='';filters.forEach(x=>x.value='');search.value='';redraw()}
 for(let b of [$('#cards'),$('#rows')])b.onclick=()=>{box.classList.toggle('list',b.id==='rows');for(let other of [$('#cards'),$('#rows')])other.setAttribute('aria-pressed',b===other)}
 redraw()
}
if(!$('#query'))return
const rows=all('.paper'),params=new URLSearchParams(location.search),fields=['year','area','kind'];let shown
function update(){let q=$('#query').value.toLowerCase().trim().split(/\s+/);shown=rows.filter(x=>{let text=(x.innerText+' '+x.textContent+' '+x.dataset.key).toLowerCase();return !(x.hidden=!q.every(w=>text.includes(w))||fields.some(f=>$('#'+f).value&&$('#'+f).value!=x.dataset[f]))})
const type=$('#kind').value,notice=$('#noResults')
all('#kinds button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kind===type))
notice.hidden=shown.length>0
notice.textContent=type==='Patent'&&!rows.some(r=>r.dataset.kind==='Patent')?(en?'No patents are listed yet.':'目前尚未收錄專利資料。'):(en?'No matching records.':'未找到符合條件的成果。')
const url=new URL(location.href)
for(const f of [...fields,'q']){let v=$(f==='q'?'#query':'#'+f).value;v?url.searchParams.set(f,v):url.searchParams.delete(f)}
if(location.protocol!=='file:')history.replaceState(null,'',url)
$('.lang').search=url.search
$('#count').textContent=shown.length+' / '+rows.length+(en?' records':' 筆資料');let hist={};shown.forEach(x=>hist[x.dataset.year]=(hist[x.dataset.year]||0)+1)
$('#graph').replaceChildren();for(let y of Object.keys(hist)){let b=document.createElement('button');b.innerHTML=hist[y]+'<i style="height:'+hist[y]*68/Math.max(...Object.values(hist))+'px"></i>'+y;b.onclick=()=>{$('#year').value=$('#year').value?'':y;update()};$('#graph').append(b)}for(let f of ['csv','bib'])$('#'+f).disabled=!shown.length}
$('#query').value=params.get('q')||'';fields.forEach(f=>{if(params.has(f))$('#'+f).value=params.get(f);$('#'+f).onchange=update})
all('#kinds button').forEach(b=>b.onclick=()=>{$('#kind').value=b.dataset.kind;update()})
$('#query').oninput=update;$('#reset').onclick=()=>{fields.forEach(f=>$('#'+f).value='');$('#query').value='';update()};update()
function save(s,x){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'text/plain;charset=utf-8'}));a.download='BIA-Lab.'+x;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
$('#bib').onclick=()=>save(shown.map(x=>x.dataset.bib).join('\n\n'),'bib')
$('#csv').onclick=()=>save('\ufeffYear,Type,Area,Title,Authors,Source,DOI,Patent number,Holder,Patent URL\r\n'+shown.map(x=>[x.dataset.year,x.dataset.kind,x.dataset.area,x.querySelector('h3').textContent,x.querySelector('p').textContent,x.querySelector('em').textContent,x.querySelector('.doi')?.href||'',x.dataset.number||'',x.dataset.holder||'',x.querySelector('.patent-link')?.href||''].map(v=>'"'+(/^[=+@-]/.test(v)?"'":'')+v.replaceAll('"','""')+'"').join(',')).join('\r\n'),'csv')
})()
