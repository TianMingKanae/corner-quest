// Original keyframes in seconds. Export restricted cubic curves for Cubism.
const fs=require("node:fs");
const motions={
  // The rib cage starts each movement. Keep the neck close to neutral
  // and let the ends of the hair return to rest last.
  idle:{
    Breath:[[0,.08],[1.52,.98],[1.77,1],[3.72,.11],[4.21,.08],[5.63,.88],[7.61,.08],[8,.08]],
    BodyAngleX:[[0,0],[1.8,-1.6],[3.9,-1.4],[5.93,1.55],[8,0]],
    BodyAngleY:[[0,0],[1.88,.5],[4,0],[5.83,.35],[8,0]],
    BodyAngleZ:[[0,0],[2,.25],[4,.23],[6.1,-.29],[8,0]],
    AngleX:[[0,0],[2.25,-.78],[4.3,-.5],[6.4,.69],[8,0]],
    AngleZ:[[0,0],[2.4,-.24],[3.97,-.24],[6.43,.28],[8,0]],
    HairFront:[[0,0],[1.36,.075],[2.5,-.07],[4.9,-.12],[6.6,.115],[8,0]]
  },
  cheer:{
    BodyAngleX:[[0,0],[.19,-1.5],[.47,4.1],[.94,-.5],[1.27,0]],
    BodyAngleY:[[0,0],[.16,-2.5],[.41,7.9],[.76,-.9],[1.27,0]],
    BodyAngleZ:[[0,0],[.18,.38],[.44,-1.1],[.79,.23],[1.27,0]],
    AngleY:[[0,0],[.21,-1.8],[.48,3.1],[.86,-.5],[1.27,0]],
    AngleZ:[[0,0],[.24,.45],[.54,-1.25],[.93,.38],[1.27,0]],
    HairFront:[[0,0],[.23,.24],[.49,-.5],[.76,.21],[1.03,-.07],[1.27,0]]
  },
  hit:{
    BodyAngleX:[[0,0],[.13,8],[.39,-1.7],[.68,.46],[1,0]],
    BodyAngleY:[[0,0],[.14,4],[.33,-5],[.7,.62],[1,0]],
    BodyAngleZ:[[0,0],[.16,-1.95],[.4,.34],[1,0]],
    AngleX:[[0,0],[.18,1.5],[.45,-.5],[1,0]],
    AngleY:[[0,0],[.17,2],[.39,-3],[1,0]],
    AngleZ:[[0,0],[.2,-1.9],[.46,.7],[1,0]],
    HairFront:[[0,0],[.12,-.85],[.31,.47],[.56,-.24],[.79,.08],[1,0]]
  },
  bow:{
    BodyAngleX:[[0,0],[.63,-4],[1.11,-3.5],[1.8,0]],
    BodyAngleY:[[0,0],[.58,-10],[1.17,-8],[1.8,0]],
    BodyAngleZ:[[0,0],[.59,1.35],[1.8,0]],
    AngleY:[[0,0],[.66,-5.5],[1.21,-4.15],[1.8,0]],
    AngleZ:[[0,0],[.75,1.3],[1.8,0]],
    HairFront:[[0,0],[.54,.33],[.82,-.17],[1.31,-.12],[1.8,0]]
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
