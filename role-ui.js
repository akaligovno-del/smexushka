import { ruleFor, CARDS, CARDS_BY_ID, ALL_IDS, CATEGORIES, rankBy, saveOptions } from "./roles.js?v=stage25";

const signed = n => !n ? "0" : (n < 0 ? "−" : "+") + Math.abs(n);
const cardFor = (room,p) => CARDS_BY_ID[room.hands?.[p.id]];
const ordered = room => [...room.users].sort((a,b)=>b.score-a.score || b.id-a.id);
const middle = order => order.filter((_,i)=>!(i%2)).reverse().concat(order.filter((_,i)=>i%2));
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Отсчёт финала начинается после уже существующей заставки.
export function boardPlan(room) {
  const end = room.phase === "end";
  const waves = CATEGORIES.filter(([k])=>room.users.some(p=>room.roundPoints[p.id][k]));
  const start = (end ? 4200 : 0) + 600;
  const total = start + waves.length * 1160;
  const move = total + 1280;
  const ready = move + 1060;
  return {waves,start,total,move,ready,award:ready+550};
}

export function roleComponents(React,Avatar,Count,Audio,Party,AudiencePick,Cup) {
  const h = React.createElement, {Fragment,useState,useRef,useEffect} = React;
  function Badge({symbol}) {
    return h("span",{className:"rk-emoji","aria-hidden":true},symbol);
  }
  function Panel({title,kicker,onClose,children,narrow=false,footer=null,locked=false}) {
    const ref=useRef(null);
    useEffect(()=>{
      const el=ref.current;
      el.showModal();
      return ()=>el.close();
    },[]);
    return h("dialog",{ref,className:"rk-panel"+(narrow?" rk-narrow":""),"aria-label":title,
      onCancel:e=>{e.preventDefault();onClose();},onClick:e=>{if(e.target===ref.current)onClose();}},
      h("div",{className:"rk-frame"},
        h("div",{className:"rk-head"},
          h("div",null,kicker && h("div",{className:"rk-kicker"},kicker),h("h2",null,title)),
          !locked && h("button",{type:"button",className:"rk-close","aria-label":"Закрыть",onClick:onClose},"×")),
        h("div",{className:"rk-scroll"},children),
        footer && h("div",{className:"rk-footer"},footer)));
  }

  function RoleSettings({options,setOptions,needed,onClose}) {
    const {enabled,pool}=options;
    const change=opts=>{const next={...options,...opts}; setOptions(next); saveOptions(next);};
    const shortage=enabled && pool.length<needed;
    const toggle=id=>change({pool:pool.includes(id) ? pool.filter(k=>k!==id):[...pool,id]});
    return h(Panel,{title:"Роли",kicker:"Настройки партии",onClose,footer:h(Fragment,null,
      h("div",{className:shortage?"rk-short":"",role:"status"},!enabled ? "Игра без ролей" :
        shortage ? "Для старта нужно ещё " + (needed-pool.length) + ". Выбрано " + pool.length + " из " + CARDS.length + "." :
          "Выбрано " + pool.length + " из " + CARDS.length + " · Нужно " + needed),
      h("button",{className:"btn dark",type:"button",onClick:onClose},"Готово"))},
      h("div",{className:"rk-options"},
        h("button",{type:"button",className:"rk-switch",role:"switch","aria-label":"Играть с ролями",
          "aria-checked":enabled,onClick:()=>change({enabled:!enabled})},
          h("span",{"aria-hidden":true}), enabled ? "Роли включены" : "Роли выключены"),
        h("div",{className:"rk-shortcuts"},
          h("button",{disabled:!enabled || pool.length===CARDS.length,onClick:()=>change({pool:[...ALL_IDS]})},"Выбрать все"),
          h("button",{disabled:!enabled || !pool.length,onClick:()=>change({pool:[]})},"Очистить"))),
      h("p",{className:"rk-hint"},enabled ?
        "При старте каждый получит одну случайную роль до конца игры. Повторов не будет." :
        "Без ролей действуют обычные правила. Выбор карточек сохранится."),
      h("div",{className:"rk-deck"+(enabled?"":" rk-off")},CARDS.map(card=>
        h("button",{className:"rk-card",key:card.id,type:"button",disabled:!enabled,
          "aria-label":card.name,"aria-pressed":pool.includes(card.id),onClick:()=>toggle(card.id)},
          h(Badge,{symbol:card.emoji}),h("span",{className:"rk-copy"},
            h("strong",null,card.name),h("span",null,ruleFor(card,needed))),
          h("span",{className:"rk-check","aria-hidden":true},pool.includes(card.id) ? "✓" : "")))));
  }

  function PersonalInfo({room,onExit,game}) {
    const data=room.personalRole, role=CARDS_BY_ID[data?.role];
    const key="roleRead:"+room.code+":"+room.matchId+":"+room.me;
    const [opened,open]=useState(()=>{
      if(!role || room.round!==1 || room.phase!=="write")return false;
      try{return !sessionStorage.getItem(key);}catch{return true;}
    });
    const partner=data?.role==="partner", shadow=data?.role==="shadow";
    const [selected,select]=useState(null);
    const choose=(partner || ((shadow || data?.role==="infected") && room.round===1)) && data.target==null && room.phase==="write";
    function dismiss(){if(choose)return;try{sessionStorage.setItem(key,"1");}catch{} open(false);}

    return h(Fragment,null,
      h("div",{className:"rk-phone-bar"},
        role && h("button",{className:"rk-info","aria-haspopup":"dialog",onClick:()=>open(true)},
          h("span",{"aria-hidden":true},"i"),"Инфо"),
        h("button",{className:"rk-exit","aria-haspopup":"dialog",onClick:onExit},"Выйти")),
      (opened || choose) && role && h(Panel,{title:"Моя роль",narrow:true,onClose:dismiss,locked:choose},
        h("div",{className:"rk-private"},
          h(Badge,{symbol:role.emoji}),h("h3",null,role.name),h("p",null,ruleFor(role,room.users.length)),
          data.target!=null && h("strong",null,(partner?"Твой напарник · ":data.role==="shadow"?"Твой игрок до финала · ":"Твоя цель · ")+room.users.find(p=>p.id===data.target)?.name),
          choose && shadow ? h(Fragment,null,
            h("div",{className:"targets shadow-pick"},data.choices.map(id=>{
              const p=room.users.find(player=>player.id===id);
              return h("button",{key:id,type:"button","aria-pressed":selected===id,disabled:game.busy||room.paused,
                onClick:()=>select(id)},h(Avatar,p),h("span",null,p.name));
            })),
            h("small",null,"После подтверждения изменить выбор нельзя."),
            h("button",{type:"button",className:"btn dark",disabled:selected==null||game.busy||room.paused,
              onClick:()=>game.act("shadow",{confirm:true,target:selected})},"Подтвердить выбор"),
            game.message && h("p",{role:"alert"},game.message)) :
          choose ? h(Fragment,null,h("strong",null,partner?"С кем играешь в этом раунде?":"Кого заразить?"),
            h("div",{className:"targets"},room.users.filter(p=>p.id!==room.me).map(p=>h("button",{
              key:p.id,type:"button",disabled:game.busy||room.paused,onClick:()=>game.act(partner?"partner":"infect",{target:p.id})
            },h(Avatar,p),p.name))),
            game.message && h("p",{role:"alert"},game.message)) :
          h("button",{className:"btn dark",onClick:dismiss},"К игре"))));
  }

  function HostRoles({room}) {
    const [opened,open]=useState(false), [shown,show]=useState(false);
    const end=room.phase==="end";
    const close=()=>{open(false);show(false);};
    return h(Fragment,null,
      h("button",{className:"rk-host","aria-haspopup":"dialog",onClick:()=>open(true)},
        h("span",{"aria-hidden":true},"🎭"),h("span",null,"Роли")),
      opened && h(Panel,{title:end?"Роли и очки":"Роли игроков",kicker:end?"Итоги игры":"Ведущий",onClose:close,
        narrow:!shown && !end},end ? h(FinalList,{room}) : !shown ?
        h("div",{className:"rk-caution"},
          h("p",null,"Список увидят все, кто смотрит на экран ведущего. Чтобы сохранить роли в тайне, сначала скрой трансляцию."),
          h("button",{className:"btn dark",onClick:()=>show(true)},"Показать роли")) :
        h("div",{className:"rk-deck"},room.users.map(p=>{
          const card=cardFor(room,p);
          return h("div",{className:"rk-card rk-dealt",key:p.id},h(Avatar,p),
            h("div",{className:"rk-copy"},h("strong",null,p.name),
              h("b",null,card.emoji+" "+card.name),h("span",null,ruleFor(card,room.users.length))));
        }))));
  }

  function sparks(type, count) {
    return h("i",{className:"score-fx "+type,"aria-hidden":true},
      Array.from({length:count},(_,i)=>h("i",{key:i,style:{"--i":i,"--angle":(360*i/count)+"deg"}})));
  }
  function DuelBonuses({room,showTotal,passing}) {
    if(passing){
      const {from,to,amount,team}=passing;
      const actor=id=>{
        const player=room.users.find(p=>p.id===id);
        return h("div",null,h("strong",null,player.name),h(Avatar,player));
      };
      return h("div",{className:"rk-bonus parcel",role:"status"},
        h("h2",null,team?"Напарник":"Добрячок"),
        team && h("p",{className:"team-reward"},"Оба победили! Каждому +"+amount),
        from===to ? h(Fragment,null,actor(from),h("p",null,"Соперник уже на последнем месте. Очки остаются у него.")) :
          h("section",null,actor(from),h("b",null,"+"+amount),actor(to)));
    }
    const list=room.users.filter(p=>room.bonuses[p.id]);
    return h("div",{className:"rk-bonus",role:"status"},
      h("h2",null,"Бонусы ролей"),
      h("div",{className:"rk-bonus-row"},list.map((p,i)=>
        h("div",{className:"rk-bonus-token",key:p.id,style:{"--delay":i*80+"ms"}},
          sparks(room.bonuses[p.id]<0?"shards":"halo",10),h(Avatar,p),h("span",null,p.name),h("strong",{className:room.bonuses[p.id]<0?"negative":""},signed(room.bonuses[p.id])),
          h("div",{className:"rk-duel-sum"},showTotal && h(Fragment,null,"За дуэль ",h("b",null,
            h(Count,{from:room.variants.find(v=>v.id===p.id)?.points || 0,
              to:(room.variants.find(v=>v.id===p.id)?.points || 0)+room.bonuses[p.id]}))))))));

  }

  function Points({values,lit}) {
    return h("div",{className:"rk-values"},CATEGORIES.filter(([k])=>k!=="chaos"||values.chaos).map(([key,label])=>
      h("div",{key,className:(lit===key?"rk-lit ":"")+(values[key]<0?"rk-minus":"")},
        h("span",null,label),h("b",null,signed(values[key])))));
  }
  function Breakdown({p,room}) {
    const card=cardFor(room,p);
    return h("section",{className:"rk-details"},
      h("div",{className:"rk-summary"},
        h("div",null,h("strong",null,card.emoji+" "+card.name),h("p",null,ruleFor(card,room.users.length))),
        h(Points,{values:room.pointsByKind[p.id]})),
      h("h3",null,"Начисления за роли"),
      room.roleEvents[p.id].length ? h("ul",null,room.roleEvents[p.id].map((event,i)=>{
        const source=CARDS_BY_ID[event.role];
        const from=room.users.find(other=>other.id===event.from);
        return h("li",{key:i},
          h("div",null,h("span",null,"Раунд "+event.round+(event.duel ? " · Дуэль "+event.duel : " · Итоги")),
            h("b",null,source.emoji+" "+source.name+(p.id!==event.from?" · "+from.name:"")),
            h("span",null,event.reason)),
          h("strong",{className:event.amount<0?"rk-minus":""},signed(event.amount)));
      })) : h("p",null,"За эту игру бонусов от ролей не было."));
  }
  function FinalList({room}) {
    return h("div",{className:"rk-results"},ordered(room).map(p=>{
      const card=cardFor(room,p);
      return h("details",{key:p.id},
        h("summary",null,h("b",null,rankBy(room.users,p.score)),h(Avatar,p),
          h("div",null,h("strong",null,p.name),h("span",null,card.emoji+" "+card.name)),
          h("b",null,p.score),h("i",{"aria-hidden":true},"⌄")),
        h(Breakdown,{p,room}));
    }));
  }
  function RoleBoard({game}) {
    const room=game.room, end=room.phase==="end", plan=boardPlan(room);
    const [stage,setStage]=useState(-1), [prize,showPrize]=useState(false), [focus,inspect]=useState(null);
    const total=plan.waves.length, moved=stage>total, ready=stage>total+1;
    const active=plan.waves[stage], ranking=ordered(room);
    const winners=ranking.filter(p=>p.score===ranking[0].score);
    const oldOrder=middle([...room.previousOrder].reverse()), newOrder=middle(ranking.map(p=>p.id));
    const previous=room.users.map(p=>({score:p.before}));
    const title=ready ? (winners.length>1 ? "Ничья!" : (end?"Победитель":"Лидер") + " · " + winners[0].name)
      : moved ? "Новые места" : stage===total ? "Итого за раунд" : active?.[2] || "Считаем очки";
    useEffect(()=>{
      const ids=[], later=(ms,fn)=>ids.push(setTimeout(fn,ms));
      plan.waves.forEach(([key],i)=>later(plan.start+1160*i,()=>{
        setStage(i); Audio(key==="roles"?"gift":"points",i);
      }));
      later(plan.total,()=>{setStage(total); Audio("suspense");});
      later(plan.move,()=>{setStage(total+1); Audio("bounce",1);});
      later(plan.ready,()=>{setStage(total+2); Audio(end?"end":"win");});
      if(end) {
        later(plan.award,()=>{showPrize(true); Audio("award");});
        later(plan.award+4600,()=>showPrize(false));
      }
      return ()=>ids.forEach(clearTimeout);
    },[room.step]);
    return h("section",{className:"game standings rk-board"+(end?" rk-final":"")},
      h("div",{className:"rk-heading"},
        h("span",{className:"tag"},end?"Итоги игры":"Итоги раунда "+room.round),
        h("h1",{key:stage,"aria-live":"polite"},title)),
      h("div",{className:"rk-podium rk-n"+room.users.length,style:{"--players":room.users.length}},room.users.map(p=>{
        const position=(moved?newOrder:oldOrder).indexOf(p.id);
        const oldRank=rankBy(previous,p.before), rank=rankBy(ranking,p.score);
        const level=moved ? rank : oldRank;
        const height=(!moved && room.round===1) ? 0 : (ranking.length-level)/(ranking.length-1);
        const card=cardFor(room,p), delta=room.roundPoints[p.id], earned=room.pointsByKind[p.id];
        const amount=active ? delta[active[0]] : stage===total ? p.score-p.before : 0;
        const subtotal=stage>=total?p.score:p.before+plan.waves.slice(0,stage+1).reduce((sum,[k])=>sum+(delta[k]||0),0);
        const display={...earned};
        plan.waves.forEach(([key],i)=>{if(i>stage)display[key]-=delta[key]||0;});
        return h("div",{key:p.id,className:"rk-column"+(moved?" rk-placed":"")+(ready?" rk-done":""),
          style:{"--pos":position,"--height":height,"--rank":level,"--hop":(p.id%3)*65+"ms"}},
          h("div",{className:"rk-actor"},
            h("div",{className:"rk-delta",key:stage},(amount || stage===total) ?
              h("span",{className:amount<0?"rk-loss":""},h("small",null,active?.[1] || "Итого"),signed(amount)) : null,
              active && amount!==0 && sparks(amount<0?"debit":"deposit",4)),
            h("div",{className:"rk-photo"},h(Avatar,p),
              moved && level===1 && h("i",{className:"victory-crown","aria-hidden":true}),
              (moved||room.round>1)&&h("b",{className:"rk-place rk-place-"+level},level))),
          h("button",{className:"rk-base"+(moved?" rk-place-"+rank:""),type:"button",disabled:!ready||!end||!card,
            onClick:()=>inspect(p),"aria-label":end&&ready?"Начисления · "+p.name:undefined},
            h("div",{className:"rk-plaque"},h("b",null,p.name),
              h("strong",null,active ? h(Count,{key:stage,from:subtotal-amount,to:subtotal}) : subtotal)),
            h("div",{className:"rk-rise"}),
            h(Points,{values:display,lit:active?.[0]}),
            end && card && h("div",{className:"rk-reveal"},ready ?
              h(Fragment,null,h("span",null,card.emoji),h("strong",null,card.name)) :
              h("span",null,"Роль скрыта"))));
      })),
      h("div",{className:"rk-bottom"},
        h("p",null,end && room.hands && ready ? "Нажми на пьедестал, чтобы увидеть все начисления." : "На пьедесталах — очки за всю игру."),
        h("div",{className:"rk-board-actions"},
          ready && end && room.highlights?.length>0 && h(AudiencePick,{room}),
          h("button",{type:"button",className:"btn dark",disabled:!ready||game.busy,onClick:()=>game.act(end?"reset":"next")},
            end?"Сыграть ещё":room.round===1?"Начать второй раунд":"Начать финал"))),
      ready && !reduced() && h(React.Suspense,{fallback:null},h(Party,{phase:room.phase,step:room.step})),
      prize && !focus && h("div",{className:"ceremony",role:"dialog","aria-label":"Награждение"},
        h("div",{className:"rays"}),h("div",{className:"coronation"},
          h(Cup,{className:"cup",strokeWidth:2.2}),
          h("div",{className:"awardTitle"},winners.length>1?"Чемпионы вечера":"Чемпион вечера"),
          h("div",{className:"heroes"},winners.map(p=>
            h("div",{key:p.id},h(Avatar,p),h("strong",null,p.name),
              room.hands && h("span",{className:"rk-champion-role"},cardFor(room,p).emoji+" "+cardFor(room,p).name)))),
          h("span",{className:"superScore"},winners[0].score+" очков"),
          h("button",{className:"btn dark",onClick:()=>showPrize(false)},"Все места и роли"))),
      focus && h(Panel,{title:focus.name+" · "+focus.score,kicker:"Счёт за всю игру",onClose:()=>inspect(null)},
        h(Breakdown,{room,p:focus})));
  }
  return {RoleSettings,PersonalInfo,HostRoles,RoleBoard,DuelBonuses};
}
