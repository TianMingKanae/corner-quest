// Anatomical landmarks in units of the distance between the eyes. The
// origin is the midpoint of the eyes. Angles are in screen coordinates.
(function(root){
  "use strict";
  // Each entry is [sternum X, Y, projected half width, roll, foreshortening].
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
    [1.7,4.65],[1.3,1.42],[1.7,3.7],[1.45,1.29],[1.62,1.66],[3.68,1.8],[1.89,1.35],[4.47,1.67]];
  // Foreground objects have their own parent transform. Ellipses are
  // [x,y,rx,ry,roll]. Overlapping shapes form one continuous attachment.
  const objects={
    voyage:{
      0:[[1.97,3.76,.60,2.02,27]],1:[[2.86,2.8,.54,1.26,-6]],
      2:[[-2.69,4.51,2.74,1.65,7],[-.62,4.64,.91,.79,22]],
      4:[[-3.32,1.89,.75,1.52,8]],5:[[-2.7,2.44,.74,1.27,-24],[.11,4.53,1.2,.42,6]],
      6:[[-2.62,1.66,.68,1.5,0]],7:[[-1.63,1.37,1.29,.98,19]],
      8:[[-2.64,1.94,1.87,1.4,-8],[-2.94,3.17,.66,1.02,6]],
      9:[[-3.75,2,.7,1.39,5]],10:[[-1.2,3.62,1.05,1.31,-4],[-.67,4.24,1.16,.44,19]],
      11:[[-1.02,3.83,1.42,1.92,12]],12:[[-1,3.53,1.47,1.21,13],[1.58,1.91,.64,.87,-23]],
      13:[[-1.13,4.62,.87,1.7,-9]],14:[[-1.24,5.21,1.5,1.22,-20]],
      15:[[.03,4.14,2.51,.34,-31]],16:[[.12,3.16,.34,.34,0]],17:[[.82,2.2,1.61,.46,10]],
      18:[[.83,3.24,1.3,.32,-44]],19:[[.36,3.49,1.87,.34,43]]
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
  const fall=(x,y)=>1-smooth(.12,1,x*x+y*y);
  function profile(id,file,mark){
    const name=file.split("-").pop().split(".")[0],tier=name==="veil"?"dance":name;
    const [sx,sy,w,roll,bias]=fit[tier]?.[id]??fit.voyage[id];
    const [x,y,u,v,m,n]=mark,unit=Math.hypot(u-x,v-y);
    return {id,tier,sx,sy,w,bias,roll:roll*rad,hair:hairLength[id],
      angle:Math.atan2(v-y,u-x),mouth:[(m-(x+u)/2)/unit,(n-(y+v)/2)/unit],
      lipRadius:Math.max(.12,(mark[6]||0)/unit*.5),props:objects[tier]?.[id]||[],veiled:!mark[6],closed:!!mark[9]};
  }

  // Damped follow-through. Integrate each attachment in its own rest frame.
  // Targets are interpolated over a frame, so a missed frame is not a kick.
  function dynamics(){
    const states=new Map();
    let prev;
    function reset(){states.clear();prev=undefined}
    function solve(now,v,p,cloth,support){
      const dt=(now-prev)/1000;
      if(!Number.isFinite(dt)||dt<0||dt>.2)reset();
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
      const hair=[],shoulders=[],chest=[];
      for(const s of [-1,1]){
        const i=s===1?1:0,reach=p.hair[i],span=p.w*(1-s*p.bias);
        const y=-v.lift+s*roll*1.55-breath*.031;
        const sleeve=follow("sleeve"+s,neck+s*breath*.06,y,18+2*i,18,.47*cloth);
        shoulders.push([s*breath*.052+sleeve[0],s*yaw*.24-breath*.041+sleeve[1]]);
        const root=follow("lock"+s,head,-v.lift+s*roll,22,24,.48);
        const tip=follow("tip"+s,head+root[0],-v.lift+root[1]+s*roll,17-reach,13,.85);
        hair.push({root,tip,wind:(v.ParamHairFront||0)*(.10+.019*reach)+.013*Math.sin(rate*1.8+i*2.6+p.id)});
        // Paired surfaces with fixed clavicle roots and sternum seam.
        // Each has separate upper/lower and medial/lateral constraints.
        const anchorX=v.shift+roll*(4.85-p.sy)+.6*yaw+s*breath*.024*span;
        const anchorY=-v.lift+s*roll*span*.56-breath*.036;
        const gain=span?support*(1-s*p.bias*.3):0;
        const top=follow("upper"+s,anchorX,anchorY,31,36,gain*.47);
        const center=follow("center"+s,anchorX+.4*top[0],anchorY+.5*top[1],23,23,gain);
        const lower=follow("lower"+s,anchorX+.35*center[0],anchorY+.36*center[1],18.5,19,gain*1.08);
        const outer=follow("outer"+s,anchorX+s*yaw*.21,anchorY+s*roll*.47,20,21,gain*.89);
        const inner=follow("inner"+s,anchorX,anchorY-s*roll*.24,28,31,gain*.43);
        const clothFold=follow("fold"+s,anchorX+center[0],anchorY+center[1],16,16,cloth*.37);
        chest.push({top,center,lower,outer,inner,clothFold});
      }
      const [bangX,bangY]=follow("fringe",head,-v.lift,25,22,.53);
      return {lagX,lagY,yaw,roll,shoulders,chest,hair,bangX,bangY,breath,
        gaze:Math.sin(rate*.89+p.id)*.012+yaw*.18,
        brow:(v.ParamAngleY||0)*.011+breath*.009};
    }
    return {reset,solve};
  }

  // Bake the rest mesh once per illustration and viewport. Adjacent parts
  // share edge vertices. Each part gets its own indexed triangle range,
  // without seams, empty underpainting or duplicate outline pixels.
  function bind(rig,width,height){
    const p=rig.model,d=rig.d;
    const nx=88,ny=96,n=(nx+1)*(ny+1);
    const C=Math.cos(p.roll),S=Math.sin(p.roll),ca=Math.cos(p.angle),sa=Math.sin(p.angle);
    const uv=new Float32Array(n*2),xyz=new Float32Array(n*3);
    const regions=new Map(),nodes=[];
    const protect=p.props.map(([x,y,w,h,r])=>[x,y,w,h,Math.cos(r*rad),Math.sin(r*rad)]);
    for(let row=0;row<=ny;row++)for(let col=0;col<=nx;col++){
      const u=col/nx,v=row/ny,x=(u*width-rig.x)/d,y=(v*height-rig.y)/d;
      const j=nodes.length;
      uv[2*j]=u;uv[2*j+1]=v;
      const fx=x*ca+y*sa,fy=-x*sa+y*ca;
      const a=(x-p.sx)*C+(y-p.sy)*S,b=-(x-p.sx)*S+(y-p.sy)*C;
      let prop=0;
      for(const [cx,cy,rx,ry,c,s] of protect){
        const dx=x-cx,dy=y-cy;
        prop=Math.max(prop,1-smooth(.67,1.25,Math.hypot((dx*c+dy*s)/rx,(dy*c-dx*s)/ry)));
      }
      const skin=1-prop,ix=fx>=0?1:0,side=a>=0?1:0,sign=side?1:-1;
      const head=(1-smooth(1.05,1.94,fy))*skin;
      const face=fall(fx/1.67,(fy-.06)/1.96)*head;
      const eyes=fall((Math.abs(fx)-.5)/.41,fy/.244)*skin;
      const eyebrow=fall((Math.abs(fx)-.5)/.52,(fy+.31)/.24)*skin;
      const nose=fall(fx/.30,(fy-.37)/.29)*skin;
      const jaw=fall((x-p.mouth[0])/.77,(y-p.mouth[1])/.57)*skin;
      const corners=jaw*smooth(.14,.96,Math.abs((x-p.mouth[0])*ca+(y-p.mouth[1])*sa)/p.lipRadius);
      const pitch=eyebrow*(Math.abs(fx)-.5)*2.5;
      const fringe=fall(fx/1.22,(fy+.76)/.57)*skin;
      const lock=smooth(.86,1.67,Math.abs(fx))*(1-smooth(p.hair[ix]*.44,p.hair[ix],y))*skin;
      const path=smooth(-1.34,p.hair[ix],y);
      const spine=1-smooth(Math.max(1.62,p.sy-1.55),5.87,y);
      const rib=smooth(1.16,2.48,y)*(1-smooth(p.sy+.11,p.sy+1.68,y))*skin;
      const shoulder=fall((Math.abs(x-p.sx*.37)-1.92)/1.49,(y-1.99-.65*S*x)/1.21)*skin;
      const fabric=skin*smooth(1.69,2.63,y)*(1-smooth(3.61,5.52,y));
      const span=p.w*(1-sign*p.bias);
      const r=span?Math.abs(a)/span:0,z=b/(.75+.17*p.w);
      // The transverse section is a shallow dome. The center line and
      // the outer contour stay attached to the rib cage through all poses.
      const radius=(r-.51)**2*3.1+z*z;
      const mass=span?(1-smooth(.24,1.19,radius))*smooth(0,.24,r)*skin:0;
      const depth=mass*Math.sqrt(Math.max(0,1-radius*.8))*.48;
      const top=1-smooth(-.66,-.07,z),lower=smooth(.05,.76,z);
      const outer=smooth(.56,1,r),inner=1-smooth(.05,.47,r);
      const suffix=ix?"R":"L";
      const label=prop>.5?"prop":eyes>.18?"eye"+suffix:eyebrow>.22?"brow"+suffix:
        nose>.24?"nose":jaw>.27?"jaw":fringe>.37?"fringe":lock>.3?"hair"+suffix:
        head>.5?"head":mass>.06?(side?"chestR":"chestL")+(z<0?"Upper":"Lower"):
        shoulder>.3?"shoulder"+(x>0?"R":"L"):fabric>.3?"coat":y<1.95?"neck":"spine";
      const edge=smooth(0,.114,Math.min(u,1-u,v,1-v));
      nodes.push({label,x,y,fx,fy,ix,side,sign,spine,rib,prop,face,head,eyes,eyebrow,nose,jaw,corners,pitch,
        fringe,lock,path,fabric,shoulder,top,lower,outer,inner,depth,mass,edge,
        z:face*.53+nose*.18+eyes*.04+fringe*.23+depth-lock*.4+prop*.91});
      if(row&&col){
        if(!regions.has(label))regions.set(label,[]);
        regions.get(label).push(j-nx-2,j-nx-1,j-1,j-1,j-nx-1,j);
      }
    }
    const triangles=[],layers=[];
    for(const [name,indices] of regions){
      layers.push({name,start:triangles.length,count:indices.length});triangles.push(...indices);
    }
    const indices=Uint16Array.from(triangles);
    function skin(v){
      const {yaw,roll,breath,shoulders,chest,hair}=v;
      const tilt=-(v.ParamAngleZ||0)*rad,ax=(v.ParamAngleX||0)*.014,ay=(v.ParamAngleY||0)*.014;
      const yawH=ax+yaw*.51,rx=Math.sin(yawH),ry=Math.cos(yawH)-1;
      const ar=Math.sin(roll),br=Math.cos(roll)-1,at=Math.sin(tilt),bt=Math.cos(tilt)-1;
      const blink=p.closed?0:1-v.ParamEyeLOpen;
      for(let j=0;j<n;j++){
        const q=nodes[j],{x,y}=q;
        const sleeve=shoulders[x<p.sx*.37?0:1],strand=hair[q.ix];
        const h=q.head,f=q.face,t=q.path,r=q.rib;
        let dx=q.spine*(v.shift+br*x-ar*(y-4.85))+r*(x-p.sx)*breath*.032;
        let dy=q.spine*(-v.lift+ar*x+br*(y-4.85))-r*breath*.052;
        dx+=q.shoulder*sleeve[0]+v.lagX*q.fabric*.55;
        dy+=q.shoulder*sleeve[1]+v.lagY*q.fabric*.65;
        // Rigid head, projected cheek surface, then separate face planes.
        dx+=h*(bt*x-at*(y-1.41))+f*(ry*x+rx*.52)+q.nose*.21*rx;
        dy+=h*(at*x+bt*(y-1.41))-ay*(f*.57+q.nose*.23);
        const close=q.eyes*blink*.68*(.035-q.fy);
        const brow=q.eyebrow*Math.max(-.047,Math.min(.047,v.brow+(v.raise||0)))+q.pitch*(v.slope||0)*.59;
        dx+=q.eyes*v.gaze*ca-close*sa+brow*sa;
        dy+=q.eyes*v.gaze*sa+close*ca-brow*ca;
        if(!p.veiled){
          const smile=q.corners*(v.smile||0);
          dx+=q.jaw*rx*.11+smile*sa;
          dy+=q.jaw*(v.ParamMouthOpenY*.016-ay*.095)-smile*ca;
        }
        dx+=q.lock*(strand.root[0]*(1-t)+(strand.tip[0]+strand.wind)*t)+q.fringe*v.bangX;
        dy+=q.lock*(strand.root[1]*(1-t)+strand.tip[1]*t)+q.fringe*v.bangY;
        let depth=q.z;
        if(q.mass>0){
          const g=chest[q.side],mid=1-q.top-q.lower,across=1-q.outer-q.inner;
          const wx=(q.top*g.top[0]+mid*g.center[0]+q.lower*g.lower[0])*.61+
            (q.inner*g.inner[0]+across*g.center[0]+q.outer*g.outer[0])*.39;
          const wy=(q.top*g.top[1]+mid*g.center[1]+q.lower*g.lower[1])*.69+
            (q.inner*g.inner[1]+across*g.center[1]+q.outer*g.outer[1])*.31;
          dx+=q.mass*(wx*C-wy*S+g.clothFold[0]*q.lower);
          dy+=q.mass*(wx*S+wy*C+g.clothFold[1]*q.lower);
          depth+=q.depth*(breath*.073+wy*.21);
        }
        dx+=yaw*(depth-q.face*.53)*(1-q.prop);
        dy-=v.lift*q.depth*.15;
        xyz[3*j]=(x+q.edge*dx)*d+rig.x;
        xyz[3*j+1]=(y+q.edge*dy)*d+rig.y;
        xyz[3*j+2]=depth;
      }
      return xyz;
    }
    return {skin,uv,indices,layers};
  }
  root.CQPortraitRig={profile,dynamics,bind};
})(window);
