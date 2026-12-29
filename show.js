import QRCode from "./qr.js?v=clayduel4";

export function invitationCode() {
  return typeof location !== "undefined" ? /^#room=(\d{6})$/.exec(location.hash)?.[1] || "" : "";
}
export function inviteURL(code, href) {
  const url = new URL(href);
  url.search = "";
  url.hash = "room=" + code;
  return url.href;
}
export function qrPath(link) {
  const qr = new QRCode(0,0); // level M
  qr.addData(link);
  qr.make();
  const size = qr.getModuleCount();
  const path = [];
  for (let y=0;y<size;y++) {
    for(let x=0;x<size;x++) {
      if(qr.isDark(y,x)) path.push("M"+(x+4)+" "+(y+4)+"h1v1h-1z");
    }
  }
  return {d:path.join(""),box:"0 0 "+(size+8)+" "+(size+8)};
}

// Сохраняются только лидеры по числу реальных голосов. Бонусы и множитель не влияют.
export function collectHighlights(room, duel) {
  const picks = room.highlights ||= [];
  duel.result.forEach((result,side)=>{
    if(!result.count || result.count < (picks[0]?.votes || 0)) return;
    const id = duel.ids[side];
    const answer = duel.answers[id];
    if(!answer) return;
    if(result.count > (picks[0]?.votes || 0)) picks.length = 0;
    picks.push({id,answer,prompt:duel.prompt,round:room.round,votes:result.count});
  });
}
function voteCount(n) {
  return n+" "+(n===1?"голос":n<5?"голоса":"голосов");
}
export function stageComponents(React,jsx,Avatar) {
  const h=React.createElement;
  function Invite({code}) {
    const link=inviteURL(code,location.href);
    const data=React.useMemo(()=>{try{return qrPath(link)}catch{return null}},[link]);
    const [status,setStatus]=React.useState("");
    const [open,setOpen]=React.useState(false);
    const dialog=React.useRef(null);
    React.useEffect(()=>{
      if(open) dialog.current?.showModal();
    },[open]);
    React.useEffect(()=>{
      if(status==="done"){
        const timer=setTimeout(()=>setStatus(""),2200);
        return ()=>clearTimeout(timer);
      }
    },[status]);
    async function copy(){
      try {await navigator.clipboard.writeText(link);setStatus("done");}
      catch {setStatus("manual");}
    }
    const qr=data && h("svg",{viewBox:data.box,shapeRendering:"crispEdges",role:"img","aria-label":"QR-код комнаты"},
      h("rect",{width:"100%",height:"100%",fill:"#fff"}),h("path",{d:data.d,fill:"#141217"}));
    return h("div",{className:"entry-ticket"},
      h("div",{className:"ticket-code"},
        h("p",null,"Код комнаты · 18+"),
        h("strong",null,code.slice(0,3)+" "+code.slice(3))),
      h("div",{className:"ticket-info"},
        h("p",null,qr?"Наведи камеру телефона на QR-код":"Введи код на телефоне"),
        status==="manual" ? h("input",{value:link,readOnly:true,autoFocus:true,"aria-label":"Ссылка на комнату",onFocus:ev=>ev.target.select()}) :
        h("button",{type:"button",className:"ticket-copy",onClick:copy,"aria-live":"polite"},
          h("svg",{viewBox:"0 0 24 24",width:19,height:19,stroke:"currentColor",strokeWidth:2.5,strokeLinecap:"round",fill:"none","aria-hidden":true},h("path",{d:"M10 14l4-4M7 11l-2 2a4.25 4.25 0 0 0 6 6l2-2M11 7l2-2a4.25 4.25 0 0 1 6 6l-2 2"})),
          status==="done"?"Ссылка скопирована":"Скопировать ссылку")),
      qr && h("button",{type:"button",className:"ticket-qr","aria-label":"Увеличить QR-код",onClick:()=>setOpen(true)},qr),
      open && h("dialog",{className:"qr-zoom",ref:dialog,onClose:()=>setOpen(false),onClick:()=>dialog.current.close(),"aria-label":"Вход по QR-коду"},
        qr,h("strong",null,code.slice(0,3)+" "+code.slice(3)),h("button",{className:"btn dark"},"Закрыть")));
  }
  function AnswerMeter({room,remaining}) {
    const total = room.required || room.users.length*2;
    const count = room.submitted ?? (room.users.length-remaining)*2;
    return h("div",{className:"writing-meter",role:"status"},
      h("b",null,"Ответы"),h("div",{className:"ink-steps","aria-hidden":true},
      Array.from({length:total},(_,idx)=>h("i",{key:idx,className:idx<count?"inked":""}))),
      h("strong",null,count+" / "+total));
  }
  function VoteMeter({room}) {
    return h(React.Fragment,null,
      h("p",{className:"deviceVotePrompt"},"Выбери лучший вариант на своём устройстве!"),
      h("div",{className:"ballots",role:"status"},
        h("div",{"aria-hidden":true},Array.from({length:room.eligible},(_,i)=>
          h("span",{key:i,className:i<room.voted?"cast":""},i<room.voted?"✓":"?"))),
        h("strong",null,"Проголосовали "+room.voted+" из "+room.eligible)));
  }
  function AudiencePick({room}) {
    const [index,setIndex]=React.useState(0);
    const [failed,setFailed]=React.useState(false);
    const [ready,setReady]=React.useState(false);
    const dialog=React.useRef(null),canvas=React.useRef(null);
    const options=room.highlights;
    const item=options[index];
    const author=room.users.find(person=>person.id===item.id);
    const [open,setOpen]=React.useState(false);
    React.useEffect(()=>{
      if(!open)return;
      if(!dialog.current.open)dialog.current.showModal();
      let active=true;
      setReady(false);setFailed(false);
      drawPoster(canvas.current,item,author).then(()=>{if(active)setReady(true)}).catch(()=>{if(active)setFailed(true)});
      return ()=>{active=false};
    },[index,open]);
    function save(){
      try{
        const anchor=document.createElement("a");
        anchor.download="Smeshakushki-"+(index+1)+".png";
        anchor.href=canvas.current.toDataURL("image/png");
        anchor.click();
      }catch{setFailed(true)}
    }
    if(!author) return null;
    return h(React.Fragment,null,
      h("button",{className:"pick-open",onClick:()=>setOpen(true)},h("span",{"aria-hidden":true},"★"),"Шутка вечера"),
      open && h("dialog",{className:"pick-dialog",ref:dialog,"aria-label":"Шутка вечера",onClose:()=>setOpen(false)},
        h("button",{className:"close-pick","aria-label":"Закрыть",onClick:()=>dialog.current.close()},"×"),
        h("canvas",{key:index,ref:canvas,width:1080,height:1080,role:"img","aria-label":item.prompt+" — "+[item.answer].flat().join(", ")+". "+author.name}),
        failed && h("p",{role:"alert"},"Не удалось сохранить карточку."),
        h("div",{className:"pick-actions"},
          options.length>1 && h("div",null,
            h("button",{"aria-label":"Предыдущая шутка",onClick:()=>setIndex((index+options.length-1)%options.length)},"←"),
            h("span",null,(index+1)+" / "+options.length),
            h("button",{"aria-label":"Следующая шутка",onClick:()=>setIndex((index+1)%options.length)},"→")),
          h("button",{className:"btn dark",disabled:!ready,onClick:save},"Сохранить PNG"))));
  }
  return {Invite, VoteMeter, AudiencePick, AnswerMeter};
}

async function drawPoster(canvas,item,author) {
  const avatar=new Image();
  avatar.src="./avatars/"+(author.avatar+1)+".png";
  await Promise.all([avatar.decode().catch(()=>{}),document.fonts.ready]);
  const ctx=canvas.getContext("2d");
  const ink="#1d1719";
  const bg=["#ffdb3b","#bfa3ff","#ff8b79"][item.round-1];
  function rect(x,y,w,h,r,fill,border=0){
    ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();
    if(border){ctx.lineWidth=border;ctx.strokeStyle=ink;ctx.stroke()}
  }
  function line(text,x,y,size,color,face="Mont",width=950){
    ctx.fillStyle=color;ctx.font="700 "+size+"px "+face+", sans-serif";
    ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText(text,x,y,width);
  }
  function fit(text,cx,cy,w,h,max,face) {
    let rows=[],size=max;
    for(;size>=22;size-=2){
      ctx.font="700 "+size+"px "+face+", sans-serif";
      rows=[];
      for(const block of text.split("\n")){
        let current="";
        for(const word of block.split(/\s+/)){
          const joined=current ? current+" "+word:word;
          if(current && ctx.measureText(joined).width>w){rows.push(current);current=word}
          else current=joined;
        }
        rows.push(current);
      }
      if(rows.length*size*1.22<=h && rows.every(r=>ctx.measureText(r).width<=w)) break;
    }
    rows.forEach((r,i)=>line(r,cx,cy+(i-(rows.length-1)/2)*size*1.22,size,ink,face,w));
  }
  rect(0,0,1080,1080,0,bg);
  ctx.fillStyle="#22131d22";
  for(let y=0;y<1080;y+=16) for(let x=(y%32?8:0);x<1080;x+=16){
    ctx.beginPath();ctx.arc(x,y,Math.abs(x-540)/150,0,7);ctx.fill()
  }
  ctx.save();ctx.translate(540,112);ctx.rotate(-.05);
  rect(-344,-58,688,116,12,ink);
  line("ШУТКА ВЕЧЕРА",0,-4,82,"#fff8e9","Oswald");
  ctx.restore();
  fit(item.prompt,540,315,940,214,58,"Mont");
  rect(73,472,940,356,42,ink);
  rect(68,456,940,356,42,"#fffaf0",9);
  fit([item.answer].flat().join("\n"),538,635,861,285,88,"Mont");
  rect(186,865,700,109,55,ink);
  if(avatar.naturalWidth){
    const scale=144/Math.max(avatar.naturalWidth,avatar.naturalHeight);
    const w=avatar.naturalWidth*scale,ht=avatar.naturalHeight*scale;
    ctx.drawImage(avatar,262-w/2,916-ht/2,w,ht);
  }
  line(author.name,485,920,41,"#fffaf0","Mont",310);
  line(voteCount(item.votes),766,920,34,"#ffdf40","Mont",180);
  line("СМЕШАКУШКИ    /    РАУНД "+item.round,540,1020,28,ink,"Oswald");
}
