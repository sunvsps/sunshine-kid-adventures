import * as T from './three.js'
const V=T.Vector3,pi=Math.PI,clamp=T.MathUtils.clamp
export const places=[
 ['@bunny@','สวนแครอท',-4.6,-1.7,'นับและแบ่งเท่า ๆ กัน','ช่วยกระต่าย'],
 ['@beaver@','สะพานไม้',-7.4,-6,'รูปทรงและลำดับ','ต่อสะพาน'],
 ['@dino@','หุบเขาไข่',-13.8,1,'ความจำและการจับคู่','ตามหาไข่'],
 ['@dolphin@','อ่าวโลมา',13,-4,'คำศัพท์ภาษาอังกฤษ','ช่วยโลมา'],
 ['@paint@','สวนสีรุ้ง',8.6,5.5,'การผสมสี','ผสมสี'],
 ['@chick@','ฟาร์มกุ๊กไก่',-4.7,8.4,'การวางแผนและดูแลพืช','ปลูกผัก'],
 ['@bot@','ฐานอวกาศ',1.4,13,'การคิดเป็นขั้นตอน','พาหุ่นยนต์กลับยาน'],
 ['@lion@','ปราสาทดาว',0,-11,'เข้าใจอารมณ์เพื่อน','ฟังเพื่อน'],
 ['@home@','บ้านของฉัน',4.9,-2.2,'ตกแต่งบ้าน','แต่งบ้าน']]
let seed=1884
function r(){seed=seed*16807%2147483647;return seed/2147483647}
const pick=a=>a[Math.floor(r()*a.length)]
export function createWorld(canvas,data,onVisit,art){
const scene=new T.Scene(),camera=new T.OrthographicCamera(-10,10,8,-8,.1,130)
const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
scene.background=new T.Color(0x80e0ef)
const sun=new T.DirectionalLight(0xffedcc,2.08)
sun.position.set(-10,23,10);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-24,right:24,bottom:-24,top:24,near:.1,far:65})
sun.shadow.bias=-.00035;sun.shadow.normalBias=.025;sun.shadow.radius=3
scene.add(sun,new T.HemisphereLight(0xfffcff,0xffdfbd,1.83))
const fixed=new T.Group();scene.add(fixed)
const geo={ball:new T.SphereGeometry(1,16,11),box:new T.BoxGeometry(),tube:new T.CylinderGeometry(1,1,1,18),cone:new T.ConeGeometry(1,1,16),tri:new T.CylinderGeometry(1,1,1,3),ring:new T.TorusGeometry(1,.14,8,24),roof:new T.ConeGeometry(1,1,4)}
const mats=new Map()
function group(p,x=0,y=0,z=0){const g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
function shape(p,k,c,x,y,z,w,h,d,rot=0){
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.82}))
 const m=new T.Mesh(geo[k],mats.get(c));p.add(m);m.position.set(x,y,z);m.rotation.z=rot;m.scale.set(w,h,d)
 m.castShadow=m.receiveShadow=true;return m
}
const ball=(p,c,x,y,z,w,h=w,d=w,a=0)=>shape(p,'ball',c,x,y,z,w,h,d,a)
const box=(p,c,...args)=>shape(p,'box',c,...args)
const tube=(p,c,x,y,z,w,h,d=w,a=0)=>shape(p,'tube',c,x,y,z,w,h,d,a)
const cone=(p,c,x,y,z,w,h,d=w)=>shape(p,'cone',c,x,y,z,w,h,d)
const ring=(p,c,x,y,z,w)=>shape(p,'ring',c,x,y,z,w,w,w)
const brown=0x99532f,choc=0x43243b,white=0xfff9e8,pink=0xff91a4,red=0xf35349,blue=0x309fe3,gold=0xffbf17,lime=0x8bcc37,leaf=0x42ae58,water=0x26c6e6
const palette=[red,gold,0x795de5,0x15b491,pink,0xff8b32]
const grass=0x94d646
// Island and its shallow channel
tube(fixed,water,0,-.64,0,75,.6)
tube(fixed,0xffd48d,0,-.39,0,20.6,.54)
tube(fixed,grass,0,-.18,0,19.85,.36)
box(fixed,0xffd48d,-9,.009,0,2.58,.02,35.5)
box(fixed,water,-9,.025,0,2.1,.025,36)
for(let i=0;i<105;i++){
 const a=r()*pi*2,rad=21+r()*14
 ball(fixed,0x87f3f7,Math.cos(a)*rad,-.33,Math.sin(a)*rad,.2+r()*.65,.017,.046)
}
for(let j=-16;j<18;j+=.85)ball(fixed,0x91f5fa,-9+r()-.5,.04,j,.14+r()*.23,.016,.038)
ball(fixed,0xffdd91,17,.013,-4,4.2,.023,4.1)
ball(fixed,water,17.8,.03,-4,4.05,.017,3.48)
function path(x,z,X,Z,w=1.53){
 const length=Math.hypot(X-x,Z-z)
 const b=box(fixed,0xffd48d,(x+X)/2,.018,(z+Z)/2,w,.018,length)
 b.rotation.y=Math.atan2(X-x,Z-z)
 for(let i=0;i<=length;i+=.55){
 let u=i/length,a=x+(X-x)*u,b=z+(Z-z)*u
 tube(fixed,0xffd48d,a,.015,b,w*.53,.02)
 if(r()<.54)ball(fixed,0xffe8ae,a+(r()-.5)*w,.03,b+(r()-.5)*w,.13,.008,.078)
 }
}
for(const a of [[0,1,0,-11],[0,1,1,13],[0,1,-4.5,-.6],[-4.5,-.6,-7,-6],[-7,-6,-7.7,-6],[-10.3,-6,-14,1],[-14,1,-10.3,4],[-7.7,4,0,1],[0,1,5,-1],[5,-1,13,-3],[0,1,8.6,6.4],[1,10,-5,9]])path(...a)
tube(fixed,0xffda91,0,.026,1,2.15,.016)
for(let i=0;i<16;i++)ball(fixed,0xffedbe,Math.sin(i*pi/8)*1.75,.037,1+Math.cos(i*pi/8)*1.75,.21,.019,.148)
for(let z of [-6,4]){
 for(let i=-5;i<=5;i++)box(fixed,i%2?0xc17c49:0xdd9556,-9+i*.29,.11,z,.274,.15,1.95)
 for(let s of [-1,1]){
 for(let x of [-10.4,-7.6]){tube(fixed,brown,x,.42,z+s*.9,.12,.86);ball(fixed,0xffcd78,x,.86,z+s*.9,.142)}
 box(fixed,0xa65e32,-9,.61,z+s*.9,2.9,.132,.13)
 }}
function tree(x,z,w=1,type=0){
 const g=group(fixed,x,0,z);g.scale.setScalar(w)
 tube(g,brown,0,.7,0,.19,1.5)
 if(type===1){for(let i=0;i<3;i++)cone(g,[0x209564,0x2dac67,0x48c06b][i],0,1.37+i*.62,0,1.02-i*.18,1.59)}
 else{
 let c=pick([0x4fc655,0x67ca39,0x75bd28,0x22b377])
 if(type===2)c=0xff9baf
 for(let [a,b,d,k] of [[-.47,1.5,0,.76],[.48,1.65,0,.83],[0,2.13,0,.89],[.06,1.67,.4,.69]])ball(g,c,a,b,d,k)
 if(type===0&&r()>.38)for(let [a,b,d] of [[-.53,1.6,.79],[.34,2.28,.77],[.62,1.48,.77]])ball(g,red,a,b,d,.13)
 }
}
for(let i=0;i<54;i++){
 const a=i*2*pi/54,x=Math.sin(a)*18.3,z=Math.cos(a)*18.3
 if(Math.abs(x+9)>1.45&&(x<13||z>0||z< -7))tree(x,z,.74+r()*.78,i%3?1:0)
}
for(let t of [[-6,-9,1.3],[-3.3,-8,.92,1],[3.6,-9,1.3,2],[2.9,-5.9,1.02],[8,-4.8,1.34],[9.4,-4.9,.8,1],[-7.1,-2.8,.94,2],[-7.1,1.4,1.18],[-5,5,.93],[-6.7,6,1.1,1],[5,3.9,.99,2],[6.6,3.3,.8],[10,1,1.16,1],[11,8,1.12],[-11,7,1.1,2],[6,11,1.32],[-2,12.8,.77],[-15,-5,1,1],[-12.5,-1.8,.88,1],[-12.3,2.9,1.05],[11,-8,1.15,2]])tree(...t)
function flower(x,z,c,w=1){
 const g=group(fixed,x,0,z);g.scale.setScalar(w)
 tube(g,leaf,0,.15,0,.024,.3)
 for(let a=0;a<6;a++)ball(g,c,Math.cos(a*1.047)*.095,.321+Math.sin(a*1.047)*.091,0,.077)
 ball(g,gold,0,.32,.056,.075)
}
for(let i=0;i<420;i++){
 let x=r()*36-18,z=r()*36-18
 if(Math.hypot(x,z)>18||Math.abs(x+9)<1.42||Math.abs(x)<1.42||Math.abs(z-1)<1.5||x>12&&z<0)continue
 if(i%5===0)flower(x,z,pick([white,pink,gold,0xaa80ff]),.6+r()*.6)
 else ball(fixed,pick([0x78c643,0xa7e453,0x85ce39]),x,.008,z,.15+r()*.39,.006,.13+r()*.27)
}
for(let [x,z] of [[-2.7,-2.2],[2.4,-1.8],[-3.6,3.9],[3.35,4],[6.1,-.3],[-5.7,.46],[1.7,-6],[-2,-5],[7,7]]){
 for(let i=0;i<6;i++)ball(fixed,pick([0x339e52,0x53bd43,0x76d434]),x+r()*1.1-.55,.18,z+r()*.64,.32+r()*.19)
 for(let i=0;i<5;i++)flower(x+r()*1.48-.74,z+.6+r()*.37,pick([white,pink,gold]),1.21)
}
function fence(x,z,n,ang=0){
 const g=group(fixed,x,0,z);g.rotation.y=ang
 for(let i=0;i<n;i++){box(g,white,i*.5,.39,0,.25,.74,.12);ball(g,white,i*.5,.74,0,.125,.105,.06)}
 for(let h of [.25,.55])box(g,0xffe4ab,(n-1)*.25,h,-.05,n*.5,.105,.11)
}
fence(-6.25,-2.65,7);fence(3.05,-1.86,3);fence(6,-1.86,4);fence(-6.7,7,8)
function carrot(x,z){
 cone(fixed,0xff751a,x,.13,z,.19,.45).rotation.x=pi
 for(let j=-1;j<=1;j++)ball(fixed,0x42a730,x+j*.092,.47,z,.061,.18,.076,-j*.57)
}
for(let j=0;j<3;j++){
 box(fixed,0x9d6336,-4.6,.052,-3.13-j*.51,2.8,.1,.47)
 for(let i=0;i<5;i++)carrot(-5.73+i*.57,-3.13-j*.51)
}
const mill=group(fixed,-5.3,0,-5.8)
tube(mill,0xffedb5,0,1.44,0,.96,2.87)
cone(mill,red,0,3.23,0,1.28,1.34)
ball(mill,gold,0,3.95,0,.16)
const blades=group(scene,-5.3,2.62,-4.73)
for(let j=0;j<4;j++){
 const g=group(blades);g.rotation.z=j*pi/2
 box(g,brown,0,.95,0,.099,1.97,.11)
 box(g,white,.124,1.19,.075,.36,1.36,.064)
 box(g,red,.124,1.74,.08,.36,.14,.072)
}
ball(blades,gold,0,0,.14,.235)
function flag(g,x,y,z,c){
 tube(g,brown,x,y,z,.04,1.2)
 box(g,c,x+.29,y+.4,z,.56,.35,.064)
}
const castle=group(fixed,0,0,-12.8)
box(castle,0xf9ccb9,0,1.56,0,4.72,3.12,2)
for(let i=-2;i<=2;i++)box(castle,white,i*.88,3.23,0,.59,.37,2.05)
for(let i of [-1,0,1]){
 const h=i?3.7:4.8
 tube(castle,0xffeed3,i*2.22,h/2,i?.5:-.48,.86,h)
 tube(castle,0xffafbd,i*2.22,h-.16,i?.5:-.48,.98,.39)
 cone(castle,i?0x8061d5:0xfb5597,i*2.22,h+.88,i?.5:-.48,1.16,1.95)
 flag(castle,i*2.22,h+2.28,i?.5:-.48,gold)
 ball(castle,blue,i*2.22,h-.97,i?1.33:.37,.21,.38,.055)
}
ball(castle,0x704793,0,1,1.01,.85,1.27,.09);box(castle,0x704793,0,.49,1.01,1.69,1,.13)
const home=group(fixed,5.15,0,-3.82)
box(home,0xffde89,0,1.19,0,3.45,2.38,2.64)
box(home,0xfff1ce,0,.23,0,3.53,.43,2.74)
const roof=group(scene,5.15,2.36,-3.82)
const caps=[tube(roof,red,0,1.18,0,.15,3.53)];caps[0].rotation.x=pi/2
for(let s of [-1,1]){
 let part=box(roof,red,s*.994,.55,0,2.55,.27,3.38,-s*.56);caps.push(part)
 for(let j=0;j<7;j++)caps.push(tube(roof,red,s*1.02,.57,-1.52+j*.5,.16,2.52,.16,pi/2-s*.56))
 box(home,white,s*.99,1.35,1.365,.82,.94,.1);box(home,0x63cbe6,s*.99,1.37,1.441,.68,.79,.058)
 for(let [w,h] of [[.7,.06],[.06,.82]])box(home,white,s*.99,1.37,1.49,w,h,.03)
 box(home,brown,s*.99,.85,1.51,.97,.19,.27)
 for(let i=-1;i<=1;i++)ball(home,i===0?gold:pink,s*.99+i*.24,1,1.59,.12)
}
shape(home,'tri',0xffedc5,0,2.47,0,2.08,2.63,1.3).rotation.x=-pi/2
box(home,brown,1.16,3.04,-.6,.47,1.35,.55);box(home,0xb35d43,1.16,3.7,-.6,.65,.24,.67)
box(home,0x30b8af,0,.76,1.39,.82,1.48,.16);ball(home,0x30b8af,0,1.48,1.39,.41,.36,.078)
ball(home,gold,.26,.91,1.5,.077);ball(home,blue,0,2.67,1.4,.268,.268,.067);ring(home,white,0,2.67,1.48,.27)
const decor=group(scene,3.1,0,-1.25)
const patch=group(scene,-4.9,0,7.65)
for(let i=0;i<3;i++)box(fixed,brown,-4.9,.08,7.58+i*.47,2.8,.15,.39)
const rocket=group(fixed,1.5,0,11.7)
tube(rocket,0x7861aa,0,.13,0,1.62,.24);tube(rocket,white,0,1.7,0,.71,2.6);cone(rocket,red,0,3.52,0,.735,1.12)
ring(rocket,blue,0,2.21,.694,.37);ball(rocket,0x285084,0,2.21,.67,.36,.36,.06)
for(let s of [-1,1])ball(rocket,red,.76*s,.98,0,.26,.86,.32,s*.31)
const easel=group(fixed,8.8,0,4.68)
for(let s of [-1,1])box(easel,brown,s*.48,1.07,0,.14,2.28,.17,s*.19)
box(easel,white,0,1.46,.16,1.79,1.42,.15)
const paint=ball(group(scene,8.8,1.46,4.96),blue,0,0,0,.54,.47,.046)
for(let i=0;i<4;i++)tube(easel,palette[i],i*.46-.76,.239,.55,.204,.47)
for(let i=0;i<3;i++)ball(fixed,white,-14+i*.52,.36,.29,.33,.49,.34)
for(let i=0;i<5;i++)box(fixed,0xe09749,14+i*.52,.12,-4,.49,.17,1.94)
function face(g,y,z,s){
 for(let j of [-1,1]){
 ball(g,choc,j*.236*s,y,z,.069*s,.091*s,.046*s)
 ball(g,white,j*.22*s,y+.04*s,z+.04*s,.021*s)
 ball(g,0xff9191,j*.36*s,y-.099*s,z-.048*s,.089*s,.043*s,.024*s)
 }
 const smile=new T.Mesh(new T.TorusGeometry(.091*s,.018*s,6,14,pi),mats.get(choc))
 smile.position.set(0,y-.094*s,z+.066*s);smile.rotation.z=pi;g.add(smile)
}
function friend(p,type){
 const g=group(p)
 let c=[white,0xb37146,0x4cc69a,0x66c9ff,0xffa16e,0xffdd46,0xb0cdf4,0xffc44a,0xfda0ba][type]
 if(type===7)for(let i=0;i<12;i++)ball(g,0xdc6b23,.55*Math.sin(i*pi/6),.84+.55*Math.cos(i*pi/6),-.06,.229)
 if(type===6){
 box(g,blue,0,.45,0,.72,.72,.51);box(g,white,0,1,0,1.07,.75,.77);box(g,0x384063,0,1,.39,.93,.58,.05)
 for(let j of [-1,1])ball(g,0x6cfff3,j*.218,1,.42,.086)
 tube(g,choc,0,1.54,0,.035,.32);ball(g,red,0,1.72,0,.115)
 }else{
 ball(g,c,0,.401,0,.4,.4,.35);ball(g,c,0,.925,0,.591,.531,.507)
 ball(g,white,0,.36,.233,.245,.25,.144);face(g,.945,.466,1)
 if(type===5||type===3)ball(g,type===5?0xff8b32:c,0,.832,.514,.16,.071,.14)
 if(type===2)for(let j=-1;j<=1;j++)cone(g,gold,.32*j,1.428-Math.abs(j)*.091,0,.127,.287)
 if(type===3)cone(g,c,0,1.52,-.15,.192,.37)
 }
 for(let j of [-1,1]){
 if(type===0){
 ball(g,c,j*.252,1.636,0,.172,.488,.144,-j*.19)
 ball(g,pink,j*.252,1.636,.094,.085,.354,.057,-j*.19)
 }else if([1,4,7,8].includes(type)){
 ball(g,c,j*.414,1.277,0,.203);ball(g,pink,j*.414,1.277,.132,.102)
 }
 ball(g,c,j*.46,.453,0,.135,.222,.175,j*.61)
 ball(g,type===5?0xff9332:c,j*.22,.112,.158,.172,.128,.214)
 }
 return g
}
const npcs=places.slice(0,8).map(([, ,x,z],i)=>{const g=group(scene,x,0,z);let f=friend(g,i);f.scale.setScalar(i===0?.98:.89);return g})
const player=group(scene,0,0,1.36),body=group(player),pet=group(scene,-1,0,1.65)
const arms=[],legs=[]
function clear(g){while(g.children.length)g.remove(g.children[0])}
function dress(){
 clear(body);clear(pet);arms.length=legs.length=0
 const c=palette[data.outfit],skin=[0xffc08b,0xc68050,0x8b5236][data.skin],hair=[0x633224,0x2f2633,0xb95829][data.hair]
 ball(body,c,0,.713,0,.367,.421,.298)
 ball(body,0x4675b5,0,.462,0,.32,.18,.25)
 box(body,0xdf723a,0,.788,-.287,.538,.57,.29)
 box(body,gold,0,.82,-.431,.389,.104,.051)
 ball(body,skin,0,1.394,0,.578,.571,.523)
 ball(body,hair,0,1.519,-.102,.609,.57,.544)
 for(let j=-2;j<=2;j++)ball(body,hair,j*.221,1.738-Math.abs(j)*.059,.34-Math.abs(j)*.061,.163,.154,.147)
 face(body,1.37,.488,1)
 for(let j of [-1,1]){
 ball(body,skin,.54*j,1.343,0,.107,.131,.1)
 const arm=group(body,j*.365,.893,0);arm.rotation.z=j*.32;arms.push(arm)
 ball(arm,c,0,-.092,0,.137,.174,.147);ball(arm,skin,0,-.279,0,.108,.147,.112)
 const leg=group(body,.175*j,.424,0);legs.push(leg)
 ball(leg,skin,0,-.115,0,.122,.224,.127);ball(leg,white,0,-.239,0,.132,.099,.137)
 ball(leg,c,0,-.304,.04,.149,.108,.195)
 }
 ball(body,gold,0,.823,.297,.107,.107,.047)
 ball(body,c,0,1.875,-.03,.626,.329,.558);ball(body,c,0,1.849,.397,.635,.062,.432)
 ball(body,gold,0,2.21,0,.095)
 ball(body,white,0,1.993,.478,.114,.122,.043)
 ball(body,gold,0,1.997,.517,.076,.076,.021)
 const pal=friend(pet,[5,8,4][data.pet]);pal.scale.setScalar(.52)
}
const growth=group(scene,2.11,0,-3.96)
let previousArt=''
const canvasArt=new T.Mesh(new T.PlaneGeometry(1.71,1.29),new T.MeshBasicMaterial({color:0xffffff}))
canvasArt.position.set(8.8,1.46,4.974);scene.add(canvasArt)
function refresh(){
 canvasArt.visible=!!data.art
 paint.visible=!data.art
 if(data.art&&previousArt!==data.art){
 previousArt=data.art;canvasArt.material.map?.dispose()
 const tex=new T.TextureLoader().load(data.art);tex.colorSpace=T.SRGBColorSpace
 canvasArt.material.map=tex;canvasArt.material.needsUpdate=true
 }
 dress()
 for(let cap of caps)cap.material=mats.get(palette[data.roof])||mats.get(red)
 paint.material=mats.get([blue,leaf,0xff8b32,0x795de5][data.paint])||mats.get(blue)
 clear(growth);clear(decor);clear(patch)
 let n=data.won.length
 tube(growth,brown,0,.48,0,.12,.98)
 ball(growth,leaf,0,1.22,0,.65,.8,.65)
 for(let j=0;j<n;j++)ball(growth,gold,Math.cos(j*2.4)*.54,1.22+Math.sin(j*2.4)*.49,.46,.108)
 growth.scale.setScalar(.46+n*.18)
 if(data.won.includes(5))for(let i=-2;i<=2;i++){
 tube(patch,leaf,i*.5,.47,0,.035,.94)
 for(let j=0;j<7;j++)ball(patch,gold,i*.5+.17*Math.cos(j*.898),.92+.17*Math.sin(j*.898),0,.1)
 ball(patch,brown,i*.5,.92,.077,.124)
 }
 if(data.decor===0){tube(decor,0xbd7345,0,.19,0,.26,.38);ball(decor,leaf,0,.53,0,.311)}
 else if(data.decor===1){for(let j of [-1,0,1]){tube(decor,white,j*.17,.528,0,.019,1.05);ball(decor,palette[j+2],j*.23,1.21-(j?0:.28),0,.236,.3,.23)}}
 else{tube(decor,brown,0,.32,0,.097,.65);ball(decor,red,0,.677,0,.44,.251,.44);ball(decor,white,0,.82,.29,.102)}
}
for(let c of [...palette,0xff8b32])if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c}))
refresh()
// Batch repeated scenery into a small set of draw calls.
fixed.updateMatrixWorld(true)
for(const geometry of Object.values(geo)){
 const instances=[]
 fixed.traverse(o=>{if(o.geometry===geometry)instances.push(o)})
 if(!instances.length)continue
 const mesh=new T.InstancedMesh(geometry,new T.MeshStandardMaterial({roughness:.84}),instances.length)
 instances.forEach((o,i)=>{mesh.setMatrixAt(i,o.matrixWorld);mesh.setColorAt(i,o.material.color)})
 mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh)
}
scene.remove(fixed)
const wings=[]
for(let i=0;i<13;i++){
 const g=group(scene),a=[]
 for(let j of [-1,1]){const p=group(g);a.push(p);ball(p,palette[i%5],.119*j,0,0,.135,.054,.16);ball(p,white,.099*j,0,.122,.075,.035,.074)}
 wings.push([g,a,r()*22-11,r()*19-9])
}
const pins=places.map(([icon,name],i)=>{
 const b=document.createElement('button');b.className='pin';b.innerHTML=art(icon);b.setAttribute('aria-label',name)
 b.style.animationDelay=-i*.34+'s';b.onclick=()=>go(i);document.getElementById('pins').append(b);return b
})
let zoom=1,heading=0,scale=1,angle=0,width=1,height=1
function resize(){
 width=innerWidth;height=innerHeight
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(2400000/(width*height))))
 renderer.setSize(width,height,false)
 scale=Math.max(12.7,12.5*height/width)*zoom
 camera.top=scale/2;camera.bottom=-scale/2;camera.left=-scale*width/height/2;camera.right=-camera.left;camera.updateProjectionMatrix()
}
window.addEventListener('resize',resize);resize()
const look=new V(0,0,-.3),ray=new T.Raycaster(),plane=new T.Plane(new V(0,1,0),0)
let pathQueue=[],visiting=-1,t=0,paused=false,mode=0
const held=new Set()
function route(x,z,i=-1){
 const p=player.position
 if(Math.hypot(x,z)>18){const k=18/Math.hypot(x,z);x*=k;z*=k}
 if(x>13&&Math.abs(z+4)<4)x=13
 if(Math.abs(x+9)<1.3)x=x< -9?-10.36:-7.64
 pathQueue=[];visiting=i
 if((x+9)*(p.x+9)<0){
 const crossing=Math.abs(z+6)+Math.abs(p.z+6)<Math.abs(z-4)+Math.abs(p.z-4)?-6:4
 const s=Math.sign(p.x+9)
 pathQueue.push(new V(-9+s*1.48,0,crossing),new V(-9-s*1.48,0,crossing))
 }
 pathQueue.push(new V(x,0,z))
}
function go(i){const [,,x,z]=places[i];route(x,z+1.36,i)}
function ground(e){
 const ndc=new T.Vector2(e.clientX/width*2-1,1-e.clientY/height*2)
 ray.setFromCamera(ndc,camera);const dest=new V()
 ray.ray.intersectPlane(plane,dest)
 for(let i=0;i<places.length;i++){
 const [,,x,z]=places[i],screen=new V(x,.97,z).project(camera)
 if(Math.hypot((screen.x-ndc.x)*width/2,(screen.y-ndc.y)*height/2)<Math.max(24,1.02*height/scale)){go(i);return}
 }
 route(dest.x,dest.z)
}
let start
canvas.onpointerdown=e=>{start={x:e.clientX,y:e.clientY,a:heading};canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(start&&e.buttons)heading=start.a-(e.clientX-start.x)*.008}
canvas.onpointerup=e=>{if(start&&Math.hypot(start.x-e.clientX,start.y-e.clientY)<10)ground(e);start=null}
canvas.onpointercancel=()=>start=null
canvas.onwheel=e=>{zoom=clamp(zoom*Math.exp(e.deltaY*.001),.68,1.8);resize()}
const moves=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyA','KeyD','KeyW','KeyS']
window.addEventListener('keydown',e=>{if(!paused&&moves.includes(e.code)){e.preventDefault();held.add(e.code)}})
window.addEventListener('keyup',e=>held.delete(e.code))
window.addEventListener('blur',()=>held.clear())
function cycle(){mode=(mode+1)%3;heading=[0,-.72,0][mode];zoom=[1,.8,1.66][mode];resize();return ['กล้องปกติ','กล้องใกล้','มองไกล'][mode]}
const tmp=new V()
let prev=performance.now(),walk=0
function draw(now){
 const dt=Math.min(.057,(now-prev)/1000);prev=now
 requestAnimationFrame(draw)
 if(paused)return
 t+=dt
 const p=player.position,old=p.clone(),f=1-Math.exp(-dt*7)
 angle+=Math.atan2(Math.sin(heading-angle),Math.cos(heading-angle))*f
 const key=(a,b)=>Number(held.has(a)||held.has(b))
 let dx=key('ArrowRight','KeyD')-key('ArrowLeft','KeyA'),dz=key('ArrowDown','KeyS')-key('ArrowUp','KeyW')
 if(dx||dz){
 visiting=-1;pathQueue=[]
 tmp.set(dx,0,dz).normalize().applyAxisAngle(new V(0,1,0),angle);p.addScaledVector(tmp,dt*5.1)
 if(p.length()>18)p.setLength(18)
 if(Math.abs(p.x+9)<1.22&&Math.abs(p.z+6)>.92&&Math.abs(p.z-4)>.92)p.x=old.x
 if(p.x>13&&Math.abs(p.z+4)<4)p.x=13
 }else if(pathQueue.length){
 const target=pathQueue[0];const step=dt*(visiting>=0?8.5:5.6)
 if(p.distanceTo(target)<=step){p.copy(target);pathQueue.shift()}
 else p.addScaledVector(tmp.subVectors(target,p).normalize(),step)
 }
 const moving=p.distanceTo(old)>.001
 if(moving){const a=Math.atan2(p.x-old.x,p.z-old.z);player.rotation.y+=Math.atan2(Math.sin(a-player.rotation.y),Math.cos(a-player.rotation.y))*Math.min(1,dt*17);walk+=dt*13}
 else walk=0
 const bridge=Math.abs(p.x+9)<1.58&&(Math.abs(p.z+6)<1||Math.abs(p.z-4)<1)
 body.position.y=.049+.079*Math.abs(Math.sin(walk))+(bridge?.15:0)
 body.rotation.z=Math.sin(walk)*.058
 for(let j=0;j<2;j++){legs[j].rotation.x=(j?1:-1)*.67*Math.sin(walk);arms[j].rotation.x=-legs[j].rotation.x*.8;arms[j].rotation.z=(j?1:-1)*(.31+.086*Math.sin(t*2.7))}
 pet.position.lerp(tmp.set(p.x-1.1*Math.cos(angle),body.position.y+.1*Math.abs(Math.sin(t*5)),p.z+1.1*Math.sin(angle)+.23),dt*4)
 pet.rotation.y=moving?player.rotation.y:angle
 blades.rotation.z=t*.48
 npcs.forEach((g,i)=>{g.position.y=(i===3?.38:.064)+Math.sin(t*2.5+i)*(i===3?.18:.041);g.rotation.y=.22*Math.sin(t*1.6+i);g.rotation.z=.045*Math.sin(t*2.1+i)})
 wings.forEach(([g,a,x,z],i)=>{g.position.set(x+1.5*Math.sin(t+i),1.25+.45*Math.sin(t*2+i),z+Math.cos(t*.82+i));a[0].rotation.z=-.83*Math.sin(t*14);a[1].rotation.z=-a[0].rotation.z})
 look.lerp(tmp.set(p.x-1.52*Math.sin(angle),0,p.z-1.52*Math.cos(angle)),f)
 camera.position.set(look.x+24*Math.sin(angle),17.2,look.z+24*Math.cos(angle));camera.lookAt(look);camera.updateMatrixWorld()
 const occupied=[]
 pins.forEach((b,i)=>{
 const [,,x,z]=places[i],v=tmp.set(x,i===4?3.02:i===0?2.36:2.15,z).project(camera),X=(v.x+1)*width/2,Y=(1-v.y)*height/2
 b.hidden=X<29||X>width-29||Y<111||Y>height-101||occupied.some(([a,c])=>Math.abs(X-a)<55&&Math.abs(Y-c)<55)
 if(!b.hidden){occupied.push([X,Y]);b.style.left=X+'px';b.style.top=Y+'px';b.classList.toggle('done',data.won.includes(i))}
 })
 renderer.render(scene,camera)
 if(!pathQueue.length&&visiting>=0){let i=visiting;visiting=-1;onVisit(i)}
}
requestAnimationFrame(draw)
return {go,cycle,refresh,goArt(){heading=0;zoom=.72;resize();route(7.7,6.92)},goHome(){heading=0;route(4.9,-.75)},pause(v){paused=v;held.clear();if(v){visiting=-1;pathQueue=[]}},
 photo(){renderer.render(scene,camera);const c=document.createElement('canvas');c.width=480;c.height=Math.round(480*height/width);c.getContext('2d').drawImage(canvas,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.74)}}
}
