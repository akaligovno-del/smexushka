export const GIFT_THRESHOLD=75;
// Карточки правил используются и в лобби, и на телефоне, и в итогах.
const scaled=" (×2 во втором раунде, ×3 в третьем)";
const awards={
  support:{4:200,6:125,8:100},
  peace:{4:150,6:200,8:250},
  oracle:{4:125,6:90,8:65}
};
function award(role,size){
  const count=size<=4?4:size<=6?6:8;
  return awards[role][count];
}
export function ruleFor(card,size){
  if(!awards[card.id])return card.rule;
  return card.rule.replace("{bonus}",award(card.id,size));
}
export const CARDS = [
  ["shadow","🧲","Подсос","Выбери одного из двух случайных игроков до конца партии. Ты получаешь 25% его начислений и теряешь 100% его списаний. Его счёт от этого не меняется."],
  ["magnate","💎","Магнат","При "+GIFT_THRESHOLD+"% голосов и выше подарок Шако удваивается. Ты получаешь +40% к очкам за дуэль вместо +20%."],
  ["partner","🤝","Напарник","В начале раунда выбери союзника. Если каждый из вас выиграет хотя бы одну дуэль, вы оба получите по +150 один раз за раунд."+scaled],
  ["doubleWin","🎬","Дубль","+250, если выиграешь обе свои дуэли за раунд. Ничья не считается победой."+scaled],
  ["lucky","🍀","Удачник","За каждую победу в дуэли получаешь случайную поправку от −15% до +40% к выигрышу без подарка Шако."],
  ["scaler","📈","Скейлер","В конце каждого раунда получаешь 10% от своего общего счёта."],
  ["carry","💪","Тащер","Получаешь дополнительно 30% от заработанного за раунд, если твой общий счёт превышает счёт второго места больше чем на 20%."],
  ["first","⚡","Лидер","+200, если первым отправишь оба ответа раунда."+scaled],
  ["share","⚖️","Коммунист","В финале делишь 20% своего счёта между остальными. Если ты на последнем месте, получаешь по 10% от каждого."],
  ["support","📣","Ставочник","Твой голос даёт автору +100. Если он победит, тебе +{bonus}."+scaled],
  ["comeback","🪃","Камбэкер","+500, если начнёшь раунд на последнем месте и обгонишь хотя бы одного соперника."+scaled],
  ["oracle","🔮","Оракул","+{bonus} за каждый голос, который ты отдашь за победивший ответ."+scaled],
  ["finisher","🏁","Финишер","Отправь ответ раньше соперника и победи в этой дуэли, чтобы получить ещё 30% от выигрыша."],
  ["peace","🕊️","Миротворец","За ничью с голосами за оба ответа получаешь +{bonus}."+scaled],
  ["patron","🎁","Меценат","Кто голосует за твой ответ, получает +50. Кто голосует за соперника, теряет 50."+scaled],
  ["duelist","⚔️","Дуэлянт","Бонус за победы растёт всю игру. Первая даёт +150, вторая +350, третья +550 и далее на 200 больше. Без множителей раунда."],
  ["sniper","🎯","Снайпер","+250 за победу с перевесом в один или два голоса."+scaled],
  ["keeper","🛡️","Хранитель","+350, если начнёшь раунд на первом месте и удержишь его до подсчёта очков."+scaled],
  ["leap","🚀","Рывок","+300 за каждое место, на которое поднимешься за раунд. Повторный подъём тоже считается."+scaled],
  ["surprise","🎇","Неожиданный камбэк","В третьем раунде гарантированно получаешь +1000 без множителя раунда."],
  ["briber","💰","Подкупник","Один раз за раунд Шако голосует за тебя в первой по порядку показа дуэли с твоим ответом. Он влияет на победу, очки и подарок."],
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
      return {enabled:o?.enabled !== false, pool:enabledRoles((o?.pool?.length===16 && !o?.version) || (o?.pool?.length===20 && o?.version===2 || o?.pool?.length===22 && o?.version===3) ? undefined : o?.pool)};
    }
  } catch {}
  return {enabled:true, pool:[...ALL_IDS]};
}
export function saveOptions(ids) {
  try { localStorage.setItem("smeshakushki-v1:rolePool", JSON.stringify({...ids,version:4})); } catch {}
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
  const follower=room.users.find(p=>room.roles.hand[p.id]==="shadow");
  if(follower){
    const choices=shuffle(room.users.map(p=>p.id).filter(id=>id!==follower.id)).slice(0,2);
    room.roles.link={id:follower.id,choices,source:null,remainder:0};
  }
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

  r.pairWins=0;
  r.ally=null;
  r.won={};
  r.teamPaid=false;
  r.firstReady = null;
  r.delta = byId(room, blank);
}
export function markReady(room, id) {
  if (room.roles && room.roles.firstReady == null) room.roles.firstReady = id;
}
function credit(room, id, key, amount, duel=null) {
  if (!amount) return;
  const r = room.roles;
  r.delta[id][key] += amount;
  r.totals[id][key] += amount;
  const player=room.users.find(p=>p.id===id);
  player.score+=amount;
  // Копим остаток от деления на четыре между начислениями. Минусы идут целиком.
  const link=r.link;
  if(link && link.source===id && link.id!==id && r.hand[link.id]==="shadow"){
    let copy=amount;
    if(amount>0){
      const combined=amount+(link.remainder??0);
      copy=Math.floor(combined/4);
      link.remainder=combined%4;
    }
    const label=(amount>0?"25% начисления":"100% списания")+" · "+player.name+" ("+(amount>0?"+":"")+amount+")";
    effect(room,link.id,link.id,copy,label,duel,key==="chaos"?"chaos":"roles");
  }
}
function effect(room, id, from, amount, reason, duel=null, kind="roles") {
  if (!amount) return;
  credit(room,id,kind,amount,duel);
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
    credit(room,id,"votes", votes,duel);
    credit(room,id,"wins", v.points - v.gift - votes,duel);
    credit(room,id,"gifts", v.gift,duel);
  });
  duel.result.forEach((v,i) => {
    const id = duel.ids[i], role = r.hand[id], margin = v.count - duel.result[1-i].count;
    const winner = lone ? Boolean(duel.answers[id]) : margin > 0;
    if (winner) {
      (r.won??={})[id]=true;
      if(role==="doubleWin" && ++r.pairWins===2) grant(id,id,250*room.round,"Две победы за раунд");
      if (role === "lucky") {
        const pct=Math.floor(Math.random()*56)-15;
        grant(id,id,Math.round((v.points-v.gift)*pct/100),pct+"% за победу");
      }
      if(role==="finisher" && duel.first===id)
        grant(id,id,Math.round(v.points*.3),"Ответил раньше соперника и победил · +30%");
      if (role === "duelist") grant(id,id,150 + 200 * r.duelWins++,"Победа №" + r.duelWins);
      if (role === "sniper" && margin <= 2 && margin > 0) grant(id,id,250*room.round,"Перевес · "+margin+" гол.");
    } else if (role === "peace" && margin === 0 && v.count > 0) {
      grant(id,id,award("peace",room.users.length)*room.round,"Ничья в дуэли");
    }
    for (const voter of v.voters) {
      if(voter==="shako") continue;
      const opponent=duel.ids[1-i];
      if(r.hand[opponent]==="patron")grant(voter,opponent,-50*room.round,"Голос против Мецената");
      if(r.target===id)grant(voter,r.infecter,-75*room.round,"Голос за заражённого игрока");
      if (role === "patron") grant(voter,id,50*room.round,"Голос за Мецената");
      if (r.hand[voter] === "support") {
        grant(id,voter,100*room.round,"Поддержка ответа");
        if (winner) grant(voter,voter,award("support",room.users.length)*room.round,"Поддержка победителя");
      }
      if (r.hand[voter] === "oracle" && winner) grant(voter,voter,award("oracle",room.users.length)*room.round,"Голос за победителя");
    }
  });
  const partner=room.users.find(p=>r.hand[p.id]==="partner");
  if(partner && r.ally!=null && !r.teamPaid && r.won[partner.id] && r.won[r.ally]){
    r.teamPaid=true;
    const amount=150*room.round;
    grant(partner.id,partner.id,amount,"Напарник · обе победы");
    grant(r.ally,partner.id,amount,"Напарник · обе победы");
    duel.team={from:partner.id,to:r.ally,amount,team:true};
  }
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
  others.map(p=>({...p})).forEach((player,i)=>{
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
    if (role === "surprise" && final) grant(id,1000,"Финальный бонус");
  }
  // Для всех сравнений один снимок. Порядок подключения игроков не влияет на места.
  const table = room.users.map(p=>({...p})).sort((a,b)=>b.score-a.score);
  const start = table.map(p=>({score:p.before}));
  const low = Math.min(...start.map(p=>p.score)), high = Math.max(...start.map(p=>p.score));
  for (const p of table) {
    const id = p.id, role = r.hand[id];
    const before = rankBy(start,p.before), after = rankBy(table,p.score);
    if (role === "carry" && after === 1 && p.score>table[1].score && p.score*5 > 6*table[1].score && p.score>p.before) {
      grant(id, Math.round((p.score-p.before)*.3),"Отрыв больше 20%");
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
  if(final && chaos)for(const p of room.users.map(p=>({...p}))){
    const pct=p.id===chaos.id?20:Math.floor(Math.random()*41)-20;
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
      const current=room.questions[room.pos];
      view.parcels=[current.team,current.parcel].filter(Boolean);
    }
  } else {
    view.personalRole = {role:r.hand[view.me]};
    if(r.hand[view.me]==="shadow"){
      view.personalRole.target=r.link.source;
      if(r.link.source==null)view.personalRole.choices=r.link.choices;
    }
    if(r.hand[view.me]==="partner")view.personalRole.target=r.ally??null;
    if(r.hand[view.me]==="infected")view.personalRole.target=r.target??null;
  }
}
