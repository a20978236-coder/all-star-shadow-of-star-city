/* The online link for the web version of the game: no account, no invite, just the page address.
   1. Players in the same world find each other through public relays and connect device to device (WebRTC).
   2. If two devices cannot reach each other directly (some mobile networks), a small realtime relay carries their updates instead. */
window.makeLink=async function(cfg){
'use strict';
const MAX=cfg.max||12,rid=n=>{const a='abcdefghijkmnpqrstuvwxyz23456789',b=crypto.getRandomValues(new Uint8Array(n));let s='';for(const v of b)s+=a[v%a.length];return s;};
const code=()=>{const m=(location.hash.slice(1)||location.search.slice(1)).match(/(?:^|&)w=([a-z0-9]{3,12})/i);return m?m[1].toLowerCase():'main';};
const me=rid(14),peers=new Map(),L=[],st={direct:0,relay:false,relays:0,err:''};let mine={},seq=0,world=code(),base=world,J=new Set(),U=new Set(),X=[],T=0,room=null,act=null,act2=null,DL=null,busy=0,born=performance.now(),hop=1;
const now=()=>performance.now();
const self=()=>({peer:me,by:null,isMe:true,sameTab:true,kind:'viewer',guest:false,presence:mine});
const fire=()=>{if(T)return;T=setTimeout(()=>{T=0;const c={peers:[self(),...peers.values()],joined:[...J].map(p=>peers.get(p)).filter(Boolean),updated:[...U].filter(p=>!J.has(p)).map(p=>peers.get(p)).filter(Boolean),left:X};J=new Set();U=new Set();X=[];for(const f of L)try{f(c);}catch(e){console.error(e);}},0);};
const tell=(from,d)=>{try{DL&&DL(from,d);}catch(e){console.error(e);}},linked=p=>!!p.pid,gone=new Map();
function hear(m,pid,relay){if(!m||typeof m.i!=='string'||m.i.length>20||m.i===me)return;if(m.x){gone.set(m.i,now());drop(m.i);return;}if(m.d){if(m.to===me&&peers.has(m.i))tell(m.i,m.d);return;}if(gone.has(m.i)){if(now()-gone.get(m.i)<1500)return;gone.delete(m.i);}let p=peers.get(m.i);if(!p){if(peers.size>40)return;p={peer:m.i,by:null,isMe:false,sameTab:false,kind:'viewer',guest:false,presence:{},q:-1,pid:null,rl:0,t0:now()};peers.set(m.i,p);J.add(m.i);sendT(0);}
 p.at=now();if(relay)p.rl=now();else if(pid){p.pid=pid;}if(typeof m.q==='number'&&m.s&&typeof m.s==='object'){if(m.q<=p.q)return;p.q=m.q;p.presence=m.s;U.add(m.i);}fire();}
function drop(id){const p=peers.get(id);if(!p)return;peers.delete(id);J.delete(id);U.delete(id);X.push(p);fire();}
/* ---------------- direct */
let lastS=0;const sendT=()=>{push(true);};
function push(force){if(!act)return;const t=now();if(busy&&t-busy<1500)return;const ids=[...peers.values()].filter(linked);if(!ids.length&&!force)return;busy=t;act.send({i:me,q:seq,s:mine}).catch(()=>{}).finally(()=>{busy=0;});}
function open(){const r=Trystero.joinRoom({appId:cfg.app,identity:'none',relayConfig:cfg.relays?{urls:cfg.relays,warnOnRelayFailure:false}:{redundancy:7,warnOnRelayFailure:false},...(cfg.rtc?{rtcConfig:cfg.rtc}:{}),...(cfg.turn?{turnConfig:cfg.turn}:{})},'crew4-'+world);room=r;act=r.makeAction('s');act2=r.makeAction('d');act2.onMessage((d,c)=>{if(room!==r||!d||typeof d!=='object')return;for(const p of peers.values())if(p.pid===c.peerId){tell(p.peer,d);break;}});act.onMessage((d,c)=>{if(room===r)hear(d,c.peerId,false);});
 r.onPeerJoin(c=>{const id=c&&c.peerId||c;try{act.send({i:me,q:seq,s:mine},{target:id}).catch(()=>{});}catch(e){}});
 r.onPeerLeave(c=>{const id=c&&c.peerId||c;for(const p of peers.values())if(p.pid===id){p.pid=null;if(now()-p.rl>6000)drop(p.peer);}});
 if(r.onError)r.onError(e=>{st.err=e.code||String(e);});}
async function close(){const r=room;room=act=act2=null;try{r&&await r.leave();}catch(e){}}
/* ---------------- relay (a public realtime channel; only carries play when a direct link is missing) */
let ws=null,ref=0,joined=false,hb=0,wait=1500;const topic=()=>'realtime:crew4-'+world;
const tx=(event,payload,t)=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify({topic:t||topic(),event,payload,ref:String(++ref),join_ref:'1'}));};
function dial(){if(!cfg.sb||!cfg.sb.url)return;joined=false;try{ws=new WebSocket(cfg.sb.url.replace(/^http/,'ws')+'/realtime/v1/websocket?apikey='+encodeURIComponent(cfg.sb.key)+'&vsn=1.0.0');}catch(e){return;}const w=ws;
 w.onopen=()=>{wait=1500;tx('phx_join',{config:{broadcast:{self:false,ack:false},presence:{key:''},postgres_changes:[],private:false}});};
 w.onmessage=e=>{let m;try{m=JSON.parse(e.data);}catch(_){return;}if(m.event==='phx_reply'&&m.topic===topic()&&m.payload&&m.payload.status==='ok'&&!joined){joined=true;st.relay=true;hello();}else if(m.event==='broadcast'&&m.topic===topic()&&m.payload&&m.payload.payload)hear(m.payload.payload,null,true);};
 w.onclose=()=>{if(ws!==w)return;joined=false;st.relay=false;setTimeout(()=>{if(ws===w)dial();},wait);wait=Math.min(30000,wait*2);};w.onerror=()=>{};}
const say=p=>tx('broadcast',{type:'broadcast',event:'s',payload:p});const hello=()=>{if(joined)say({i:me,q:seq,s:mine});};
/* who needs the relay: heard there, but no direct link after a few seconds */
const need=()=>[...peers.values()].some(p=>!linked(p)&&now()-p.t0>3500&&now()-p.rl<9000);
let rT=0,hT=0;setInterval(()=>{const t=now();st.direct=0;for(const p of[...peers.values()]){if(linked(p))st.direct++;if(t-p.at>(linked(p)?6500:12000))drop(p.peer);}
 if(joined){if(need()){if(t-rT>Math.max(170,(peers.size+1)**2*12)&&rS!==seq){rT=t;rS=seq;hello();}}else if(t-hT>(peers.size?6000:3500)){hT=t;hello();}}
 if(ws&&ws.readyState===1&&t-hb>25000){hb=t;tx('heartbeat',{},'phoenix');}
 /* the shared world is full: the newest players open the next one */
 if(base==='main'&&t-born>7000&&peers.size>=MAX){const o=[me,...peers.keys()].sort();if(o.indexOf(me)>=MAX)go('main'+(++hop),true);}},60);let rS=-1;
const bye=()=>{const m={i:me,x:1};if(joined)say(m);if(act)try{act.send(m).catch(()=>{});}catch(e){}};
async function go(w,keep){bye();world=w;if(!keep){base=w;hop=1;}for(const id of[...peers.keys()])drop(id);born=now();await close();if(ws){const o=ws;ws=null;try{o.close();}catch(e){}}joined=false;open();dial();}
let hidAt=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)hidAt=now();else if(hidAt&&now()-hidAt>20000){hidAt=0;go(world,true);}});
addEventListener('pagehide',()=>{try{bye();room&&room.leave();}catch(e){}});addEventListener('pageshow',e=>{if(e.persisted)go(world,true);});
open();dial();
const url=w=>location.origin+location.pathname.replace(/index\.html$/,'')+(w==='main'||/^main\d$/.test(w)?'':'#w='+w);
return{me,st,get world(){return world;},get isPrivate(){return base!=='main';},peersRaw:peers,url:()=>url(base),
 presence(q){const o={...mine};for(const k in q)if(q[k]===null)delete o[k];else o[k]=q[k];mine=o;seq++;push(false);if(peers.size===0&&now()-lastS>1500){lastS=now();push(true);}return Promise.resolve();},
 onData(f){DL=f;},
 /* a parcel for one friend: straight to their device if possible, else in small steps through the relay */data(to,d,i=0){const p=peers.get(to);if(!p)return;if(p.pid&&act2){try{act2.send(d,{target:p.pid}).catch(()=>{});}catch(e){}}else setTimeout(()=>{if(joined&&peers.has(to))say({i:me,to,d});},i*220);},
 onPeers(f){L.push(f);J=new Set(peers.keys());fire();return()=>{};},
 async privateWorld(){const w=rid(5);history.replaceState(null,'','#w='+w);await go(w);return w;},async mainWorld(){history.replaceState(null,'',location.pathname);await go('main');}};
};
