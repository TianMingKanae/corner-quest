// Rebuild with the pinned MIT Mochi2D TypeScript checkout. No model samples or SDK Core.
const path=require("node:path"),fs=require("node:fs");
const {buildSync}=require("../out/runtime/node_modules/esbuild");
const src=path.resolve(process.env.MOCHI_SOURCE||"out/crosswind/mochi");
const license=fs.readFileSync(path.join(src,"LICENSE"),"utf8");
const entry='export {ModelInstance} from "./eval/instance.ts";export {loadMoc} from "./moc/model.ts";';
for(const runtime of [false,true]){
  const options=runtime?{platform:"browser",format:"iife",globalName:"CQMocRuntime",outfile:"docs/moc-runtime.js",
    banner:{js:"/* Mochi2D core c9076b1e1454332750061774a80dccf999231264\n"+license.trim()+"\n*/"}}:
    {platform:"node",format:"cjs",outfile:"out/moc-tools.cjs"};
  const contents=entry+(runtime?"":'export {writeMoc,readMoc} from "./moc/io.ts"; export {validateMoc} from "./moc/validate.ts";');
  buildSync({...options,stdin:{contents,resolveDir:path.join(src,"src/core")},target:"es2020",minify:runtime,bundle:true});
}
