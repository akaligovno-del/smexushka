// Сценография строится из числа, общего для одной комнаты и раунда.
export const palettes={
  violet:['#180e32','#513187','#bf85f8','#f14f86'],
  mint:['#061f2b','#086567','#75edcd','#ff695c'],
  sunset:['#260922','#931c43','#ff9874','#ff545d'],
  blue:['#0d1533','#204f99','#79caff','#fa526c'],
  1:['#291126','#93411e','#ffcb59','#f3415a'],
  2:['#06212f','#096364','#6fe8bd','#ff635c'],
  3:['#1b0e38','#60319e','#d1a2ff','#ff506c']
};
function dice(seed){
 let x=0x9e3779b9;
 for(const c of String(seed))x=Math.imul(x^c.charCodeAt(0),16777619);
 return ()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296};
}
const series=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const gradient=(id,colors)=>'<linearGradient id="'+id+'">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
function flare(x,y,r,color){
 return '<path fill="'+color+'" transform="translate('+x+' '+y+') scale('+r+')" d="M0 -1 Q.06 -.09 .77 0 Q.06 .09 0 1 Q-.06 .09 -.77 0 Q-.06 -.09 0 -1Z"/>';
}
export function scenery(seed,palette,portrait,open){
 const rand=dice(seed),[night,mid,light]=palettes[palette]||palettes.blue;
 const W=portrait?520:1600,H=portrait?1040:900;
 const pivot=portrait?260:800,cy=H*.49;
 const folds=5+Math.floor(rand()*3),h=H*(.48+.12*rand());
 const cw=portrait?40:open?222:114;
 const curtain=series(folds,i=>{
   const w=cw*(1-i/folds),k=w*.29;
   return '<path d="M-3 -5 H'+w+' Q'+w*.95+' '+h*.62+' '+k+' '+h+' Q'+w*.68+' '+h*1.35+' '+w*.74+' '+(H+2)+' H-4Z" fill="url(#velvet)" stroke="#270d24" stroke-width="2"/>';
 });
 const edge=cw*.29;
 const tassel='<g transform="translate(0 '+h+')"><path d="M-8 -22 Q'+edge*.5+' -12 '+(edge+9)+' -7 L'+(edge+5)+' 13 Q15 6 -6 0Z" fill="url(#brass)" stroke="#5c2418" stroke-width="2"/><path d="M'+edge+' 0 q30 33 11 80" fill="none" stroke="#ffce6c" stroke-width="4"/><g transform="translate('+(edge+11)+' 80)"><path d="M0 0L-11 38Q0 45 11 38Z" fill="url(#brass)"/><circle r="8" fill="#ffe391"/></g></g>';
 const side=curtain+tassel;
 const dots=series(portrait?63:210,i=>{
  const x=Math.floor(rand()*W),y=Math.floor(rand()*H);
  if(x>W*.22&&x<W*.78&&y>H*.2&&y<H*.81)return '';
  return i%7===0?flare(x,y,4+Math.floor(rand()*11),i%2?light:'#ffe59a'):'<circle cx="'+x+'" cy="'+y+'" r="'+(.6+rand()*1.7).toFixed(1)+'" opacity=".52" fill="#ffecc6"/>';
 });
 const rays=14+Math.floor(rand()*9);
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" aria-hidden="true"><defs>'+
 '<radialGradient id="stageSky" r=".72"><stop stop-color="'+mid+'"/><stop offset="1" stop-color="'+night+'"/></radialGradient>'+
 gradient('velvet',['#27091e','#83112f','#bd203a','#6e0d2b','#340920'])+gradient('brass',['#b55f2d','#ffeaaa','#ffb43f','#914128'])+
 '<linearGradient id="beam" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#fff5c9" stop-opacity=".16"/><stop offset="1" stop-color="#fff4ba" stop-opacity="0"/></linearGradient></defs>'+
 '<rect width="100%" height="100%" fill="url(#stageSky)"/>'+
 '<g transform="translate('+pivot+' '+cy+')" opacity=".045" fill="'+light+'">'+series(rays,i=>'<path transform="rotate('+(360*i/rays).toFixed(2)+')" d="M0 0L-70 -1200H70Z"/>')+'</g>'+
 '<g opacity="'+(open?.96:.44)+'" fill="url(#beam)"><path d="M0 0 H'+W*.105+' L'+W*.62+' '+H+' H'+W*.07+'Z"/><path d="M'+W+' 0 h-'+W*.105+' L'+W*.38+' '+H+' H'+W*.93+'Z"/></g>'+
 '<g class="pinlights">'+dots+'</g>'+
 (portrait?'':'<g fill="none" stroke="#ffe2a1" opacity=".18"><rect x="29" y="23" width="1542" height="854" rx="46"/><rect x="35" y="29" width="1530" height="842" rx="42"/></g>')+
 '<g opacity="'+(portrait?.29:open?1:.6)+'">'+side+'<g transform="translate('+W+' 0) scale(-1 1)">'+side+'</g></g></svg>';
}
export function marquee(seed){
 const rand=dice(seed),rays=12+Math.floor(rand()*10);
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 620" aria-hidden="true"><defs>'+
 gradient('ring',['#eea345','#fff3b3','#ffc250','#fff5c0','#cd732c'])+
 '<clipPath id="windowArch"><path d="M40 538V232a200 200 0 0 1 400 0V538Z"/></clipPath></defs>'+
 '<path d="M25 540V232a215 215 0 0 1 430 0V540Z" fill="#2a122a" stroke="url(#ring)" stroke-width="6"/>'+
 '<g clip-path="url(#windowArch)"><rect width="480" height="540" fill="#ae193c"/><g transform="translate(240 300)" fill="#f64d46">'+series(rays,i=>'<path transform="rotate('+i*360/rays+')" d="M0 0L-33 -460H33Z"/>')+'</g></g>'+
 '<path d="M45 538V232a195 195 0 0 1 390 0V538" fill="none" stroke="#ffc46f" stroke-width="4"/>'+
 '<g class="bulbs">'+series(44,i=>{
   const t=Math.PI*(i-11)/21;
   const x=i<11?35:i>32?445:240-205*Math.cos(t),y=i<11?232+27*(11-i):i>32?232+27*(i-32):232-205*Math.sin(t);
   return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="5.6" fill="#fff5bf" stroke="#d9842c" stroke-width="2"/>';
 })+'</g>'+
 '<path d="M7 542H473V571Q240 640 7 571Z" fill="#671432" stroke="url(#ring)" stroke-width="6"/><ellipse cx="240" cy="544" rx="233" ry="33" fill="#350e25" stroke="url(#ring)" stroke-width="6"/><ellipse cx="240" cy="540" rx="197" ry="21" fill="#ed5448"/>'+
 series(11,i=>flare(42+39.6*i,578+23*Math.sin(Math.PI*i/10),9,'#ffde82'))+
 flare(74,146,30,'#fff6b8')+flare(410,344,22,'#fff2a1')+flare(53,390,13,'#fff7de')+'</svg>';
}
const sessionSeed=Math.floor(Math.random()*1e8);
export function createTheatre(React){
 const h=React.createElement;
 const Arch=React.memo(()=>h('div',{className:'show-arch','aria-hidden':true,dangerouslySetInnerHTML:{__html:marquee(sessionSeed)}}));
 function Stage({room}){
   const [slim,set]=React.useState(()=>matchMedia('(max-aspect-ratio: 1/1)').matches);
   React.useEffect(()=>{
     const mq=matchMedia('(max-aspect-ratio: 1/1)'),change=()=>set(mq.matches);
     mq.addEventListener('change',change);return ()=>mq.removeEventListener('change',change);
   },[]);
   const theme=room?.round||document.body.dataset.theme;
   const seed=(room?.matchId||room?.code||sessionSeed)+'/'+theme;
   const open=!room||room.phase==='lobby';
   const markup=React.useMemo(()=>({__html:scenery(seed,theme,slim,open)}),[seed,theme,slim,open]);
   return h('div',{className:'show-set','aria-hidden':true,dangerouslySetInnerHTML:markup});
 }
 return {Stage,Arch};
}
