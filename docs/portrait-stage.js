// Source-pixel landmarks. Draw facial layers inside the figure's silhouette.
(function(root){
  "use strict";
  // left eye, right eye, mouth centre, smile width, original mouth height, skin
  const marks=[
    [812,104,866,84,854,135,29,20,"#ffb997"],
    [794,106,850,84,836,130,29,0,"#f8cdc7"],
    [773,107,823,87,814,131,35,13,"#df8d5b"],
    [788,116,840,93,826,138,29,0,"#fad0ae"],
    [793,120,842,98,834,141,28,0,"#e9a679"],
    [779,130,837,107,820,158,26,0,"#f5c0b4"],
    [754,96,812,76,797,126,40,27,"#f7bd90"],
    [785,116,842,93,824,145,29,0,"#f5b39b"],
    [761,96,804,73,792,119,29,8,"#f1ad92"],
    [786,100,836,78,822,126,25,0,"#c37c55"],
    [777,114,828,96,812,141,25,0,"#ffccb4"],
    [791,102,839,81,828,131,24,0,"#f7cbbc"],
    [814,119,871,97,857,141,34,15,"#ffc49c"],
    [771,75,812,63,803,103,32,6,"#d98c62"],
    [774,83,818,71,808,112,30,0,"#efd1b9"],
    [787,76,827,64,816,101,36,7,"#b57250"],
    [710,188,791,150,771,220,42,36,"#f3ab79"],
    [770,139,853,115,824,186,42,8,"#ec9b77"]
  ];
  // Costume marks are relative to the face reference window. Final optional
  // flag preserves the painted eyelids for poses with eyes shut or winking.
  const poses={
    breeze:[
      [100,95,151,73,143,122,29,21],
      [96,105,150,84,137,129,28,0],
      [73,106,123,85,113,130,34,15],
      [87,81,141,58,126,102,28,0],
      [82,107,132,80,121,130,32,12],
      [78,130,135,107,119,157,28,0],
      [55,96,110,76,99,124,41,29],
      [86,115,140,93,124,144,28,0],
      [66,93,105,70,97,115,29,9],
      [91,99,138,78,125,124,25,5],
      [66,114,105,91,99,135,24,0,1],
      [91,104,140,82,131,130,25,0],
      [85,107,142,88,123,133,26,0],
      [71,75,112,64,105,103,31,6],
      [74,82,117,69,108,111,29,0],
      [87,75,126,64,117,100,38,7]
    ],
    prestige:[
      [103,102,155,78,146,129,30,20],
      [96,105,150,84,137,129,28,0],
      [73,106,123,85,113,130,34,15],
      [87,81,141,58,126,102,28,0],
      [88,111,138,83,130,130,30,7],
      [78,130,135,107,119,157,28,0],
      [66,93,121,73,109,121,41,27],
      [80,110,124,89,108,139,26,0],
      [66,93,105,70,97,115,29,9],
      [91,99,138,78,125,124,25,5],
      [75,106,126,84,115,130,27,15],
      [97,100,147,80,135,128,23,0],
      [85,107,142,88,123,133,26,0],
      [71,75,112,64,105,103,31,6],
      [74,82,117,69,108,111,29,0],
      [87,75,126,64,117,100,38,7]
    ],
    maid:[
      [133,119,178,99,170,142,26,21],
      [109,125,155,109,140,145,19,0],
      [118,113,162,90,155,131,33,14],
      [111,127,158,108,148,149,23,0],
      [115,116,163,97,150,137,30,0],
      [115,124,162,105,149,145,22,0],
      [84,117,137,97,122,142,31,22,1],
      [105,126,150,114,131,150,19,0],
      [110,116,153,97,142,137,27,7],
      [115,120,160,105,146,144,23,4],
      [96,114,139,98,128,137,21,0],
      [123,127,170,110,157,152,22,0],
      [127,127,175,108,161,146,20,0],
      [117,90,155,76,152,114,30,5],
      [62,153,112,140,101,182,32,0,1],
      [79,85,118,71,110,109,37,5]
    ],
    bunny:[
      [146,128,191,108,185,150,26,20],
      [113,128,161,111,146,147,22,0,1],
      [119,121,160,100,154,138,34,14],
      [111,127,158,108,148,149,23,0],
      [126,116,173,96,163,136,30,0],
      [110,131,155,111,142,150,22,0],
      [92,120,140,101,128,144,30,24],
      [115,126,156,114,140,150,19,0],
      [110,116,153,97,142,137,27,7],
      [108,122,149,103,139,142,22,5],
      [123,122,164,105,155,144,22,0],
      [125,128,171,112,159,153,21,0],
      [127,127,175,108,161,146,20,0],
      [125,118,159,102,157,140,33,6],
      [103,127,147,108,136,153,33,4],
      [103,120,141,104,136,142,36,6,1]
    ],
    lounge:[
      [135,108,184,86,176,132,27,22],
      [109,124,155,108,140,145,20,0],
      [106,111,149,90,142,131,34,13],
      [126,126,171,108,164,149,23,0],
      [107,102,154,82,141,121,29,0],
      [114,107,163,87,149,126,23,0,1],
      [94,104,141,83,131,126,30,23],
      [106,132,150,118,134,154,20,0],
      [110,116,153,97,142,137,27,7],
      [113,99,153,84,144,120,20,0],
      [101,109,146,90,136,133,24,0],
      [121,113,166,96,156,140,23,0],
      [134,138,185,117,173,161,24,0],
      [112,129,132,113,134,145,24,5],
      [64,113,111,88,107,137,37,4],
      [25,106,63,86,62,125,39,8]
    ],
    lace:[
      [135,108,184,86,176,132,27,22],
      [109,124,155,108,140,145,20,0],
      [111,99,151,79,146,117,33,13],
      [118,117,166,101,154,142,24,0],
      [107,102,154,82,141,121,29,0],
      [113,106,160,85,147,126,23,0],
      [94,104,141,83,131,126,30,23],
      [105,126,149,113,134,150,19,0],
      [110,116,153,97,142,137,27,7],
      [113,99,153,84,144,120,20,0],
      [101,109,146,90,136,133,24,0],
      [121,113,166,96,156,140,23,0],
      [127,114,177,94,162,136,23,0],
      [113,97,150,81,149,121,34,6],
      [65,134,114,107,110,160,35,0],
      [73,86,112,70,107,108,38,7]
    ],
    dance:[
      [117,116,168,93,160,140,30,24],
      [109,124,155,108,140,145,20,0],
      [119,104,158,81,155,120,33,13],
      [116,119,164,98,153,142,26,0],
      [102,98,149,77,137,117,31,4],
      [113,106,160,85,147,126,23,0],
      [95,107,142,86,132,129,31,23],
      [105,126,149,113,134,150,19,0],
      [110,116,153,97,142,137,27,7],
      [112,120,152,102,142,141,23,5],
      [104,106,148,87,139,131,23,0],
      [119,128,165,111,156,153,22,0],
      [127,114,177,94,162,136,23,0],
      [109,89,149,76,142,115,34,5],
      [71,124,108,108,102,144,26,3,1],
      [74,82,113,67,109,104,36,4,1]
    ]
  };
  function landmarks(hero,file){
    const tier=file.split("-").pop().split(".")[0],base=marks[hero];
    if(tier==="voyage")return base;
    const veil=tier==="veil",pose=poses[veil?"dance":tier]?.[hero];
    if(!pose)return null;
    const [x,y,u,v,m,n,w,h,closed]=pose;
    const origin=tier==="prestige"||tier==="breeze"?700:135;
    return [x+origin,y,u+origin,v,m+origin,n,veil?0:w,h,base[8],!veil&&closed];
  }
  function create(canvas){
    const layer=document.createElement("canvas"),ctx=layer.getContext("2d"),output=canvas.getContext("2d");
    const motion=root.CQMotion.animation();
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    let source,hero,rig,clip,awake=false,blink=0,volume=0,timer,frame,mesh,pivot,meter,previous=0;
    function eyelid(x,y,w,angle,skin){
      ctx.save();ctx.translate(x,y);ctx.rotate(angle);
      ctx.scale(w/30,w/30);
      ctx.fillStyle=skin;
      ctx.beginPath();ctx.ellipse(0,0,16,10,0,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle="#321f30";ctx.lineWidth=2.6;ctx.lineCap="round";
      ctx.beginPath();ctx.moveTo(-14,-1);ctx.quadraticCurveTo(0,7,14,-1);ctx.stroke();
      ctx.restore();
    }
    function face(){
      const [x,y,u,v,m,n,w,h,skin]=rig;
      const angle=Math.atan2(v-y,u-x);
      if(blink&&!rig[9]){
        const eye=Math.hypot(u-x,v-y);
        eyelid(x,y,eye*.54,angle,skin);
        eyelid(u,v,eye*.59,angle,skin);
      }
      if(volume<=0||!w)return;
      ctx.save();ctx.translate(m,n);ctx.rotate(angle);
      ctx.scale(w/32,w/32);
      if(h){
        ctx.fillStyle=skin;
        ctx.beginPath();ctx.ellipse(0,0,18,Math.max(6,h*16/w+2),0,0,Math.PI*2);ctx.fill();
      }
      const open=2+volume*12;
      ctx.beginPath();ctx.moveTo(-15,-1);ctx.quadraticCurveTo(0,3-open*.43,15,-1);
      ctx.quadraticCurveTo(0,open*1.55,-15,-1);
      ctx.fillStyle="#762d37";ctx.fill();
      ctx.save();ctx.clip();ctx.fillStyle="#ec8880";
      ctx.beginPath();ctx.ellipse(0,open*.77,10,open*.4,0,0,Math.PI*2);ctx.fill();ctx.restore();
      ctx.restore();
    }
    function paint(){
      if(!awake||!source?.naturalWidth||!ctx||!output)return;
      const w=canvas.clientWidth,h=canvas.clientHeight;
      if(!w||!h)return;
      const px=Math.min(2,devicePixelRatio||1);
      if(canvas.width!==Math.round(w*px))canvas.width=Math.round(w*px);
      if(canvas.height!==Math.round(h*px))canvas.height=Math.round(h*px);
      if(layer.width!==canvas.width)layer.width=canvas.width;
      if(layer.height!==canvas.height)layer.height=canvas.height;
      const H=source.naturalHeight,wide=w>h*1.65;
      const cx=rig?(rig[0]+rig[2])/2:clip.center;
      const cy=rig?(rig[1]+rig[3])/2:H*.23;
      const scale=rig?Math.max(h/H,Math.min(w/(hero>15?558:380),h/(cy*2.6))):h/H;
      const x=w*(wide?.69:.5)-cx*scale;
      const y=Math.min(0,Math.max(h-H*scale,h*.31-cy*scale));
      pivot={x:(x+cx*scale)*px,y:(y+cy*scale)*px,
        d:rig?Math.hypot(rig[2]-rig[0],rig[3]-rig[1])*scale*px:h*.12*px};
      ctx.setTransform(1,0,0,1,0,0);
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.save();
      ctx.setTransform(canvas.width/w*scale,0,0,canvas.height/h*scale,x*canvas.width/w,y*canvas.height/h);
      ctx.clip(clip.path,"evenodd");
      ctx.drawImage(source,0,0);
      if(rig&&!reduced.matches)face();
      ctx.restore();
      present(performance.now(),true);
    }
    function present(now,dirty){
      if(!pivot||!awake||!canvas.width||!canvas.height)return;
      let image=layer;
      if(!reduced.matches&&rig&&canvas.isConnected){
        if(mesh===undefined){
          try{mesh=root.CQMotion.createMesh()}catch{mesh=null}
          canvas.dataset.motion=mesh?"motion3":"face";
        }
        if(mesh)image=mesh(layer,pivot,motion.pose(now,hero,blink,volume),dirty);
      }
      output.clearRect(0,0,canvas.width,canvas.height);
      output.drawImage(image,0,0);
    }
    function tick(now){
      frame=0;
      if(!awake||!canvas.isConnected||document.hidden||reduced.matches)return;
      if(now-previous>=(meter?40:50)){
        if(meter){
          const target=Math.min(1,meter());
          volume=volume*.28+target*.72;
          paint();
        }else if(mesh)present(now,false);
        previous=now;
      }
      if(mesh||meter||mesh===undefined)frame=requestAnimationFrame(tick);
    }
    function run(){
      if(!frame&&awake&&!reduced.matches&&!document.hidden)frame=requestAnimationFrame(tick);
    }
    function schedule(){
      clearTimeout(timer);
      if(!rig||rig[9]||!awake||reduced.matches||document.hidden)return;
      timer=setTimeout(()=>{
        blink=1;paint();
        timer=setTimeout(()=>{blink=0;paint();schedule()},110);
      },3000+Math.random()*3900);
    }
    function rest(){meter=null;volume=0;paint()}
    function talk(level){
      if(!rig?.[6]||!awake||reduced.matches)return;
      meter=level;run();
    }
    function set(index,look){
      const wardrobe=root.CQWardrobe,file=wardrobe.artwork(look);
      awake=true;hero=index;rig=landmarks(hero,file);
      blink=0;volume=0;meter=null;schedule();run();
      if(source?.dataset.file===file){paint();return}
      pivot=null;output.clearRect(0,0,canvas.width,canvas.height);
      const image=source=new Image(),base=wardrobe.leads[hero].file+"-voyage.webp";
      function load(name){
        const shape=root.CQClips[name];
        if(!shape){if(name!==base)load(base);return}
        const [left,right,path]=shape;
        clip={center:(left+right)/2,path:new Path2D(path)};
        if(name===base){rig=marks[hero];schedule()}
        image.dataset.file=name;
        image.onload=()=>{if(source===image)paint()};
        image.onerror=()=>{if(source===image&&name!==base)load(base)};
        image.src=wardrobe.artUrl(name);
      }
      load(file);
    }
    new ResizeObserver(paint).observe(canvas);
    function reset(){blink=0;volume=0;paint();schedule();run()}
    reduced.addEventListener("change",reset);
    document.addEventListener("visibilitychange",reset);
    return {set,talk,rest,react(cue){if(awake&&!reduced.matches)motion.react(cue)},hide(){
      awake=false;rest();clearTimeout(timer);cancelAnimationFrame(frame);frame=0;
    }};
  }
  root.CQPortraitStage=create;
})(window);
