// Карточки правил используются и в лобби, и на телефоне, и в итогах.
export const CARDS = [
  ["lucky", "🍀", "Удачник", "+10% к обычным очкам за каждую выигранную дуэль. Подарок Шако считается отдельно."],
  ["scaler", "📈", "Скейлер", "+200 в конце каждого раунда. За всю игру наберётся +600."],
  ["carry", "💪", "Тащер", "+50% к очкам за раунд, если твой общий счёт больше чем вдвое выше счёта второго места."],
  ["first", "⚡", "Лидер", "+200, если первым отправишь оба ответа раунда."],
  ["share", "⚖️", "Коммунист", "В финале делишь 20% своего счёта между остальными. Если ты на последнем месте, получаешь по 10% от каждого."],
  ["support", "📣", "Ставочник", "Твой голос даёт автору +100. Если его ответ победит, ты тоже получишь +100."],
  ["comeback", "🪃", "Камбэкер", "+250, если начнёшь раунд на последнем месте и обгонишь хотя бы одного соперника."],
  ["oracle", "🔮", "Оракул", "+150 за каждый голос, который ты отдашь за победивший ответ."],
  ["finisher", "🏁", "Финишер", "+25% к очкам за дуэли и подарки в финальном раунде."],
  ["peace", "🕊️", "Миротворец", "+500 за ничью в твоей дуэли, если оба ответа получили голоса."],
  ["patron", "🎁", "Меценат", "Каждый, кто проголосует за твой ответ, получит +50. Число получателей не ограничено."],
  ["duelist", "⚔️", "Дуэлянт", "Первая победа даёт +50, вторая +100, третья +150 и так далее. Ничья и поражение не сбрасывают счётчик."],
  ["sniper", "🎯", "Снайпер", "+250 за победу в дуэли с перевесом ровно в один голос."],
  ["keeper", "🛡️", "Хранитель", "+250, если начнёшь раунд на первом месте и удержишь его до подсчёта очков."],
  ["leap", "🚀", "Рывок", "+300, если заработаешь очки и поднимешься за раунд хотя бы на два места."],
  ["surprise", "🎇", "Неожиданный камбэк", "В финальном раунде гарантированно получаешь +1000. Место в таблице не имеет значения."]
].map(([id, emoji, name, rule]) => ({id, emoji, name, rule}));
export const CARDS_BY_ID = Object.fromEntries(CARDS.map(c => [c.id, c]));
export const ALL_IDS = CARDS.map(c => c.id);
export const CATEGORIES = [
  ["wins","Победы","За победы и ничьи"],
  ["votes","Голоса","За голоса"],
  ["gifts","Шако","Подарки Шако"],
  ["roles","Роли","Бонусы ролей"],
  ["transfer","Обмен","Перераспределение"]
];
const blank = () => ({wins:0, votes:0, gifts:0, roles:0, transfer:0});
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
      return {enabled:o?.enabled !== false, pool:enabledRoles(o?.pool)};
    }
  } catch {}
  return {enabled:true, pool:[...ALL_IDS]};
}
export function saveOptions(ids) {
  try { localStorage.setItem("smeshakushki-v1:rolePool", JSON.stringify(ids)); } catch {}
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
  if (!r) return; // Продолжение партии, начатой в предыдущей версии.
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
    duel.result.forEach((v,i)=>{ room.users.find(p=>p.id === duel.ids[i]).score += v.points; });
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
      if (role === "lucky") grant(id,id,Math.round((v.points-v.gift)/10),"10% за победу");
      if (role === "duelist") grant(id,id,50 * ++r.duelWins,"Победа №" + r.duelWins);
      if (role === "sniper" && margin === 1) grant(id,id,250,"Перевес в один голос");
    } else if (role === "peace" && margin === 0 && v.count > 0) {
      grant(id,id,500,"Ничья в дуэли");
    }
    for (const voter of v.voters) {
      if (role === "patron") grant(voter,id,50,"Голос за Мецената");
      if (r.hand[voter] === "support") {
        grant(id,voter,100,"Поддержка ответа");
        if (winner) grant(voter,voter,100,"Поддержка победителя");
      }
      if (r.hand[voter] === "oracle" && winner) grant(voter,voter,150,"Голос за победителя");
    }
  });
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
    if (role === "first" && r.firstReady === id) grant(id,200,"Первым отправил оба ответа");
    if (role === "scaler") grant(id,200,"Бонус за раунд");
    if (role === "surprise" && final) grant(id,1000,"Финальный бонус");
    if (role === "finisher" && final) {
      const d = r.delta[id];
      grant(id, Math.round((d.wins+d.votes+d.gifts)/4), "25% за финал");
    }
  }
  // Для всех сравнений один снимок. Порядок подключения игроков не влияет на места.
  const table = room.users.map(p=>({...p})).sort((a,b)=>b.score-a.score);
  const start = table.map(p=>({score:p.before}));
  const low = Math.min(...start.map(p=>p.score)), high = Math.max(...start.map(p=>p.score));
  for (const p of table) {
    const id = p.id, role = r.hand[id], d = r.delta[id];
    const before = rankBy(start,p.before), after = rankBy(table,p.score);
    if (role === "carry" && after === 1 && p.score > 2*table[1].score) {
      grant(id, Math.round((d.wins+d.votes+d.gifts)/2),"Отрыв больше чем вдвое");
    }
    if (room.round === 1 || high === low) continue;
    if (role === "keeper" && before === 1 && after === 1) grant(id,250,"Удержание первого места");
    if (role === "leap" && p.score > p.before && before-after >= 2) grant(id,300,"Смена места · " + before + " → " + after);
    if (role === "comeback" && p.before === low && table.some(n=>n.score < p.score))
      grant(id,250,"Уход с последнего места");
  }
  const owner = room.users.find(p=>r.hand[p.id] === "share");
  if (final && owner) redistribute(room,owner);
  r.settled = room.round;
}

// Закрытая рука никогда не входит в общий массив пользователей до финала.
export function attachRoles(room, view) {
  const r = room.roles;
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
    if (room.phase === "reveal") view.bonuses = room.questions[room.pos].bonuses;
  } else {
    view.personalRole = {role:r.hand[view.me]};
  }
}
