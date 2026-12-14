// Orthographic software rasterizer. World units are stud pitches, Y points up.
const {sin,cos,PI,round,floor,ceil,min,max,abs,sqrt}=Math
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
function axes(a,p){return [[cos(a),0,-sin(a)],[sin(a)*sin(p),-cos(p),cos(a)*sin(p)],[sin(a)*cos(p),sin(p),cos(a)*cos(p)]]}
const sun=axes(-.72,1.04)
function size(b){return b.r%2?[b.d,b.w]:[b.w,b.d]}
function mesh(blocks){
 const faces=[]
 blocks.forEach((b,id)=>{
  let [w,d]=size(b),x=b.x+w/2,z=b.z+d/2,y=b.y,h=b.h,n=parseInt(b.c.slice(1),16),rgb=[n>>16,n>>8&255,n&255]
  function face(v,N){
   let light=.78+.14*N[1]+.22*max(0,dot(N,sun[2]))-.09*N[0]+.04*N[2]
   faces.push({v,N,id,rgb,light})
  }
  function ring(X,Z,W,D,Y,count,sloped=false){
   let pts=[]
   for(let i=0;i<count;i++){
    let a=i*PI*2/count,u=count==4?([1,1,-1,-1][i]):cos(a),v=count==4?([-1,1,1,-1][i]):sin(a)
    pts.push([X+W*u/2,Y-(sloped?h*.78*(1+[v,u,-v,-u][b.r])/2:0),Z+D*v/2])
   }
   return pts
  }
  function join(lo,hi,tilt){
   for(let i=0;i<lo.length;i++){
    let j=(i+1)%lo.length,dx=lo[j][0]-lo[i][0],dz=lo[j][2]-lo[i][2],k=Math.hypot(dx,dz)
    face([lo[i],lo[j],hi[j],hi[i]],[dz/k*cos(tilt),sin(tilt),-dx/k*cos(tilt)])
   }
  }
  function solid(X,Z,W,D,Y,H,count,bevel,slope=false){
   let bottom=ring(X,Z,W,D,Y,count),edge=ring(X,Z,W,D,Y+H-bevel,count,slope),top=ring(X,Z,W-2*bevel,D-2*bevel,Y+H,count,slope)
   join(bottom,edge,0);join(edge,top,.78)
   let t=slope?Math.atan(.78*h/(b.r%2?W:D)):0
   face(top,[sin(t)*sin(b.r*PI/2),cos(t),sin(t)*cos(b.r*PI/2)])
   face(bottom,[0,-1,0])
  }
  let slope=b.kind=='Slopes',cyl=b.kind=='Round'
  solid(x,z,w-.025,d-.025,y,h,cyl?32:4,.023,slope)
  if(!slope&&b.kind!='Tiles'){
   for(let i=0;i<w;i++)for(let j=0;j<d;j++){
    if(cyl&&Math.hypot(i+.5-w/2,j+.5-d/2)>w/2-.27)continue
    solid(b.x+i+.5,b.z+j+.5,.6,.6,y+h,.18,14,.024)
   }
  }
 })
 return faces
}
function raster(faces,A,s,center,W,H,shadow,outline=-1){
 let depth=new Float32Array(W*H).fill(-1e6),ids=shadow?new Int32Array(W*H).fill(-1):null
 const offsets=A.map((v,i)=>[W/2,H/2,0][i]-dot(center,v)*s)
 for(let f=0;f<faces.length;f++){
  let {v,N}=faces[f]
  if(dot(N,A[2])<=.00001)continue
  let ax,ay,az,bx,by,bz
  for(let j=0;j<v.length;j++){
   let x=dot(v[j],A[0])*s+offsets[0],y=dot(v[j],A[1])*s+offsets[1],z=dot(v[j],A[2])*s+offsets[2]
   if(j==0){ax=x;ay=y;az=z;continue}
   if(j>1){
    let u=bx-ax,l=by-ay,r=x-ax,t=y-ay,det=u*t-l*r
    if(abs(det)>.00001){
     let x0=max(0,ceil(min(ax,bx,x))),x1=min(W-1,floor(max(ax,bx,x))),y0=max(0,ceil(min(ay,by,y))),y1=min(H-1,floor(max(ay,by,y)))
     for(let Y=y0;Y<=y1;Y++)for(let X=x0;X<=x1;X++){
      let m=((X-ax)*t-(Y-ay)*r)/det,n=((Y-ay)*u-(X-ax)*l)/det
      if(m<-.00001||n<-.00001||m+n>1.00001)continue
      let Z=az+m*(bz-az)+n*(z-az),k=Y*W+X
      if(Z>depth[k]){depth[k]=Z;if(ids)ids[k]=f}
     }
    }
   }
   bx=x;by=y;bz=z
  }
 }
 if(!ids)return depth
 let img=new ImageData(W,H),pixels=img.data,L=shadow.map,LW=shadow.width,ls=shadow.scale
 let mat=sun.map(row=>A.map(col=>dot(row,col)*ls/s))
 let off=sun.map((row,i)=>dot(center,row)*ls+(i==2?0:LW/2)-W/2*mat[i][0]-H/2*mat[i][1])
 let step=max(1,round(s*.12)),neighbors=[1,-1,W,-W],samples=neighbors.flatMap(k=>[k*step,k*step*3])
 for(let k=0;k<ids.length;k++){
  let F=faces[ids[k]]
  if(!F)continue
  let shade=F.light,Z=depth[k],X=k%W,Y=floor(k/W)
  if(L){
   let sx=round(mat[0][0]*X+mat[0][1]*Y+mat[0][2]*Z+off[0]),sy=round(mat[1][0]*X+mat[1][1]*Y+mat[1][2]*Z+off[1]),sz=mat[2][0]*X+mat[2][1]*Y+mat[2][2]*Z+off[2]+4.6
   if(sx>0&&sx<LW-1&&sy>0&&sy<LW-1){
    let q=sx+sy*LW
    shade-=.042*((L[q]>sz)+(L[q+1]>sz)+(L[q-1]>sz)+(L[q+LW]>sz)+(L[q-LW]>sz))
   }
  }
  for(let i=0;i<8;i++){
   let delta=(depth[k+samples[i]]-Z)/step
   if(delta>(i%2?3.2:1.1)&&delta<19)shade-=.034
  }
  let color=F.rgb
  if(F.id==outline){
   shade+=.09
   if(neighbors.some(n=>faces[ids[k+n*2]]?.id!=outline)){color=[255,151,25];shade=1}
  }
  for(let i=0;i<3;i++)pixels[k*4+i]=color[i]*shade+max(0,shade-1)*38
  pixels[k*4+3]=255
 }
 return {img,depth,ids,A,s,W,H,center,faces}
}
function shadowMap(faces){
 let width=1024,scale=30
 return {width,scale,map:raster(faces,sun,scale,[0,0,0],width,width)}
}
function thumbnail(canvas,b){
 canvas.width=192;canvas.height=150
 let A=axes(.62,.53),s=min(164/(b.w*.82+b.d*.59),130/(b.h+.2+.51*(b.w*.59+b.d*.82)))
 let out=raster(mesh([b]),A,s,[b.w/2,b.h/2+.07,b.d/2],192,150,{})
 canvas.getContext('2d').putImageData(out.img,0,0)
}

