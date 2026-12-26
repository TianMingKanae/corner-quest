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
  ["brinna","jf_alpha","af_kore",.29,1.07,1.036],
  ["sana","jf_tebukuro","af_river",.32,.965,1.03],
  ["elio","jm_kumo","am_michael",.33,1.065,1.06],
  ["lyra","jf_alpha","af_nicole",.47,.90,.95],
  ["zarek","jm_kumo","bm_george",.53,.91,.86]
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
// Use the original actors for both banks. The base IDs and offsets are immutable
// when adding dialogue. Invoke with --encore (optionally --actor=mio) to rebuild.
function extraPhrases(i,extra){
  const keys=["intro",...Object.keys(lines.cues[i])],rows=extra[i];
  if(!rows||Object.keys(rows).length!==keys.length)throw Error("Incomplete dialogue for "+i);
  return keys.flatMap(key=>{
    const variants=rows[key];
    if(!Array.isArray(variants)||variants.length!==2)throw Error("Missing line "+key+i);
    return variants.map((row,j)=>{
      if(!Array.isArray(row)||row.length!==lines.locale.length||!row.every(t=>typeof t==="string"&&t.trim()))
        throw Error("Missing translation "+key+i+":"+(j+1));
      return [key+i+":"+(j+1),i,row[ja]];
    });
  });
}

// Check each decoded time range against its intended input. Silence checks alone
// would miss a valid sounding clip assigned to another line.
function verify(pathname,pcm){
  const decoded=execFileSync(process.env.FFMPEG||"ffmpeg",
    ["-v","error","-i",pathname,"-ac","1","-ar",String(rate),"-f","f32le","pipe:1"],
    {maxBuffer:pcm.reduce((n,p)=>n+p.length,rate*4)});
  const samples=new Float32Array(new Uint8Array(decoded).buffer);
  let position=0;
  for(const part of pcm){
    const clip=new Float32Array(part.buffer,part.byteOffset,part.length/4);
    let power=0,energy=0,product=0;
    for(const x of clip){
      const y=samples[position++];
      power+=x*x;energy+=y*y;product+=x*y;
    }
    if(power>0){
      if(!(energy/clip.length>.0001&&product/Math.sqrt(energy*power)>.95))
        throw Error("Silent, distorted or shifted line in "+pathname+" near "+position/rate);
    }else if(!(energy/clip.length<.000001))throw Error("Audio leaking across cues in "+pathname);
  }
  // 24 kHz MP3s can retain part of the final 576-sample padding frame.
  if(samples.length<position||samples.length-position>=576||
    samples.subarray(position).some(x=>!(Math.abs(x)<.001)))throw Error("Invalid tail in "+pathname);
}

async function build(){
  const args=process.argv.slice(2),encore=args.includes("--encore");
  if(args.some(v=>!/^(?:--encore|--cache-only|--actor=[a-z]+|[012])$/.test(v))||
     args.filter(v=>v.startsWith("--actor=")||/^[012]$/.test(v)).length>1)throw Error("Invalid voice options");
  const selected=args.find(v=>v.startsWith("--actor="))?.slice(8);
  if(selected&&!cast.some(c=>c[0]===selected))throw Error("Unknown actor");
  const partition=args.find(v=>/^[012]$/.test(v));
  const include=(name,i)=>selected?name===selected:partition==null||i%3===Number(partition);
  const extra=encore?{...require("../docs/encore-west.js"),...require("../docs/encore-east.js")}:null;
  const phrases=cast.flatMap(([name],i)=>!include(name,i)?[]:encore?extraPhrases(i,extra):[
    ["intro"+i,i,lines.start[i][ja]],...Object.entries(lines.cues[i]).map(([key,l])=>[key+i,i,l[ja]])]);
  // Avoid ambiguous kanji readings for interjections, counters and names.
  const reading=text=>text.replace("風に","かぜに").replace("痛っ","いたっ")
    .replace("一回","いっかい").replaceAll("私","わたし")
    .replaceAll("灯り","あかり").replace("灯は","ひは").replaceAll("刃","やいば")
    .replace("舷側","げんそく").replace("船腹","せんぷく").replaceAll("舵","かじ")
    .replace("面かじ","おもかじ").replace("一音","いちおん").replace("一曲","いっきょく")
    .replace("一番乗り","いちばんのり").replace("一本","いっぽん").replaceAll("二人","ふたり")
    .replace("一歩","いっぽ").replace("一発","いっぱつ").replace("一秒","いちびょう")
    .replace("一緒","いっしょ").replace("大もうけ","おおもうけ");
  // Encore pronunciation hints for counters and context-sensitive kanji.
  const dialogue=text=>!encore?reading(text):reading(text)
    .replaceAll("一等賞","イットーショー").replaceAll("一通","イッツウ").replaceAll("空になり","からになり")
    .replaceAll("金勘定","かねかんじょう").replaceAll("盾の縁","盾のふち").replaceAll("角度なら弾ける","角度ならはじける")
    .replaceAll("一拍","いっぱく").replaceAll("三拍","サンパク").replaceAll("一隻","いっせき")
    .replaceAll("五分五分","ごぶごぶ").replaceAll("一行","いちぎょう").replaceAll("一滴","イッテキ")
    .replaceAll("金のインク","きんのインク").replaceAll("風見鶏","かざみどり").replaceAll("何を","なにを")
    .replaceAll("が深い","がふかい").replaceAll("ガラス玉","ガラスだま").replaceAll("鍵でも開く","鍵でもあく")
    .replaceAll("郵便袋","ゆうびんぶくろ").replaceAll("花冠","はなかんむり").replaceAll("露が","つゆが")
    .replaceAll("姉さん","ねえさん").replaceAll("二杯","にはい").replaceAll("とっくに開いてる","とっくにあいてる");
  const ipa=JSON.parse(execFileSync(process.env.CQ_PYTHON||"python",["-c",
    "import sys,json;from misaki.ja import JAG2P;g=JAG2P();print(json.dumps([g(t) for t in json.load(sys.stdin)]))"],
    {input:JSON.stringify(phrases.map(p=>dialogue(p[2]))),env:{...process.env,PYTHONUTF8:"1"}})).map(p=>p.replaceAll("β","w"));
  let model;
  let cues={};
  for(const [voice,[name,a,b,mix,tempo,pitch]] of cast.entries()){
    const clips=[];
    let offset=0;
    if(!include(name,voice))continue;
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
    if(args.includes("--cache-only"))continue;
    const bank=encore?"encore":"voice",target="docs/cq-"+bank+"-"+name+".mp3";
    const pathOut=encore?path.join(cache,"encore-"+name+".mp3"):target;
    execFileSync(process.env.FFMPEG||"ffmpeg",["-v","error","-y","-f","f32le","-ar",String(rate),
      "-ac","1","-i","pipe:0","-b:a","64k",pathOut],{input:Buffer.concat(clips)});
    if(encore){
      verify(pathOut,clips);
      fs.copyFileSync(pathOut,target);
    }
  }
  if(args.includes("--cache-only")||partition!=null)return;
  if(encore){
    const target="docs/encore-cues.js";
    if(selected&&fs.existsSync(target))cues={...require("../"+target),...cues};
    fs.writeFileSync(target,"(function(root){\n  const cues="+JSON.stringify(cues)+
      ";\n  if(typeof module!==\"undefined\"&&module.exports)module.exports=cues;\n"+
      "  else root.CQEncoreCues=cues;\n})(globalThis);\n");
  }else{
    if(selected){
      const window={};
      require("node:vm").runInNewContext(fs.readFileSync("docs/voice-cues.js","utf8"),{window});
      cues={...window.CQVoiceCues,...cues};
    }
    fs.writeFileSync("docs/voice-cues.js","window.CQVoiceCues="+JSON.stringify(cues)+";\n");
  }
}
build().catch(e=>{console.error(e);process.exitCode=1});
