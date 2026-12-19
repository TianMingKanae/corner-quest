// Offline Japanese voice bank. Run from the project root, see audio/README.md.
const fs=require("node:fs"),path=require("node:path"),{execFileSync}=require("node:child_process");
const dir=path.resolve("out/runtime"),ort=require(path.join(dir,"node_modules/onnxruntime-node"));
const {vocab}=require(path.join(dir,"config.json"));
const lines=require("../docs/companion-lines.js"),ja=lines.locale.indexOf("ja");
// Unique speaker embeddings with independent Japanese articulation weights,
// pace and register. Each file starts at zero for on-demand decoding.
const cast=[
  ["mio","jf_alpha","af_heart",.37,1.04,1.02],
  ["luna","jf_tebukuro","af_nicole",.43,.94,1.04],
  ["rhea","jf_nezumi","af_bella",.34,1.09,1.05],
  ["iris","jf_gongitsune","af_kore",.46,1.01,.93],
  ["faye","jf_alpha","bf_isabella",.33,.96,1.065],
  ["selene","jf_tebukuro","af_aoede",.46,.93,.94],
  ["nora","jf_gongitsune","af_jessica",.38,1.1,1.045],
  ["rin","jf_alpha","bf_lily",.39,1.06,.95],
  ["vera","jf_tebukuro","bf_emma",.39,.97,.995],
  ["astra","jf_gongitsune","af_alloy",.47,.95,.9],
  ["hana","jf_nezumi","af_sky",.44,1.025,1.075],
  ["yuki","jf_tebukuro","af_sarah",.46,1.005,1.06],
  ["claire","jf_nezumi","af_nova",.31,1.12,.985],
  ["kael","jm_kumo","bm_george",.46,.97,.90],
  ["lucien","jm_kumo","am_michael",.44,.93,1.03],
  ["rajin","jm_kumo","am_fenrir",.48,1.10,.98],
  ["tina","jf_nezumi","bf_alice",.40,1.14,1.035],
  ["marlene","jf_alpha","af_river",.48,.92,.975],
  ["shion","jf_tebukuro","bf_lily",.35,.962,.96],
  ["kohaku","jf_gongitsune","af_bella",.38,1.105,1.025],
  ["pip","jf_nezumi","af_heart",.27,1.08,1.061],
  ["brinna","jf_alpha","af_kore",.29,1.07,1.036]
];
const rate=24000,cache=path.join(dir,"voice-cache");
fs.mkdirSync(cache,{recursive:true});
const samples=new Map();
function speaker(id,length){
  if(!samples.has(id)){
    const b=fs.readFileSync(path.join(dir,id+".bin"));
    samples.set(id,new Float32Array(b.buffer,b.byteOffset,b.length/4));
  }
  return samples.get(id).subarray(length*256,(length+1)*256);
}
async function build(){
  const selected=process.argv[2]?.startsWith("--actor=")?process.argv[2].slice(8):null;
  if(selected&&!cast.some(c=>c[0]===selected))throw Error("Unknown actor");
  const phrases=cast.flatMap(([name],i)=>selected&&selected!==name?[]:[["intro"+i,i,lines.start[i][ja]],
    ...Object.entries(lines.cues[i]).map(([key,l])=>[key+i,i,l[ja]])]);
  // Avoid ambiguous kanji readings for interjections, counters and names.
  const reading=text=>text.replace("風に","かぜに").replace("痛っ","いたっ")
    .replace("一回","いっかい").replaceAll("私","わたし")
    .replaceAll("灯り","あかり").replace("灯は","ひは").replaceAll("刃","やいば")
    .replace("舷側","げんそく").replace("船腹","せんぷく").replaceAll("舵","かじ")
    .replace("面かじ","おもかじ").replace("一音","いちおん").replace("一曲","いっきょく")
    .replace("一番乗り","いちばんのり").replace("一本","いっぽん").replaceAll("二人","ふたり")
    .replace("一歩","いっぽ").replace("一発","いっぱつ").replace("一秒","いちびょう")
    .replace("一緒","いっしょ").replace("大もうけ","おおもうけ");
  const ipa=JSON.parse(execFileSync(process.env.CQ_PYTHON||"python",["-c",
    "import sys,json;from misaki.ja import JAG2P;g=JAG2P();print(json.dumps([g(t) for t in json.load(sys.stdin)]))"],
    {input:JSON.stringify(phrases.map(p=>reading(p[2]))),env:{...process.env,PYTHONUTF8:"1"}})).map(p=>p.replaceAll("β","w"));
  let model;
  let cues={};
  for(const [voice,[name,a,b,mix,tempo,pitch]] of cast.entries()){
    const clips=[];
    let offset=0;
    if(selected?name!==selected:process.argv[2]&&voice%3!==Number(process.argv[2]))continue;
    for(const [i,[key,owner,text]] of phrases.entries()){
      if(owner!==voice)continue;
      const signature=require("node:crypto").createHash("sha256").update(JSON.stringify([cast[voice],ipa[i]])).digest("hex");
      const file=path.join(cache,signature+".pcm");
      let buffer;
      if(fs.existsSync(file))buffer=new Float32Array(new Uint8Array(fs.readFileSync(file)).buffer);
      else{
        model??=await ort.InferenceSession.create(path.join(dir,"model_quantized.onnx"),{intraOpNumThreads:2,interOpNumThreads:1});
        const ids=Array.from(ipa[i],ch=>vocab[ch]).filter(v=>v!=null);
        if(!ids.length||ids.length>510)throw Error(text);
        const other=speaker(b,ids.length);
        const data=speaker(a,ids.length).map((v,j)=>v*(1-mix)+other[j]*mix);
        const {waveform}=await model.run({
          input_ids:new ort.Tensor("int64",BigInt64Array.from([0,...ids,0],BigInt),[1,ids.length+2]),
          style:new ort.Tensor("float32",data,[1,256]),
          speed:new ort.Tensor("float32",Float32Array.of(tempo/pitch),[1])
        });
        const pcm=waveform.data;
        let begin=0,end=pcm.length,peak=0;
        while(begin<end&&Math.abs(pcm[begin])<.012)begin++;
        while(end>begin&&Math.abs(pcm[end-1])<.008)end--;
        begin=Math.max(0,begin-1440);end=Math.min(pcm.length,end+2880);
        for(const v of pcm)peak=Math.max(peak,Math.abs(v));
        if(!(peak>.025)||end-begin<rate*.3)throw Error("Empty clip "+key);
        buffer=new Float32Array(Math.floor((end-begin)/pitch));
        for(let k=0;k<buffer.length;k++){
          const pos=begin+k*pitch,n=Math.floor(pos);
          buffer[k]=pcm[n]+(pos-n)*((pcm[n+1]??pcm[n])-pcm[n]);
        }
        const gain=Math.min(3,.86/peak);
        for(let k=0;k<buffer.length;k++)buffer[k]*=gain;
        fs.writeFileSync(file,Buffer.from(buffer.buffer));
      }
      cues[key]=[+(offset/rate).toFixed(5),+(buffer.length/rate).toFixed(5)];
      clips.push(Buffer.from(buffer.buffer),Buffer.alloc(4*4320));
      offset+=buffer.length+4320;
      console.log(key,text,ipa[i],cues[key][1]);
    }
    execFileSync(process.env.FFMPEG||"ffmpeg",["-v","error","-y","-f","f32le","-ar",String(rate),"-ac","1","-i","pipe:0","-b:a","64k","docs/cq-voice-"+name+".mp3"],{input:Buffer.concat(clips)});
  }
  if(selected){
    const window={};
    require("node:vm").runInNewContext(fs.readFileSync("docs/voice-cues.js","utf8"),{window});
    cues={...window.CQVoiceCues,...cues};
  }
  if(!process.argv[2]||selected)fs.writeFileSync("docs/voice-cues.js","window.CQVoiceCues="+JSON.stringify(cues)+";\n");
}
build().catch(e=>{console.error(e);process.exitCode=1});
