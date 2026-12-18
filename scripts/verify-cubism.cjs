// Compare every in-game curve to Live2D's own SDK motion evaluator.
// Only the motion module is exercised here. No Core or .moc3 is required.
const {buildSync}=require("../out/runtime/node_modules/esbuild");
const fs=require("node:fs"),assert=require("node:assert/strict");
const path=require("node:path");
buildSync({
  stdin:{resolveDir:path.resolve("out/CubismWebFramework/src"),contents:`
    export {CubismMotion} from "./motion/cubismmotion";
    export {CubismFramework} from "./live2dcubismframework";
    export {CubismIdManager} from "./id/cubismidmanager";
    export {Value} from "./utils/cubismjson";
  `},
  bundle:true,format:"cjs",platform:"node",outfile:"out/sdk-motion.cjs"
});
const {CubismMotion,CubismFramework,CubismIdManager,Value}=require("../out/sdk-motion.cjs");
const ids=new CubismIdManager();
CubismFramework.getIdManager=()=>ids;
Value.staticInitializeNotForClientCall();
global.window={};
require("../docs/portrait-motion.js");
const entry={getStartTime:()=>0,getEndTime:()=>-1,getFadeInStartTime:()=>0};
for(const name of ["idle","hit","cheer","bow"]){
  const file=fs.readFileSync("docs/"+name+".motion3.json"),data=JSON.parse(file);
  const motion=CubismMotion.create(new Uint8Array(file).buffer,file.length,undefined,undefined,true);
  assert.ok(motion,name);
  motion.setEffectIds([],[]);
  const channels=data.Curves.map(c=>c.Id);
  let error=0;
  for(let i=0;i<120;i++){
    const t=data.Meta.Duration*i/120,actual={},reference={};
    const output={
      getParameterIndex:id=>channels.indexOf(id.getString()),
      getParameterValueByIndex:()=>0,isRepeat:()=>false,
      setParameterValueByIndex:(index,value)=>reference[channels[index]]=value
    };
    motion.doUpdateParameters(output,t,1,entry);
    window.CQMotion.apply(actual,data,t);
    for(const id of channels)error=Math.max(error,Math.abs(reference[id]-actual[id]));
  }
  console.log(name,channels.length,"parameters, maximum error",error);
  assert.ok(error<.0001,name);
}
