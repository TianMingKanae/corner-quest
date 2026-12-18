// Play the restricted Bezier subset emitted by scripts/portrait-motion.cjs.
// Parameters are shared by the illustrated cast and optional Cubism models.
(function(root){
  "use strict";
  const tracks=new Map();
  function track(id){
    if(!tracks.has(id)){
      const entry={};
      tracks.set(id,entry);
      fetch(id+".motion3.json").then(r=>r.json()).then(data=>{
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
    let event,started=0;
    function react(cue){
      event=({hurt:"hit",low:"hit",shield:"hit",loss:"bow",loot:"cheer",weapon:"cheer",
        win:"cheer",heal:"cheer",start:"cheer",turn:"cheer"})[cue];
      started=performance.now();
      if(event)track(event);
    }
    function pose(now,hero,blink,mouth){
      const values={ParamMouthOpenY:mouth,ParamEyeLOpen:1-blink,ParamEyeROpen:1-blink};
      apply(values,track("idle"),now*.001*(.9+hero%6*.036)+hero*.41);
      if(event)apply(values,track(event),(now-started)*.001);
      return values;
    }
    return {pose,react};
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
      uniform vec2 size, eyes;
      uniform float unit;
      uniform vec3 angles;
      uniform vec3 body;
      vec2 rot(vec2 d,float a){
        return mat2(cos(a),sin(a),-sin(a),cos(a))*d;
      }
      void main(){
        tex=uv;
        vec2 pos=uv*size;
        vec2 local=(pos-eyes)/unit;
        vec2 neck=eyes+vec2(0.,1.43)*unit;
        float head=1.-smoothstep(1.1,2.1,local.y);
        float chest=1.-smoothstep(.6,1.,uv.y);
        float hair=smoothstep(1.1,2.8,abs(local.x))*(1.-smoothstep(1.,3.4,local.y));
        pos+=head*(rot(pos-neck,radians(-angles.z))-(pos-neck));
        pos+=head*vec2(angles.x,-angles.y)*unit*.014;
        pos.x+=hair*body.z*unit*.16;
        vec2 anchor=vec2(eyes.x,size.y);
        pos+=chest*(rot(pos-anchor,radians(-body.x))-(pos-anchor));
        pos.y+=chest*(.5-body.y)*unit*.115;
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
    const points=[],n=32;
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
    const size=loc("size"),eyes=loc("eyes"),unit=loc("unit"),angles=loc("angles"),body=loc("body");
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
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES,0,points.length/2);
      return view;
    };
  }
  root.CQMotion={animation,createMesh,apply};
})(window);
