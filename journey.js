// V1.1 scheduler. Rendering and locale changes never advance the simulation.
const journey=(()=>{
 const {earth,rules,story,createBirth,evaluateEvent,resolveChoice,completeTravel,unitDraw,earthMortalityForAge}=pack
 const ids=['earth','mars','trappist_1e']
 const schedule=[...story.events].sort((a,b)=>a.min_age_earth_years-b.min_age_earth_years||a.id.localeCompare(b.id))
 const key='one-of-a-billion.v1.1'
 function birth(world,seed,countryOverride=null){
   const life=createBirth({earth,rules,world:ids[world],seed,countryOverride})
   return {version:1,life,origin:world,countryOverride,phase:'birth',cursor:0}
 }
 function replay(s){return birth(s.origin,s.life.seed,s.countryOverride)}
 function save(s){try{localStorage.setItem(key,JSON.stringify(s));return true}catch{return false}}
 function load(){
   try{
     const s=JSON.parse(localStorage.getItem(key))
     return s?.version===1&&ids.includes(s.life.world)&&s.life.birth_context?s:null
   }catch{return null}
 }
 function end(s,reason){s.phase='end';s.reason=reason}
 function advance(s,target){
   const life=s.life
   while(life.age<target){
     const age=life.age
     let check=earthMortalityForAge({earth,life,age})
     if(check.qx==null){
       // Offworld and migrant scenarios only. No link to health or planet physics.
       const qx=age<45?.001:age<65?.005:age<80?.025:.09
       check={status:'fictional',age,qx,dies:unitDraw(life.seed,'mortality:'+age)<qx}
     }
     s.lastCheck=check
     if(check.dies){
       if(s.pending)life.history.at(-1).status='travel_interrupted'
       end(s,s.pending?'interrupted':'death')
       return false
     }
     life.age++
   }
   return true
 }
 function next(s){
   if(['end','choice'].includes(s.phase))return
   if(s.pending){
     if(!advance(s,s.pending.started_age+s.pending.elapsed_earth_years))return
     const arrival=completeTravel({life:s.life,rules,earth,pending:s.pending})
     s.life=arrival.next
     s.pending=null
     s.phase='arrival'
     return
   }
   while(s.cursor<schedule.length){
     const event=schedule[s.cursor++]
     if(event.min_age_earth_years<s.life.age)continue
     if(!advance(s,event.min_age_earth_years))return
     const evaluation=evaluateEvent({event,rules,life:s.life})
     if(!evaluation.occurs)continue
     s.evaluation=evaluation
     s.phase='choice'
     return
   }
   if(advance(s,100))end(s,'limit')
 }
 function pick(s,index){
   if(s.phase!=='choice'||!s.evaluation.choices[index])return
   const evaluation=s.evaluation
   const result=resolveChoice({event:schedule[s.cursor-1],evaluation,life:s.life,choiceId:evaluation.choices[index].id})
   s.life=result.next
   s.pending=result.pending_transition
   s.message=result.outcome.text
   delete s.evaluation
   s.phase='result'
 }
 return {birth,replay,save,load,next,pick,ids}
})()
