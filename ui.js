function locationLine(t,age,place=''){
 return [t.worlds[w],place,locale==='ko'?age+'세':t.age+' '+age].filter(Boolean).join('  ·  ')
}
const $=s=>document.querySelector(s)
let locale='en',g=null,w=0,page='intro'
function profileValues(world,t){
 const {gravity,weight,minutes}=physics(world)
 const [km,ly,min,yr,newton]=t.units
 const range=(values,unit)=>values?values.join('–')+' '+unit:t.unknown
 const delay=k=>world.lightYears!=null?world.lightYears*k+' '+yr:
   range(k===1?minutes:world.millionKm?.map(d=>+(2*d*1e6/299792.458/60).toFixed(1)),min)
 return [gravity==null?null:+gravity.toFixed(2),weight==null?null:weight+' '+newton,
   world.mass,world.radius,world.hours,world.days,
   world.lightYears!=null?world.lightYears+' '+ly:range(world.millionKm,km),delay(1),delay(2)]
   .map(v=>v??t.unknown)
}
function profile(t){
 const data=worlds.map(x=>profileValues(x,t))
 const link=(url,name)=>`<a target="_blank" rel="noopener" href="${url}">${name} ↗</a>`
 const cells=(arr,tag)=>arr.map((v,i)=>`<${tag} class="${i===w?'selected':''}">${v}</${tag}>`).join('')
 const open=$('#caption').querySelector?.('details')?.open && document.documentElement.dataset.page===page
 const hint=page==='play'?t.life[w]:journeyText[locale].intro[w]
 return `<details ${open?'open':''}><summary>${t.compare}</summary>
 <table><thead><tr><th></th>${cells(t.worlds,'th')}</tr></thead>
 <tbody>${t.fields.map((label,i)=>`<tr><th scope="row">${label}</th>${cells(data.map(col=>col[i]),'td')}</tr>`).join('')}</tbody></table>
 <div class="context">${t.conditions[w]}<small>${t.rule} · ${hint}</small></div>
 ${t.method}
 <footer>${t.checked} · ${snapshot.checked}<br>
 ${worlds.map((x,i)=>link(x.url,t.worlds[i])).concat(snapshot.sources.map((url,i)=>link(url,t.refs[i]))).join(' · ')}</footer></details>`
}
try{if(localStorage.language==='ko')locale='ko'}catch{}
function render(){
 const t=locales[locale],world=worlds[w]
 document.documentElement.lang=locale
 document.title=t.title
 $('#brand').textContent=t.title.toUpperCase()
 $('#credits').textContent=locale==='ko'?'제작 및 자료 출처':'Credits & data'
 $('#lang').textContent=locale==='ko'?'English':'한국어'
 draw(w)
 $('#caption').innerHTML=page==='intro'?'':profile(t)
 document.documentElement.dataset.page=page
 document.documentElement.dataset.world=w
 const story=stories[w],years=story.ages||ages
 const [title,place]=story.title[locale]
 const btn=(id,label,cls='')=>`<button data-id="${id}" class="${cls}">${label}</button>`
 let html=''
 const j=journeyText[locale]
 const info=body=>`<details><summary>${j.details}</summary>${body}<footer>${t.note}</footer></details>`
 if(page==='intro') html=`<h1>${t.title}</h1><p>${t.intro}</p>${btn('select',t.begin+' →','primary')}${journey.load()?btn('resume',j.resume):''}`
 else if(page==='journey')html=journeyScreen(btn,t,j)
 else if(page==='select') html=`<h2>${t.select}</h2><nav>${t.worlds.map((name,i)=>btn(i,name,w===i?'active':'')).join('')}</nav>${journeyMenu(btn,j)}<details class="classic"><summary>${j.classic} · ${title}</summary><p>${place}</p>${btn('start',t.go+' →')}</details>`
 else{
 const n=g.history.length
 const age=years[g.early?n-1:n]
 const calendar=world.days?` · ${t.local} ≈ ${+(age*365.25/world.days).toFixed(1)}`:''
 const impactText=impact=>impact?`<div class="context"><small>${t.effect} · ${t.stats[impact.stat]} ${impact.points>0?'+':''}${impact.points}</small>${t.impacts[w][impact.pick]}</div>`:''
 const stats='<div class="stats">'+g.stats.map((v,i)=>`<div>${t.stats[i]}<b>${v}</b><meter min="0" max="100" value="${v}"></meter></div>`).join('')+'</div>'
 const record=(h,i)=>{
 const row=story.rows[h.id][locale]
 return `<article><small>${t.age} ${years[i]}</small>${row[h.pick+1]} ${h.event?story.events[locale][h.event-1]:''}
 ${impactText(h.impact)}
 <small>${t.net} · ${h.delta.map((v,j)=>v?t.stats[j]+(v>0?' +':' ')+v:'').filter(Boolean).join(' · ')||t.none}</small></article>`
 }
 const result=(key,i)=>g.history[i]?story[key][locale][g.history[i].pick]:''
 if(g.done){
 const ending=[result('path',8),result('outcome',10),result('legacy',11)].filter(Boolean).join(' ')
 html=`<small>${locationLine(t,age)}</small>
 <h2>${t.end}</h2><p>${g.early?t.early:t.finish} ${ending}</p>
 ${btn('again',t.again,'primary')}${btn('select',t.fresh)}
 ${info(stats+calendar+g.history.map(record).join(''))}`
 }else{
 const [prompt,...options]=story.rows[sceneId(g)][locale]
 const previous=g.history[n-1]
 html=`<small>${locationLine(t,age)}</small><h2>${title}</h2>
 ${previous?.event?'<em>'+story.events[locale][previous.event-1]+'</em>':''}
 ${n===10?'<article>'+result('path',8)+'</article>':''}
 <p>${prompt}</p>${options.map((label,i)=>btn(i,['①','②','③'][i]+'　'+label)).join('')}
 ${info(stats+calendar+impactText(impactAt(g,n))+(previous?record(previous,n-1):''))}`
 }
 }
 $('section').innerHTML=html
 if(page==='journey')showTrace()
 if(page==='select'&&w===0)$('#country').onchange=e=>{country=e.target.value}
}
$('#lang').onclick=()=>{
 locale=locale==='en'?'ko':'en'
 try{localStorage.language=locale}catch{}
 render()
}
$('section').onclick=e=>{
 const id=e.target.dataset.id
 if(id===undefined)return
 if(id==='select')page='select'
 else if(id==='start'||id==='again'){
 g=start(w,id==='again'?g.seed:crypto.getRandomValues(new Uint32Array(1))[0])
 page='play'
 }else if(page==='select'&&['0','1','2'].includes(id)) w=Number(id)
 else if(page==='play')choose(g,Number(id))
 else if(!journeyAction(id))return
 render()
 const focus=page==='select'&&['0','1','2'].includes(id)?'section nav .active':'section button:enabled'
 $(focus).focus({preventScroll:true})
 if(page==='play'||page==='journey')window.scrollTo(0,0)
}
document.addEventListener('keydown',e=>{
 if(!e.repeat&&page==='journey'&&session.phase==='choice'&&['1','2'].includes(e.key))document.querySelectorAll('section button')[Number(e.key)-1].click()
 if(!e.repeat && page==='play'&&!g.done && ['1','2','3'].includes(e.key))document.querySelectorAll('section button')[Number(e.key)-1].click()
})
render()
