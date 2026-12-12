// Compare public player state only. The same detector works for a local turn,
// a room snapshot and spectator updates, without replaying old log messages.
(function (root) {
  "use strict";
  function createReactions(){
    let match,previous=[],effects=[];
    function observe(state,now){
      const key=state.matchId??state;
      if(match!==key){match=key;previous=[];effects=[];}
      const winner=state.over?state.players[state.winner]:null;
      previous=state.players.map(p=>{
        const old=previous[p.id];
        const frame={hp:p.hp,armor:p.armor,maxHp:p.maxHp,weapons:p.weapons.length,items:{...p.items}};
        let mood="idle",until=Infinity;
        if(state.over && winner){
          mood=p.id===winner.id || (winner.team!=null && winner.team===p.team)?"win":"loss";
        }else if(!p.alive){
          mood="loss";
        }else if(!state.over && old){
          if(p.hp<old.hp || p.armor<old.armor){
            mood="hurt";until=now+2300;
          }else if(p.weapons.length>old.weapons || p.maxHp>old.maxHp || p.armor>old.armor ||
                   Object.keys(p.items).some(k=>p.items[k]>(old.items[k]??0))){
            mood="loot";until=now+2600;
          }else if(effects[p.id]?.until>now){
            return frame;
          }
        }
        effects[p.id]={mood,until};
        return frame;
      });
    }
    function current(id,now){
      const effect=effects[id];
      return effect && effect.until>now?effect.mood:"idle";
    }
    function next(now){
      return Math.min(...effects.map(e=>e.until>now?e.until:Infinity));
    }
    return {observe,current,next};
  }
  if(typeof module!=="undefined" && module.exports)module.exports=createReactions;
  else root.createReactions=createReactions;
})(globalThis);
