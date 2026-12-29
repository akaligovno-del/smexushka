// Текущий ретранслятор отправляет пакеты всем сокетам комнаты. На HTTPS
// запечатываем персональную карточку для устройства, вошедшего в лобби.
// Для PeerJS не требуется: там ответ и так адресуется одному соединению.
const rsa = {name:"RSA-OAEP",hash:"SHA-256"};
const keys = new Map(), recipients = new Map();
const prefix = "smeshakushki-v1:rolePocket:";
const encoder = new TextEncoder(), decoder = new TextDecoder();

async function loadPocket(key) {
  const name = prefix + key;
  let saved;
  try {
    for (const id of Object.keys(localStorage)) {
      if (id.startsWith(prefix) && JSON.parse(localStorage.getItem(id))?.until < Date.now())
        localStorage.removeItem(id);
    }
    saved = JSON.parse(localStorage.getItem(name)) || JSON.parse(sessionStorage.getItem(name));
  } catch {}
  if (saved?.jwk) {
    const privateKey = await crypto.subtle.importKey("jwk",saved.jwk,rsa,false,["decrypt"]);
    return {privateKey, publicPart:saved.jwk.n};
  }
  const pair = await crypto.subtle.generateKey({...rsa,modulusLength:2048,
    publicExponent:new Uint8Array([1,0,1])},true,["encrypt","decrypt"]);
  const jwk = await crypto.subtle.exportKey("jwk",pair.privateKey);
  const data = JSON.stringify({until:Date.now()+24*60*60*1000,jwk});
  try { localStorage.setItem(name,data); } catch { try { sessionStorage.setItem(name,data); } catch {} }
  return {privateKey:pair.privateKey, publicPart:jwk.n};
}
export function pocket(key) {
  if (!crypto.subtle) return null;
  if (!keys.has(key)) keys.set(key,loadPocket(key));
  return keys.get(key);
}
export function validPocket(n) {
  return typeof n === "string" && /^[A-Za-z0-9_-]{342}$/.test(n);
}
export async function sealCard(data,n) {
  if (!data.personalRole || !n) return;
  if (!recipients.has(n)) {
    if (recipients.size >= 16) recipients.clear();
    recipients.set(n,crypto.subtle.importKey("jwk",{kty:"RSA",n,e:"AQAB"},rsa,false,["encrypt"]));
  }
  const contents = encoder.encode(JSON.stringify(data.personalRole));
  delete data.personalRole;
  const bytes = await crypto.subtle.encrypt({name:rsa.name},await recipients.get(n),contents);
  data.sealedCard = btoa(String.fromCharCode(...new Uint8Array(bytes)));
}
export async function openCard(data,box) {
  if (!data.sealedCard) return;
  const bytes = Uint8Array.from(atob(data.sealedCard),c=>c.charCodeAt(0));
  data.personalRole = JSON.parse(decoder.decode(await crypto.subtle.decrypt({name:rsa.name},box.privateKey,bytes)));
  delete data.sealedCard;
}
