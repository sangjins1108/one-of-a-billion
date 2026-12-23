const worlds = [
  {id:'earth', days:365.25, hours:24, mass:1, radius:1, gravity:1, millionKm:[0],
   url:'https://science.nasa.gov/earth/facts/'},
  {id:'mars', days:687, hours:24.66, mass:0.107, radius:0.532, gravity:0.38, millionKm:[54.6,401.4],
   url:'https://science.nasa.gov/mars/facts/'},
  {id:'trappist', days:6.1, hours:null, mass:0.692, radius:0.92, lightYears:40,
   url:'https://science.nasa.gov/exoplanet-catalog/trappist-1-e/'}
]
const snapshot = {version:2, checked:'2026-12-21', unit:'Earth days',
 units:{hours:'mean solar hours (Earth hours)',mass:'Earth masses',radius:'Earth radii',gravity:'Earth gravity',millionKm:'million km',lightYears:'light-years'},
 status:'Rounded published estimates. Null means unknown. Signal times, weight and TRAPPIST-1e gravity derived.',
 sources:[
 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html?level=1',
 'https://science.nasa.gov/exoplanets/what-is-a-light-year/',
 'https://science.nasa.gov/missions/webb/nasa-webb-looks-at-earth-sized-habitable-zone-exoplanet-trappist-1-e/',
 'https://www.usgs.gov/mission-areas/water-resources/science/saltwater-intrusion',
 'https://science.nasa.gov/mission/mer-opportunity/'
 ]}
function physics(world){
 const gravity=world.gravity??(world.mass>0&&world.radius>0?world.mass/world.radius**2:null)
 return {gravity,weight:gravity==null?null:Math.round(10*9.82*gravity),
   minutes:world.millionKm?.map(d=>+(d*1e6/299792.458/60).toFixed(1))}
}
// Fictional consequences of earlier preparation, separate from the physics.
// Each pair is a stat index and a change in game points.
const environment=[
 {at:7,from:4,changes:[[3,-6],[1,5],[3,8]]},
 {at:5,from:2,changes:[[3,7],[2,6],[1,6]]},
 {at:5,from:4,changes:[[1,6],[2,7],[2,4]]}
]
function impactAt(g,n){
 const rule=environment[g.world]
 if(n!==rule.at)return null
 const pick=g.history[rule.from].pick
 const [stat,points]=rule.changes[pick]
 return {pick,stat,points}
}
const ages=[8,12,16,21,24,33,34,40,45,46,58,70,82]
// Scene variants follow choices made at four turning points.
const branches={1:0,3:2,6:5,9:8}
function sceneId(g,n=g.history.length){
 return n in branches ? n+'abc'[g.history[branches[n]].pick] : String(n)
}
// Each story row assigns one tradeoff per option. Health, knowledge, bonds, supplies.
const effects={
 rest:[9,0,3,-4], study:[-2,10,0,-5], help:[-2,1,9,-4],
 work:[-5,3,0,10], build:[-3,7,2,-3], save:[3,0,-4,9],
 teach:[0,5,7,-3], risk:[-7,9,1,4], share:[2,0,10,-8]
}
const stories=typeof module!=='undefined'?require('./stories'):storyData
function roll(seed,index){
 let x=(seed+Math.imul(index+1,0x9e3779b9))|0
 x=Math.imul(x^(x>>>16),0x21f0aaad)
 x=Math.imul(x^(x>>>15),0x735a2d97)
 return ((x^(x>>>15))>>>0)/4294967296
}
function start(world,seed){
 return {world,seed,stats:[65,28,45,25+Math.floor(roll(seed,0)*25)],history:[],done:false}
}
function choose(g,pick){
 if(g.done || ![0,1,2].includes(pick))return
 const n=g.history.length,id=sceneId(g)
 const effect=effects[stories[g.world].rows[id].tags[pick]]
 const draw=roll(g.seed,2*n+1)
 const event=draw<[.12,.16,.14][g.world]?1:draw>.84?2:0
 const before=g.stats
 const shock=[[0,0,0,0],[-5,0,0,-4],[3,0,5,3]][event]
 const impact=impactAt(g,n)
 g.stats=before.map((v,i)=>Math.max(0,Math.min(100,v+effect[i]+shock[i]+(impact?.stat===i?impact.points:0))))
 g.history.push({id,pick,event,impact,delta:g.stats.map((v,i)=>v-before[i])})
 // Keep the central conflict playable before late-life risks begin.
 const risk=n<9?0:Math.min(.25,[.02,.03,.025][g.world]*(n-8)+Math.max(0,30-g.stats[0])*.002)
 g.early=roll(g.seed,2*n+2)<risk
 g.done=g.early || g.history.length===ages.length-1
}
if(typeof module!=='undefined') module.exports={start,choose,worlds,snapshot,ages,effects,sceneId,stories,branches,physics,environment,impactAt}
