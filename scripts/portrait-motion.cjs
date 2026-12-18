// Original keyframes in seconds. Export restricted cubic curves for Cubism.
const fs=require("node:fs");
const motions={
  idle:{
    Breath:[[0,.08],[1.55,1],[3.85,.08],[5.64,.9],[8,.08]],
    AngleX:[[0,0],[1.9,-4],[4,0],[5.7,3.5],[8,0]],
    AngleZ:[[0,0],[2.5,1.9],[5.8,-1.8],[8,0]],
    BodyAngleZ:[[0,0],[2,-1.1],[6,1],[8,0]],
    HairFront:[[0,0],[1.25,-.18],[3,.24],[5.4,-.3],[6.7,.18],[8,0]]
  },
  cheer:{
    AngleY:[[0,0],[.14,-4],[.38,11],[.7,-2],[1,0]],
    AngleZ:[[0,0],[.23,-6],[.56,2.5],[1,0]],
    BodyAngleZ:[[0,0],[.22,2.7],[.52,-1],[1,0]],
    HairFront:[[0,0],[.18,-.5],[.42,.8],[.7,-.3],[1,0]]
  },
  hit:{
    AngleX:[[0,0],[.10,13],[.22,-4],[.39,3],[.78,0]],
    AngleY:[[0,0],[.12,7],[.32,-8],[.78,0]],
    AngleZ:[[0,0],[.1,-9],[.24,4],[.43,-2],[.78,0]],
    BodyAngleZ:[[0,0],[.12,-4],[.32,1],[.78,0]],
    HairFront:[[0,0],[.12,1],[.32,-.7],[.51,.35],[.78,0]]
  },
  bow:{
    AngleY:[[0,0],[.46,-15],[1.15,-11],[1.8,0]],
    AngleZ:[[0,0],[.6,6],[1.8,0]],
    BodyAngleZ:[[0,0],[.68,-2.5],[1.8,0]],
    HairFront:[[0,0],[.43,-.55],[.76,.28],[1.8,0]]
  }
};
for(const [name,parameters] of Object.entries(motions)){
  let count=0,duration=0;
  const Curves=Object.entries(parameters).map(([param,keys])=>{
    const Segments=[...keys[0]];
    for(let i=1;i<keys.length;i++){
      const [t,y]=keys[i-1],[end,value]=keys[i],d=(end-t)/3;
      Segments.push(1,+(t+d).toFixed(6),y,+(end-d).toFixed(6),value,end,value);
      count++;duration=Math.max(duration,end);
    }
    return {Target:"Parameter",Id:"Param"+param,Segments};
  });
  const Meta={Duration:duration,Fps:30,Loop:name==="idle",AreBeziersRestricted:true,CurveCount:Curves.length,
    TotalSegmentCount:count,TotalPointCount:Curves.length+3*count,UserDataCount:0,TotalUserDataSize:0};
  fs.writeFileSync("docs/"+name+".motion3.json",JSON.stringify({Version:3,Meta,Curves,UserData:[]},null,2)+"\n");
}
