const fs=require("node:fs"),path=require("node:path"),test=require("node:test");
const assert=require("node:assert/strict");
const W=require("../docs/wardrobe.js");
const read=name=>fs.readFileSync(path.join(__dirname,"..","docs",name));
const runtime=new Function(read("moc-runtime.js")+";return CQMocRuntime;")();
const scope={CQMocRuntime:runtime};
new Function("window",read("live-actor.js").toString())(scope);

test("every equipped look owns an evaluable MOC3 with matching dimensions, groups and motion tracks",()=>{
  const names=new Set();
  for(const i of W.goals.keys()){
    const file=W.artwork(i),base=file.slice(0,-5);
    const {Version,FileReferences:ref,Groups}=JSON.parse(read(base+".model3.json"));
    assert.equal(Version,3);
    assert.deepEqual(ref.Textures,[file]);
    assert.equal(ref.Moc,base+".moc3");
    const bytes=read(ref.Moc);
    assert.equal(bytes.toString("ascii",0,4),"MOC3",file);
    const data=runtime.loadMoc(new Uint8Array(bytes)),model=new runtime.ModelInstance(data);
    assert.equal(data.parameters.ids.length,12);
    assert.equal(data.meshes.ids.length,7);
    assert.equal(data.deformers.ids.length,5);
    const img=read(file);
    assert.equal(data.canvas.width,img.readUIntLE(24,3)+1);
    assert.equal(data.canvas.height,img.readUIntLE(27,3)+1);
    for(const name of ["Idle","Hit","Cheer","Bow"])assert.ok(JSON.parse(read(ref.Motions[name][0].File)).Curves.length);
    for(const group of ["LipSync","EyeBlink"])assert.ok(Groups.find(g=>g.Name===group).Ids.every(id=>data.parameters.ids.includes(id)));
    const before=model.drawableVertices.map(a=>a.slice());
    for(let k=0;k<data.parameters.ids.length;k++){
      model.parameterValues.set(data.parameters.defaults);
      model.parameterValues[k]=data.parameters.max[k];
      model.evaluate();
      const moved=model.drawableVertices.some((p,m)=>p.some((v,j)=>Math.abs(v-before[m][j])>1e-6));
      assert.ok(moved,file+" "+data.parameters.ids[k]);
      assert.ok(model.drawableVertices.every(v=>v.every(Number.isFinite)),file);
    }
    names.add(ref.Moc);
  }
  assert.equal(names.size,394);
});

test("MOC3 deltas move the rendered surface, and separate canvases never share pose state",()=>{
  const data=runtime.loadMoc(new Uint8Array(read("sana-voyage.moc3")));
  const profile={source:[568.5,322,116]},points=[{x:0,y:0},{x:.4,y:-.2}];
  const make=()=>{
    const xyz=new Float32Array(6),actor=scope.CQLiveActor.actor(data);
    return {xyz,tick:actor.bind([{points,xyz}],profile,100)};
  };
  const a=make(),b=make();
  a.tick({ParamAngleX:17});
  b.tick({});
  assert.ok(a.xyz[0]>1);
  assert.ok(b.xyz.every(v=>v===0));
  a.xyz.fill(0);a.tick({});
  assert.deepEqual(a.xyz,b.xyz);
});
