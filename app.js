const $=id=>document.getElementById(id)
const icons={
 undo:'M9 5 3 11l6 6M3 11h11q7 0 7 8',redo:'M15 5l6 6-6 6m6-6H10q-7 0-7 8',
 edit:'M4 16 16 4q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4',
 folder:'M3 19V5q0-1 1-1h6l2 3h8q1 0 1 1v11q0 1-1 1H4q-1 0-1-1z',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 box:'M3 7 12 2l9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',fit:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
 drop:'m14 6 3-3q2-2 4 0t0 4l-3 3m-7-5 8 8m-7-6-9 9v5h5l9-9',
 mouse:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0zM12 6v4',
 select:'M4 3l16 8-7 2-3 7z',
 rotate:'M20 11a8 8 0 1 0-2 7M20 4v7h-7',
 paint:'M3 12l9-9 9 9-9 9zM4 12h16M5 3l7 7m9 6q-4 6 0 6t0-6',
 move:'M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3',
 trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7'
}
const icon=k=>'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[k]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const colors=['#ef3e32','#ff8524','#ffca18','#32b460','#2195f3','#6355d9','#ec70ae','#ffffff','#a4abb5','#303239','#914d30','#f1d5a5','#29c6bd']
const parts={Bricks:[[1,1],[1,2],[1,3],[1,4],[2,2],[2,3],[2,4],[2,6]],Plates:[[1,1],[1,2],[1,4],[2,2],[2,4],[2,6],[4,4],[6,6]],Tiles:[[1,1],[1,2],[1,3],[1,4],[2,2],[2,3],[2,4],[4,4]],Slopes:[[1,1],[1,2],[1,3],[2,2],[2,3],[2,4],[3,3],[4,4]],Round:[[1,1],[2,2],[3,3],[4,4]]}
function piece(x,z,y,w,d,c,kind='Bricks',h=kind=='Tiles'||kind=='Plates'?.4:1.2,r=0){return {x,z,y,w,d,c,kind,h,r}}
const base=()=>piece(-10,-10,-.5,20,20,'#85c870','Plates',.5)
function starter(){
 let list=[base()]
 const add=(...args)=>list.push(piece(...args))
 const white='#fff2d8',red='#eb3928',blue='#6bc9f1',brown='#944925',green='#39ad48',dark='#374252',yellow='#ffbe09'
 function row(x,z,y,w,d,c,k='Bricks',h){
  while(w>0){let n=min(4,w);add(x,z,y,n,d,c,k,h);x+=n;w-=n}
 }
 // foundation and facade
 row(-5,-6,0,10,8,'#a7a9a9','Plates')
 for(let i=0;i<5;i++){
  let y=.4+1.2*i
  row(-5,-6,y,10,1,white)
  for(let x of [-5,4]){
   add(x,-5,y,1,2,white)
   add(x,-3,y,1,2,i==1||i==2?blue:white)
   add(x,-1,y,1,2,white)
  }
  for(let x of [-5,1]){
   add(x,1,y,1,1,white);add(x+1,1,y,2,1,i==1||i==2?blue:white);add(x+3,1,y,1,1,white)
  }
  add(-1,1,y,2,1,i<4?yellow:white)
 }
 for(let x of [-4,2]){
  add(x-.25,2,1.3,2.5,.45,brown,'Tiles',.3)
  for(let j of [0,1,2])add(x+j-.08,2,1.6,.16,.16,white,'Tiles',2.4)
  add(x,2,2.72,2,.16,white,'Tiles',.16)
  add(x-.2,2,4,2.4,.35,brown,'Tiles',.28)
 }
 for(let j of [-3,-2,-1])add(5,j-.08,1.6,.16,.16,white,'Tiles',2.4)
 add(5,-3,2.72,.16,2,white,'Tiles',.16);add(5,-3.25,1.3,.45,2.5,brown,'Tiles',.3)
 add(.4,2,2.4,.33,.35,dark,'Tiles',.32)
 add(-1.5,2,5.15,3,1,red,'Plates')
 // overlapping roof courses
 for(let j=0;j<5;j++){
  let y=6.4+.8*j
  if(j<4)row(-5,-6+j,y,10,8-2*j,white,'Bricks',.8)
  for(let z of [-7+j,2-j])row(-6,z,y,12,1,j%2?'#db2d20':red,'Bricks',.8)
 }
 row(-6,-3,10.4,12,2,red,'Plates')
 for(let j=0;j<3;j++)add(2,-5,8.8+j,2,2,'#ae5131','Bricks',1)
 add(2,-5,11.8,2,2,dark,'Plates')
 // path, garden, fence
 add(-2,2,0,4,1,'#c0bbb2','Tiles')
 for(let z=3;z<10;z+=2)add(-1,z,0,2,z==9?1:1.78,'#e5d7bb','Tiles',.23)
 for(let x of [-8,6]){
  for(let i=0;i<3;i++)add(x+i,7,0,1,1,'#ffffff','Bricks',i==1?1.2:2)
  add(x,8,.75,3,.28,'#ffffff','Tiles',.45)
 }
 for(let [x,z,c] of [[-5,4,yellow],[-3,5,red],[3,5,'#ff69a4'],[5,4,yellow],[7,2,red],[7,-5,yellow],[-6,6,'#ffffff']]){
  add(x,z,0,1,1,green,'Round',.85);add(x,z,.85,1,1,c,'Round',.38)
 }
 function tree(x,z,H){
  for(let j=0;j<H;j++)add(x,z,j*1.2,1,1,brown)
  let y=H*1.2
  add(x-1,z-1,y,3,3,'#238740')
  add(x-2,z-1,y+1.2,4,3,green)
  add(x+2,z-1,y+1.2,1,3,'#269941')
  add(x-1,z-2,y+1.2,3,1,green);add(x-1,z+2,y+1.2,3,1,green)
  add(x-1,z-1,y+2.4,3,3,'#58bc39');add(x,z,y+3.6,1,1,'#78cc38')
 }
 tree(-8,2,3);tree(7,-6,2)
 return list
}
let blocks=starter(),title='My First Build',tool='select',category='Bricks',part=6,color=colors[0],rotation=0,selected=-1,historyBack=[],future=[]
const key='brickstudio.v1',scene=$('scene'),ctx=scene.getContext('2d'),modal=$('modal')
try{let data=JSON.parse(localStorage.getItem(key));if(data?.blocks?.length){blocks=data.blocks;title=data.title}}catch{}
function snapshot(){return JSON.stringify({blocks,title})}
function record(){historyBack.push(snapshot());if(historyBack.length>80)historyBack.shift();future=[]}
function travel(from,to){
 if(!from.length)return
 to.push(snapshot());({blocks,title}=JSON.parse(from.pop()));selected=-1;update()
}
$('undo').onclick=()=>travel(historyBack,future)
$('redo').onclick=()=>travel(future,historyBack)
let faces,light,view,angle=.61,pitch=.52,zoom=1,target=[0,3,0],pan=[0,0],pending=false,fast=false
function update(){
 faces=mesh(blocks);light=shadowMap(faces)
 $('count').textContent=(blocks.length-1)+' pieces'
 $('name').textContent=title;document.title=title+' · Brick Studio'
 $('undo').disabled=!historyBack.length;$('redo').disabled=!future.length
 try{localStorage.setItem(key,snapshot())}catch{toast('Storage full. Export to save your build.')}
 draw()
}
function draw(){if(!pending){pending=true;requestAnimationFrame(render)}}
function available(){return $('tabs').getBoundingClientRect().top-16-scene.getBoundingClientRect().top}
function scale(){return min((scene.clientWidth-(innerWidth<640?76:180))/28,available()/17)*zoom}
function render(){
 pending=false
 let w=scene.clientWidth,h=scene.clientHeight,dpr=fast?.8:min(2, max(1.35,devicePixelRatio)),s=scale(),A=axes(angle,pitch)
 let center=target.map((v,i)=>v-(A[0][i]*pan[0]+A[1][i]*(pan[1]+(available()-h)/2))/s)
 scene.width=round(w*dpr);scene.height=round(h*dpr)
 view=raster(faces,A,s*dpr,center,scene.width,scene.height,light,selected)
 let temp=document.createElement('canvas');temp.width=scene.width;temp.height=scene.height
 temp.getContext('2d').putImageData(view.img,0,0)
 ctx.shadowColor='#29364638';ctx.shadowBlur=18*dpr;ctx.shadowOffsetY=12*dpr;ctx.drawImage(temp,0,0)
 drawCube()
}
function fit(){
 angle=.61;pitch=.52;pan=[0,0];zoom=1
 let A=axes(angle,pitch),low=[Infinity,Infinity],high=[-Infinity,-Infinity]
 for(let f of faces)for(let p of f.v)for(let i=0;i<2;i++){let n=dot(p,A[i]);low[i]=min(low[i],n);high[i]=max(high[i],n)}
 target=[0,1,2].map(i=>A[0][i]*(low[0]+high[0])/2+A[1][i]*(low[1]+high[1])/2+A[2][i]*sin(pitch)*max(0,-(low[1]+high[1])/2/cos(pitch)))
 zoom=.88*min((scene.clientWidth-(innerWidth<640?76:180))/(high[0]-low[0]),available()/(high[1]-low[1]))/scale()
 draw()
}
function hit(e){
 let rect=scene.getBoundingClientRect(),{W,H,A,s,depth,ids,center}=view,X=floor((e.clientX-rect.left)*W/rect.width),Y=floor((e.clientY-rect.top)*H/rect.height),k=X+W*Y,f=view.faces[ids[k]]
 if(!f||faces!==view.faces)return null
 let point=center.map((v,i)=>v+((X-W/2)*A[0][i]+(Y-H/2)*A[1][i]+depth[k]*A[2][i])/s)
 return {...f,point}
}
let cubeSides=[]
function drawCube(){
 let c=$('cube').getContext('2d'),A=axes(angle,pitch)
 c.clearRect(0,0,200,200);cubeSides=[]
 for(let [name,N,a,p] of [['FRONT',[0,0,1],0,0],['RIGHT',[1,0,0],PI/2,0],['LEFT',[-1,0,0],-PI/2,0],['BACK',[0,0,-1],PI,0],['TOP',[0,1,0],0,PI/2],['BASE',[0,-1,0],0,-PI/2]]){
  if(dot(N,A[2])<.001)continue
  let [u,v]=axes(a,p),project=b=>A.slice(0,2).map(row=>dot(row,b)*53),[x,y]=project(N),[i,j]=project(u),[k,l]=project(v)
  let path=new Path2D()
  for(let [m,n] of [[-1,-1],[1,-1],[1,1],[-1,1]])path.lineTo(100+x+i*m+k*n,100+y+j*m+l*n)
  path.closePath();c.fillStyle=N[1]?'white':N[0]?'#dce1e8':'#edf0f4';c.strokeStyle='#a3adb9';c.lineWidth=2;c.fill(path);c.stroke(path)
  c.save();c.transform(i/53,j/53,k/53,l/53,100+x,100+y);c.font='bold 22px Arial';c.fillStyle='#616c79';c.textAlign='center';c.fillText(name,0,8);c.restore()
  cubeSides.push({path,a,p})
 }
}
$('cube').onclick=e=>{
 let c=$('cube'),face=cubeSides.find(f=>c.getContext('2d').isPointInPath(f.path,e.offsetX*200/c.clientWidth,e.offsetY*200/c.clientHeight))
 if(face){angle=face.a;pitch=face.p;draw()}
}
const toolList={select:'Select (V)',box:'Build (B)',move:'Move (M)',rotate:'Rotate (R)',paint:'Paint (P)',trash:'Remove (X)'}
function button(parent,label,html,action){
 let el=document.createElement('button');el.title=label;el.setAttribute('aria-label',label);el.innerHTML=html;el.onclick=action;parent.append(el);return el
}
let timer
function toast(msg){$('toast').textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2100)}
function use(k){
 tool=k;guide.hidden=true
 if(!['move','select'].includes(k))selected=-1
 for(let el of document.querySelectorAll('[data-tool]'))el.classList.toggle('active',el.dataset.tool==k)
 scene.style.cursor=k=='select'?'grab':'crosshair'
 draw()
}
for(let [k,label] of Object.entries(toolList)){
 if(k=='trash')$('tools').append(document.createElement('hr'))
 button($('tools'),label,icon(k),()=>{
  if(k=='trash'&&selected>0)return remove(selected)
  if(k=='rotate'&&(tool=='box'||selected>0))return spin()
  use(k)
  if(k=='move')toast(selected>0?'Click a destination':'Choose a piece to move')
  if(k=='box')toast('Click a surface to build · R rotates')
 }).dataset.tool=k
}
$('sample').dataset.tool='drop';$('sample').onclick=()=>use('drop')
function palette(){
 $('hex').textContent=color.toUpperCase()
 $('palette').replaceChildren()
 for(let c of colors){
  let el=button($('palette'),c,'',()=>choose(c))
  el.style.background=c;el.classList.toggle('active',c==color)
 }
 let custom=button($('palette'),'Custom RGB color',icon('plus'),picker);custom.id='custom';custom.classList.toggle('active',!colors.includes(color))
}
function choose(c){
 color=c.toLowerCase();palette();inventory()
 if(tool=='select'&&selected>0)paint(selected)
 else if(tool!='box')use('paint')
}
function inventory(){
 $('tabs').replaceChildren();$('parts').replaceChildren()
 for(let k in parts)button($('tabs'),k,k,()=>{category=k;part=0;rotation=0;inventory();use('box')}).classList.toggle('active',category==k)
 parts[category].forEach(([w,d],i)=>{
  let label=w+' × '+d,el=button($('parts'),label+' · Unlimited','<canvas></canvas>'+label,()=>{
   rotation=0;part=i;use('box');inventory()
  })
  el.classList.toggle('active',part==i)
  thumbnail(el.firstChild,piece(0,0,0,w,d,color,category))
 })
}
function picker(){
 show('Custom color','<input type="color" id="native"><div class="row"><input id="code" maxlength="7" aria-label="Hex color"></div>'+['R','G','B'].map((k,i)=>'<label class="row">'+k+'<input type="range" min="0" max="255" id="slider'+i+'"><input style="width:75px" type="number" min="0" max="255" id="num'+i+'"></label>').join('')+'<button class="primary" id="apply">Use color</button>')
 function sync(c){
  $('native').value=c;$('code').value=c
  for(let i=0;i<3;i++)$('slider'+i).value=$('num'+i).value=parseInt(c.slice(1+2*i,3+2*i),16)
 }
 sync(color)
 $('native').oninput=e=>sync(e.target.value)
 $('code').oninput=e=>{if(/^#?[a-f\d]{6}$/i.test(e.target.value))sync('#'+e.target.value.slice(-6))}
 for(let i=0;i<3;i++){
  $('slider'+i).oninput=$('num'+i).oninput=e=>{
   $('slider'+i).value=e.target.value
   let c='#'+[0,1,2].map(j=>(+$('slider'+j).value).toString(16).padStart(2,'0')).join('')
   let value=e.target.value;sync(c);if(e.target.type=='number'&&value=='')e.target.value=''
  }
 }
 $('apply').onclick=()=>{choose($('native').value);modal.close()}
}
$('hex').onclick=picker
function paint(id){if(id<0)return;record();blocks[id].c=color;update()}
function remove(id){if(id<=0)return;record();blocks.splice(id,1);selected=-1;update()}
function free(b,skip=-1){
 let [w,d]=size(b)
 return !blocks.some((o,i)=>{
  if(i==skip)return false
  let [W,D]=size(o),eps=.001
  return b.x<o.x+W-eps&&b.x+w>o.x+eps&&b.z<o.z+D-eps&&b.z+d>o.z+eps&&b.y<o.y+o.h-eps&&b.y+b.h>o.y+eps
 })
}
function rotate(id){
 if(id<=0)return
 let b={...blocks[id]};b.r=(b.r+1)%4
 if(!free(b,id))return toast('No room to rotate here')
 record();blocks[id]=b;update()
}
function spin(){
 if(tool=='box'){rotation=(rotation+1)%4;toast('Rotation '+rotation*90+'°');preview(last)}
 else if(selected>0)rotate(selected)
 else use('rotate')
}
function placement(f){
 if(!f||tool!='box'&&!(tool=='move'&&selected>0)||tool=='move'&&f.id==selected)return
 let b=tool=='move'?{...blocks[selected]}:piece(0,0,0,...parts[category][part],color,category,undefined,rotation)
 let [w,d]=size(b),o=blocks[f.id],[W,D]=size(o),[x,y,z]=f.point
 b.x=round(x-w/2);b.z=round(z-d/2);b.y=o.y+o.h
 if(f.N[1]<-.5)b.y=o.y-b.h
 else if(f.N[1]<.5&&y<=o.y+o.h+.002&&o.kind!='Slopes'){
  b.y=o.y
  if(abs(f.N[0])>abs(f.N[2]))b.x=f.N[0]>0?o.x+W:o.x-w
  else b.z=f.N[2]>0?o.z+D:o.z-d
 }
 b.y=round(b.y*1000)/1000
 return b
}
const guide=document.createElement('canvas')
guide.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none'
scene.after(guide)
let last
function preview(e){
 guide.hidden=true
 if(!e||!view||tool!='box'&&tool!='move')return
 let b=placement(hit(e));if(!b)return
 guide.hidden=false;guide.width=view.W;guide.height=view.H
 let g=guide.getContext('2d'),{A,s,W,H,center}=view,[w,d]=size(b)
 g.strokeStyle=free(b,selected)?'#1478ff':'#ff3625';g.fillStyle=g.strokeStyle+'29';g.lineWidth=3
 for(let fn of [(i,j)=>[i*w,b.h,j*d],(i,j)=>[i*w,j*b.h,A[2][2]>0?d:0],(i,j)=>[A[2][0]>0?w:0,j*b.h,i*d]]){
  g.beginPath()
  for(let [i,j] of [[0,0],[1,0],[1,1],[0,1]]){
   let p=fn(i,j).map((n,k)=>n+[b.x,b.y,b.z][k]-center[k])
   g.lineTo(W/2+dot(p,A[0])*s,H/2+dot(p,A[1])*s)
  }
  g.closePath();g.fill();g.stroke()
 }
}
function clickScene(e){
 let f=hit(e),id=f?.id??-1
 if(tool=='select'||tool=='move'&&selected<1){selected=id>0?id:-1;draw();if(tool=='move'&&selected>0)toast('Click a destination');return}
 if(!f)return
 if(tool=='drop'){color=blocks[id].c;palette();inventory();use('paint');return}
 if(tool=='trash')return remove(id)
 if(tool=='paint')return paint(id)
 if(tool=='rotate')return rotate(id)
 let b=placement(f);if(!b)return
 if(!free(b,selected))return toast('That space is occupied')
 record()
 if(tool=='box')blocks.push(b)
 else{blocks[selected]=b;selected=-1}
 guide.hidden=true;update()
}
let drag=null,settle
scene.oncontextmenu=e=>e.preventDefault()
const touches=new Map()
let pinch
function gesture(){
 let [a,b]=touches.values()
 return {x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
}
scene.onpointerdown=e=>{
 if(e.pointerType=='touch'){
  touches.set(e.pointerId,e)
  if(touches.size>=2){pinch={...gesture(),pan,zoom};drag=null;return}
 }
 scene.setPointerCapture(e.pointerId);guide.hidden=true
 drag={x:e.clientX,y:e.clientY,angle,pitch,pan,panning:e.shiftKey||e.button!=0,moved:false}
}
scene.onpointermove=e=>{
 if(touches.has(e.pointerId)){
  touches.set(e.pointerId,e)
  if(pinch&&touches.size>=2){
   let g=gesture()
   pan=[pinch.pan[0]+g.x-pinch.x,pinch.pan[1]+g.y-pinch.y]
   zoom=min(12,max(.12,pinch.zoom*g.d/max(1,pinch.d)));fast=true;draw();return
  }
 }
 last=e
 if(!drag)return preview(e)
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(Math.hypot(dx,dy)<4&&!drag.moved)return
 drag.moved=fast=true
 if(drag.panning)pan=[drag.pan[0]+dx,drag.pan[1]+dy]
 else {angle=drag.angle-dx*.009;pitch=max(-PI/2,min(PI/2,drag.pitch+dy*.009))}
 draw()
}
scene.onpointerleave=()=>{last=null;guide.hidden=true}
scene.onpointerup=e=>{ touches.delete(e.pointerId);pinch=null;
 if(drag&&!drag.moved&&!drag.panning)clickScene(e)
 drag=null;fast=false;draw()
}
scene.onpointercancel=()=>{touches.clear();pinch=null;drag=null;fast=false;draw()}
function magnify(f){
 zoom=min(12,max(.12,zoom*f));guide.hidden=true;fast=true;draw()
 clearTimeout(settle);settle=setTimeout(()=>{fast=false;draw()},140)
}
scene.onwheel=e=>{e.preventDefault();magnify(Math.exp(-max(-300,min(300,e.deltaY))*.0016))}
$('plus').onclick=()=>magnify(1.25);$('minus').onclick=()=>magnify(.8);$('fit').onclick=fit
window.onresize=()=>{guide.hidden=true;draw()}
function show(heading,html){
 modal.innerHTML='<h2>'+heading+'</h2>'+html
 if(!modal.open)modal.showModal()
}
modal.onclick=e=>{
 let r=modal.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()
}
function menu(heading,items){
 show(heading,'')
 for(let [label,fn] of Object.entries(items))button(modal,label,label,()=>{modal.close();fn()})
}
$('rename').onclick=()=>{
 show('Rename build','<form><input id="label" maxlength="60" required><button class="primary">Save name</button></form>')
 $('label').value=title;$('label').select()
 modal.querySelector('form').onsubmit=e=>{e.preventDefault();record();title=$('label').value.trim()||'Untitled';update();modal.close()}
}
function replace(data){
 record();blocks=data.blocks;title=data.title;use('select');selected=-1;update();fit()
}
$('files').onclick=()=>menu('Builds',{
 'New blank build':()=>replace({title:'Untitled',blocks:[base()]}),
 'Open project file':()=>$('upload').click(),
 'Rename build':()=>$('rename').click(),
 'Load starter house':()=>replace({title:'My First Build',blocks:starter()}),
 'Controls and shortcuts':()=>$('help').click()
})
$('upload').onchange=async e=>{
 let file=e.target.files[0];if(!file)return
 e.target.value=''
 try{
  let data=JSON.parse(await file.text())
  if(typeof data.title!='string'||!Array.isArray(data.blocks)||!data.blocks.length||!data.blocks.every(b=>
    [b.x,b.y,b.z,b.w,b.d,b.h,b.r].every(n=>Number.isFinite(n)&&abs(n)<10000)&&b.w>0&&b.d>0&&b.h>0&&b.h<=30&&b.w<=30&&b.d<=30&&Number.isInteger(b.r)&&b.r>=0&&b.r<4&&Object.hasOwn(parts,b.kind)&&typeof b.c=='string'&&/^#[a-f0-9]{6}$/i.test(b.c)))throw Error()
  replace(data)
 }catch{toast('Could not open this project file')}
}
function download(blob,ext){
 let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=title+'.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
$('export').onclick=()=>menu('Export build',{
 'Editable project (.json)':()=>download(new Blob([snapshot()],{type:'application/json'}),'json'),
 'Transparent image (.png)':()=>{
  let id=selected;selected=-1;fast=false;render();scene.toBlob(b=>download(b,'png'));selected=id;draw()
 }
})
$('help').onclick=()=>show('Studio controls','<p>Drag to orbit, including underneath. Shift-drag, right-drag or use two fingers to pan. Scroll or pinch to zoom. Click the cube to align a face. F fits the build.</p><p><b>B</b> Build with unlimited pieces. Choose a shape and click a surface. Press <b>R</b> to turn the next brick.</p><p><b>V</b> Select a piece, then choose a color, rotate or delete it. <b>M</b> Move a piece by clicking it and then its destination.</p><p><b>P</b> Paint · <b>I</b> Sample color · <b>X</b> Remove · <b>Esc</b> Deselect · <b>Ctrl Z / Y</b> Undo / redo.</p><p>Your current project saves in this browser. Export a project file to keep a separate copy.</p><button class="primary" onclick="modal.close()">Got it</button>')
window.onkeydown=e=>{
 if(modal.open)return
 let k=e.key.toLowerCase()
 if(e.ctrlKey||e.metaKey){
  if(k=='z'||k=='y'){e.preventDefault();$(k=='y'||e.shiftKey?'redo':'undo').click()}
  return
 }
 let t={b:'box',p:'paint',i:'drop',v:'select',m:'move',x:'trash'}[k]
 if(t)use(t)
 if(k=='r')spin()
 if(k=='f')fit()
 if(k=='escape'){selected=-1;use('select')}
 if(k=='delete'||k=='backspace')remove(selected)
}
palette();inventory();use('select');update();fit()


