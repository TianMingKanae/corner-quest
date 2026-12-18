// Play the restricted Bezier subset emitted by scripts/portrait-motion.cjs.
// Parameters are shared by the illustrated cast and optional Cubism models.
(function(root){
  "use strict";
  const tracks=new Map();
  function track(id){
    if(!tracks.has(id)){
      const entry={};
      tracks.set(id,entry);
      fetch(id+".motion3.json?v=pose3").then(r=>r.json()).then(data=>{
        if(data.Version===3&&data.Meta.AreBeziersRestricted)entry.motion=data;
      }).catch(()=>{}); // A missing gesture should never hide a portrait.
    }
    return tracks.get(id).motion;
  }
  function apply(values,motion,t){
    if(!motion)return;
    const {Duration,Loop}=motion.Meta;
    if(Loop)t%=Duration;
    if(t>Duration)return;
    for(const {Id,Segments:s} of motion.Curves){
      let v=s[1];
      for(let i=2;i<s.length;i+=7){
        if(s[i]!==1)break;
        const end=s[i+5];
        if(t<=end){
          const k=(t-s[i-2])/(end-s[i-2]),q=1-k;
          v=q*q*q*s[i-1]+3*q*q*k*s[i+2]+3*q*k*k*s[i+4]+k*k*k*s[i+6];
          break;
        }
        v=s[i+6];
      }
      values[Id]=(values[Id]||0)+v;
    }
  }
  function animation(){
    let event,started=0,phrase=-Infinity,previous;
    const garment={},chest={};
    const cues={hurt:"hit",low:"hit",shield:"hit",loss:"bow",loot:"cheer",weapon:"cheer",
      win:"cheer",heal:"cheer",start:"cheer",turn:"cheer"};
    function react(cue){
      event=cues[cue];
      started=performance.now();
      if(event)track(event);
    }
    function reset(){
      previous=event=undefined;
      phrase=-Infinity;
    }
    // A damped follow-through in eye-spacing units. Substep at low frame
    // rates and settle immediately after a suspended tab or a cast change.
    function inertia(f,dt,x,y,frequency,damping,gain){
      if(!Number.isFinite(dt)||dt<0||dt>.2){
        Object.assign(f,{x,y,vx:0,vy:0});
        return [0,0];
      }
      const count=Math.max(1,Math.ceil(dt*120)),step=dt/count;
      for(let i=0;i<count;i++){
        f.vx+=((x-f.x)*frequency*frequency-f.vx*damping)*step;
        f.vy+=((y-f.y)*frequency*frequency-f.vy*damping)*step;
        f.x+=f.vx*step;
        f.y+=f.vy*step;
      }
      const limit=v=>Math.max(-.075,Math.min(.075,v));
      return [limit((f.x-x)*gain*.57),limit((f.y-y)*gain*.87)];
    }
    function pose(now,hero,blink,mouth,cloth=.7,support=0){
      const values={ParamMouthOpenY:mouth,ParamEyeLOpen:1-blink,ParamEyeROpen:1-blink};
      apply(values,track("idle"),now*.001*(.9+hero%6*.036)+hero*.41);
      if(event)apply(values,track(event),Math.max(0,(now-started)*.001));
      // One small intake per phrase. Audio amplitude drives only the lips.
      const t=Math.max(0,(now-phrase)*.001);
      const intake=t<1.5?Math.sin(Math.PI*.5*Math.min(t/.26,(1.5-t)/1.24))**2:0;
      const breath=(values.ParamBreath??.5)-.5+.32*intake;
      values.ParamBreath=breath+.5;
      const shift=(values.ParamBodyAngleX||0)*.013;
      const lift=(values.ParamBodyAngleY||0)*.019+.108*breath;
      const angle=(values.ParamBodyAngleZ||0)*Math.PI/180;
      const dt=(now-previous)*.001;
      previous=now;
      const freq=21-5*cloth;
      const [lagX,lagY]=inertia(garment,dt,shift-2*angle,-lift,freq,1.22*freq,cloth);
      const [bustX,bustY]=inertia(chest,dt,shift-1.8*angle,-lift-.037*breath,23,21,support);
      return {...values,shift,lift,lagX,lagY,bustX,bustY};
    }
    return {pose,react,reset,speak(){phrase=performance.now()}};
  }

  // A skinned mesh for the existing illustrations. Weights are derived from
  // eye spacing and the neck pivot, so each costume keeps its own proportions.
  function createMesh(){
    const view=document.createElement("canvas");
    const gl=view.getContext("webgl2",{alpha:true,premultipliedAlpha:true,antialias:false,depth:false});
    if(!gl)return null;
    const program=gl.createProgram();
    function shader(type,source){
      const obj=gl.createShader(type);
      gl.shaderSource(obj,source);gl.compileShader(obj);
      if(!gl.getShaderParameter(obj,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(obj));
      gl.attachShader(program,obj);gl.deleteShader(obj);
    }
    shader(gl.VERTEX_SHADER,`#version 300 es
      layout(location=0) in vec2 uv;
      out vec2 tex;
      uniform vec2 size, eyes, recoil;
      uniform float unit;
      uniform vec3 angles;
      uniform vec3 body;
      uniform vec4 torso;
      vec2 rot(vec2 d,float a){
        return mat2(cos(a),sin(a),-sin(a),cos(a))*d;
      }
      void main(){
        tex=uv;
        vec2 pos=uv*size;
        vec2 local=(pos-eyes)/unit;
        // Keep the face rigid. Spine motion travels from the waist up
        // through the clavicles, with only a small independent head turn.
        float side=abs(local.x);
        float base=1.-smoothstep(.87,1.,uv.y);
        float spine=1.-smoothstep(1.85,5.55,local.y);
        float face=1.-smoothstep(1.12,2.12,local.y);
        float hair=smoothstep(1.1,2.55,side)*(1.-smoothstep(1.3,3.6,local.y));
        float rib=smoothstep(1.20,2.15,local.y)*(1.-smoothstep(3.45,4.9,local.y));
        float shoulder=exp(-pow(abs(local.y-2.10)*1.52,2.))*smoothstep(.55,1.7,side);
        float front=1.-smoothstep(1.25,2.48,side);
        float fabric=smoothstep(1.9,2.85,local.y)*(1.-smoothstep(3.45,4.95,local.y));
        float inhale=body.y-.5;
        vec2 waist=local-vec2(0.,4.85);
        vec2 delta=spine*(rot(waist,radians(-body.x))-waist);
        delta+=spine*vec2(torso.x,-torso.y);
        delta.x+=rib*clamp(local.x,-2.,2.)*inhale*.029;
        delta.y-=shoulder*(torso.y*.26+inhale*.037);
        delta.y-=rib*front*inhale*.037;
        // Delayed motion across the garment, fading into the sleeves.
        delta+=mix(.62,.83,front)*fabric*torso.zw;
        // A separate, faster response under the fabric. No scaling of
        // anatomy and no oscillation in the absence of torso movement.
        float sternum=smoothstep(1.68,2.73,local.y)*(1.-smoothstep(3.11,4.28,local.y));
        delta+=sternum*front*recoil;
        delta+=shoulder*vec2(torso.z*.29,torso.w*.33);
        vec2 neck=local-vec2(0.,1.46);
        delta+=face*(rot(neck,radians(-angles.z))-neck+vec2(angles.x,-angles.y)*.009);
        delta.x+=hair*body.z*.14;
        // The mesh uses the visible canvas as its texture. Pin its cropped
        // edges so gestures cannot expose a rectangular transparent seam.
        vec2 edge=smoothstep(vec2(0.),vec2(.09),min(uv,1.-uv));
        pos+=delta*unit*base*edge;
        gl_Position=vec4((pos/size*2.-1.)*vec2(1.,-1.),0.,1.);
      }`);
    shader(gl.FRAGMENT_SHADER,`#version 300 es
      precision mediump float;
      uniform sampler2D art;
      in vec2 tex;
      out vec4 color;
      void main(){color=texture(art,tex);}`);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const points=[],n=48;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const l=x/n,r=(x+1)/n,t=y/n,b=(y+1)/n;
      points.push(l,t,r,t,l,b,r,t,r,b,l,b);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(points),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
    const loc=id=>gl.getUniformLocation(program,id);
    const size=loc("size"),eyes=loc("eyes"),unit=loc("unit"),angles=loc("angles"),body=loc("body"),torso=loc("torso"),recoil=loc("recoil");
    return (image,rig,v,dirty)=>{
      if(gl.isContextLost())return image;
      if(dirty||view.width!==image.width||view.height!==image.height){
        if(view.width!==image.width)view.width=image.width;
        if(view.height!==image.height)view.height=image.height;
        gl.viewport(0,0,view.width,view.height);
        gl.uniform2f(size,view.width,view.height);
        gl.uniform2f(eyes,rig.x,rig.y);gl.uniform1f(unit,rig.d);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
      }
      gl.uniform3f(angles,v.ParamAngleX||0,v.ParamAngleY||0,v.ParamAngleZ||0);
      gl.uniform3f(body,v.ParamBodyAngleZ||0,v.ParamBreath??.5,v.ParamHairFront||0);
      gl.uniform4f(torso,v.shift,v.lift,v.lagX,v.lagY);
      gl.uniform2f(recoil,v.bustX,v.bustY);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES,0,points.length/2);
      return view;
    };
  }
  root.CQMotion={animation,createMesh,apply};
})(window);
