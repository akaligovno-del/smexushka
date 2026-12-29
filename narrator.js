// Один экземпляр на общем экране. Ключ дуэли остаётся тем же при show → vote → reveal.
export function makeNarrator(play, stop, reading=()=>{}) {
  let key = "", phase = "", generation = 0, queue = Promise.resolve();
  let active = "", timers = [], seen = new Set(), last = 0;
  function reset() {
    generation++;
    reading(false);
    timers.forEach(clearTimeout);
    timers = [];
    stop();
    queue = Promise.resolve();
    key = phase = active = "";
  }
  function pick(ids) {
    let choices = ids.filter(x => !seen.has(x));
    if (!choices.length) {
      ids.forEach(x => seen.delete(x));
      choices = ids.filter(x => x !== last);
    }
    const id = choices[Math.floor(Math.random()*choices.length)] || ids[0];
    last = id;
    seen.add(id);
    return id;
  }
  function enqueue(kind, folder, id, fallback, expected) {
    const token = generation;
    queue = queue.then(async () => {
      if (token !== generation || (expected && phase !== expected)) return;
      active = kind;
      try {
        await play(folder, id, fallback);
      } finally {
        if (token === generation) active = "";
      }
    }).catch(()=>{});
  }
  function later(ms, ids, fallback) {
    const expected = phase, token = generation;
    timers.push(setTimeout(() => {
      if (token === generation && phase === expected)
        enqueue("aside", "comments", pick(ids), fallback, expected);
    }, ms));
  }
  function update(room, hidden = false) {
    if (hidden || room?.paused) {
      generation++;
      timers.forEach(clearTimeout); timers = [];
      stop(); queue = Promise.resolve(); active = ""; reading(false);
      return;
    }
    if (!room || room.me !== null || room.phase === "lobby") {
      reset();
      if (!room || room.phase === "lobby") {seen.clear();last=0;}
      return;
    }
    const {round,phase:next,n,total,voiceId,extraMode} = room;
    const duel = ["show","vote","reveal"].includes(next);
    const nextKey = [room.code,round,duel?"duel"+n:next].join("/");
    const first = key !== nextKey;
    if (first) { reset(); key = nextKey; }
    if (phase === next) return;
    phase = next;
    timers.forEach(clearTimeout);
    timers = [];
    if (next === "write") {
      if (round === 1) later(280,[6]);
      if (round === 2) later(280,[26],24);
      if (round === 3) later(280,[27],14);
      later(16500,[1,2,3,4,5]);
      return;
    }
    if (next === "board") {
      if (round === 1) later(450,[25],18);
      else later(450,[20]);
      return;
    }
    if (next === "end") {
      const high = Math.max(...room.users.map(p=>p.score));
      const tie = room.users.filter(p=>p.score===high).length > 1;
      later(room.roleAwardAt || 5180, tie?[30]:[29], tie?18:17);
      return;
    }
    if (!duel) return;
    if (first) {
      reading(true);
      if (n === 1 && next !== "reveal") enqueue("intro","comments",pick([7,8,16]));
      if (voiceId > 0) enqueue("question","voice",voiceId);
      else if (round===2 && extraMode && n>0)
        enqueue("question","voice/special",({news:0,nuance:10,chain:20})[extraMode]+n);
      const stamp = generation;
      queue = queue.finally(()=>{ if(stamp === generation) reading(false); });
    }
    if (next === "vote") {
      const pair = room.users.length === 2;
      const lines = pair ? [10,13,23] : n===total ? [12,13,23] : [9,11,15,21,22,10];
      later(10000,lines);
      return;
    }
    if (next === "reveal") {
      if (active === "aside") stop();
      const variants = room.variants || [];
      const votes = variants.reduce((sum,v)=>sum+(v.count||0),0);
      const delay = 1450 + 500*votes;
      const tie = variants.length===2 && variants[0].points===variants[1].points;
      if (!votes && !variants.some(v=>v.points)) later(delay,[13]);
      else if (tie) later(delay,[28],23);
      else if (variants.some(v=>v.gift>0)) later(delay+1850,[18]);
      else if (n===total) later(delay,[17]);
      else if (n===1) later(delay,[19,24]);
      else if (n%3===0) later(delay,[17,24]);
    }
  }
  return {update,reset};
}
