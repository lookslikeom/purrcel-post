require('fs').mkdirSync('work',{recursive:true})
const fs=require('fs'),vm=require('vm'),{createCanvas}=require('@napi-rs/canvas')
const el=createCanvas(1440,820);el.style={};el.setPointerCapture=()=>{}
const env=vm.createContext({document:{querySelector:()=>el},window:{},innerWidth:1440,innerHeight:820,devicePixelRatio:1,requestAnimationFrame:()=>{},console})
function run(s){return vm.runInContext(s,env)}
run(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0])
const snap=name=>fs.writeFileSync('work/'+name+'.png',el.toBuffer('image/png'))
snap('Special-delivery')
run('innerWidth=390;innerHeight=844;fit();draw(4200)');snap('Phone')
run(`let testingTime=5;function tap(key){draw((testingTime+=.5)*1000);const b=targets.find(t=>t.key===key);if(!b)throw Error(key);const e={clientX:left+(b.x+b.w/2)*s,clientY:offsetY+(b.y+b.h/2)*s,pointerId:1};canvas.onpointerdown(e);canvas.onpointerup(e);draw((testingTime+=.1)*1000)}
tap('bonus');tap('KT');tap('album');if(phase!=='sort')throw Error('back');tap('bonus');tap('back');tap('album');tap('t2');tap('g1');if(tries!==1)throw Error('miss');tap('undo');tap('hint');tap('hint');tap('hint');if(hint!==3||pick!==0)throw Error('hints');tap('g0');innerWidth=1440;innerHeight=820;fit();draw((testingTime+=2)*1000)`)
snap('Reply')
run(`tap('next');
for(let i=1;i<8;i++){tap('t'+mail[step][3]);tap('g'+mail[step][4]);if(phase!=='reply')throw Error(i);console.log(transformed(mail[step][3],mail[step][4]));tap('next')}
if(phase!=='letter')throw Error('ending');draw((testingTime+=3)*1000)`)
snap('For-you')
run(`innerWidth=390;innerHeight=844;fit();draw(testingTime*1000)`)
fs.writeFileSync('work/phonefinal.png',el.toBuffer('image/png'))
run(`tap('hug');if(!hugged)throw Error('hug');tap('keepsake');tap('reread');window.onkeydown({key:'Enter'});innerWidth=1440;innerHeight=820;fit();testingTime+=3;tap('stamp3');if(phase!=='end'||perfect!==7)throw Error('end')`)
snap('Stamp-album')
run(`tap('bonus');for(const a of 'TRACK')tap('K'+a);tap('guess');if(grade('AAAAA','TOAST').join('')!=='00200')throw Error('duplicates')`)
snap('Bonus')
run(`for(let i=0;i<4;i++){for(let ch of jokes[i][2])window.onkeydown({key:ch});tap('guess');if(!cleared)throw Error('bonus');tap('more')}if(wins!==4||phase!=='end')throw Error('end');tap('again');if(step!==0)throw Error('reset')
canvas.width=1260;canvas.height=1000;c.setTransform(2,0,0,2,0,0);rect(0,0,630,500,0,mint);title(62,117,470);rider(371,418,.595);heart(86,271,26,red);heart(529,315,21,cream);parcel(491,152,.79,.14)`)
snap('cover')
