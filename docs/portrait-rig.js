// Anatomical landmarks in units of the distance between the eyes. The
// origin is the midpoint of the eyes. Angles are in screen coordinates.
(function(root){
  "use strict";
  // Each entry is [sternum X, Y, projected half width, roll, foreshortening, optional half height].
  // A positive final value makes the left (near) side broader. A zero
  // span denotes a back-facing or fully occluded chest.
  const fit={
    voyage:[
      [1.05,3.38,1.37,6,.3],[1.27,3.59,1.47,7,.24],[-.52,3.78,1.48,-9,-.24],
      [.81,3.68,1.67,9,.19],[-.46,3.42,1.79,-5,-.23],[-.52,3.54,1.49,-3,-.21],
      [.99,3.32,1.42,8,.31],[-.57,3.63,1.55,-7,-.26],[-.38,4.10,1.83,-8,-.14],
      [-.7,3.63,1.55,-8,-.29],[-.49,3.41,1.27,-6,-.14],[.28,3.64,1.48,3,.09],
      [.75,3.38,1.40,8,.27],[-.08,3.62,2.21,-3,0],[.07,3.54,2,4,.03],
      [.11,3.87,2.26,2,.08],[.77,2.81,1.25,7,.23],[.69,3.5,1.66,7,.17],[-.15,3.59,1.61,-8,-.18],[.5,3.66,1.65,5,.24]
    ],
    breeze:[
      [1.21,3.58,1.52,12,.3],[1.36,3.55,1.26,9,.36],[-.61,3.47,1.42,-9,-.25],
      [1.26,3.29,1.29,8,.38],[.46,3.39,1.15,-12,-.43],[-.38,3.65,1.59,-2,-.05],
      [1.33,3.41,1.6,6,.24],[-.41,3.77,1.36,-8,-.3],[1.68,4.12,1.98,11,.27],
      [-.14,3.53,1.61,0,-.18],[.26,3.96,1.68,4,.07],[.65,3.87,1.65,5,.16],
      [1,3.24,1.52,7,.27],[.22,3.76,2.2,-8,-.1],[.03,3.67,2.1,3,.04],
      [.33,3.77,2,6,.25],
      [.71,3.31,1.45,9,.24],[.64,3.82,1.81,10,.16],[.05,3.61,1.75,-6,-.18],[.42,3.55,1.68,6,.21]
    ],
    prestige:[
      [1.27,3.59,1.63,7,.22],[1.34,3.32,1,12,.61], [.96,3.16,1.63,9,.23],
      [.96,3.24,1.37,3,.17],[-.42,2.89,1.51,-9,-.21],[-.56,3.14,1.48,-8,-.18],
      [1.31,3.1,1.49,9,.21],[.35,3.45,0,10,0],[1.97,4.19,1.72,9,.29],
      [-.74,3.54,1.05,-6,-.55],[.81,3.55,1.58,5,.16],[-.92,3.87,.74,-6,-.68],
      null,[.1,3.75,2.13,-3,.05],[.38,3.9,2.08,6,.12],[.1,3.72,2,0,.01]
    ],
    maid:[
      [1.17,3.33,1.27,4,.32],[.95,3.43,1.22,9,.19],[1.37,3.42,1.27,3,.3],
      [1.25,3.41,1.33,3,.29],[-.56,3.19,1.42,-3,-.1],[-.47,3.59,1.45,1,-.12],
      [1.24,3.35,1.11,5,.32],[.87,3.55,1.43,0,.15],[1.66,3.63,1.13,11,.32],
      [1.32,3.59,1.31,9,.24],[1.31,3.94,1.19,3,.25],[.25,3.73,1.57,4,.12],
      [.91,3.36,1.25,4,.11],[.3,3.74,2,0,0],[.29,3.33,1.86,-6,-.13],[0,3.91,2.09,0,0]
    ],
    bunny:[
      [1.18,3.66,1.41,9,.19],[.8,3.08,1.38,4,.16],[1.31,3.6,1.47,6,.18],
      [1.15,3.65,1.31,6,.23],[.81,3.37,1.5,7,.15],[-.32,3.37,1.51,-1,-.03],
      [1.30,3.53,1.33,7,.2],[0,3.77,1.61,1,-.01],[1.28,3.93,1.67,9,.18],
      [1.92,3.45,1.09,5,.36],[.92,3.91,1.54,6,.15],[.64,3.93,1.5,3,.14],
      null,[.15,3.87,2.2,-4,-.1],[.19,3.56,1.93,4,.1],[.46,4,2.26,4,.1]
    ],
    lounge:[
      [.85,3.41,1.34,9,.23],[1.19,3.12,1.31,7,.23],[1.06,3.50,1.41,6,.23],
      [.3,3.56,1.1,5,.12],[.59,3.25,1.20,7,.37],[.16,3.35,1.51,0,.08],
      [1.22,3.51,1.41,6,.26],[.58,3.62,1.38,0,.07],[.97,3.95,1.91,6,.12],
      [-.08,3.57,1.28,-5,-.08],[.58,3.65,1.28,5,.18],[-.08,3.71,1.47,0,.02],
      null,[.21,3.66,2.12,-4,.12],[.85,3.54,1.95,6,.18],[.69,3.71,1.97,2,.12]
    ],
    lace:[
      [.93,3.43,1.39,7,.18],[.99,3.09,1.39,5,.21],[1.18,3.58,1.49,4,.17],
      [.62,3.63,1.38,6,.13],[.8,3.29,1.51,6,.17],[.85,3.22,1.39,5,.25],
      [1.21,3.59,1.39,6,.19],[.68,3.71,1.52,4,.07],[1.07,3.97,1.68,7,.19],
      [.86,3.79,1.57,4,.18],[.93,3.9,1.46,6,.16],[.91,3.94,1.58,3,.14],
      null,[.13,3.73,2.02,0,0],[.27,3.72,1.89,5,.1],[.2,3.78,2.14,2,.1]
    ],
    dance:[
      [.9,3.43,1.49,8,.17],[1.14,3.68,1.45,6,.22],[1.91,3.49,1.33,0,.23],
      [1.08,3.67,1.47,7,.22],[1.42,3.56,1.29,-13,-.33],[-.56,3.23,1.14,-6,-.25],
      [1.33,3.62,1.49,3,.22],[.65,3.67,1.73,0,.11],[1.31,4.04,2,8,.18],
      [.83,3.91,1.94,9,.2],[1.26,3.93,1.73,11,.25],[.96,3.68,1.56,7,.1],
      null,[.46,3.9,2,-4,.14],[.16,3.77,2,4,.14],[.11,3.64,2,5,.09]
    ]
  };
  fit.gala={16:[.73,3.19,1.59,9,.22],17:[.89,3.72,1.82,9,.17]};
  fit.festival={16:[.81,2.77,1.51,7,.2],17:[.97,3.47,1.87,8,.23],
    18:[.29,3.62,1.78,-5,-.14],19:[.78,3.63,1.63,9,.26]};
  // Anatomical left/right are represented here in screen order. In each
  // painting the hair lengths and the shoulder line differ from the face.
  const hairLength=[[4,1.6],[4,1.7],[4.7,4],[2,2.1],[1.7,1.8],[4.2,4.3],
    [4.8,1.55],[2.3,4.1],[4.3,1.76],[1.46,1.1],[4.25,1.6],[4.6,4.2],
    [1.7,4.65],[1.3,1.42],[1.7,3.7],[1.45,1.29],[1.62,1.66],[3.68,1.8],[1.89,1.35],[4.47,1.67],[1.74,1.84]];
  // Foreground objects have their own parent transform. Ellipses are
  // [x,y,rx,ry,roll]. Overlapping shapes form one continuous attachment.
  const objects={
    voyage:{
      0:[[1.98,3.08,.76,2.04,23]],1:[[3.17,2.31,1.2,1.44,-11],[-1.49,4.3,.91,1.22,6]],
      2:[[-2.9,6.11,3.05,1.89,4]],3:[[-2.17,-.06,1.67,.49,-28]],
      4:[[-3.18,1.61,.71,1.69,3]],5:[[-3.11,1.84,.99,1.32,0],[.11,4.65,1.17,.64,5]],
      6:[[-2.63,1.19,.57,1.23,18]],7:[[-1.1,3.63,1.47,1.21,-9]],
      8:[[-2.84,2.23,1.47,1.18,-13]],9:[[-3.35,1.62,.9,1.81,-16]],
      10:[[-1.5,3.34,.94,1.57,0],[-.89,4.35,1.52,.57,9]],11:[[-.83,3.86,1.53,2.25,6]],
      12:[[-1.6,4.08,1.51,1.45,15],[1.36,2.25,.64,1.04,-12]],
      13:[[-.81,4.47,.94,1.47,-8]],14:[[-1.26,5.4,1.54,1.75,-18]],
      15:[[-1.53,3.59,1.04,1.81,31]],16:[[2.5,1.56,1.02,1.55,-9]],
      17:[[.73,3.89,.53,1.23,-17]],18:[[.14,5.37,2.55,1.52,2]],
      19:[[2.83,2.81,.89,1.51,-17]],20:[[.17,4.87,3.36,1.73,2]]
    },
    breeze:{0:[[-1.39,-.81,1.55,.43,-22]],1:[[-.11,2.75,.53,1.2,-22]],6:[[-1.5,-.52,1.07,.6,-13]],
      7:[[-.94,1.47,1,.5,-27]],8:[[2.45,2.81,1.03,.54,14]],10:[[-1.18,1.8,.67,1.08,6]]},
    maid:{0:[[-3.66,2.98,2.31,.95,3]],3:[[.54,2.9,.76,.58,-15]],8:[[-1.74,1.67,1.59,1.34,0]],
      11:[[-.91,3.96,1.5,1.95,9]],14:[[1,3.64,1.15,.63,-39]],15:[[.14,3.99,1.2,.69,-30]]},
    lounge:{0:[[.95,4.1,1.38,.83,2]],3:[[-1.55,3.27,1.92,1.46,-4]],5:[[-.72,1.31,.82,.54,0]],
      6:[[-.92,1.96,.93,.65,7]],9:[[-.38,4.49,2.63,.82,0]],10:[[1.33,3.06,.62,1.22,-10]],
      11:[[-1.73,3.84,1.48,1.25,-6]]},
    bunny:{7:[[-2.5,1.02,1.12,1.04,5]],8:[[-1.75,2.33,.84,1.28,-21]]},
    dance:{0:[[-.93,1.7,.7,.37,-17]],5:[[-1.77,3.41,1.32,.55,12]],6:[[-2.82,.86,.85,1.14,8]],
      7:[[-1.42,1.35,1.54,1.16,-8]],13:[[.86,4.39,1.59,.61,-24]]}
  };
  const rad=Math.PI/180,clamp=v=>Math.max(0,Math.min(1,v));
  const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
  // Outer edges of Pip's collar and sleeves, in source-painting pixels
  // (row, left, right). Each twin tail stops behind its own shoulder.
  const seams={
    voyage:[[319,386,636],[418,348,688],[540,251,809],[806,194,901],[1080,170,913]],
    rain:[[421,402,721],[521,331,760],[670,279,826],[860,205,870],[1230,178,883]],
    camp:[[365,476,727],[472,473,738],[613,328,823],[870,266,899],[1100,241,878]],
    bakery:[[403,404,623],[482,355,718],[671,261,786],[922,164,865],[1199,157,813]],
    hoodie:[[114,307,764],[365,204,855],[619,191,876],[944,181,839],[1333,203,860]],
    cloud:[[453,477,751],[545,321,811],[720,283,832],[1011,252,864],[1380,203,858]],
    stargazer:[[376,422,702],[495,298,751],[680,241,856],[1022,186,891],[1379,123,929]],
    desert:[[410,444,731],[500,305,761],[697,212,844],[1151,185,865]],
    stars:[[375,439,653],[457,372,712],[635,178,831],[839,18,974],[1315,108,884]],
    festival:[[435,358,565],[560,279,678],[769,201,705],[1066,198,819],[1364,172,881]],
    scarf:[[430,379,802],[568,294,824],[703,254,874],[1020,240,895],[1257,182,914]]
  };
  function hairBoundary(p,x,y,side){
    if(!p.seam)return 1;
    const [originX,originY,unit]=p.source,X=originX+x*unit,Y=originY+y*unit;
    const rows=p.seam,k=side<0?1:2;
    if(Y<=rows[0][0])return 1;
    let j=1;
    while(j<rows.length-1&&rows[j][0]<Y)j++;
    const a=rows[j-1],b=rows[j],f=clamp((Y-a[0])/(b[0]-a[0]));
    const boundary=a[k]+(b[k]-a[k])*f;
    return smooth(0,18,(X-boundary)*side);
  }
  // The two projected surfaces share the rib cage, never simulation state.
  // A zero response leaves only the ordinary shoulder and costume animation.
  const mobility={0:.58,1:.55,2:.66,3:.57,4:.48,5:.65,6:.61,7:.47,8:.73,9:.75,
    10:.52,11:.53,17:.68,18:.53,19:.63};
  const grid=9;
  function surface(){
    // Material coordinates run from sternum to side, collar to lower edge.
    // Outer ring stays attached. The two halves meet on the same solver row.
    const size=grid*grid;
    const x=new Float32Array(size),y=new Float32Array(size);
    const vx=new Float32Array(size),vy=new Float32Array(size);
    const nodes=[];
    for(let row=1;row<grid-1;row++)for(let col=1;col<grid-1;col++){
      const u=col/(grid-1),t=row/(grid-1),r=(2*u-1)**2+(2*t-1)**2;
      if(r>=1)continue;
      const free=smooth(0,.34,t)*smooth(0,.34,u)*(1-smooth(.46,1,r));
      nodes.push({i:row*grid+col,u,t,free});
    }
    let last;
    function advance(dt,ax,ay,roll,span,side,cloth,gain){
      const prev=last;
      last={ax,ay,roll};
      if(!prev||dt<=0||!gain)return {x,y};
      const steps=Math.ceil(dt*180),h=dt/steps;
      const dx=(ax-prev.ax)/steps,dy=(ay-prev.ay)/steps,tilt=(roll-prev.roll)/steps;
      const tension=1-cloth,stiffness=1+side*.025+Math.max(0,1.6-span)*.1;
      const shear=92+104*tension;
      for(let step=0;step<steps;step++){
        // Drive in the local moving frame. Sample all neighbours before
        // applying velocities so reversing traversal cannot bias a side.
        for(const {i,u,t,free} of nodes){
          const coupling=free*gain*(.76+.78*t);
          x[i]-=(dx-tilt*(t-.5)*1.8)*coupling;
          y[i]-=(dy+side*tilt*(u-.5)*span)*coupling;
        }
        for(const {i,t,u} of nodes){
          const omega=(21-9*t+3*(1-u)+9*tension)*stiffness;
          const damping=omega*(.94+.52*tension+.27*(1-t));
          const sx=x[i-1]+x[i+1]+x[i-grid]+x[i+grid]-4*x[i];
          const sy=y[i-1]+y[i+1]+y[i-grid]+y[i+grid]-4*y[i];
          vx[i]+=h*(shear*sx-omega*omega*1.23*x[i]-damping*vx[i]);
          vy[i]+=h*(shear*sy-omega*omega*y[i]-damping*vy[i]);
        }
        for(const {i} of nodes){
          x[i]+=vx[i]*h;
          y[i]+=vy[i]*h;
        }
      }
      return {x,y};
    }
    return {advance};
  }
  // Precompute material coordinates once per vertex, including the seam.
  function weights(r,z){
    const x=clamp(r)*(grid-1),y=clamp((z+1)/2)*(grid-1);
    const col=Math.min(grid-2,Math.floor(x)),row=Math.min(grid-2,Math.floor(y));
    const u=x-col,v=y-row;
    return {offset:row*grid+col,a:(1-u)*(1-v),b:u*(1-v),c:(1-u)*v,e:u*v};
  }
  function sample(values,{offset:i,a,b,c,e}){
    return a*values[i]+b*values[i+1]+c*values[i+grid]+e*values[i+grid+1];
  }
  function profile(id,file,mark){
    const name=file.split("-").pop().split(".")[0],tier=name==="veil"?"dance":name;
    const [sx,sy,width,roll,bias,height=.69+.19*width]=mark.fit??fit[tier]?.[id]??fit.voyage[id];
    const [x,y,u,v,m,n]=mark,unit=Math.hypot(u-x,v-y);
    const response=mobility[id]||0,w=response?width:0;
    return {id,tier,sx,sy,w,bias,height,mobility:w?response:0,roll:roll*rad,hair:mark.hair??hairLength[id],scout:id===20,soft:[1,3,4,10,11,16,18,20,22,24].includes(id),
      seam:id===20?seams[name]:null,source:[(x+u)/2,(y+v)/2,unit],
      angle:Math.atan2(v-y,u-x),mouth:[(m-(x+u)/2)/unit,(n-(y+v)/2)/unit],
      lipRadius:Math.max(.12,(mark[6]||0)/unit*.5),props:mark.fit&&tier!=="voyage"?[]:objects[tier]?.[id]||[],veiled:!mark[6],closed:!!mark[9]};
  }

  // Damped follow-through. Integrate each attachment in its own rest frame.
  // Targets are interpolated over a frame, so a missed frame is not a kick.
  function dynamics(){
    const states=new Map();
    let prev,owner,grids;
    function reset(){states.clear();prev=owner=grids=undefined}
    function solve(now,v,p,cloth,support){
      const dt=(now-prev)/1000;
      if(owner!==p||!Number.isFinite(dt)||dt<0||dt>.2)reset();
      owner=p;
      if(p.w&&!grids)grids=[surface(),surface()];
      prev=now;
      function follow(key,x,y,frequency,damping,strength){
        const old=states.get(key);
        if(!old){
          states.set(key,{x,y,tx:x,ty:y,vx:0,vy:0});
          return [0,0];
        }
        const steps=Math.max(1,Math.ceil(dt*144)),h=dt/steps;
        for(let i=1;i<=steps;i++){
          const tx=old.tx+(x-old.tx)*i/steps,ty=old.ty+(y-old.ty)*i/steps;
          old.vx+=((tx-old.x)*frequency**2-old.vx*damping)*h;
          old.vy+=((ty-old.y)*frequency**2-old.vy*damping)*h;
          old.x+=old.vx*h;old.y+=old.vy*h;
        }
        old.tx=x;old.ty=y;
        const cap=n=>Math.max(-.085,Math.min(.085,n*strength));
        return [cap(old.x-x),cap(old.y-y)];
      }
      const breath=v.ParamBreath-.5,roll=-(v.ParamBodyAngleZ||0)*rad;
      const yaw=(v.ParamBodyAngleX||0)*.010,rate=now/1000;
      const neck=v.shift+roll*3.34,head=neck-(v.ParamAngleZ||0)*.024;
      const [lagX,lagY]=follow("coat",v.shift+2*roll,-v.lift,21-5*cloth,20,cloth*.79);
      const hair=[],shoulders=[],chest=[],surfaces=[];
      for(const s of [-1,1]){
        const i=s===1?1:0,reach=p.hair[i],span=p.w*(1-s*p.bias);
        const y=-v.lift+s*roll*1.55-breath*.031;
        const sleeve=follow("sleeve"+s,neck+s*breath*.06,y,18+2*i,18,.47*cloth);
        shoulders.push([s*breath*.052+sleeve[0],s*yaw*.24-breath*.041+sleeve[1]]);
        const root=follow("lock"+s,head,-v.lift+s*roll,22,24,.48);
        const tip=follow("tip"+s,head+root[0],-v.lift+root[1]+s*roll,17-reach,13,.85);
        hair.push({root,tip,wind:(v.ParamHairFront||0)*(.064+.013*reach)+.031*Math.sin(rate*1.8+i*2.6+p.id)});
        if(!p.w)continue;
        // Paired surfaces with fixed clavicle roots and sternum seam.
        // Each has separate upper/lower and medial/lateral constraints.
        const anchorX=v.shift+roll*(4.85-p.sy)+.6*yaw+s*breath*.024*span;
        const anchorY=-v.lift+s*roll*span*.56-breath*.036;
        const gain=support*(1-s*p.bias*.3);
        surfaces.push(grids[i].advance(dt,anchorX,anchorY,roll,span,s,cloth,gain));
        const top=follow("upper"+s,anchorX,anchorY,31,36,gain*.47);
        const center=follow("center"+s,anchorX+.4*top[0],anchorY+.5*top[1],23,23,gain);
        const lower=follow("lower"+s,anchorX+.35*center[0],anchorY+.36*center[1],18.5,19,gain*1.08);
        const outer=follow("outer"+s,anchorX+s*yaw*.21,anchorY+s*roll*.47,20,21,gain*.89);
        const inner=follow("inner"+s,anchorX,anchorY-s*roll*.24,28,31,gain*.43);
        const clothFold=follow("fold"+s,anchorX+center[0],anchorY+center[1],16,16,cloth*.37);
        chest.push({top,center,lower,outer,inner,clothFold});
      }
      const [bangX,bangY]=follow("fringe",head,-v.lift,25,22,.53);
      return {lagX,lagY,yaw,roll,shoulders,chest,surfaces,hair,bangX,bangY,breath,
        brow:(v.ParamAngleY||0)*.011+breath*.009};
    }
    return {reset,solve};
  }

  // Each attachment owns a local rest grid, index buffer and alpha matte.
  // A joint passes a transform to its children, never shared vertices.
  // Coordinates before projection are in interocular units.
  function bind(rig,width,height){
    const p=rig.model,d=rig.d,ca=Math.cos(p.angle),sa=Math.sin(p.angle);
    const layers=[],left=-rig.x/d,right=(width-rig.x)/d,top=-rig.y/d,bottom=(height-rig.y)/d;
    const sc=Math.sin(p.roll),cc=Math.cos(p.roll);
    const masks=p.props.map(([x,y,w,h,r])=>[x,y,w,h,Math.cos(r*rad),Math.sin(r*rad)]);
    function free(x,y){
      let amount=1;
      for(const [a,b,w,h,c,s] of masks){
        const dx=x-a,dy=y-b;
        amount=Math.min(amount,smooth(.7,1.32,Math.hypot((dx*c+dy*s)/w,(dy*c-dx*s)/h)));
      }
      return amount;
    }
    const specs=[],panels=[];
    function plane(name,joint,cols,rows,cx,cy,rx,ry,angle,pivot,kind,side=0){
      (joint==="ribs"?panels:specs).push({name,joint,cols,rows,cx,cy,rx,ry,angle,pivot,kind,side});
    }
    const mid=(left+right)/2,half=(right-left)/2;
    const hem=Math.max(2.6,bottom+.15);
    plane("spine","waist",20,13,mid,(hem+1.03)/2,half,(hem-1.03)/2,0,[p.sx,hem],"body");
    plane("coat","waist",27,15,mid,(hem+2.09)/2,half,(hem-2.09)/2,0,[p.sx,2.09],"fabric");
    plane("neck","collar",11,14,p.sx*.19,1.71,1.12,.73,p.roll,[p.sx*.31,2.1],"neck");
    for(const s of [-1,1]){
      const k=s<0?"L":"R",ax=p.sx*.36+s*1.86,ay=2.33+sc*ax;
      plane("shoulder"+k,"collar",16+s,13,ax,ay,1.44,1.1,p.roll,[ax-s*.68,ay-.27],"shoulder",s);
      plane("sleeve"+k,"shoulder"+k,13,19+s,ax+s*.73,ay+1.17,1.06,1.47,p.roll-s*.23,[ax,ay],"sleeve",s);
      if(p.w>0&&!p.scout){
        const span=p.w*(1-s*p.bias),dy=p.height;
        // Join two 32 x 18 grids on their common equator. Identical U
        // sampling and a common pivot keep both rows welded at any zoom.
        for(const upper of [true,false]){
          const a=s*.5*span,b=(upper?-.5:.5)*dy;
          const x=p.sx+a*cc-b*sc,y=p.sy+a*sc+b*cc;
          plane("chest"+k+(upper?"Upper":"Lower"),"ribs",32,18,x,y,.5*span,.5*dy,p.roll,
            [p.sx,p.sy],upper?"upper":"lower",s);
        }
      }
    }
    // The skull pivots at the neck. The hair pieces extend past that
    // hinge and swing from knots measured in the individual portrait.
    const capTop=Math.min(-1.9,top);
    plane("head","neck",32,25,mid,(capTop+1.85)/2,half,(1.85-capTop)/2,0,[0,1.3],"head");
    for(const s of [-1,1]){
      const k=s<0?"L":"R",reach=p.hair[s<0?0:1];
      const extent=Math.max(1.9,s<0?-left:right);
      plane("hair"+k,"head",15+s,21+Math.round(reach*2),s*(.79+extent)/2,(reach-1.65)/2,
        (extent-.79)/2,(reach+1.65)/2,0,[s*1.08,-.94],"hair",s);
      plane("eye"+k,"head",17,12,s*.5*ca,s*.5*sa,.475,.294,p.angle,[s*.5,0],"eye",s);
      plane("brow"+k,"head",14,7,s*.5*ca+.32*sa,s*.5*sa-.32*ca,.49,.194,p.angle,[s*.28,-.30],"brow",s);
    }
    plane("nose","head",9,9,-.35*sa,.35*ca,.32,.31,p.angle,[0,.18],"nose");
    plane(p.veiled?"veil":"jaw","head",p.veiled?19:21,p.veiled?17:13,p.mouth[0],p.mouth[1],
      p.veiled?1.12:Math.max(.61,p.lipRadius*2.01),p.veiled?.81:.46,p.angle,p.mouth,p.veiled?"veil":"lip");
    plane("fringe","head",23,13,.79*sa,-.79*ca,1.23,.61,p.angle,[0,-1.31],"bang");
    // Broad hair and sleeve patches extend over the torso in side views.
    // Composite the fitted surface above those patches but behind held props.
    specs.push(...panels);
    masks.forEach(([x,y,w,h,c,s],i)=>plane(i?"prop"+i:"prop","grip",13,17,x,y,1.3*w,1.3*h,Math.atan2(s,c),[x,y],"prop"));
    const shortness=p.scout ? 0 : p.soft ? .123 : (p.id>=13&&p.id<=15 ? .064 : .091);
    for(const spec of specs){
      const {name,cols,rows,cx,cy,rx,ry,angle,kind,side}=spec;
      const n=(cols+1)*(rows+1),c=Math.cos(angle),s=Math.sin(angle);
      const panel=kind==="upper"||kind==="lower";
      const uv=new Float32Array(n*2),xyz=new Float32Array(n*3),alpha=new Float32Array(n);
      const indices=new Uint16Array(cols*rows*6),points=[];
      let cursor=0;
      for(let row=0;row<=rows;row++)for(let col=0;col<=cols;col++){
        const i=row*(cols+1)+col,u=2*col/cols-1,t=2*row/rows-1;
        const x=cx+u*rx*c-t*ry*s,y=cy+u*rx*s+t*ry*c;
        const fx=x*ca+y*sa,fy=y*ca-x*sa;
        const radius=u*u+t*t,fade=1-smooth(.57,1,radius),pin=free(x,y);
        const skull=1-smooth(1.11,1.83,y);
        const locks=smooth(.89,1.49,Math.abs(x))*smooth(-1.63,-.76,y)*hairBoundary(p,x,y,x<0?-1:1);
        const face=1-smooth(.84,1.61,Math.abs(fx));
        const chin=shortness*face*smooth(.05,1.17,fy)*(1-smooth(1.27,2.13,fy));
        const r=(1+side*u)*.5,z=(t+(kind==="upper"?-1:1))*.5;
        const dome=panel?(1-smooth(.08,1,u*u+z*z))*smooth(0,.22,r)*pin:0;
        let opacity=fade;
        switch(kind){
          case "body":opacity=smooth(1.04,1.23,y);break;
          case "fabric":opacity=smooth(2.1,2.75,y)*pin;break;
          case "head":opacity=(1-smooth(1.46,1.84,y))*pin;break;
          case "hair":opacity=locks*(1-smooth(.65,1,t))*pin;break;
          case "upper":case "lower":opacity=pin*smooth(.002,.16,dome);break;
          case "prop":opacity=1-smooth(.41,.99,radius);break;
          default:opacity*=pin;
        }
        // Trim the crown under the side locks, leaving a narrow overlap.
        // The loose ends are free to leave the silhouette.
        if(kind==="head"){
          const reach=p.hair[x<0?0:1];
          const along=(2*y+1.65-reach)/(reach+1.65);
          opacity*=1-smooth(.72,.98,locks*(1-smooth(.65,1,along))*pin);
        }
        alpha[i]=opacity;
        const w=1-smooth(.29,1,radius);
        const path=smooth(-.96,p.hair[side===1?1:0],y);
        points.push({x,y,fx,fy,u,t,skull,locks,face,chin,w,path,pin,dome,r,z,
          blend:panel?weights(r,z):null,hem:panel?smooth(2.09,hem,y):0,
          start:smooth(.4,1.86,Math.abs(x)),rib:smooth(1.1,2.76,y)*(1-smooth(3.72,5.52,y)),
          waist:1-smooth(2.01,Math.max(4.85,hem),y),corner:smooth(.13,.97,Math.abs(u*rx)/p.lipRadius)});
        uv[i*2]=(x*d+rig.x)/width;uv[i*2+1]=(y*d+rig.y)/height;
        if(row&&col){
          const tl=i-cols-2,tr=i-cols-1,bl=i-1;
          indices.set((row+col)%2?[tl,tr,i,tl,i,bl]:[tl,tr,bl,bl,tr,i],cursor);
          cursor+=6;
        }
      }
      // Omit a panel when it lies entirely behind a foreground object.
      if(!alpha.some(a=>a>.02))continue;
      layers.push({...spec,uv,alpha,xyz,indices,points,restArea:4*rx*ry*d*d/(cols*rows)});
    }
    let live;
    function skin(v){
      const livePose=v;
      if(p.live&&!live)live=p.live.bind(layers,p,d);
      if(live){
        v={...v,ParamAngleX:0,ParamAngleY:0,ParamAngleZ:0,shift:v.shift*.15,lift:v.lift*.34};
      }
      const {chest,shoulders,hair,breath}=v;
      const yaw=v.yaw*.61,roll=v.roll*.33,tip=-(v.ParamAngleZ||0)*rad*.69;
      const nod=(v.ParamAngleY||0)*.008,turn=(v.ParamAngleX||0)*.011+yaw*.45;
      const si=Math.sin(tip),co=Math.cos(tip)-1;
      const collarX=v.shift*.25+roll*1.88,collarY=-v.lift*.21-breath*.043;
      const hx=collarX+turn*.46,hy=collarY-nod*.43;
      for(const part of layers){
        const {xyz,points,kind,side}=part,index=side===1?1:0;
        const strand=hair[index],arm=shoulders[index],panel=chest[index];
        const control=v.parts?.[part.name],partX=control?.[0]||0,partY=control?.[1]||0;
        // Local hinges deliberately have different rest points and drives.
        // Parent rotation has already been applied to face descendants.
        const hinges={
          shoulder:arm[1]*.14+side*breath*.012,
          sleeve:arm[0]*.15+v.lagX*.23-side*breath*.021,
          hair:-strand.tip[0]*.096-strand.wind*.106,
          bang:-v.bangX*.18,neck:tip*.11,
          fabric:v.lagX*.069,prop:-yaw*.14,veil:-v.lagX*.18,
          brow:-side*(v.slope||0)*.22,lip:v.tremble||0
        };
        const rotation=(hinges[kind]||0)+(control?.[2]||0);
        const sin=Math.sin(rotation),cos=Math.cos(rotation)-1;
        const [px,py]=part.pivot;
        for(let i=0;i<points.length;i++){
          const q=points[i],{x,y,w,u,t}=q;
          const x0=(v.shift*.25+roll*(3.86-y))*q.waist;
          const y0=(-v.lift*.21+roll*x*.7)*q.waist-breath*.043*q.rib;
          let dx=x0,dy=y0,depth=0;
          // Skull rotation is rigid. Small facial planes use the same
          // parent joint but their own local expression and parallax.
          // Match the top edge of the torso to the moving jaw. Otherwise
          // the underlying painting shows a second chin as the head nods.
          if(part.joint==="head"||kind==="head"||kind==="neck"||kind==="prop"||kind==="body"){
            const influence=kind==="hair"?1-.62*q.path:kind==="body"||kind==="neck"||kind==="prop"||kind==="head"?q.skull:1;
            dx+=(hx-x0+co*x-si*(y-1.3)+q.chin*sa)*influence;
            dy+=(hy-y0+si*x+co*(y-1.3)-q.chin*ca)*influence;
            depth=.53;
          }
          switch(kind){
            case "body":dx+=(x-p.sx)*breath*.015*q.rib;break;
            case "fabric":{
              const hem=smooth(-1,1,t);
              dx+=v.lagX*hem*.71+yaw*q.rib*.37+(x-p.sx)*breath*.025*q.rib;
              dy+=v.lagY*hem+breath*.035*hem;
              break;
            }
            case "neck":dy-=w*breath*.018;break;
            case "shoulder":case "sleeve":{
              const follow=kind==="sleeve"?1.05+.29*t:.85;
              dx+=arm[0]*follow+side*breath*.036+yaw*.34;
              dy+=arm[1]*follow-breath*.054+(kind==="sleeve"?v.lagY*(t+1)*.28:0);
              break;
            }
            case "upper":case "lower":{
              // Both render patches use the same displacement field. Vertical
              // edge controls vanish on the shared boundary, including roll.
              const {r,z,dome,blend,hem}=q,surface=v.surfaces[index];
              const inside=1-smooth(.14,.49,r),out=smooth(.51,.9,r);
              const end=z<0?panel.top:panel.lower,split=smooth(0,.75,Math.abs(z));
              const edgeX=(panel.inner[0]-panel.center[0])*inside+(panel.outer[0]-panel.center[0])*out;
              const edgeY=(panel.inner[1]-panel.center[1])*inside+(panel.outer[1]-panel.center[1])*out;
              const fold=smooth(.12,.81,z);
              const lx=sample(surface.x,blend)+.22*edgeX+.33*split*end[0]+.31*fold*panel.clothFold[0];
              const ly=sample(surface.y,blend)+.25*edgeY+.43*split*end[1]+.42*fold*panel.clothFold[1];
              const projection=1-side*p.bias;
              const compression=ly*(.5-r)*.44;
              const across=side*breath*.043*r+side*compression+lx;
              const rise=ly-breath*(.086-.025*z)+z*side*lx*.16;
              // Match the coat's transform at the perimeter. Restrict the
              // displacement on strongly foreshortened poses to avoid folds.
              const rx=Math.min(.128,part.rx*.23),ry=Math.min(.158,part.ry*.29);
              const du=rx*Math.tanh(across*projection/rx),dv=ry*Math.tanh(rise/ry);
              depth=dome*(.42+.08*breath+.17*dv);
              dx+=v.lagX*hem*.71+yaw*q.rib*.37+(x-p.sx)*breath*.025*q.rib;
              dy+=v.lagY*hem+breath*.035*hem;
              dx+=dome*(du*cc-dv*sc)+yaw*depth*.62;
              dy+=dome*(du*sc+dv*cc)-v.lift*depth*.13;
              break;
            }
            case "hair":{
              const f=q.path;
              dx+=q.start*(strand.root[0]*(1-f)+(strand.tip[0]+strand.wind)*f);
              dy+=q.start*(strand.root[1]*(1-f)+strand.tip[1]*f);
              break;
            }
            case "bang":dx+=w*v.bangX;dy+=w*v.bangY;break;
            case "brow":{
              const raise=Math.max(-.069,Math.min(.075,v.brow+(v.raise||0)+side*(v.pride||0)*.032-u*side*(v.slope||0)));
              dy-=raise*w*ca;dx+=raise*w*sa;break;
            }
            case "eye":{
              const open=side===1?(v.ParamEyeROpen??v.ParamEyeLOpen):v.ParamEyeLOpen;
              // Bring the two painted lids together on a shallow arc. Do not
              // cover the pupil with a dark shape, even in the static pose.
              const line=v.joy?-.036+.24*u*u:v.fallen?.065-.21*u*u:.021;
              const lid=p.closed?0:(1-open)*.73*(1-(v.lidCover||0))*(line-q.fy);
              // Keep the painted gaze relative to the face as the head moves.
              dx-=w*lid*sa;dy+=w*(lid*ca+(v.downcast||0));
              break;
            }
            case "nose":dx+=turn*.19*w;dy-=nod*.17*w;break;
            case "lip":{
              const corner=(v.smile||0)*q.corner+(v.sorrow||0)*(.038-.096*q.corner);
              dx+=w*(turn*.09+corner*sa);
              dy+=w*(v.ParamMouthOpenY*.012-nod*.05-corner*ca+(v.tremble||0));break;
            }
            case "veil":dx+=w*v.lagX*(t+1)*.28;dy+=w*v.lagY*.29;break;
          }
          const hinge=kind==="hair"?q.start:kind==="fabric"?q.waist:q.w;
          dx+=hinge*((x-px)*cos-(y-py)*sin);
          dy+=hinge*((x-px)*sin+(y-py)*cos);
          xyz[3*i]=(x+dx+partX)*d+rig.x;
          xyz[3*i+1]=(y+dy+partY)*d+rig.y;
          xyz[3*i+2]=depth;
        }
      }
      if(live)live(livePose);
      return layers;
    }
    return {skin,layers};
  }
  root.CQPortraitRig={profile,dynamics,bind};
})(window);
