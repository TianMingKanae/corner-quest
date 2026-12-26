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
  // Cycle rate, breath depth, speaking nod, lateral response and follow-through.
  // The actor keeps the same performance when changing clothes.
  const acting=[
    [ .90,1.04, 2.4,1.00,.13], // Mio
    [ .86, .86, 1.1, .74,.21], // Luna
    [1.12,1.06, 2.7,1.10,.11], // Rhea
    [1.06, .93, 1.7, .88,.14], // Iris
    [ .92,1.10, 1.3, .83,.20], // Faye
    [ .84, .90, 1.5, .78,.22], // Selene
    [1.14,1.07, 2.9,1.18,.10], // Nora
    [ .93, .84, 1.6,1.02,.15], // Rin
    [ .98, .88, 1.9, .90,.18], // Vera
    [1.00,1.02, 2.5,1.03,.16], // Astra
    [ .91, .99, 1.5, .84,.20], // Hana
    [ .88,1.05, 1.8, .73,.23], // Yuki
    [1.09, .96, 2.8,1.06,.12], // Claire
    [ .95,1.11, 1.7, .91,.21], // Kael
    [ .83, .92, 1.4, .68,.25], // Lucien
    [1.05,1.08, 2.1, .92,.14], // Rajin
    [1.17, .87, 2.7,1.12,.09], // Tina
    [ .89,1.07, 1.2, .96,.18], // Marlene
    [ .96, .97, 1.8, .81,.16], // Shion
    [1.10,1.01, 2.4,1.15,.12], // Kohaku
    [1.15, .93, 2.6,1.14,.11], // Pip
    [1.02, .96, 2.0, .87,.16], // Brinna
    [ .97, .86, 1.5, .82,.23], // Sana
    [1.08,1.04, 2.3,1.15,.13], // Elio
    [ .82,1.03, 1.2, .74,.22], // Lyra
    [ .93,1.08, 1.9, .91,.19]  // Zarek
  ];
  function animation(){
    let targetX=0,targetY=0,followX=0,followY=0,previous=0;
    function look(x,y){targetX=Math.min(1,Math.max(-1,x));targetY=Math.min(1,Math.max(-1,y))}
    let cueName,event,started=0,phrase=-Infinity;
    const dynamics=root.CQPortraitRig.dynamics();
    const cues={hurt:"hit",low:"hit",shield:"hit",loss:"bow",loot:"cheer",weapon:"cheer",
      win:"cheer",heal:"cheer",start:"cheer",turn:"cheer"};
    // Expression envelopes are local to the speaking illustration.
    // [brow raise, brow slope, eyelid narrowing, corner lift, hold]
    const expressions={cheer:[.035,.017,.21,.034,.88],hit:[.008,.04,.63,-.044,.8],bow:[-.029,.056,.48,-.032,1.28]};
    function react(cue){
      cueName=cue;event=cues[cue];
      started=performance.now();
      if(event)track(event);
    }
    function reset(){
      dynamics.reset();event=cueName=undefined;
      phrase=-Infinity;targetX=targetY=followX=followY=previous=0;
    }
    function pose(now,hero,blink,mouth,cloth,support,model,condition="idle",impact=0,still=false){
      const values={ParamMouthOpenY:mouth,ParamEyeLOpen:1-blink,ParamEyeROpen:1-blink};
      const [rate,depth,nod,response,settle]=acting[hero]||acting[0];
      if(!still)apply(values,track("idle"),now*.001*rate+hero*.41);
      if(!still&&event)apply(values,track(event),Math.max(0,(now-started)*.001));
      // One small intake per phrase. Audio amplitude drives only the lips.
      const t=Math.max(0,(now-phrase)*.001);
      const intake=t<1.5?Math.sin(Math.PI*.5*Math.min(t/.26,(1.5-t)/1.24))**2:0;
      const breath=((values.ParamBreath??.5)-.5)*depth+.32*intake;
      if(!still&&condition!=="loss"){
        // Keep the eyes on the player. The head leads a small turn, then the shoulders follow.
        const dt=Math.max(0,Math.min(.10,(now-previous)*.001));previous=now;
        const mix=1-Math.exp(-dt/settle);
        followX+=(targetX-followX)*mix;followY+=(targetY-followY)*mix;
        const accent=t*rate<.88?Math.sin(t*rate*7.14)*Math.exp(-t*rate*2.8):0;
        values.ParamAngleX=(values.ParamAngleX||0)+followX*4.1*response;
        values.ParamAngleY=(values.ParamAngleY||0)-followY*2.7*response-nod*accent;
        values.ParamBodyAngleX=(values.ParamBodyAngleX||0)+followX*1.05*response;
      }
      values.ParamBreath=breath+.5;
      const shift=(values.ParamBodyAngleX||0)*.013;
      const lift=(values.ParamBodyAngleY||0)*.019+.108*breath;
      const fallen=condition==="loss",injured=fallen||condition==="low"||condition==="hurt";
      const tender=model.soft&&event==="hit"&&cueName!=="shield";
      const e=tender?[.031,.087,.35,-.063,1.68]:expressions[event],elapsed=(now-started)*.001;
      const intensity=e&&elapsed>0&&elapsed<e[4]?Math.sin(Math.PI*Math.pow(elapsed/e[4],.66))**2:0;
      const [raise,slope,squint,smile]=e||[0,0,0,0];
      values.ParamEyeLOpen*=1-intensity*squint;
      values.ParamEyeROpen=values.ParamEyeLOpen*(1-(tender?.14:0)*intensity);
      // Pip hides a proud smile with a small nod, keeping eye contact.
      const pulse=(begin,end)=>elapsed>begin&&elapsed<end?Math.sin(Math.PI*(elapsed-begin)/(end-begin))**2:0;
      const bashful=!injured&&model.scout&&["start","intro","loot","heal","win","weapon"].includes(cueName);
      const pride=bashful?pulse(0,.77):0,aside=bashful?pulse(.41,1.94):0;
      const blush=bashful?pulse(.45,2.45):0;
      if(bashful){
        values.ParamAngleZ=(values.ParamAngleZ||0)-2.6*pride+3.2*aside;
        values.ParamAngleY=(values.ParamAngleY||0)+2.3*pride-1.7*aside;
        values.ParamEyeLOpen*=1-.3*pulse(.60,.92);
        values.ParamEyeROpen*=1-.25*pulse(.62,.94);
      }
      // Keep Brinna upright, including during the cheer and hit gestures.
      if(hero===21){
        values.ParamAngleZ=(values.ParamAngleZ||0)*.15;
        values.ParamBodyAngleZ=(values.ParamBodyAngleZ||0)*.35;
      }
      const base={...values,shift,lift,pride,aside,blush,sorrow:tender?intensity:0,tearTravel:tender?Math.min(1,elapsed*.85):0,downcast:(tender?.029:0)*intensity,
        tremble:tender?.008*Math.sin(elapsed*35)*intensity:0,raise:raise*intensity,slope:slope*intensity,smile:smile*intensity+.027*pride-.037*aside};
      // Health is independent of voice cues. Keep an injured expression
      // through turn changes, lip sync, muting, and long pauses after defeat.
      if(injured){
        const strain=fallen?1:Math.max(condition==="low"?.72:.32,impact);
        const open=fallen?0:1-strain*(model.soft?.44:.59);
        base.fallen=fallen;
        base.ParamEyeLOpen=Math.min(values.ParamEyeLOpen,open);
        base.ParamEyeROpen=Math.min(values.ParamEyeROpen,open*(1-.11*strain));
        // The still frame is cropped around the eyes. A full bow here would
        // rotate the top edge of the crop into the visible portrait.
        if(!still){
          base.ParamAngleY=(values.ParamAngleY||0)-(fallen?10:3*strain);
          base.ParamAngleZ=(values.ParamAngleZ||0)+(fallen?4:1.3*strain);
          base.lift-=fallen?.25:.06*strain;
        }
        base.downcast=.024*strain;
        base.raise=.039*strain;
        base.slope=.08*strain;
        base.smile=0;
        base.sorrow=0; // the dedicated lip track supplies the frown
        base.tremble=.007*impact*Math.sin(35*elapsed);
      }
      if(condition==="loot"){
        base.ParamEyeLOpen=(1-blink)*1.17;
        base.ParamEyeROpen=(1-blink)*1.17;
        base.raise=.075;base.slope=.035;base.blush=.6;
        base.smile=0;base.sorrow=0;
      }else if(condition==="win"){
        base.joy=true;
        base.ParamEyeLOpen=base.ParamEyeROpen=0;
        base.raise=.049;base.slope=.024;base.blush=.88;
        base.smile=.012;base.sorrow=0;
      }
      // The mesh contracts the open eyes first. Paint the actual shut lids
      // at the crest of a blink so the resting portrait never leaks through.
      const close=Math.max(0,Math.min(1,(blink-.45)/.44));
      base.lidCover=fallen||base.joy?1:close*close*(3-2*close);
      if(still)dynamics.reset();
      return {...base,...dynamics.solve(now,base,model,cloth,support)};
    }
    return {pose,react,reset,look,speak(){phrase=performance.now()}};
  }

  // Export just the centre row of the two *closed* lids in screen space.
  // A fine antialiased lash follows the projected vertices, never the iris.
  function lids(layers,width,height){
    return layers.filter(l=>l.kind==="eye").map(({cols,rows,xyz})=>{
      const row=Math.floor(rows/2)*(cols+1);
      return Array.from({length:10},(_,n)=>{
        const j=(row+Math.floor(cols/2)+n-4)*3;
        return [xyz[j]/width,xyz[j+1]/height];
      });
    });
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
      layout(location=2) in float alpha;
      out float coverage;
      uniform vec2 size;
      out vec2 tex;
      void main(){
        tex=uv;coverage=alpha;
        gl_Position=vec4((position.xy/size*2.-1.)*vec2(1.,-1.),-position.z*.1,1.);
      }`);
    shader(gl.FRAGMENT_SHADER,`#version 300 es
      precision highp float;
      uniform sampler2D art;
      in vec2 tex;
      in float coverage;
      out vec4 color;
      void main(){if(any(lessThan(tex,vec2(0.)))||any(greaterThan(tex,vec2(1.))))discard;
        color=texture(art,tex)*coverage;}`);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    function upload(slot,count,array){
      const buf=gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER,buf);
      gl.bufferData(gl.ARRAY_BUFFER,array,slot===1?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);
      gl.enableVertexAttribArray(slot);
      gl.vertexAttribPointer(slot,count,gl.FLOAT,false,0,0);
      return buf;
    }
    function attach(layer){
      const vao=gl.createVertexArray();
      gl.bindVertexArray(vao);
      const xy=upload(0,2,layer.uv),pos=upload(1,3,layer.xyz),mask=upload(2,1,layer.alpha),index=gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,index);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,layer.indices,gl.STATIC_DRAW);
      return {draw(){
        gl.bindVertexArray(vao);
        gl.bindBuffer(gl.ARRAY_BUFFER,pos);
        gl.bufferSubData(gl.ARRAY_BUFFER,0,layer.xyz);
        gl.drawElements(gl.TRIANGLES,layer.indices.length,gl.UNSIGNED_SHORT,0);
      },release(){
        gl.deleteVertexArray(vao);
        for(const buf of [xy,pos,mask,index])gl.deleteBuffer(buf);
      }};
    }
    const size=gl.getUniformLocation(program,"size");
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
    let cached,mesh,batch=[];
    return (image,rig,v,dirty)=>{
      if(gl.isContextLost())return image;
      const rebuild=!cached||rig.model!==cached.model||rig.x!==cached.x||rig.y!==cached.y||
        rig.d!==cached.d||view.width!==image.width||view.height!==image.height;
      if(rebuild){
        for(const gpu of batch)gpu.release();
        cached=rig;
        if(view.width!==image.width)view.width=image.width;
        if(view.height!==image.height)view.height=image.height;
        mesh=root.CQPortraitRig.bind(rig,view.width,view.height);
        gl.viewport(0,0,view.width,view.height);
        gl.uniform2f(size,view.width,view.height);
        batch=mesh.layers.map(attach);
      }
      if(dirty||rebuild)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const layers=mesh.skin(v);
      if(v.lidCover)v.lids=lids(layers,view.width,view.height);
      for(let i=0;i<batch.length;i++)if(!v.solo||v.solo.has(layers[i].name))batch[i].draw();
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
      const out=frame.data;
      out.fill(0);
      const layers=mesh.skin(v);
      if(v.lidCover)v.lids=lids(layers,w,h);
      for(const {uv,indices,xyz:pos,alpha,name} of layers){
        if(v.solo&&!v.solo.has(name))continue;
        for(let j=0;j<indices.length;j+=3){
        const a=indices[j],b=indices[j+1],c=indices[j+2];
        if(!alpha[a]&&!alpha[b]&&!alpha[c])continue;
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
          const fx0=A*uv[2*a]+B*uv[2*b]+C*uv[2*c],fy0=A*uv[2*a+1]+B*uv[2*b+1]+C*uv[2*c+1];
          if(fx0<0||fy0<0||fx0>1||fy0>1)continue;
          const u=Math.max(0,Math.min(w-1.001,fx0*w-.5)),t=Math.max(0,Math.min(h-1.001,fy0*h-.5));
          const ox=Math.floor(u),oy=Math.floor(t),fx=u-ox,fy=t-oy;
          const p=(py*w+px)*4,k=(oy*w+ox)*4,l=k+w*4;
          const read=n=>(1-fy)*((1-fx)*art[k+n]+fx*art[k+n+4])+fy*((1-fx)*art[l+n]+fx*art[l+n+4]);
          const weight=read(3)*(alpha[a]*A+alpha[b]*B+alpha[c]*C);
          if(weight<=0)continue;
          const keep=(1-weight/255)*out[p+3],opacity=keep+weight;
          for(let n=0;n<3;n++)out[p+n]=(read(n)*weight+out[p+n]*keep)/opacity;
          out[p+3]=opacity;
        }
        }
      }
      dst.putImageData(frame,0,0);
      return view;
    };
  }
  root.CQMotion={animation,createMesh,software,apply};
})(window);
