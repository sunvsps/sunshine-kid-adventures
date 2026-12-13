import {createWorld,places} from './world.js'
const artNames={"bunny": "กระต่าย", "beaver": "บีเวอร์", "bear": "หมีน้ำผึ้ง", "teddy": "หมีสีชมพู", "lion": "สิงโต", "chick": "ลูกไก่", "rooster": "ไก่", "tiger": "เสือ", "monkey": "ลิง", "hide": "หลบหน้า", "elephant": "ช้าง", "pony": "ม้า", "snake": "งู", "dino": "ไดโนเสาร์คอยาว", "rex": "ไดโนเสาร์สีส้ม", "turtle": "เต่า", "dolphin": "โลมา", "fish": "ปลา", "shell": "เปลือกหอย", "crab": "ปู", "octopus": "หมึกยักษ์", "bot": "หุ่นยนต์", "sun": "แสงตะวัน", "star": "ดาว", "empty": "ดาวที่ยังไม่เก็บ", "shine": "ดาวรางวัล", "sparkle": "ประกายดาว", "flower": "ดอกไม้", "rainbow": "สายรุ้ง", "party": "ยินดี", "hooray": "ฉลอง", "home": "บ้าน", "castle": "ปราสาท", "rocket": "จรวด", "paint": "จานสี", "crayon": "สีเทียน", "eraser": "ยางลบ", "bag": "กระเป๋า", "map": "แผนที่", "camera": "กล้อง", "gear": "ตั้งค่า", "audio": "เปิดเสียง", "mute": "ปิดเสียง", "lock": "ยังไม่ปลดล็อก", "basket": "ตะกร้า", "carrot": "แครอท", "tomato": "มะเขือเทศ", "apple": "แอปเปิล", "broccoli": "บรอกโคลี", "banana": "กล้วย", "egg": "ไข่", "seed": "เมล็ด", "soil": "ดิน", "hole": "หลุมดิน", "seedling": "ต้นกล้า", "leaves": "ใบไม้", "sunflower": "ทานตะวัน", "water": "หยดน้ำ", "milk": "นม", "mushroom": "เห็ด", "tree": "ต้นไม้", "pot": "กระถาง", "balloons": "ลูกโป่ง", "red": "แดง", "yellow": "เหลือง", "blue": "น้ำเงิน", "green": "เขียว", "purple": "ม่วง", "orange": "ส้ม", "pink": "ชมพู", "brown": "น้ำตาล", "black": "ดำ", "blank": "ว่าง", "square": "สี่เหลี่ยม", "triangle": "สามเหลี่ยม", "question": "รูปที่หายไป", "slot": "ช่องว่าง", "up": "ขึ้น", "right": "ขวา", "thought": "ความคิด", "light": "สีผิว", "medium": "สีผิว", "deep": "สีผิว", "sad": "เสียใจ", "love": "ยินดี", "joy": "ดีใจ", "quiet": "ขอเงียบ", "friends": "ชวนมาเล่น", "clap": "ปรบมือ"}
function art(html){
 return String(html).replace(/@([a-z]+)@/g,(_,id)=>'<svg class="pic pic-'+id+'" role="img" aria-label="'+artNames[id]+'" viewBox="0 0 100 100"><use href="#sk-'+id+'"/></svg>')
}
const $=id=>document.getElementById(id)
const key='sunshine-adventure-1'
const data={won:[],outfit:0,hair:0,skin:0,pet:0,roof:0,decor:0,paint:0,music:false,voice:true,counts:Array(8).fill(0),photos:{},seconds:0}
try{Object.assign(data,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
let world,toastTimer,nowGame=-1,token=0,locked=false,speechText='',speechLang='th-TH'
const panel=$('panel')
function toast(text){$('toast').textContent=text;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,2600)}
function save(){
 try{localStorage.setItem(key,JSON.stringify(data))}
 catch{toast('พื้นที่บันทึกเต็ม เก็บความคืบหน้าได้เฉพาะรอบนี้')}
 $('score').textContent=data.won.length+' / 8'
 $('sound').innerHTML=art(data.voice||data.music?'@audio@':'@mute@')
 const i=next()
 $('go').innerHTML=art(i===8?'<span>@rainbow@</span> เล่นอีกครั้ง':'<span>'+places[i][0]+'</span>'+places[i][5]+' ›')
}
function next(){const i=places.slice(0,8).findIndex((_,i)=>!data.won.includes(i));return i<0?8:i}
let audio,beat=0
function init(){
 if(!audio&&window.AudioContext)audio=new AudioContext()
 if(audio?.state==='suspended')audio.resume().catch(()=>{})
}
document.addEventListener('pointerdown',init)
function tone(f,volume=.045,len=.23,delay=0){
 if(!audio||(!data.voice&&!data.music))return
 let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay
 o.connect(g);g.connect(audio.destination);o.type='sine';o.frequency.value=f
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume,t+.017);g.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.start(t);o.stop(t+len+.01)
}
setInterval(()=>{if(data.music&&!document.hidden){
 const f=[392,494,587,0,659,587,494,0,440,523,659,784,659,0,523,440,392,0,494,587,523,440,392,0][beat++%24]
 if(f)tone(f,.017,.63);if(beat%4===1)tone([196,146.83,174.61][Math.floor(beat/8)%3],.019,1.4)
}},445)
const synth=window.speechSynthesis
function speak(text,lang='th-TH',force=false){
 if(!force&&!data.voice)return
 if(!synth){if(force)toast('เบราว์เซอร์นี้ไม่มีเสียงอ่าน');return}
 synth.cancel()
 const u=new SpeechSynthesisUtterance(text.replace(/@[a-z]+@/g,''));u.lang=lang;u.rate=.87;u.pitch=1.08
 const v=synth.getVoices().find(v=>v.lang.toLowerCase().startsWith(lang.slice(0,2)))
 if(v)u.voice=v
 u.onerror=e=>{if(force&&!['canceled','interrupted'].includes(e.error))toast('ลองเปิดเสียงอ่านภาษาไทยในการตั้งค่าเครื่อง')}
 synth.speak(u)
}
synth?.getVoices()
function btn(label,action,cls='',parent=panel){
 const b=document.createElement('button');b.innerHTML=art(label);b.className=cls
 b.onclick=()=>{tone(540,.027,.14);action(b)};parent.append(b);return b
}
function el(cls,html='',parent=panel){const d=document.createElement('div');d.className=cls;d.innerHTML=art(html);parent.append(d);return d}
function open(title,text,voice=text){
 token++;locked=false;world.pause(true);panel.replaceChildren();$('hud').inert=true;$('pins').inert=true;$('shade').hidden=false;$('toast').hidden=true
 const row=el('title')
 btn('@audio@',()=>speak(speechText,speechLang,true),'listen',row).setAttribute('aria-label','ฟังอีกครั้ง')
 el('', '<h2>'+title+'</h2>',row)
 btn('×',close,'close',row).setAttribute('aria-label','ปิด')
 if(text)el('','<p>'+text+'</p>')
 panel.scrollTop=0;speechText=voice;speechLang='th-TH'
 synth?.cancel();if(voice)speak(voice)
}
function close(){
 token++;synth?.cancel();$('shade').hidden=true;$('hud').inert=false;$('pins').inert=false;world.pause(false);nowGame=-1;save()
}
function later(fn,ms){const tok=token;setTimeout(()=>{if(token===tok)fn()},ms)}
function hint(text,good=false){
 if(!$('feedback')){const f=el('');f.id='feedback';f.setAttribute('aria-live','polite')}
 $('feedback').textContent=text
 if(good)tone(790)
 speak(text)
}
function start(i){nowGame=i;if(i===8){home();return}games[i]()}
function travel(i){close();world.go(i);toast('ไปที่'+places[i][1]+' กันเลย!')}
function quest(title,text,voice){open(places[nowGame][0]+' '+title,text,voice)}
function finish(){
 if(locked)return
 locked=true
 later(()=>{
 const i=nowGame,first=!data.won.includes(i)
 if(first)data.won.push(i)
 data.counts[i]++
 world.refresh();data.photos[i]=world.photo();save()
 let n=data.won.length
 let gift=first?(['ได้เพื่อนใหม่ ลูกหมีสีชมพู','ปลดล็อกชุดสีม่วง','ได้เพื่อนใหม่ ลูกหมีสีส้ม','ปลดล็อกชุดสีเขียว','นำสีใหม่ไปทาหลังคาบ้านแล้ว','ดอกทานตะวันบานแล้ว','ปลดล็อกชุดสีชมพู','ได้ดาวจากเจ้าสิงโต'])[i]:'เก่งมาก ได้รูปใหม่ในสมุดแล้ว'
 if(first&&n===8)gift='ได้ดาวครบแปดดวงแล้ว ขอบคุณที่ช่วยเพื่อนทุกคน'
 open(n===8&&first?'ครบทุกภารกิจ!':'ทำสำเร็จแล้ว!',gift)
 el('huge',first?'@shine@':'@hooray@')
 el('track','@star@'.repeat(n)+'<span style="color:#cebda8">'+'@empty@'.repeat(8-n)+'</span>')
 el('','<p>'+places[i][4]+'</p>')
 const row=el('row')
 btn('กลับไปเดินเล่น',close,'',row)
 if(next()<8)btn('ไปต่อ '+places[next()][0],()=>travel(next()),'primary',row)
 else btn('ดูสมุดดาว',album,'primary',row)
 for(let j=0;j<30;j++){let d=el('confetti',['@sparkle@','@flower@','@star@','@party@'][j%4],$('spark'));d.style.left=Math.random()*96+'%';d.style.animationDelay=Math.random()*.65+'s';setTimeout(()=>d.remove(),3000)}
 ;[523,659,784,1046].forEach((f,i)=>tone(f,.052,.35,i*.12))
 },540)
}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const games=[
function rabbit(){
 quest('มื้อเช้าของกระต่าย','เก็บแครอท 4 หัว ใส่ตะกร้า')
 let count=0;const line=el('track','@basket@ 0 / 4'),board=el('board harvest')
 for(let a of shuffle(['@carrot@','@tomato@','@carrot@','@carrot@','@apple@','@broccoli@','@carrot@','@banana@']))btn(a,b=>{
 if(locked)return
 if(a!=='@carrot@'){hint('ลองหาผักสีส้มที่มีใบสีเขียว');return}
 b.disabled=true;b.innerHTML=art('@star@');count++;line.innerHTML=art('@carrot@'.repeat(count)+' '+count+' / 4');hint(['หนึ่ง','สอง','สาม','สี่'][count-1],true)
 if(count===4){locked=true;later(divide,650)}
 },'pick',board)
 function divide(){
 quest('แบ่งให้เท่ากัน','แตะกระต่ายทีละตัว แบ่งแครอทให้ได้ตัวละ 2 หัว')
 const tray=el('track','@carrot@@carrot@@carrot@@carrot@'),box=el('board'),counts=[0,0]
 for(let j=0;j<2;j++)btn('@bunny@<small>0 / 2</small>',b=>{
 if(counts[j]===2){hint('ตัวนี้อิ่มแล้ว ลองแบ่งให้อีกตัวนะ');return}
 counts[j]++;tray.innerHTML=art('@carrot@'.repeat(4-counts[0]-counts[1]));b.innerHTML=art('@bunny@<small>'+'@carrot@'.repeat(counts[j])+' '+counts[j]+' / 2</small>')
 if(counts[j]===2)b.classList.add('good')
 if(counts[0]+counts[1]===4)finish();else hint('ได้แล้ว '+counts[j]+' หัว',true)
 },'pick',box)
 }
},
function bridge(){
 const sets=[['@triangle@','@square@','@triangle@','@square@','@triangle@'],['@yellow@','@yellow@','@square@','@yellow@','@yellow@','@square@'],['@square@','@triangle@','@yellow@','@square@','@triangle@','@yellow@']]
 function play(i){
 const a=sets[i],answer=a.at(-1)
 quest('ปูสะพาน '+(i+1)+' / 3','เลือกรูปที่หายไปให้ลายซ้ำกัน')
 el('board','<div style="font-size:clamp(25px,6vw,46px)">'+a.slice(0,-1).join('')+'@question@</div>')
 let row=el('row')
 for(let x of shuffle(['@yellow@','@triangle@','@square@']))btn(x,b=>{
 if(locked)return
 if(x!==answer)return hint(['ดูคู่แรกก่อน สามเหลี่ยม สี่เหลี่ยม แล้วเริ่มใหม่','วงกลมสองอัน แล้วตามด้วยอะไรเอ่ย','มองสามรูปแรก แล้วลองเรียงซ้ำอีกที'][i])
 b.classList.add('good');panel.querySelector('.board div').innerHTML=art(a.join(''));tone(869)
 if(i===2)finish();else{locked=true;later(()=>play(i+1),680)}
 },'pick',row)
 } play(0)
},
function eggs(){
 quest('ไข่แสนกล','เปิดไข่ทีละสองใบ หาคู่ที่เหมือนกัน')
 let board=el('grid'),a=shuffle(['@dino@','@turtle@','@rex@','@dino@','@turtle@','@rex@']),last=null,found=0
 board.style.gridTemplateColumns='repeat(3,1fr)'
 a.forEach((x,j)=>btn('@egg@',b=>{
 if(locked||b===last?.b)return
 b.innerHTML=art(x)
 if(!last){last={x,b};return}
 if(last.x===x){b.disabled=last.b.disabled=true;b.classList.add('good');last.b.classList.add('good');last=null;found++;hint('เจอคู่ที่ '+found+' แล้ว',true);if(found===3)finish()}
 else{locked=true;hint('จำตำแหน่งไว้ แล้วลองอีกคู่นะ');later(()=>{b.innerHTML=last.b.innerHTML=art('@egg@');last=null;locked=false},1050)}
 },'pick',board))
},
function ocean(){
 const words=shuffle([['Fish','@fish@','ปลา'],['Crab','@crab@','ปู'],['Shell','@shell@','เปลือกหอย'],['Octopus','@octopus@','หมึกยักษ์']])
 function round(i){
 const [word,icon,thai]=words[i]
 quest('เพื่อนใต้ทะเล','แตะรูปที่ตรงกับเสียงภาษาอังกฤษ','')
 el('huge',word).style.fontSize='39px'
 speechText=word;speechLang='en-US';speak(word,'en-US')
 const board=el('board')
 for(let [,x] of shuffle(words))btn(x,b=>{
 if(locked)return
 if(x!==icon){hint('ลองดูอีกที เรากำลังหา'+thai);return}
 b.classList.add('good');hint(thai,true)
 if(i===3)finish();else{locked=true;later(()=>round(i+1),900)}
 },'pick',board)
 }round(0)
},
function colors(){
 const recipes=[['เขียว','@green@','12'],['ส้ม','@orange@','01'],['ม่วง','@purple@','02']]
 const [name,col,want]=recipes[data.counts[4]%3]
 quest('สีของบ้านเรา','ผสมสองสีให้ได้สี'+name+' '+col,'ผสมสองสีให้ได้สี'+name)
 const track=el('track','@blank@ + @blank@ = @question@'),board=el('board')
 let chosen=-1
 const icons=['@red@','@yellow@','@blue@']
 icons.forEach((x,i)=>btn(x,b=>{
 if(locked)return
 if(chosen<0){chosen=i;b.classList.add('sel');track.innerHTML=art(x+' + @blank@ = @question@');return}
 const result=recipes.find(([,,code])=>code===[chosen,i].sort().join(''))
 track.innerHTML=art(icons[chosen]+' + '+x+' = '+(result?.[1]||x))
 if(result?.[0]===name){data.paint=recipes.indexOf(result)+1;data.roof=[3,5,2][data.paint-1];finish()}
 else{chosen=-1;board.querySelector('.sel')?.classList.remove('sel');hint('ลองผสมสี'+['เหลืองกับสีน้ำเงิน','แดงกับสีเหลือง','แดงกับสีน้ำเงิน'][recipes.indexOf(recipes.find(a=>a[0]===name))]+'นะ')}
 },'pick',board))
},
function farm(){
 const seq=[['@hole@','ขุดดิน'],['@seed@','ใส่เมล็ด'],['@water@','รดน้ำ'],['@sun@','รับแสงแดด']]
 let stage=0
 quest('ปลูกทานตะวัน','เลือกสิ่งที่ต้องทำก่อน แล้วค่อย ๆ ดูต้นไม้โต')
 const plant=el('huge','@soil@'),row=el('board')
 for(const [icon,label] of shuffle(seq))btn(icon+'<small>'+label+'</small>',b=>{
 if(locked)return
 if(icon!==seq[stage][0]){hint('ขั้นนี้เราต้อง'+seq[stage][1]+'ก่อน');return}
 b.disabled=true;b.classList.add('good');plant.innerHTML=art(['@hole@','@seed@','@seedling@','@sunflower@'][stage++])
 hint(label+'แล้ว',true);if(stage===4)finish()
 },'pick',row)
},
function robot(){
 quest('หุ่นยนต์หลงทาง','เรียงลูกศร 4 ก้าว ให้หุ่นยนต์ไปถึงจรวด')
 const cells=el('grid'),steps=[];cells.style.cssText='grid-template-columns:repeat(3,1fr);gap:3px;width:min(205px,40vh);margin-top:0'
 for(let j=0;j<9;j++)el('',j===6?'@bot@':j===2?'@rocket@':'',cells).style.cssText='aspect-ratio:1;background:#d3edff;border-radius:10px;font-size:min(7vh,33px);display:grid;place-items:center'
 const line=el('track','@slot@@slot@@slot@@slot@'),row=el('row')
 function reset(){steps.length=0;line.innerHTML=art('@slot@@slot@@slot@@slot@');[...cells.children].forEach((b,j)=>b.innerHTML=art(j===6?'@bot@':j===2?'@rocket@':''))}
 for(const a of ['@up@','@right@'])btn(a,()=>{
 if(locked)return
 steps.push(a);line.innerHTML=art(steps.join('')+'@slot@'.repeat(4-steps.length))
 if(steps.length===4){
 locked=true;let pos=6,k=0
 function step(){
 let up=steps[k++]==='@up@'
 if(up?pos<3:pos%3===2){hint('ไปสุดทางแล้ว ลองขึ้นสองครั้ง และไปทางขวาสองครั้ง');later(()=>{reset();locked=false},1100);return}
 cells.children[pos].innerHTML=art('@star@');pos+=up?-3:1;cells.children[pos].innerHTML=art('@bot@');tone(380+k*95)
 if(k===4){locked=false;finish()}else later(step,450)
 }
 later(step,330)
 }
 },'pick',row)
 btn('เริ่มใหม่',()=>{if(!locked)reset()},'',row)
},
function empathy(){
 const list=[['เพื่อนทำของเล่นหาย เขาน่าจะรู้สึกอย่างไร','@sad@','เสียใจ','@joy@','ดีใจ','เพื่อนกำลังร้องไห้ เรานั่งฟังเขาได้นะ'],['เพื่อนกำลังเหงา เราช่วยอย่างไรได้บ้าง','@friends@','ชวนมาเล่น','@hide@','หลบหน้า','ลองชวนเพื่อนทำอะไรด้วยกันนะ'],['เพื่อนต่อบล็อกสำเร็จ เราจะทำอย่างไร','@clap@','ปรบมือให้','@quiet@','บอกให้เงียบ','เราส่งกำลังใจให้เพื่อนได้อย่างไรนะ']]
 function round(i){
 const [q,a,b,c,d,h]=list[i]
 quest('หัวใจของเพื่อน',q);el('huge',['@teddy@ @sad@','@lion@ @thought@','@castle@ @love@'][i])
 const row=el('row')
 for(const [x,label] of shuffle([[a,b],[c,d]]))btn(x+'<small>'+label+'</small>',button=>{
 if(locked)return
 if(x!==a){hint(h);return}
 button.classList.add('good');hint('ขอบคุณที่ใส่ใจเพื่อน',true)
 if(i===2)finish();else{locked=true;later(()=>round(i+1),1000)}
 },'pick',row)
 }round(0)
}
]
function drawArt(){
 open('ห้องวาดรูป','วาดรูปแล้วนำไปติดบนขาตั้งที่สวนสีรุ้ง')
 const pad=document.createElement('canvas');pad.width=512;pad.height=384;pad.className='pad';panel.append(pad)
 const pen=pad.getContext('2d');pen.fillStyle='#fff';pen.fillRect(0,0,512,384)
 let ink='#fa5758',drawing=false,started=false
 if(data.art){const img=new Image();img.onload=()=>{if(!started)pen.drawImage(img,0,0)};img.src=data.art}
 const tools=el('row brushes')
 for(let [n,c] of [['แดง','#fa5758'],['ส้ม','#ff8a21'],['เหลือง','#ffd31e'],['เขียว','#32ab62'],['ฟ้า','#279bf2'],['ม่วง','#9856c2'],['ดำ','#38314b'],['ยางลบ','#fff']]){
 const b=btn(n==='ยางลบ'?'@eraser@':'',()=>{
 ink=c;for(const q of tools.children)q.classList.toggle('sel',b===q)
 speak(n)
 },c===ink?'sel':'',tools)
 b.style.background=c;b.setAttribute('aria-label',n)
 }
 function point(e){const rect=pad.getBoundingClientRect();return [(e.clientX-rect.left)*512/rect.width,(e.clientY-rect.top)*384/rect.height]}
 pad.onpointerdown=e=>{started=drawing=true;pad.setPointerCapture(e.pointerId);const [x,y]=point(e);pen.lineWidth=ink==='#fff'?38:12;pen.lineCap=pen.lineJoin='round';pen.strokeStyle=ink;pen.beginPath();pen.moveTo(x,y);pen.lineTo(x+.1,y);pen.stroke()}
 pad.onpointermove=e=>{if(drawing){pen.lineTo(...point(e));pen.stroke()}}
 pad.onlostpointercapture=()=>drawing=false
 const row=el('row')
 btn('กลับ',map,'',row)
 btn('ติดรูปในสวน',()=>{data.art=pad.toDataURL('image/png');world.refresh();close();world.goArt();toast('ผลงานของฉันอยู่ที่สวนสีรุ้งแล้ว')},'primary',row)
}
function bonus(kind,i=0){
 const thai=kind==='thai'
 const pairs=[['ก','ไก่','@rooster@'],['ข','ไข่','@egg@'],['ง','งู','@snake@'],['ช','ช้าง','@elephant@'],['ม','ม้า','@pony@'],['ส','เสือ','@tiger@'],['ป','ปลา','@fish@'],['ล','ลิง','@monkey@']]
 const [letter,word,icon]=shuffle(pairs)[0],a=1+Math.floor(Math.random()*3),b=1+Math.floor(Math.random()*2)
 const text=thai?'คำว่า '+word+' มีพยัญชนะต้นเป็นตัวอะไร':'นับแอปเปิลทั้งหมดได้กี่ลูก'
 open((thai?'อักษรแสนสนุก':'สวนบวกเลข')+' '+(i+1)+' / 3',text)
 el(thai?'huge':'track',thai?icon:'@apple@'.repeat(a)+' + '+'@apple@'.repeat(b))
 const answer=thai?letter:a+b
 const choices=thai?[letter,...shuffle(pairs.map(x=>x[0]).filter(x=>x!==letter)).slice(0,2)]:[answer-1,answer,answer+1]
 const row=el('board')
 for(let x of shuffle(choices))btn(String(x),button=>{
 if(locked)return
 if(x!==answer){hint(thai?'ฟังอีกทีนะ '+letter+' '+word:'ลองนับทีละลูก ทั้งสองกลุ่มเลยนะ');return}
 locked=true;button.classList.add('good');hint(thai?letter+' '+word:'รวมกันได้ '+answer+' ลูก',true)
 later(()=>{
 if(i<2){bonus(kind,i+1);return}
 data[kind]=(data[kind]||0)+1;save()
 open('เยี่ยมเลย','ตอบครบทั้งสามข้อแล้ว');el('huge','@rainbow@')
 const row=el('row');btn('แผนที่',map,'',row);btn('เล่นอีกครั้ง',()=>bonus(kind),'primary',row)
 },1350)
 },'pick',row)
}

function map(){
 open('แผนที่เกาะ','อยากไปหาใคร แตะรูปเพื่อนได้เลย')
 const g=el('grid')
 places.forEach(([icon,name],i)=>btn('<i>'+icon+'</i>'+name+(data.won.includes(i)?'<em>@star@</em>':''),()=>travel(i),'tile',g))
 btn('<i>@crayon@</i>วาดรูป',drawArt,'tile',g)
 btn('<i>ก</i>อักษรไทย',()=>bonus('thai'),'tile',g)
 btn('<i>@apple@</i>บวกเลข',()=>bonus('math'),'tile',g)
}
function album(){
 open('สมุดดาวของฉัน','ได้ดาวแล้ว '+data.won.length+' จาก 8 ดวง ลองแตะรูปดูสิ')
 const g=el('grid albums')
 places.slice(0,8).forEach(([icon,name],i)=>btn((data.photos[i]?'<img alt="" src="'+data.photos[i]+'">':'<i>'+icon+'</i>')+name,()=>{
 if(!data.photos[i])return travel(i)
 open(name,'เล่นสำเร็จ '+data.counts[i]+' ครั้ง')
 el('','<img class="photo" alt="ภาพจากการผจญภัย" src="'+data.photos[i]+'">')
 const row=el('row');btn('สมุดดาว',album,'',row);btn('เล่นอีกครั้ง',()=>travel(i),'primary',row)
 },'tile',g))
}
function choices(label,k,arr,locks=[]){
 el('','<p>'+label+'</p>')
 const row=el('row')
 arr.forEach((v,i)=>{
 const l=locks[i],locked=l!==undefined&&!data.won.includes(l)
 const b=btn(v+(locked?'<small>@lock@ '+places[l][0]+'</small>':''),()=>{
 if(locked){hint('ช่วยเพื่อนที่'+places[l][1]+'ก่อนนะ');return}
 data[k]=i;world.refresh();save()
 for(const q of row.children)q.classList.remove('sel')
 b.classList.add('sel');tone(730)
 },'pick'+(data[k]===i?' sel':''),row)
 })
}
const colors=['@red@','@yellow@','@purple@','@green@','@pink@','@orange@']
function bag(){
 open('กระเป๋าของฉัน','','เลือกชุดและเพื่อนคู่ใจได้เลย')
 choices('สีผิว','skin',['@light@','@medium@','@deep@'])
 choices('สีผม','hair',['@brown@','@black@','@orange@'])
 choices('ชุดและหมวก','outfit',colors.slice(0,5),[,,1,3,6])
 choices('เพื่อนคู่ใจ','pet',['@chick@','@teddy@','@bear@'],[,0,2])
 const row=el('row');row.style.marginTop='22px'
 btn('แต่งบ้าน',home,'',row);btn('เสร็จแล้ว',close,'primary',row)
}
function home(){
 open('บ้านของฉัน','','เลือกสีหลังคาและของแต่งบ้าน')
 choices('สีหลังคา','roof',colors)
 choices('ของแต่งหน้าบ้าน','decor',['@pot@','@balloons@','@mushroom@'])
 el('','<p>ต้นดาวของฉัน @tree@ '+data.won.length+' / 8</p>')
 btn('ไปดูบ้าน',()=>{close();world.goHome()},'primary')
}
function sound(){
 open('เสียงในเกม','เลือกเปิดหรือปิดได้ตามชอบ','')
 const row=el('row')
 for(const [k,txt] of [['voice','เสียงพูด'],['music','ดนตรี']])btn(txt+' '+(data[k]?'เปิด':'ปิด'),()=>{init();data[k]=!data[k];save();sound();if(k==='voice'&&data.voice)speak('ยินดีต้อนรับสู่เกาะแสงตะวัน')},data[k]?'good':'',row)
 el('','<p class="quiet">เสียงอ่านใช้เสียงภาษาไทยและอังกฤษที่เบราว์เซอร์รองรับ</p>')
 btn('กลับไปเล่น',close,'primary')
}
function parents(){
 open('สำหรับผู้ปกครอง','ดาว '+data.won.length+' / 8 · เวลาเล่นสะสม '+Math.floor(data.seconds/60)+' นาที','')
 places.slice(0,8).forEach(([icon,name,,,skill],i)=>el('stat','<span>'+icon+' '+skill+'</span><b>'+data.counts[i]+' ครั้ง</b>'))
 for(const [k,name] of [['thai','อักษรไทย'],['math','บวกเลข']])el('stat','<span>'+name+'</span><b>'+(data[k]||0)+' ครั้ง</b>')
 el('','<p class="quiet">ตัวเลขคือจำนวนครั้งที่เล่นจบ ใช้ดูว่าเด็กได้ลองกิจกรรมใดแล้ว เกมเก็บความคืบหน้าและภาพในเกมไว้ในเบราว์เซอร์นี้</p>')
 const row=el('row')
 btn('เสียง',sound,'',row);btn('วิธีเล่น',help,'',row);btn('พักสายตา',rest,'',row)
}
function help(){
 open('วิธีเล่น','แตะรูปเพื่อนเพื่อไปหา หรือแตะพื้นเพื่อเดินเอง')
 el('','<p>@map@ เปิดรายชื่อสถานที่<br>@bag@ เปลี่ยนชุดและเลือกสัตว์คู่ใจ<br>@star@ ดูภาพและกิจกรรมที่สำเร็จ<br>@camera@ เปลี่ยนมุมกล้อง</p><p class="quiet">ลากเพื่อหมุนกล้อง เลื่อนล้อเพื่อซูม ใช้ลูกศรหรือ W A S D เพื่อเดิน กด Esc เพื่อปิดหน้าต่าง</p>')
 btn('ไปกันเลย',close,'primary')
}
function rest(){open('พักสักนิด','ลองมองไกล ๆ ยืดแขน แล้วจิบน้ำกัน');el('huge','@leaves@ @milk@');btn('พร้อมแล้ว',close,'primary')}
$('map').onclick=map;$('bag').onclick=bag;$('stars').onclick=album;$('settings').onclick=parents;$('sound').onclick=sound
$('view').onclick=()=>toast(world.cycle())
$('go').onclick=()=>next()===8?map():travel(next())
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('shade').hidden)close()})
try{
 world=createWorld($('world'),data,start,art)
 save();$('load').hidden=true
 let elapsed=0
 setInterval(()=>{if(document.hidden)return;data.seconds++;elapsed++;if(elapsed%30===0)save();if(elapsed>=900&&$('shade').hidden){elapsed=0;rest()}},1000)
 window.addEventListener('pagehide',save)
}catch(e){$('load').textContent='เปิดฉากไม่ได้ ลองใช้ Safari หรือ Chrome ที่รองรับ WebGL';console.error(e)}
