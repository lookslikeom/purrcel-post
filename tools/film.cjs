const fs=require('fs'),vm=require('vm')
const {createCanvas}=require('@napi-rs/canvas')
const film=createCanvas(1280,720),g=film.getContext('2d'),game=createCanvas(1440,820)
const env=vm.createContext({document:{querySelector:q=>q==='canvas'?game:{}},window:{},innerWidth:1440,innerHeight:820,devicePixelRatio:1,requestAnimationFrame:()=>{},console})
const run=src=>vm.runInContext(src,env)
run(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]); const art=run('({title,rider,friend,heart,parcel,stamp})')
const cream='#fff6df',ink='#141b18',red='#be3028',mint='#a9d6bb',pink='#f58c92'
function bg(col){g.fillStyle=col;g.fillRect(0,0,1280,720)}
function text(t,x,y,size,color=ink,weight='bold',face='Arial',align='left'){
 g.textAlign=align;g.textBaseline='middle';g.fillStyle=color;g.font=weight+' '+size+'px '+face;g.fillText(t,x,y)
}
function artwork(items){
 const c=game.getContext('2d');c.save();c.resetTransform();c.clearRect(0,0,1440,820);for(const [key,...args] of items)art[key](...args);c.restore();g.drawImage(game,0,0)
}
function clamp(v){return Math.max(0,Math.min(1,v))}
function ease(x){x=clamp(x);return x*x*(3-2*x)}
function crop(a,b,w,h,x,y,z){g.drawImage(game,a,b,w,h,x,y,w*z,h*z)}
function scene(t){
 run('clock='+t)
 if(t<4||t>=25){
 const ending=t>=25,u=ending?t-25:t
 bg(mint)
 artwork([['title',84,237,634],['rider',990+(1-ease(u/1.3))*134,570,.99],['parcel',632,364,.78,-.16+.025*Math.sin(t*3)],['heart',1160,201,19+2*Math.sin(t*3),red],['heart',743,454,15,cream]])
 text(ending?'Play in your browser':'Even night lights',84,496,54)
 text(ending?'Eight wishes and a bicycle bell.':'get scared sometimes.',84,558,ending?31:54,ending?red:ink,ending?'italic':'bold',ending?'Georgia':'Arial')
 }else if(t<15){
 const selected=t>=7,solved=t>=10.7
 if(selected&&run('pick<0&&phase==="sort"'))run('activate("t0")')
 if(solved&&run('phase==="sort"'))run('activate("g0")')
 run('draw('+t*1000+')')
 bg(solved?mint:cream)
 const copy=solved?['A little care.','A little light.']:selected?['Pick up an S.','Send it to TAR.']:['Pip needs','a little light.']
 text('PIP’S LETTER',64,147,23,red,'bold','Courier')
 text(copy[0],60,235,60);text(copy[1],60,306,57)
 const smile=solved||t>6
 crop(663,66,742,738,580,23,.91)
 artwork([['friend',0,183,519,2.15,smile],['heart',305,454,19+3*Math.sin(t*3),red]])
 if(t>6&&t<10.7){
 const f=ease((t-7.6)/2.45),x=580+.91*(179),y=23+.91*294
 const ex=580+.91*200,ey=23+.91*466
 g.beginPath();g.arc(x+(ex-x)*f,y+(ey-y)*f,27,0,7);g.fillStyle=t<7.3?'#ffffff88':red;g.fill();g.strokeStyle=ink;g.lineWidth=2;g.stroke()
 if(t>=7.3)text('S',x+(ex-x)*f,y+(ey-y)*f+1,33,cream,'bold','Arial','center')
 }
 }else if(t<20.6){
 bg(pink);text('Meet the neighbours',640,119,73,ink,'bold','Arial','center')
 const names=['Bramble','Mallow','Dot'],ids=[1,4,6],poses=[]
 for(let i=0;i<3;i++){const x=263+i*378,u=ease((t-15-.15*i)/.55);poses.push(['friend',ids[i],x,370+(1-u)*170+Math.sin(t*3+i)*5,2.7,true]);text(names[i],x,524,40,ink,'italic','Georgia','center')}
 artwork(poses);text('A bedtime story. A first song. A sled for two.',640,633,31,ink,'bold','Arial','center')
 }else{
 if(run('phase!=="bonus"'))run('activate("bonus");entry="";historyRows=[]')
 const letters='TRACK'.slice(0,Math.floor(clamp((t-21)/1.4)*5))
 if(t<23)run('entry="'+letters+'"');else if(run('!historyRows.length'))run('entry="TRACK";activate("guess")')
 run('draw('+t*1000+')');bg(mint);crop(663,66,742,738,580,22,.91)
 text('BONUS PUNS',66,152,23,red,'bold','Courier')
 text('One missing',64,243,64);text('punchline.',64,321,68)
 text('Four guesses. Go on.',67,424,37,ink,'italic','Georgia')
 artwork([['parcel',245,555,1.17,-.11],['heart',368,510,23,red]])
 }
 for(const cut of [4,15,20.6,25]){
 const d=t-cut;if(d>-.16&&d<.19){const pos=(d+.16)/.35;g.fillStyle=red;g.beginPath();const x=-720+pos*2700;g.moveTo(x,0);g.lineTo(x+390,0);g.lineTo(x+110,720);g.lineTo(x-280,720);g.fill()}}
}
(async()=>{for(let f=0;f<30*24;f++){
 scene(f/24);if(!process.stdout.write(film.toBuffer('image/jpeg',91)))await new Promise(resolve=>process.stdout.once('drain',resolve))
}})().catch(e=>{console.error(e);process.exit(1)})
