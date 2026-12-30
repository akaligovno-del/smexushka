// Один канал речи на компьютере ведущего. Каждый переход отменяет старую очередь.
export function makeNarrator(play,stop,reading=()=>{},reveal=()=>{}) {
  const seen=new Set();
  let last=0, generation=0, key="", timers=[], queue=Promise.resolve(), lastTie=false;
  function reset(){
    generation++;
    timers.forEach(clearTimeout);
    timers=[];
    stop();
    queue=Promise.resolve();
    key="";
    reading(false);
  }
  function pick(ids){
    let choices=ids.filter(id=>!seen.has(id));
    if(!choices.length){
      ids.forEach(id=>seen.delete(id));
      choices=ids.filter(id=>id!==last);
    }
    last=choices[Math.floor(Math.random()*choices.length)]??ids[0];
    seen.add(last);
    return last;
  }
  function later(ms,ids){
    const stamp=generation;
    timers.push(setTimeout(()=>{
      queue=queue.then(()=>{
        if(stamp===generation)return play("comments",pick(ids));
      }).catch(()=>{});
    },ms));
  }
  function update(room,hidden=false){
    if(!room || room.me!==null || room.phase==="lobby"){
      reset();seen.clear();last=0;lastTie=false;return;
    }
    if(hidden || room.paused){reset();return;}
    const {round,phase,n,total,voiceId}=room;
    const id=[room.code,room.matchId,room.step,phase].join("/");
    if(id===key)return;
    reset();key=id;
    if(phase==="write"){
      later(180,round===1?[6,39]:round===2?[26,36,37]:[27,38,14]);
      later(5300,[52,57,60]);
      later(18500,[1,2,3,4,5,31,33,34]);
      later(38000,[32,35,58]);
    }else if(phase==="show"){
      const stamp=generation;
      reading(true);
      queue=queue.then(async()=>{
        if(stamp!==generation)return;
        // play завершается по AudioBufferSourceNode.onended, включая реальную длину фразы.
        try { await play("comments",pick([51,53,54,55,56,59])); } catch {}
        if(stamp!==generation)return;
        await reveal(room.code+"/"+room.step);
        if(stamp!==generation)return;
        if(voiceId>0 && voiceId<=194)await play("voice",voiceId);
        else if(round===2 && room.extraMode && n>0)
          await play("voice/special",({news:0,nuance:10,chain:20})[room.extraMode]+n);
      }).catch(()=>{}).finally(()=>{if(stamp===generation)reading(false);});
    }else if(phase==="vote"){
      later(250,n===1?[7,8,40,41,42,43]:[9,11,15,16,21,22,41,42,43]);
      later(12000,n===total?[12,13,23,35]:[10,11,13,23,32,35]);
    }else if(phase==="reveal"){
      const variants=room.variants||[];
      const votes=variants.reduce((sum,v)=>sum+(v.count||0),0);
      const delay=1450+500*votes;
      const tie=variants.length===2 && variants[0].points===variants[1].points && votes>0;
      if(!votes && !variants.some(v=>v.points))later(delay,[13]);
      else if(tie)later(delay,lastTie?[45]:[28,44]);
      else if(variants.some(v=>v.gift>0))later(delay+1750,[18]);
      else if(n===total)later(delay,[17]);
      else if(n===1)later(delay,[19,24]);
      else if(n%3===0)later(delay,[17,24]);
      lastTie=tie;
    }else if(phase==="board"||phase==="end"){
      const high=Math.max(...room.users.map(p=>p.score));
      const tie=room.users.filter(p=>p.score===high).length>1;
      if(phase==="end")later(room.roleAwardAt||5180,tie?[30,46]:[29,48,50]);
      else{
        const climbed=room.users.some(p=>room.users.some(x=>x.before>p.before && x.score<p.score));
        later(450,tie?[46]:[round===1?25:20,49,...(climbed?[47]:[])]);
      }
    }
  }
  return {update,reset};
}
