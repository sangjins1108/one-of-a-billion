const journeyText={
 en:{
 details:'Life details',trace:'Life Trace',born:['The world begins with a familiar voice, long before you learn the name of the place you call home.','Beyond the nursery glass, red dust drifts across the plain. This is home.','Your first sunrise is red. Earth is a place you’ll come to know through stories.'],start:'Begin your story',classic:'Classic · three choices',resume:'Continue your story',next:'Continue',random:'Random · weighted by 2023 births',country:'Birth country or area',baseline:'2023 baseline · UN WPP / World Bank',weight:'Share of included births',free:'Chosen birthplace',sample:'Weighted birth',fiction:'Fictional settlement',travel:'Begin training and travel',years:'Earth years including training',arrival:'Arrival',death:'This is where your story ends.',interrupted:'Your life ended during training or travel, before arrival.',limit:'Your record ends at 100. Survival beyond that age is unknown.',saved:'Local save unavailable. Keep this tab open.',seed:'Seed',note:'Fictional profiles, events and travel. Ages in Earth years. Earth births use 2023 period mortality until migration. Off-world and post-migration survival uses fictional rules.',last:'One decision you made',result:'What followed',end:'What remains',model:'Fictional annual mortality',why:'Why did this happen?',auto:'A new story replaces your saved life.',
 intro:['A flooded school, a friendship and a possible invitation to Mars. Your birthplace shapes the opportunities you encounter.','Grow up behind glass. What would it mean to leave the settlement for Earth?','A message arrives from a distant past. Decide what your community will carry forward.']
 },
 ko:{
 details:'삶의 세부 기록',trace:'삶의 발자취',born:['태어난 곳의 이름을 배우기 한참 전, 익숙한 목소리 하나로 세상을 알아가기 시작한다.','아기방 창 너머로 붉은 먼지가 평원을 가로지른다. 이곳이 당신의 고향이다.','처음 맞는 아침 햇살은 붉다. 지구는 훗날 이야기로 만나게 될 곳이다.'],start:'이야기 시작하기',classic:'클래식 · 선택지 세 개',resume:'이어서 플레이',next:'계속',random:'무작위 · 2023년 출생아 비중',country:'출생 국가 또는 지역',baseline:'2023년 기준 · 유엔 WPP / 세계은행',weight:'포함 지역 전체 출생아 중 비중',free:'직접 선택한 출생지',sample:'출생아 비중에 따른 추첨',fiction:'가상의 정착지',travel:'훈련과 이동 시작',years:'년 (지구 기준, 훈련 포함)',arrival:'도착',death:'당신의 이야기는 여기서 끝을 맺는다.',interrupted:'훈련 또는 이동 중 도착 전에 삶을 마쳤습니다.',limit:'100세에서 기록이 끝납니다. 이후의 생존 여부는 알 수 없습니다.',saved:'저장할 수 없습니다. 이 탭을 열어 두세요.',seed:'시드',note:'개인 환경과 사건, 여행은 가상의 설정입니다. 나이는 지구 시간 기준입니다. 지구 출생자는 이주 전까지 2023년 기간 사망률을 적용합니다. 지구 밖과 이주 후에는 가상의 생존 규칙을 사용합니다.',last:'내가 내린 결정',result:'그 후',end:'삶을 돌아보며',model:'가상 연간 사망 확률',why:'왜 이런 일과 결과가 발생했을까?',auto:'새 이야기를 시작하면 이전 저장 기록이 사라집니다.',
 intro:['물에 잠긴 학교와 우정, 그리고 화성으로 갈 기회. 태어난 곳에 따라 만나는 기회가 달라집니다.','유리 너머 하늘을 보며 자랍니다. 정착지를 떠나 지구로 간다는 건 어떤 의미일까요?','먼 과거의 메시지가 도착합니다. 공동체가 무엇을 이어갈지 결정하세요.']
 }
}
let session=null,country='',stored=true
const escapeText=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function journeyMenu(btn,j){
 const options=pack.earth.countries.slice().sort((a,b)=>a.name[locale].localeCompare(b.name[locale],locale))
 const field=w===0?`<label>${j.country}<select id="country"><option value="">${j.random}</option>${options.map(c=>`<option value="${c.iso3}" ${country===c.iso3?'selected':''}>${escapeText(c.name[locale])}</option>`).join('')}</select></label>`:''
 return `<p>${j.intro[w]}</p>${field}${btn('journey',j.start+' →','primary')}${journey.load()?'<small>'+j.auto+'</small>':''}`
}
function journeyScreen(btn,t,j){
 const {life,phase,evaluation,reason,pending,lastCheck}=session
 const {age,state,history}=life
 const h=history.at(-1)
 const l=x=>escapeText(x[locale])
 const c=pack.earth.countries.find(c=>c.iso3===life.birth_country_iso3)
 const meters='<div class="stats">'+Object.values(state).map((v,i)=>`<div>${t.stats[i]}<b>${v}</b><meter min="0" max="100" value="${v}"></meter></div>`).join('')+'</div>'
 let html=`<small>${locationLine(t,age,phase!=='birth'&&life.context.country_iso3&&c?l(c.name):'')}</small>`
 let details=meters+`<footer>${j.seed} · ${escapeText(life.seed)} · ${j.note}</footer>`
 const next=btn('next',j.next+' →','primary')
 if(phase==='birth'){
   html+=`<h2>${c?l(c.name):t.worlds[w]}</h2><p>${j.born[w]}</p>`+next
   details=(c?`<small>${j.baseline} · ${session.countryOverride?j.free:j.sample}</small><strong>${j.weight} · ${+(100*c.birth_probability).toFixed(8)}%</strong>`:j.fiction)+'<div id="trace"></div>'+details
 }else if(phase==='choice'){
   html+=`<h2>${l(evaluation.title)}</h2><p>${l(evaluation.scene)}</p>`+evaluation.choices.map((x,i)=>btn('pick'+i,(i+1)+'　'+l(x.label))).join('')
 }else if(phase==='end'){
   html+=`<h2>${j.end}</h2><p>${j[reason]}</p>`
   if(lastCheck?.status==='fictional')details+=`<small>${j.model} · ${lastCheck.age} · ${+(100*lastCheck.qx).toFixed(4)}%</small>`
   const turning=history.find(x=>x.arrival_world)||history.find(x=>x.occurrence_trace.adjusted<.8)||history[0]
   const connection=history.findLast(x=>x.memories_added.some(m=>/legacy|friend|reconnected|mentored|shared_knowledge|connection/.test(m)))
   for(const entry of new Set(history.filter(x=>x===turning||x===connection||x===h))){
     const outcome=entry.arrival_outcome_text||entry.outcome_text
     html+=`<article><small>${t.age} ${entry.age} · ${l(entry.title)}</small>${l(entry.choice_label)}
       ${outcome?'<p>'+l(outcome)+'</p>':''}</article>`
   }
   html+=btn('replay',t.again,'primary')+btn('select',t.fresh)
   details='<div id="trace"></div>'+details
 }else{
   html+=`<h2>${phase==='arrival'?j.arrival:l(h.title)}</h2><p>${l(phase==='arrival'?h.arrival_outcome_text:session.message)}</p>`
   details='<div id="trace"></div>'+details
   html+=pending?`<small>${t.worlds[journey.ids.indexOf(pending.to_world)]} · ${pending.elapsed_earth_years} ${j.years}</small>`+btn('next',j.travel,'primary'):next
 }
 return html+`<details><summary>${phase==='end'?j.trace:j.details}</summary>${details}</details>${stored?'':'<small>'+j.saved+'</small>'}`
}
function showTrace(){
 const host=$('#trace')
 if(!host)return
 const {life,lastCheck,phase}=session
 const model=pack.makeLifeTrace({life,earth:pack.earth,rules:pack.rules,mortalityReference:lastCheck})
 const root=pack.mountLifeTrace(host,model,locale)
 if(phase==='end')return
 if(phase==='birth'){
   const birth=root.querySelector('.lt-card')
   host.replaceChildren(birth)
   birth.querySelector('details:last-of-type').open=true
 }else{
   const card=root.querySelector('article:last-of-type')
   host.replaceChildren(card.querySelector('details'))
   if(phase==='arrival')host.append(card.lastElementChild)
 }
}
function journeyAction(id){
 if(id==='journey')session=journey.birth(w,crypto.getRandomValues(new Uint32Array(1))[0],w===0&&country||null)
 else if(id==='resume')session=journey.load()
 else if(id==='replay')session=journey.replay(session)
 else if(id==='next')journey.next(session)
 else if(id.startsWith('pick'))journey.pick(session,Number(id.slice(4)))
 else return false
 if(!session)return false
 page='journey'
 w=journey.ids.indexOf(session.life.world)
 stored=journey.save(session)
 return true
}
