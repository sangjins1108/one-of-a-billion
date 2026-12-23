let previous=-1
function draw(w){
 if(previous===w)return
 previous=w
 const ctx=document.querySelector('canvas').getContext('2d')
 const img=ctx.createImageData(600,600)
 const hash=(x,y)=>roll(x*137+y*3911,3)
 function noise(a,b){
 const x=Math.floor(a),y=Math.floor(b),u=a-x,v=b-y
 return (1-v)*((1-u)*hash(x,y)+u*hash(x+1,y))+v*((1-u)*hash(x,y+1)+u*hash(x+1,y+1))
 }
 for(let i=0;i<360000;i++){
 const x=(i%600-300)/299,y=(Math.floor(i/600)-300)/299,z=Math.sqrt(1-x*x-y*y)
 if(!z)continue
 const a=Math.atan2(x,z)*4+10,b=Math.asin(y)*5+7
 let f=0
 for(let k=1;k<=64;k*=2)f+=noise(a*k,b*k)/Math.pow(k,.75)
 const ice=Math.abs(y)+f*.12>1.01
 const color=w===0?(ice||f>1.49?[206,232,240]:f>1.28?[94,147,129]:[24,84,149]):w===1?[211,96,59]:[104,91,172]
 const light=Math.max(0,-x*.75-y*.55+z*.24)
 const rim=Math.pow(1-z,3)
 const cloud=Math.max(0,noise(a*4+f,b*9+f*3)-.56)*(w?70:290)
 for(let j=0;j<3;j++)img.data[4*i+j]=(color[j]*f+cloud)*(.045+light)+rim*(.2+light)*[100,180,225][j]
 img.data[4*i+3]=255
 }
 ctx.putImageData(img,0,0)
}
