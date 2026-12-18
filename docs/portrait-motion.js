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
    let event,started=0,phrase=-Infinity;
    const dynamics=root.CQPortraitRig.dynamics();
    const cues={hurt:"hit",low:"hit",shield:"hit",loss:"bow",loot:"cheer",weapon:"cheer",
      win:"cheer",heal:"cheer",start:"cheer",turn:"cheer"};
    // Expression envelopes are local to the speaking illustration.
    // [brow raise, brow slope, eyelid narrowing, corner lift, hold]
    const expressions={cheer:[.035,.017,.21,.034,.88],hit:[-.045,-.07,.74,-.02,.39],bow:[-.029,.056,.48,-.032,1.28]};
    function react(cue){
      event=cues[cue];
      started=performance.now();
      if(event)track(event);
    }
    function reset(){
      dynamics.reset();event=undefined;
      phrase=-Infinity;
    }
    function pose(now,hero,blink,mouth,cloth,support,model){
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
      const e=expressions[event],elapsed=(now-started)*.001;
      const intensity=e&&elapsed>0&&elapsed<e[4]?Math.sin(Math.PI*Math.pow(elapsed/e[4],.66))**2:0;
      const [raise,slope,squint,smile]=e||[0,0,0,0];
      values.ParamEyeLOpen*=1-intensity*squint;
      values.ParamEyeROpen=values.ParamEyeLOpen;
      const base={...values,shift,lift,raise:raise*intensity,slope:slope*intensity,smile:smile*intensity};
      return {...base,...dynamics.solve(now,base,model,cloth,support)};
    }
    return {pose,react,reset,speak(){phrase=performance.now()}};
  }

  // Project the articulated mesh into the actual portrait frame. Each
  // piece has its own triangles and pivots, with one shared texture atlas.
  function createMesh(){
    const view=document.createElement("canvas");
    const gl=view.getContext("webgl2",{alpha:true,premultipliedAlpha:true,antialias:false,depth:false});
    if(!gl)return null;
    const program=gl.createProgram();
    function shader(type,code){
      const obj=gl.createShader(type);
      gl.shaderSource(obj,code);gl.compileShader(obj);
      if(!gl.getShaderParameter(obj,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(obj));
      gl.attachShader(program,obj);gl.deleteShader(obj);
    }
    shader(gl.VERTEX_SHADER,`#version 300 es
      layout(location=0) in vec2 uv;
      layout(location=1) in vec3 position;
      uniform vec2 size;
      out vec2 tex;
      void main(){
        tex=uv;
        gl_Position=vec4((position.xy/size*2.-1.)*vec2(1.,-1.),-position.z*.1,1.);
      }`);
    shader(gl.FRAGMENT_SHADER,`#version 300 es
      precision highp float;
      uniform sampler2D art;
      in vec2 tex;
      out vec4 color;
      void main(){color=texture(art,tex);}`);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    function buffer(location,components){
      const attribute=gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER,attribute);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location,components,gl.FLOAT,false,0,0);
      return attribute;
    }
    const uv=buffer(0,2),position=buffer(1,3),size=gl.getUniformLocation(program,"size");
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
    let cached,mesh;
    return (image,rig,v,dirty)=>{
      if(gl.isContextLost())return image;
      const rebuild=!cached||rig.model!==cached.model||rig.x!==cached.x||rig.y!==cached.y||
        rig.d!==cached.d||view.width!==image.width||view.height!==image.height;
      if(rebuild){
        cached=rig;
        if(view.width!==image.width)view.width=image.width;
        if(view.height!==image.height)view.height=image.height;
        mesh=root.CQPortraitRig.bind(rig,view.width,view.height);
        gl.viewport(0,0,view.width,view.height);
        gl.uniform2f(size,view.width,view.height);
        gl.bindBuffer(gl.ARRAY_BUFFER,uv);
        gl.bufferData(gl.ARRAY_BUFFER,mesh.uv,gl.STATIC_DRAW);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,mesh.indices,gl.STATIC_DRAW);
      }
      if(dirty||rebuild)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
      gl.bindBuffer(gl.ARRAY_BUFFER,position);
      gl.bufferData(gl.ARRAY_BUFFER,mesh.skin(v),gl.DYNAMIC_DRAW);
      gl.clear(gl.COLOR_BUFFER_BIT);
      for(const layer of mesh.layers)gl.drawElements(gl.TRIANGLES,layer.count,gl.UNSIGNED_SHORT,layer.start*2);
      return view;
    };
  }
  // WebGL2 may be unavailable on a phone, in private mode or after a GPU
  // reset. Rasterize the very same triangles in a bounded-size buffer.
  function software(){
    const view=document.createElement("canvas"),dst=view.getContext("2d");
    let mesh,frame,art,cached;
    const sampler=document.createElement("canvas"),src=sampler.getContext("2d",{willReadFrequently:true});
    return (image,rig,v,dirty)=>{
      const scale=Math.min(1,384/Math.max(image.width,image.height));
      const w=Math.round(image.width*scale),h=Math.round(image.height*scale);
      if(!cached||cached.model!==rig.model||cached.x!==rig.x||cached.y!==rig.y||
         cached.d!==rig.d||view.width!==w||view.height!==h){
        cached=rig;
        view.width=sampler.width=w;view.height=sampler.height=h;
        mesh=root.CQPortraitRig.bind({model:rig.model,x:rig.x*scale,y:rig.y*scale,d:rig.d*scale},w,h);
        frame=dst.createImageData(w,h);dirty=true;
      }
      if(dirty){
        src.globalCompositeOperation="copy";src.drawImage(image,0,0,w,h);
        art=src.getImageData(0,0,w,h).data;
      }
      const {uv,indices}=mesh,pos=mesh.skin(v),out=frame.data;
      out.fill(0);
      for(let j=0;j<indices.length;j+=3){
        const a=indices[j],b=indices[j+1],c=indices[j+2];
        const x=pos[3*a],y=pos[3*a+1],bx=pos[3*b]-x,by=pos[3*b+1]-y,
          cx=pos[3*c]-x,cy=pos[3*c+1]-y;
        const det=bx*cy-by*cx;
        if(det<=0)continue;
        const left=Math.max(0,Math.ceil(x+Math.min(0,bx,cx)-.5)),
          right=Math.min(w-1,Math.floor(x+Math.max(0,bx,cx)-.5)),
          top=Math.max(0,Math.ceil(y+Math.min(0,by,cy)-.5)),
          bottom=Math.min(h-1,Math.floor(y+Math.max(0,by,cy)-.5));
        for(let py=top;py<=bottom;py++)for(let px=left;px<=right;px++){
          const dx=px+.5-x,dy=py+.5-y;
          const B=(dx*cy-dy*cx)/det,C=(bx*dy-by*dx)/det,A=1-B-C;
          if(Math.min(A,B,C)<-1e-6)continue;
          const u=Math.max(0,Math.min(w-1.001,(A*uv[2*a]+B*uv[2*b]+C*uv[2*c])*w-.5));
          const t=Math.max(0,Math.min(h-1.001,(A*uv[2*a+1]+B*uv[2*b+1]+C*uv[2*c+1])*h-.5));
          const ox=Math.floor(u),oy=Math.floor(t),fx=u-ox,fy=t-oy;
          const p=(py*w+px)*4,k=(oy*w+ox)*4,l=k+w*4;
          for(let n=0;n<4;n++)out[p+n]=(1-fy)*((1-fx)*art[k+n]+fx*art[k+n+4])+
            fy*((1-fx)*art[l+n]+fx*art[l+n+4]);
        }
      }
      dst.putImageData(frame,0,0);
      return view;
    };
  }
  root.CQMotion={animation,createMesh,software,apply};
})(window);
