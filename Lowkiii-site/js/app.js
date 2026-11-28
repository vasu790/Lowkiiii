/* ===== EDIT ME ===== */
const CONFIG={
  whatsapp:"", /* digits only: country code + number, e.g. 919876543210 */
  instagram:"https://www.instagram.com/lowkiiiiiiiiiiiiiiiiiii?fqnt=ZXFjb2tqNXRkeTBl"
};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$("#ig").href=$("#ig2").href=CONFIG.instagram;
if(CONFIG.whatsapp){const w=$("#wa");w.href="https://wa.me/"+CONFIG.whatsapp;w.hidden=false}
const j=(u,d)=>fetch(u,{cache:"no-cache"}).then(r=>r.ok?r.json():d).catch(()=>d);
const tv=$("#tv"),pp=$("#pp"),sd=$("#sd");tv.play().catch(()=>{});
pp.onclick=()=>{tv.paused?tv.play():tv.pause()};tv.onplay=()=>pp.textContent="Pause";tv.onpause=()=>pp.textContent="Play";
sd.onclick=()=>{tv.muted=!tv.muted;sd.textContent=tv.muted?"Sound off":"Sound on";if(!tv.muted)stop()};
const cards=[];const stop=x=>cards.forEach(a=>a!==x&&a.pause());
const fmt=t=>Math.floor(t/60)+":"+String(Math.floor(t%60)).padStart(2,"0");
const DB=[1,2,3].map(n=>({name:"Beat 0"+n,file:`assets/beats/b${n}.mp3`,thumb:`assets/beats/b${n}.jpg`}));
j("beats.json",DB).then(list=>list.forEach(B=>{const d=document.createElement("div");d.className="card";
const info=[B.genre,B.bpm&&B.bpm+" BPM",B.key].filter(Boolean).join(" · ")||"lowkiii · sample";
d.innerHTML=`<div class="h"><img src="${B.thumb||""}" alt=""><div><b>${B.name}</b><small>${info}</small></div><button class="sq">Play</button></div><canvas></canvas><small class="t">0:00</small>`;$("#bl").append(d);
const a=new Audio(B.file),cv=d.querySelector("canvas"),b=d.querySelector("button"),t=d.querySelector(".t");cards.push(a);
let pk=Array.from({length:80},(_,i)=>.3+.25*Math.abs(Math.sin(i*.6)));
const draw=()=>{const r=devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;if(!w)return;cv.width=w*r;cv.height=h*r;const x=cv.getContext("2d");x.scale(r,r);const p=a.duration?a.currentTime/a.duration:0;pk.forEach((v,i)=>{x.fillStyle=i/pk.length<p?"#c0282f":"rgba(232,228,218,.55)";const bh=Math.max(2,v*h);x.fillRect(i*w/pk.length+1,(h-bh)/2,w/pk.length-2,bh)})};
a.onloadedmetadata=draw;a.ontimeupdate=()=>{t.textContent=fmt(a.currentTime)+" / "+fmt(a.duration||0);draw()};a.onended=()=>a.currentTime=0;
a.onplay=()=>{b.textContent="Pause";stop(a);if(!tv.muted){tv.muted=true;sd.textContent="Sound off"}};a.onpause=()=>b.textContent="Play";
b.onclick=()=>a.paused?a.play():a.pause();cv.onclick=e=>{if(a.duration)a.currentTime=e.offsetX/cv.clientWidth*a.duration};
fetch(B.file).then(r=>r.arrayBuffer()).then(ab=>new (window.AudioContext||window.webkitAudioContext)().decodeAudioData(ab)).then(buf=>{const c=buf.getChannelData(0),s=Math.floor(c.length/80);pk=pk.map((_,i)=>{let m=0;for(let q=0;q<s;q+=40)m=Math.max(m,Math.abs(c[i*s+q]||0));return m});const mx=Math.max(...pk)||1;pk=pk.map(v=>.08+.92*v/mx);draw()}).catch(()=>{});
addEventListener("resize",draw);setTimeout(draw,300)}));
const lb=$("#lb");
const DP=["01-spotify","02-fl-studio","03-on-repeat","04-on-repeat-ii","05-city-lights"].map(n=>({src:`assets/portfolio/${n}.jpg`,caption:n}));
j("portfolio.json",DP).then(list=>list.forEach(P=>{const f=document.createElement("figure");f.innerHTML=`<img loading="lazy" src="${P.src}" alt="${P.caption||""}">`;f.onclick=()=>{lb.querySelector("img").src=P.src;lb.classList.add("on")};$("#pg").append(f)}));
lb.onclick=()=>lb.classList.remove("on");
let cur="home",busy=false;const panel=$("#panel"),sw=$("#swoosh");
function go(id,first){if(busy||(id===cur&&!first))return;busy=true;const old=$("section.cur"),btn=$(`[data-go="${cur}"]`),nb=$(`[data-go="${id}"]`);
 if(!first){btn.classList.remove("spray");btn.classList.add("erase");if(old)old.classList.add("out");sw.classList.remove("run");void sw.offsetWidth;sw.classList.add("run")}
 setTimeout(()=>{$$("#nav button").forEach(b=>b.classList.remove("on","erase"));if(old)old.classList.remove("cur","out");
  const n=$(`[data-s="${id}"]`);panel.classList.toggle("show",!!n);if(n)n.classList.add("cur");
  $$("#nav button").forEach(b=>{b.classList.remove("spray");void b.offsetWidth;b.classList.add("spray")});nb.classList.add("on");
  const l=$("#line");l.classList.remove("spray");l.style.display=n?"none":"";if(!n){void l.offsetWidth;l.classList.add("spray")}
  cur=id;busy=false;history.replaceState(null,"","#"+id)},first?0:560)}
$$("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
$("#line").classList.add("spray");go(location.hash.slice(1)||"home",true);
