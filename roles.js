// Карточки правил используются и в лобби, и на телефоне, и в итогах.
const scaled=" (×2 во втором раунде, ×3 в третьем)";
export const CARDS = [
  ["lucky","🍀","Удачник","За каждую победу в дуэли получаешь случайную поправку от −15% до +40% к выигрышу без подарка Шако."],
  ["scaler","📈","Скейлер","В конце каждого раунда получаешь 10% от своего общего счёта."],
  ["carry","💪","Тащер","Получаешь дополнительно 30% от заработанного за раунд, если твой общий счёт больше чем вдвое выше счёта второго места."],
  ["first","⚡","Лидер","+200, если первым отправишь оба ответа раунда."+scaled],
  ["share","⚖️","Коммунист","В финале делишь 20% своего счёта между остальными. Если ты на последнем месте, получаешь по 10% от каждого."],
  ["support","📣","Ставочник","Твой голос даёт автору +100. Если его ответ победит, ты получишь +300."+scaled],
  ["comeback","🪃","Камбэкер","+500, если начнёшь раунд на последнем месте и обгонишь хотя бы одного соперника."+scaled],
  ["oracle","🔮","Оракул","+150 за каждый голос, который ты отдашь за победивший ответ."+scaled],
  ["finisher","🏁","Финишер","Если твой ответ отправлен первым среди всех игроков раунда и победит в дуэли, получишь ещё 20% от выигрыша за неё."],
  ["peace","🕊️","Миротворец","+500 за ничью в твоей дуэли, если оба ответа получили голоса."+scaled],
  ["patron","🎁","Меценат","Кто голосует за твой ответ, получает +50. Кто голосует за соперника, теряет 50."+scaled],
  ["duelist","⚔️","Дуэлянт","Бонус за победы растёт всю игру. Первая даёт +150, вторая +350, третья +550 и далее на 200 больше. Без множителей раунда."],
  ["sniper","🎯","Снайпер","+250 за победу с перевесом ровно в один голос."+scaled],
  ["keeper","🛡️","Хранитель","+350, если начнёшь раунд на первом месте и удержишь его до подсчёта очков."+scaled],
  ["leap","🚀","Рывок","+300 за каждое место, на которое поднимешься за раунд. Повторный подъём тоже считается."+scaled],
  ["surprise","🎇","Неожиданный камбэк","В третьем раунде гарантированно получаешь +3000 (бонус +1000 ×3)."],
  ["briber","💰","Подкупник","Каждый твой отправленный ответ получает один дополнительный голос Шако. Он влияет на победу, очки и подарок."],
  ["infected","🦠","Заражённый","В начале игры выбери другого игрока. Каждый, кто проголосует за его ответ, потеряет 75 очков."+scaled],
  ["kind","💝","Добрячок","После каждой своей дуэли переводишь 75 очков от соперника игроку с наименьшим счётом."+scaled],
  ["chaos","🌪️","Суетолог","После всех начислений финала твой счёт вырастет на 20%. Счёт каждого другого игрока случайно изменится от −20% до +20%."]
].map(([id, emoji, name, rule]) => ({id, emoji, name, rule}));
export const CARDS_BY_ID = Object.fromEntries(CARDS.map(c => [c.id, c]));
export const ALL_IDS = CARDS.map(c => c.id);
export const CATEGORIES = [
  ["wins","Победы","За победы и ничьи"],
  ["votes","Голоса","За голоса"],
  ["gifts","Шако","Подарки Шако"],
  ["roles","Роли","Бонусы ролей"],
  ["transfer","Обмен","Перераспределение"],
  ["chaos","Суетолог","Суетолог · финальный пересчёт"]
];
const blank = () => ({wins:0, votes:0, gifts:0, roles:0, transfer:0, chaos:0});
const byId = (room, fn) => Object.fromEntries(room.users.map(p => [p.id,fn(p)]));
export const rankBy = (players, score) => 1 + players.filter(n => n.score > score).length;

export function enabledRoles(value) {
  return value === undefined ? [...ALL_IDS] :
    Array.isArray(value) ? ALL_IDS.filter(id=>value.includes(id)) : [];
}
export function readOptions() {
  try {
    const saved = localStorage.getItem("smeshakushki-v1:rolePool");
    if (saved != null) {
      const o = JSON.parse(saved);
      return {enabled:o?.enabled !== false, pool:enabledRoles(o?.pool?.length===16 && !o?.version ? undefined : o?.pool)};
    }
  } catch {}
  return {enabled:true, pool:[...ALL_IDS]};
}
export function saveOptions(ids) {
  try { localStorage.setItem("smeshakushki-v1:rolePool", JSON.stringify({...ids,version:2})); } catch {}
}

export function deal(room, enabled, shuffle) {
  const pool = shuffle(enabledRoles(enabled));
  if (pool.length < room.users.length) return false;
  room.roles = {
    hand:byId(room, () => pool.pop()),
    totals:byId(room, blank),
    events:byId(room, () => []),
    duelWins:0, settled:0
  };
  return true;
}

export function beginRound(room) {
  const r = room.roles;
  if (!r) {
    if(room.round===1 || !room.basicTotals) room.basicTotals=byId(room,blank);
    room.basicDelta=byId(room,blank);
    return;
  }
  for(const p of room.users)r.totals[p.id].chaos ??= 0;
  r.firstAnswer=null;
  r.firstReady = null;
  r.delta = byId(room, blank);
}
export function markReady(room, id) {
  if (room.roles && room.roles.firstReady == null) room.roles.firstReady = id;
}
function credit(room, id, key, amount) {
  if (!amount) return;
  const r = room.roles;
  r.delta[id][key] += amount;
  r.totals[id][key] += amount;
  room.users.find(p => p.id === id).score += amount;
}
function effect(room, id, from, amount, reason, duel=null, kind="roles") {
  if (!amount) return;
  credit(room,id,kind,amount);
  const r = room.roles;
  r.events[id].push({round:room.round, duel:duel ? room.pos+1 : null,
    role:r.hand[from], from, amount, reason});
  if (duel) duel.bonuses[id] = (duel.bonuses[id] || 0) + amount;
}

// result.points по-прежнему включает только базу и подарок. Это важно
// для анимации, озвучки и выбора лучшей шутки по реальным голосам.
export function scoreDuel(room, duel) {
  const r = room.roles;
  if (!r) {
    duel.result.forEach((v,i)=>{
      const id=duel.ids[i],votes=v.count*100*room.round*(duel.modifier==="double"?2:1);
      room.users.find(p=>p.id===id).score+=v.points;
      if(room.basicDelta) for(const ledger of [room.basicTotals,room.basicDelta]){
        ledger[id].votes+=votes;ledger[id].wins+=v.points-v.gift-votes;ledger[id].gifts+=v.gift;
      }
    });
    return;
  }
  if (duel.bonuses) return;
  duel.bonuses = {};
  const mult = room.round * (duel.modifier === "double" ? 2 : 1);
  const lone = duel.ids.filter(id=>duel.answers[id]).length === 1;
  const grant = (id, from, amount, why) => effect(room, id, from, amount, why, duel);
  // Сначала обычные очки и подарки обоих авторов.
  duel.result.forEach((v,i)=>{
    const id = duel.ids[i], votes = v.count * 100 * mult;
    credit(room,id,"votes", votes);
    credit(room,id,"wins", v.points - v.gift - votes);
    credit(room,id,"gifts", v.gift);
  });
  duel.result.forEach((v,i) => {
    const id = duel.ids[i], role = r.hand[id], margin = v.count - duel.result[1-i].count;
    const winner = lone ? Boolean(duel.answers[id]) : margin > 0;
    if (winner) {
      if (role === "lucky") {
        const pct=Math.floor(Math.random()*56)-15;
        grant(id,id,Math.round((v.points-v.gift)*pct/100),pct+"% за победу");
      }
      if(role==="finisher" && r.firstAnswer?.id===id && r.firstAnswer.index===room.pos)
        grant(id,id,Math.round(v.points*.2),"Первый ответ раунда победил · +20%");
      if (role === "duelist") grant(id,id,150 + 200 * r.duelWins++,"Победа №" + r.duelWins);
      if (role === "sniper" && margin === 1) grant(id,id,250*room.round,"Перевес в один голос");
    } else if (role === "peace" && margin === 0 && v.count > 0) {
      grant(id,id,500*room.round,"Ничья в дуэли");
    }
    for (const voter of v.voters) {
      if(voter==="shako") continue;
      const opponent=duel.ids[1-i];
      if(r.hand[opponent]==="patron")grant(voter,opponent,-50*room.round,"Голос против Мецената");
      if(r.target===id)grant(voter,r.infecter,-75*room.round,"Голос за заражённого игрока");
      if (role === "patron") grant(voter,id,50*room.round,"Голос за Мецената");
      if (r.hand[voter] === "support") {
        grant(id,voter,100*room.round,"Поддержка ответа");
        if (winner) grant(voter,voter,300*room.round,"Поддержка победителя");
      }
      if (r.hand[voter] === "oracle" && winner) grant(voter,voter,150*room.round,"Голос за победителя");
    }
  });
  const kind=duel.ids.find(id=>r.hand[id]==="kind");
  if(kind!=null){
    const from=duel.ids.find(id=>id!==kind);
    const lowest=Math.min(...room.users.map(p=>p.score));
    const to=room.users.find(p=>p.score===lowest && p.id!==from)?.id ?? from;
    const amount=75*room.round;
    if(from!==to){
      grant(from,kind,-amount,"Добрячок · передано");
      grant(to,kind,amount,"Добрячок · получено");
    }
    duel.parcel={from,to,amount};
  }
}

function redistribute(room, owner) {
  const others = room.users.filter(p=>p.id !== owner.id).sort((a,b)=>a.id-b.id);
  const last = others.every(p=>p.score >= owner.score) && others.some(p=>p.score > owner.score);
  const give = Math.round(owner.score / 5);
  others.forEach((player,i)=>{
    // Остаток распределяется по единице, сумма всех переводов строго равна нулю.
    const share = last ? -Math.round(player.score / 10) :
      Math.floor(give / others.length) + Number(i < give % others.length);
    effect(room,player.id,owner.id,share,last ? "10% от счёта" : "Доля от 20%",null,"transfer");
    effect(room,owner.id,owner.id,-share,(last ? "От игрока " : "Игроку ") + player.name,null,"transfer");
  });
}

export function finishRound(room) {
  const r = room.roles;
  if (!r || r.settled >= room.round) return;
  const final = room.round === 3;
  const grant = (id, n, why) => effect(room,id,id,n,why);
  for (const {id} of room.users) {
    const role = r.hand[id];
    if (role === "first" && r.firstReady === id) grant(id,200*room.round,"Первым отправил оба ответа");
    if (role === "scaler") grant(id,Math.round(room.users.find(p=>p.id===id).score*.1),"10% общего счёта");
    if (role === "surprise" && final) grant(id,3000,"Финальный бонус ×3");
  }
  // Для всех сравнений один снимок. Порядок подключения игроков не влияет на места.
  const table = room.users.map(p=>({...p})).sort((a,b)=>b.score-a.score);
  const start = table.map(p=>({score:p.before}));
  const low = Math.min(...start.map(p=>p.score)), high = Math.max(...start.map(p=>p.score));
  for (const p of table) {
    const id = p.id, role = r.hand[id];
    const before = rankBy(start,p.before), after = rankBy(table,p.score);
    if (role === "carry" && after === 1 && p.score > 2*table[1].score) {
      grant(id, Math.round((p.score-p.before)*.3),"Отрыв больше чем вдвое");
    }
    if (room.round === 1 || high === low) continue;
    if (role === "keeper" && before === 1 && after === 1) grant(id,350*room.round,"Удержание первого места");
    if (role === "leap" && before>after) grant(id,300*room.round*(before-after),"Смена места · " + before + " → " + after);
    if (role === "comeback" && p.before === low && table.some(n=>n.score < p.score))
      grant(id,500*room.round,"Уход с последнего места");
  }
  const owner = room.users.find(p=>r.hand[p.id] === "share");
  if (final && owner) redistribute(room,owner);
  const chaos=room.users.find(p=>r.hand[p.id]==="chaos");
  if(final && chaos)for(const p of room.users){
    const pct=p===chaos?20:Math.floor(Math.random()*41)-20;
    effect(room,p.id,chaos.id,Math.round(Math.abs(p.score)*pct/100),"Финальная поправка "+pct+"%",null,"chaos");
  }
  r.settled = room.round;
}

// Закрытая рука никогда не входит в общий массив пользователей до финала.
export function attachRoles(room, view) {
  const r = room.roles;
  if(!r && room.basicDelta && view.me===null && ["board","end"].includes(room.phase)){
    view.roundPoints=room.basicDelta;view.pointsByKind=room.basicTotals;
  }
  if (!r || !room.round) return;
  const end = room.phase === "end", host = view.me === null;
  if (!host && end) return;
  if (host) {
    view.hands = {...r.hand};
    if (room.phase === "board" || end) {
      view.pointsByKind = r.totals;
      view.roundPoints = r.delta;
      if (end) view.roleEvents = r.events;
    }
    if (room.phase === "reveal") {
      view.bonuses=room.questions[room.pos].bonuses;
      view.parcel=room.questions[room.pos].parcel;
    }
  } else {
    view.personalRole = {role:r.hand[view.me]};
    if(r.hand[view.me]==="infected")view.personalRole.target=r.target??null;
  }
}
