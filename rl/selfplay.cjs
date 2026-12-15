// A generation has exactly one frozen opponent. Train on randomized, balanced
// blocks so the weakest shapes / seat counts cannot disappear by chance.
const {random}=require("./ppo.cjs");
function schedule(key,n,seed){
  const rng=random(seed^0x23a81bd);
  const draw=N=>Math.floor(rng()*N);
  function stratified(values){
    let bag=[];
    return ()=>{
      if(!bag.length)bag=values.slice();
      return bag.splice(draw(bag.length),1)[0];
    };
  }
  const cube=key.endsWith("Cube");
  const group=key.startsWith("duel")?[[2,0]]:key.startsWith("team")?
    [[4,2],[6,2],[8,2],[6,3],[8,4]]:key.startsWith("large")?
    [[5,0],[6,0],[7,0],[8,0]]:[[3,0],[4,0]];
  const lineup=stratified(group),shape=stratified([4,5,6,7,8]);
  return Array.from({length:n},(_,j)=>{
    const [count,teams]=lineup(),sides=cube?9:shape();
    let width=null,height=null;
    if(rng()<.65){
      if(cube){
        const side=3+draw(6);
        width=3*side;height=2*side;
      }else{
        width=10+draw(17);height=8+draw(15);
      }
    }
    return {seed:seed+j,j,count,teams,sides,width,height};
  });
}
// The paired unit is a whole layout. Swap the challenger through all sides.
// An identical contestant earns one total point per map, for any side count.
function mixedSummary(rows){
  const maps=rows.length,games=rows.reduce((sum,r)=>sum+r.games,0);
  const points=rows.map(r=>r.wins+r.draws/r.games);
  const sum=k=>rows.reduce((a,r)=>a+r[k],0);
  const mean=points.reduce((a,b)=>a+b,0)/maps;
  const se=Math.sqrt(points.reduce((a,p)=>a+(p-mean)**2,0)/(maps*(maps-1)))*maps/games;
  const groups={};
  for(const r of rows){
    const g=groups[r.group]??={maps:0,games:0,wins:0,draws:0};
    g.maps++;g.games+=r.games;g.wins+=r.wins;g.draws+=r.draws;
  }
  return {maps,games,wins:sum("wins"),draws:sum("draws"),score:mean*maps/games,
    baseline:maps/games,se,rank:sum("rank")/maps,groups};
}
function passes(m,z){
  return m.wins>m.maps && m.score>m.baseline+z*m.se;
}
// A large loss in one lineup should not be hidden by an easier group.
function robust(...sets){
  const totals={};
  for(const r of sets)for(const [id,g] of Object.entries(r.groups)){
    const a=totals[id]??={maps:0,points:0};
    a.maps+=g.maps;a.points+=g.wins+g.draws*g.maps/g.games;
  }
  return Object.values(totals).every(g=>g.points>=g.maps-2*Math.sqrt(g.maps));
}
function contestWinner(r){
  return passes(r.test,1.6)&&passes(r.confirm,2.33)&&passes(r.audit,1.96)
    &&robust(r.test,r.confirm,r.audit)&&(!r.guard||r.guard.score>=r.guard.baseline-1.64*r.guard.se);
}
// Smoothed diagonal CEM. Keep a variance floor and periodically expand the
// search after a plateau. Rejected challengers can guide search, never defend.
function update(mean,sigma,set,ranks,scale){
  const elite=ranks.slice(0,3).map(r=>set[r.i]);
  const center=mean.map((v,i)=>(v+2*elite[0][i]+elite[1][i]+elite[2][i])/5);
  const next=sigma.map((v,i)=>{
    const spread=elite.reduce((sum,w)=>sum+(w[i]-center[i])**2,0)/elite.length;
    return Math.max(.09*scale[i],Math.min(2*scale[i],Math.sqrt(.58*v*v+.42*spread)));
  });
  return {mean:center.map(v=>+v.toFixed(6)),sigma:next};
}
module.exports={schedule,mixedSummary,passes,robust,contestWinner,update};
