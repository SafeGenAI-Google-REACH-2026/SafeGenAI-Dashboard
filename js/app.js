// SafeGenAI: rendering, state and interactions.
/* ============ helpers ============ */
const R=Object.fromEntries(RISKS.map(r=>[r.id,r]));
const score=r=>r.L*r.I, sorted=l=>[...l].sort((a,b)=>score(b)-score(a)||b.I-a.I);
sorted(RISKS).forEach((r,i)=>r.n=i+1);
const band=r=>score(r)>=15?["Higher","var(--hi)","var(--ph)"]:score(r)>=9?["Medium","var(--mid)","var(--pm)"]:["Lower","var(--lo)","var(--pl)"];
const lvl=r=>`<span class="lvl" style="background:${band(r)[1]}">${band(r)[0]}</span>`;
const ricon=(r,bg)=>`<span class="ricon" style="background:${bg||band(r)[2]}">${ic(r.icon)}</span>`;
const meters=r=>`<div class="meter"><span class="muted">How often</span><span class="bar" data-n="${r.L}">${[1,2,3,4,5].map(i=>`<i class="${i<=r.L?'f':''}"></i>`).join("")}</span><b>${OFTEN[r.L]}</b></div><div class="meter"><span class="muted">How bad</span><span class="bar" data-n="${r.I}">${[1,2,3,4,5].map(i=>`<i class="${i<=r.I?'f':''}"></i>`).join("")}</span><b>${BAD[r.I]}</b></div>`;
const pos=r=>({x:(r.I-.5)*20,y:(r.L-.5)*20});
const lbl=(arr,k)=>arr.find(a=>a[0]===k)[1];

/* ============ state ============ */
const params=new URLSearchParams(location.search);
// each group's site: its name, logo and tabs, plus the filled button at the end of the tabs
const SITES={
  safegenai:{name:"SafeGenAI",logo:()=>LOGO,tabs:[["home","Home"],["risks","Risks"]],cta:`<button class="ckbtn" data-ck aria-haspopup="dialog">Check-up</button>`},
  promptwise:{name:"PromptWise",logo:()=>PWLOGO,tabs:[["home","Home"],["learn","Learn"],["practice","Practice"]],cta:`<button class="ckbtn" data-pwbuild aria-haspopup="dialog">Builder</button>`}};
const site0=SITES[params.get("site")]?params.get("site"):"safegenai";
const S={site:site0,tab:SITES[site0].tabs.some(([k])=>k===params.get("tab"))?params.get("tab"):"home",f:{scen:new Set(),aud:new Set()},seen:false,fstep:0,
  sel:null,map:"pill",mapPrev:"pill",corner:"br",big:false,ck:{step:-1,ans:{},who:null},trustDone:false};
const match=r=>(!S.f.scen.size||r.scen.some(s=>S.f.scen.has(s)))&&(!S.f.aud.size||r.aud.some(a=>S.f.aud.has(a)));
const count=()=>RISKS.filter(match).length;
const nFilters=()=>S.f.scen.size+S.f.aud.size;

/* ============ HOME ============ */
function Home(){
  const top=sorted(RISKS).slice(0,5);
  return `<div class="wrap">
  <section class="hero ${S.heroDone||RM?"":"intro"}"><h1 style="--d:0">Use AI with confidence</h1><p style="--d:1">A practical guide to using AI safely: five rules, the risks to watch for, and a quick check-up.</p><button class="faces" data-goteam style="--d:2" aria-label="By five Hampton University students. Meet the team"><span>${TEAM.map(([n,,f],i)=>`<img src="assets/team/${f}.jpg" alt="" style="--j:${i}">`).join("")}</span>By five Hampton University students</button><button class="btn" data-ck style="--d:3" aria-haspopup="dialog">Take the 2-minute check-up</button></section>
  <section class="sec"><h2>Five rules for using AI safely</h2>
   <div class="r3" id="r3" role="region" aria-label="Five rules" tabindex="0">${RULES.map((r,i)=>`<div class="c" role="group" aria-label="Rule ${i+1} of 5" style="background:var(--c${i+1})"><div class="top"><span class="nb">${i+1}</span>${ic(r.icon)}</div><h3>${r.t}</h3><p>${r.line}</p><div class="do">${r.do}</div></div>`).join("")}</div>
   <div class="tnav" id="r3nav"><button class="navb" data-r3="-1" aria-label="Previous rule"><svg class="i" viewBox="0 0 24 24"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg></button><div class="tdots" aria-hidden="true">${RULES.map(()=>"<i></i>").join("")}</div><button class="navb" data-r3="1" aria-label="Next rule"><svg class="i" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg></button></div></section>
  <section class="sec"><div class="card trust" id="trust"><span class="eyebrow" style="--ec:var(--c5)">Checklist</span><h2 style="margin:0 0 14px">Before you trust an AI answer, ask:</h2>
   ${TRUST.map(t=>`<div class="row ${S.trustDone?'done':''}"><span class="box"><svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg></span>${t}</div>`).join("")}</div></section>
  <section class="sec" id="tourhead" style="padding-bottom:0;padding-top:28px"><h2>The biggest risks, one at a time</h2><p class="muted" style="margin:0">Step through the cards to see where each one falls. <span class="ph">placeholder ratings</span></p></section>
  <div class="tour" id="tour">
   <div class="card mapcard"><div class="plot"><div class="yl">More often →</div><div class="sq" id="tsq" role="img" aria-label="Risk graph"><div class="gl"></div><div class="dot" id="tdot"></div><div class="ttag" id="ttag"></div></div><div class="xl">More severe →</div></div></div>
   <div class="cards">${top.map((r,i)=>`<div class="card tcard" data-step="${r.id}"><div class="head">${ricon(r,`var(--c${i+1})`)}<div><div class="muted small">${i+1} of ${top.length}</div><h3 style="margin:0">${r.name}</h3></div></div><div class="det"><div><p style="margin:0 0 8px">${r.plain}</p><div class="small"><b>${OFTEN[r.L]}</b> and <b>${BAD[r.I].toLowerCase()}</b> when it happens.</div><div class="small more"><b>Watch for:</b> ${r.signs}<br><b>What to do:</b> ${r.act}</div></div></div></div>`).join("")}</div>
   <div class="tnav"><button class="navb" data-tstep="-1" aria-label="Previous risk"><svg class="i" viewBox="0 0 24 24"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg></button><div class="tdots" aria-hidden="true">${top.map(()=>"<i></i>").join("")}</div><button class="navb" data-tstep="1" aria-label="Next risk"><svg class="i" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg></button></div></div>
  <div class="tourend"><button class="btn" data-tab="risks">See more risks</button></div>
  <section class="sec"><h2 style="text-align:center">Meet the team</h2><p class="muted" style="text-align:center;margin-top:0">Hampton University · Google REACH 2026</p>
   <div class="teamwrap" style="margin-top:22px"><div class="tstack" aria-hidden="true">${TEAM.map(([n,,f],i)=>`<img src="assets/team/${f}.jpg" alt="" style="--i:${i}">`).join("")}</div><div class="team ${S.teamDone||RM?"":"pre"}">${TEAM.map(([n,m,f],i)=>`<div style="--i:${i}"><img src="assets/team/${f}.jpg" alt=""><b>${n}</b><span>${m}</span></div>`).join("")}</div></div></section>
  <section class="sec" style="padding-top:8px"><div class="help"><div><h3>Scammed? Get help</h3><p class="muted" style="margin:0">It’s not your fault.</p></div><div><b>Report it</b><br><a href="https://reportfraud.ftc.gov">reportfraud.ftc.gov</a></div><div><b>AARP Fraud Watch (free)</b><br><a href="tel:8779083360">877-908-3360</a></div><div><b>Someone you trust</b><br>Call a family member first.</div></div></section></div>`;
}
let tourGo=()=>{};
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
// soft snap for the risk tour only: if a scroll comes to rest close to it, line it up under the header
let snapT;addEventListener("scroll",()=>{clearTimeout(snapT);snapT=setTimeout(()=>{if(S.tab!=="home")return;const t=document.getElementById("tourhead");if(!t)return;
  const d=t.getBoundingClientRect().top-headerH();if(Math.abs(d)>6&&Math.abs(d)<innerHeight*.2)scrollBy({top:d,behavior:RM?"auto":"smooth"})},180)},{passive:true});
function movePill(old){const p=document.querySelector(".tpill"),on=document.querySelector(".tabs button.on");if(!p)return;
  if(!on){p.style.opacity=0;return}p.style.opacity=1;
  const set=()=>{p.style.width=on.offsetWidth+"px";p.style.transform=`translateX(${on.offsetLeft}px)`};
  if(old&&!RM){p.style.transition="none";p.style.transform=old.t;p.style.width=old.w;p.offsetWidth;p.style.transition="";requestAnimationFrame(set)}else{p.style.transition="none";set();p.offsetWidth;p.style.transition=""}}
addEventListener("resize",()=>movePill(null));
// the tabs are measured with the fallback font on a first visit; re-measure once Figtree arrives
if(document.fonts){document.fonts.ready.then(()=>movePill(null));document.fonts.addEventListener("loadingdone",()=>movePill(null))}
function reveal(){if(RM)return;S.seenSec=S.seenSec||{};const seen=S.seenSec[S.site+":"+S.tab]=S.seenSec[S.site+":"+S.tab]||new Set();
  const secs=[...document.querySelectorAll("main .sec")];
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add("in");seen.add(secs.indexOf(e.target))}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});
  secs.forEach((x,i)=>{if(seen.has(i))return;x.classList.add("rv");io.observe(x)})}
function wireHome(){
  const r3=document.getElementById("r3"),rn=document.getElementById("r3nav");
  if(r3&&rn){const rd=[...rn.querySelectorAll(".tdots i")],rb=rn.querySelectorAll(".navb"),w=()=>r3.querySelector(".c").offsetWidth+14;
    const sync=()=>{const i=Math.max(0,Math.min(rd.length-1,Math.round(r3.scrollLeft/w())));rd.forEach((d,k)=>d.classList.toggle("on",k===i));rb[0].disabled=i===0;rb[1].disabled=i===rd.length-1};
    r3.addEventListener("scroll",()=>requestAnimationFrame(sync),{passive:true});rd.forEach((d,k)=>d.onclick=()=>r3.scrollTo({left:k*w(),behavior:RM?"auto":"smooth"}));sync()}
  // team: the bubbles wave, swell, then shrink away; only after they've gone do the cards pop in
  // each site remembers its own "already played" flags
  const tk=S.site==="promptwise"?"pwTeamDone":"teamDone";
  const tw=document.querySelector(".teamwrap");
  if(tw&&!S[tk]&&!RM){const st=tw.querySelector(".tstack"),tm=tw.querySelector(".team");
    const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();S[tk]=true;
      setTimeout(()=>st.classList.add("wave"),500);             // a beat to breathe, then a wave across the faces
      setTimeout(()=>st.classList.add("swell"),500+1250);       // as the last face lands, swell gently
      setTimeout(()=>st.classList.add("out"),500+1250+420);     // then shrink away, picking up speed
      setTimeout(()=>tm.classList.remove("pre"),500+1250+420+220); // cards start while the last of it fades
      setTimeout(()=>st.classList.add("gone"),500+1250+420+320)},{threshold:.3});io.observe(tw)}
  else if(tw)tw.querySelector(".tstack").classList.add("gone");
  const tr=document.getElementById("trust"),trk=tr&&tr.dataset.k||"trustDone";
  if(tr&&!S[trk]){const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();S[trk]=true;tr.querySelectorAll(".row").forEach((row,i)=>setTimeout(()=>row.classList.add("done"),350+i*550))}},{threshold:.6});io.observe(tr)}
  const tour=document.getElementById("tour");if(!tour)return;
  const cards=[...tour.querySelectorAll(".tcard")],dots=[...tour.querySelectorAll(".tdots i")];let cur=-1;
  const mc=tour.querySelector(".mapcard");let seen=false,bt;
  const sizeBig=()=>tour.style.setProperty("--big",Math.max(170,Math.min(mc.clientWidth-60,innerHeight-headerH()-330,340))+"px");sizeBig();
  const placeDot=i=>{const r=R[cards[i].dataset.step],p=pos(r),d=document.getElementById("tdot"),t=document.getElementById("ttag");d.style.left=p.x+"%";d.style.bottom=p.y+"%";t.textContent=r.name;
    // the label is clamped against the square's live size, and flips below the dot near the top
    const hw=t.offsetWidth/2+8,th=t.offsetHeight,yt=100-p.y,below=yt<25;t.classList.toggle("below",below);
    t.style.left=`clamp(${hw}px, ${p.x}%, calc(100% - ${hw}px))`;t.style.top=below?`min(${yt}%, calc(100% - ${th+24}px))`:`max(${yt}%, ${th+24}px)`};
  // grow the graph, move the dot, then shrink back and open the card (about 1.4s end to end)
  let pt;const show=i=>{clearTimeout(pt);if(RM){placeDot(i);return}clearTimeout(bt);sizeBig();tour.classList.add("big");pt=setTimeout(()=>placeDot(i),250);bt=setTimeout(()=>tour.classList.remove("big"),850)};
  const setStep=i=>{if(i===cur)return;const first=cur<0;cur=i;cards.forEach((c,k)=>{c.classList.toggle("on",k===i);c.setAttribute("aria-hidden",k!==i)});
    {const r=R[cards[i].dataset.step];document.getElementById("tsq").setAttribute("aria-label",`Risk graph: ${r.name} is ${OFTEN[r.L].toLowerCase()} and ${BAD[r.I].toLowerCase()}`);if(!first)announce(`${i+1} of ${cards.length}: ${r.name}`)}dots.forEach((d,k)=>d.classList.toggle("on",k===i))};
  // ‹ › and the dots move the cards without the grow/fold animation
  let settleT,quiet=false;
  tour.querySelector(".sq").onclick=()=>show(cur);
  const row=tour.querySelector(".cards"),step=()=>cards[1].offsetLeft-cards[0].offsetLeft;
  // dots follow the swipe right away; the graph only reacts once the swipe has settled
  row.addEventListener("scroll",()=>{
    const grow=seen&&!RM&&!quiet;
    // the moment the cards start moving: graph grows, card folds to its title
    if(grow){clearTimeout(bt);clearTimeout(pt);if(!tour.classList.contains("big")){sizeBig();tour.classList.add("big")}}
    // the dot follows the swipe as soon as a new card is closest
    requestAnimationFrame(()=>{const i=Math.max(0,Math.min(cards.length-1,Math.round(row.scrollLeft/step())));if(i!==cur){setStep(i);if(seen)placeDot(i)}syncNav()});
    // once the swipe rests, shrink the graph and open the card
    clearTimeout(settleT);settleT=setTimeout(()=>{quiet=false;if(grow)bt=setTimeout(()=>tour.classList.remove("big"),450)},120)},{passive:true});
  // one card per swipe: follow the finger, never past the next card, then settle on it
  let tx=null;
  row.addEventListener("touchstart",e=>{const t=e.touches[0];tx={x:t.clientX,y:t.clientY,t:performance.now(),base:row.scrollLeft,from:Math.round(row.scrollLeft/step()),lock:null,lx:t.clientX,lt:performance.now(),v:0}},{passive:true});
  row.addEventListener("touchmove",e=>{if(!tx)return;const t=e.touches[0],dx=t.clientX-tx.x,dy=t.clientY-tx.y;
    if(tx.lock===null&&Math.abs(dx)+Math.abs(dy)>6)tx.lock=Math.abs(dx)>Math.abs(dy)?"x":"y";
    if(tx.lock!=="x")return;row.style.scrollSnapType="none";
    const now=performance.now();if(now>tx.lt)tx.v=(t.clientX-tx.lx)/(now-tx.lt);tx.lx=t.clientX;tx.lt=now;
    const s1=step(),lo=Math.max(0,(tx.from-1)*s1),hi=Math.min((cards.length-1)*s1,(tx.from+1)*s1);
    row.scrollLeft=Math.max(lo,Math.min(hi,tx.base-dx))},{passive:true});
  const tend=e=>{if(!tx)return;const g=tx;tx=null;if(g.lock!=="x")return;
    const dx=e.changedTouches[0].clientX-g.x,s1=step();let to=g.from;
    if(Math.abs(dx)>s1*.22||Math.abs(g.v)>.3)to=g.from+((Math.abs(g.v)>.3?-g.v:-dx)>0?1:-1);
    to=Math.max(0,Math.min(cards.length-1,to));
    row.scrollTo({left:to*s1,behavior:RM?"auto":"smooth"});setTimeout(()=>{if(!tx)row.style.scrollSnapType=""},500)};
  row.addEventListener("touchend",tend);row.addEventListener("touchcancel",tend);
  tourGo=i=>{quiet=true;tour.classList.remove("big");clearTimeout(bt);row.scrollTo({left:Math.max(0,Math.min(cards.length-1,i))*step(),behavior:"smooth"})};
  dots.forEach((d,k)=>d.onclick=()=>tourGo(k));
  var navs=tour.querySelectorAll("[data-tstep]");var syncNav=()=>{navs[0].disabled=cur===0;navs[1].disabled=cur===cards.length-1};
  const d0=document.getElementById("tdot");d0.style.left="50%";d0.style.bottom="50%";cur=-1;setStep(0);syncNav();
  const io0=new IntersectionObserver(es=>{if(es[0].isIntersecting){io0.disconnect();seen=true;show(cur)}},{threshold:.7});io0.observe(mc);
}

/* ============ RISKS (tiles) + filters ============ */
const optCards=(arr,set,key)=>`<div class="opts">${arr.map(([k,l,icn])=>`<button class="optc ${set.has(k)?'on':''}" aria-pressed="${set.has(k)}" data-tog="${key}:${k}">${ic(icn)}${l}</button>`).join("")}</div>`;
const chipSet=(arr,set,key)=>`<div class="chips">${arr.map(([k,l,icn])=>`<button class="chip ${set.has(k)?'on':''}" aria-pressed="${set.has(k)}" data-tog="${key}:${k}">${ic(icn)}${l}</button>`).join("")}</div>`;
const activeChips=()=>[...[...S.f.scen].map(k=>["scen",k,lbl(SCEN,k)]),...[...S.f.aud].map(k=>["aud",k,lbl(AUD,k)])].map(([g,k,l])=>`<button class="achip" data-tog="${g}:${k}">${l}<i>${XI}</i></button>`).join("");
const listText=(set,arr)=>[...set].map(k=>lbl(arr,k).toLowerCase()).join(", ");

function filterUI(){
  const n=nFilters();
  return `<div class="fbar"><div class="chiprow"><button class="fbtn" data-fsheet>${ic("sliders")} Filters ${n?`<em>${n}</em>`:''}</button>${n?activeChips():`<span class="muted small">Showing every risk in this guide</span>`}</div></div>`;
}
function Risks(){
  const list=sorted(RISKS.filter(match));
  return `<div class="wrap"><div class="pagehead"><h1>Common AI risks</h1><p class="muted" style="margin:0">The risks our research focused on. Tap one to learn what it is and what to do. <span class="ph">placeholder ratings</span></p></div>
  ${filterUI()}
  <div class="rcg">${list.map(r=>`<button class="tile" aria-haspopup="dialog" data-band="${band(r)[0]}" style="--tb:${band(r)[2]}" data-risk="${r.id}">${ic(r.icon)}<div><b>${r.name}</b>${lvl(r)}</div></button>`).join("")||`<p class="muted">No risks match. <button class="linkbtn" data-clear>Show all</button></p>`}</div></div>`;
}

/* first visit: full-screen step-by-step questions */
function openFlow(step=0,redraw=false){const dir=step>S.fstep?"next":step<S.fstep?"back":"";S.fstep=step;const el=document.getElementById("flow");el.classList.toggle("redraw",redraw);const q=step===0?["What do you use AI for?","Pick as many as you like.",optCards(SCEN,S.f.scen,"scen")]:["Who are you looking out for?","We’ll put their risks first.",optCards(AUD,S.f.aud,"aud")];
  el.innerHTML=`<div class="in ${dir}"><div style="display:flex;justify-content:space-between;align-items:center"><button class="linkbtn" data-flowback>${step?'← Back':''}</button><button class="linkbtn" data-flowdone>Skip</button></div>
   <div class="prog"><i class="on"></i><i class="${step?'on':''}"></i></div><h1 style="font-size:34px" id="flowh" tabindex="-1">${q[0]}</h1><p class="muted" style="margin-top:0">${q[1]}</p>${q[2]}</div>
   <div class="foot"><span class="muted small">${count()} ${count()===1?"risk matches":"risks match"}</span><button class="btn" data-flownext>${step?`Show my ${count()} risks`:'Next'}</button></div>`;
  el.classList.add("on");document.body.classList.add("nomap");document.getElementById("app").inert=true;
  if(!redraw){flowOpener=flowOpener||document.activeElement;document.getElementById("flowh").focus({preventScroll:true})}else announce(`${count()} ${count()===1?"risk matches":"risks match"}`)}
let flowOpener=null;
function closeFlow(){const fl=document.getElementById("flow");document.getElementById("app").inert=false;flowOpener=null;setTimeout(()=>document.getElementById("main")?.focus({preventScroll:true}),0);fl.classList.remove("on");setTimeout(()=>fl.classList.remove("fade"),350);document.body.classList.remove("nomap");S.seen=true;render()}

/* afterwards: Filters button opens one sheet of grouped chips */
function filterSheet(){openSheet(`<h2 style="margin-top:6px">What matters to you?</h2><p class="muted" style="margin-top:0">We’ll show the risks that fit. You can change this anytime.</p>
  <h3 style="font-size:17px;font-family:var(--fb);margin:18px 0 10px">I use AI for</h3>${chipSet(SCEN,S.f.scen,"scen")}
  <h3 style="font-size:17px;font-family:var(--fb);margin:22px 0 10px">I’m looking out for</h3>${chipSet(AUD,S.f.aud,"aud")}
  <div class="sheetfoot"><button class="linkbtn" data-clear>Clear</button><button class="btn" data-close>Show ${count()} risks</button></div>`,"filters")}

/* ============ risk map: pill → floating → modal ============ */
const MAP=document.getElementById("map");
MAP.querySelector(".fp").innerHTML=`${ic("map")} Risk map`;
function headerH(){return document.querySelector("header.top")?.offsetHeight||60}
function setDot(){const d=document.getElementById("mdot"),c=document.getElementById("mcap"),vis=RISKS.filter(match);
  // a small dot for every risk that matches the filters (nudged apart when they share a square); tap one to open it
  const groups={};vis.forEach(r=>(groups[r.L+"-"+r.I]=groups[r.L+"-"+r.I]||[]).push(r));
  document.getElementById("adots").innerHTML=vis.map(r=>{const g=groups[r.L+"-"+r.I],k=g.indexOf(r),p=pos(r),dx=(k-(g.length-1)/2)*6;
    return `<button data-risk="${r.id}" aria-label="${r.name}" class="${r.id===S.sel?'sel':''}" style="left:${p.x+dx}%;bottom:${p.y}%;--c:${band(r)[1]}"></button>`}).join("");
  if(!S.sel){d.style.opacity=0;c.innerHTML=`<span class="muted">${vis.length} ${vis.length===1?"risk":"risks"} · tap a dot</span>`;return}
  const r=R[S.sel],p=pos(r),g=groups[r.L+"-"+r.I]||[r],dx=(g.indexOf(r)-(g.length-1)/2)*6;d.style.opacity=1;d.style.left=(p.x+dx)+"%";d.style.bottom=p.y+"%";c.innerHTML=`<b>${r.name}</b>`}
let autoT;
function moveMap(state,{instant=false}={}){
  // the floating map tucks itself away after a few quiet seconds
  clearTimeout(autoT);if(state==="float")autoT=setTimeout(()=>{if(S.map==="float"&&!drag)moveMap("pill")},5000);
  const el=MAP,fw=el.offsetWidth,fh=el.offsetHeight;S.map=state;
  el.style.transition="none";el.className="m-"+state+(state==="float"&&S.big?" big":"");
  const slot=document.getElementById("mapslot");
  const w=state==="pill"?136:state==="float"?180:Math.min(300,(slot?.clientWidth||300)-40);
  el.style.width=w+"px";el.style.height="auto";const h=state==="pill"?44:el.offsetHeight;
  let x,y;
  if(state==="sheet"&&slot){slot.style.height=(h+6)+"px";const r=slot.getBoundingClientRect();x=r.left+(r.width-w)/2;y=r.top}
  else{const c=state==="pill"?"br":S.corner;x=c[1]==="l"?16:innerWidth-w-16;y=c[0]==="t"?headerH()+12:innerHeight-h-84}
  if(!instant&&fw){el.style.width=fw+"px";el.style.height=fh+"px";el.offsetHeight;el.style.transition=""}
  el.style.width=w+"px";el.style.height=h+"px";el.style.left=x+"px";el.style.top=y+"px";
  if(instant||!fw)requestAnimationFrame(()=>requestAnimationFrame(()=>el.style.transition=""));
}
function dockMap(){const slot=document.getElementById("mapslot");if(S.map!=="sheet"||!slot)return;slot.style.height="";slot.appendChild(MAP);MAP.classList.add("m-static")}
function undockMap(){if(!MAP.classList.contains("m-static"))return;const r=MAP.getBoundingClientRect();MAP.style.transition="none";MAP.classList.remove("m-static");document.body.appendChild(MAP);
  Object.assign(MAP.style,{left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px"});MAP.offsetHeight}
function syncMap(){if(sheetKind!=="risk"){document.body.appendChild(MAP);MAP.className="m-hidden"}else setDot()}
let drag=null;
MAP.addEventListener("pointerdown",e=>{clearTimeout(autoT);if(S.map!=="float"||e.target.closest("button"))return;drag={dx:e.clientX-MAP.offsetLeft,dy:e.clientY-MAP.offsetTop};MAP.style.transition="none";MAP.setPointerCapture(e.pointerId)});
MAP.addEventListener("pointermove",e=>{if(!drag)return;MAP.style.left=(e.clientX-drag.dx)+"px";MAP.style.top=(e.clientY-drag.dy)+"px"});
MAP.addEventListener("pointerup",()=>{if(!drag)return;drag=null;MAP.style.transition="";const cx=MAP.offsetLeft+MAP.offsetWidth/2,cy=MAP.offsetTop+MAP.offsetHeight/2;S.corner=(cy<innerHeight/2?"t":"b")+(cx<innerWidth/2?"l":"r");moveMap("float")});


function openRisk(id){const r=R[id];S.sel=id;
  // keep the one map element alive across risk switches so its dot slides to the new spot
  if(MAP.parentElement!==document.body)document.body.appendChild(MAP);
  openSheet(`<div class="grab"></div><div class="mapslot" id="mapslot"></div><p class="muted small maphint">Tap another dot to switch risks</p><div style="display:flex;gap:12px;align-items:center;margin:4px 0 10px">${ricon(r)}<div><div class="muted small">${band(r)[0]} concern</div><h2 style="margin:0;font-size:26px">${r.name}</h2></div></div>
  <p style="margin:0 0 8px">${r.plain}</p>${meters(r)}<div class="kv"><div><b>Watch for</b>${r.signs}</div><div><b>What to do</b>${r.act}</div><div><b>Affects most</b>${r.who}</div></div>${r.pw?`<button class="pwlink" data-go="promptwise:${r.pw[0]}">${PWLOGO}<span><small class="muted">On PromptWise</small>${r.pw[1]}</span>${ic("arrow")}</button>`:""}`,"risk",true);
  document.getElementById("mapslot").appendChild(MAP);MAP.removeAttribute("style");MAP.className="m-sheet m-static";
  requestAnimationFrame(setDot);
}

/* ============ sheet ============ */
let sheetKind=null;
let sheetOpener=null;
function openSheet(h,kind="",noGrab){if(!document.getElementById("sheet").classList.contains("on"))sheetOpener=document.activeElement;sheetKind=kind;document.body.classList.toggle("nomap",kind!=="risk");const s=document.getElementById("sheet");s.innerHTML=(noGrab?"":`<div class="grab"></div>`)+`<button class="x" data-close aria-label="Close">${XI}</button>`+h;s.classList.add("on");document.getElementById("scrim").classList.add("on");s.scrollTop=0;document.getElementById("app").inert=true;
  const hd=s.querySelector("h2,h3");if(hd){hd.id="sheeth";hd.tabIndex=-1;s.setAttribute("aria-labelledby","sheeth");hd.focus({preventScroll:true})}}
function closeSheet(){if(!document.getElementById("sheet").classList.contains("on"))return;document.getElementById("app").inert=false;
  const op=sheetOpener;sheetOpener=null;setTimeout(()=>{const t=op&&op.isConnected?op:document.getElementById("main");t&&t.focus({preventScroll:true})},0);document.getElementById("sheet").classList.remove("on");document.getElementById("scrim").classList.remove("on");
  document.body.classList.remove("nomap");if(sheetKind==="filters"){S.seen=true;render()}sheetKind=null}
function checkup(){const c=S.ck,o=[["Yes",0],["Partly",1],["No",2],["Not sure",2]];let h;
  if(c.step<0)h=`<h2 style="margin-top:6px">AI safety check-up</h2><p class="muted">Five quick questions. <span class="ph">placeholder</span></p><div class="aud">${["Myself","My family","A school or church","A business"].map((a,i)=>`<button data-who="${a}" style="--i:${i}"><b>${a}</b></button>`).join("")}</div>`;
  else if(c.step<CHECK.length)h=`<div class="muted small">Question ${c.step+1} of 5</div><div class="steps">${CHECK.map((_,i)=>`<i class="${i<c.step?'on':i===c.step?'on now':''}"></i>`).join("")}</div><h3 style="font-size:22px">${CHECK[c.step].q}</h3>${o.map(([l],i)=>`<button class="opt" data-ans="${i}" style="--i:${i}">${l}</button>`).join("")}`;
  else{const rows=CHECK.map((q,i)=>({r:R[q.r],g:o[c.ans[i]][1]})).sort((a,b)=>b.g-a.g);h=`<h2 style="margin-top:6px">Your biggest gaps</h2>${rows.map((x,i)=>`<div class="resrow" style="--i:${i}"><div><b>${x.r.name}</b><div class="muted small">${x.g?x.r.act:'Covered.'}</div></div><span class="lvl" style="background:${['var(--lo)','var(--mid)','var(--hi)'][x.g]}">${['Good','Gap','Big gap'][x.g]}</span></div>`).join("")}<button class="btn sm" data-restart style="margin-top:14px">Start over</button>`}
  openSheet(`<div class="ck">${h}</div>`,"ck")}
// Project page (paper, presentation, outreach): built but not linked from the tabs until there is content for it.
function Project(){return `<div class="wrap" style="max-width:900px"><div class="pagehead"><h1>The project</h1><p class="muted">Our paper, presentation and outreach. Files go here when they’re ready.</p></div>
  <section class="sec"><h2>Paper</h2><div class="slot" style="min-height:160px">Paper PDF + abstract</div></section><section class="sec"><h2>Presentation</h2><div class="slot" style="aspect-ratio:16/9">Slides</div></section>
  <section class="sec"><h2>Outreach</h2><div class="slot" style="min-height:200px">Event photos</div></section></div>`}

/* switching group sites: only the names in the header move; the page itself swaps instantly */
function swapNames(old,to){if(RM)return;const ease="cubic-bezier(.3,1.25,.45,1)";
  document.querySelectorAll(".groups [data-key]").forEach(b=>{const o=old[b.dataset.key];if(!o)return;const n=b.getBoundingClientRect();
    const dx=(o.left+o.width/2)-(n.left+n.width/2),dy=(o.top+o.height/2)-(n.top+n.height/2),sc=o.fs/parseFloat(getComputedStyle(b).fontSize);if(Math.abs(dx)<1&&Math.abs(dy)<1)return;
    // the site you picked arcs over the top into the middle; the one it replaces dips under on its way out
    const up=b.dataset.key===to,lift=up?-10:6;b.style.zIndex=up?2:1;b.style.position="relative";
    b.animate([{transform:`translate(${dx}px,${dy}px) scale(${sc})`},{transform:`translate(${dx/2}px,${dy/2+lift}px) scale(${up?1.08:.92})`,offset:.45},{transform:"none"}],{duration:520,easing:ease}).onfinish=()=>{b.style.zIndex="";b.style.position=""}});}

/* ============ render + events ============ */
function render(){
  const y=scrollY;
  const oldTiles={};document.querySelectorAll(".tile[data-risk]").forEach(t=>oldTiles[t.dataset.risk]=t.getBoundingClientRect());
  const oldNames={};if(S.swap)document.querySelectorAll(".groups [data-key]").forEach(b=>{const r=b.getBoundingClientRect();oldNames[b.dataset.key]={left:r.left,top:r.top,width:r.width,height:r.height,fs:parseFloat(getComputedStyle(b).fontSize)}});
  const op=document.querySelector(".tpill"),oldPill=op&&op.style.transform?{t:op.style.transform,w:op.style.width}:null;
  // the open site sits in the middle; the other group sites sit either side
  const cur=SITES[S.site],other=S.site==="promptwise"?"safegenai":"promptwise";
  document.getElementById("app").innerHTML=`<header class="top"><div class="topin"><div class="groups"><button class="side" data-key="securedata" data-soon="SecureData" aria-label="SecureData, coming soon">${ic("lock")}SecureData</button><button class="logo" data-key="${S.site}" data-tab="home" aria-label="${cur.name} home">${cur.logo()}${cur.name}</button><button class="side go" data-key="${other}" data-site="${other}">${SITES[other].logo()}${SITES[other].name}</button></div><nav class="tabs" aria-label="Main"><i class="tpill" aria-hidden="true"></i>${cur.tabs.map(([k,l])=>`<button data-tab="${k}" class="${S.tab===k?'on':''}" ${S.tab===k?'aria-current="page"':''}>${l}</button>`).join("")}${cur.cta}</nav></div></header>
  <main id="main" tabindex="-1">${S.site==="promptwise"?(S.tab==="learn"?PWLearn():S.tab==="practice"?PWPractice():PWHome()):S.tab==="risks"?Risks():Home()}</main>`;
  document.title=S.site==="promptwise"?"PromptWise":"SafeGenAI";
  scrollTo(0,y);
  
  document.documentElement.style.setProperty("--hh",headerH()+"px");
  const u=new URL(location);if(S.site==="safegenai")u.searchParams.delete("site");else u.searchParams.set("site",S.site);u.searchParams.set("tab",S.tab);history.replaceState(null,"",u);
  if(S.tab==="home")wireHome();
  const swapping=S.swap;movePill(swapping?null:oldPill);
  if(swapping){swapNames(oldNames,swapping);S.swap=null}
  if(!RM&&Object.keys(oldTiles).length)document.querySelectorAll(".tile[data-risk]").forEach(t=>{const o=oldTiles[t.dataset.risk];
    if(!o){t.classList.add("new");return}const n=t.getBoundingClientRect(),dx=o.left-n.left,dy=o.top-n.top;if(!dx&&!dy)return;
    t.style.transition="none";t.style.transform=`translate(${dx}px,${dy}px)`;t.offsetWidth;t.style.transition="transform .45s cubic-bezier(.22,1,.36,1)";t.style.transform="";
    t.addEventListener("transitionend",()=>{t.style.transition="";},{once:true})});
  if(S.popKey){const c=document.querySelector(`.chip[data-tog="${S.popKey}"]`);if(c&&!RM)c.classList.add("pop");S.popKey=null}
  if(S.tab==="home"){S[S.site==="promptwise"?"pwHeroDone":"heroDone"]=true}
  // after a switch the page is shown as-is: its sections count as already seen, so they don't fade in later
  if(swapping){S.seenSec=S.seenSec||{};S.seenSec[S.site+":"+S.tab]=new Set([...document.querySelectorAll("main .sec")].keys())}
  if(S.tab==="home"||S.site==="promptwise")reveal();
  syncMap();
  if(S.site==="safegenai"&&S.tab==="risks"&&!S.seen&&!document.getElementById("flow").classList.contains("on")){const f=document.getElementById("flow");f.classList.add("fade");f.offsetHeight;S.fstep=0;openFlow(0)}
}
document.addEventListener("click",e=>{
  const t=e.target.closest("button");if(!t)return;const d=t.dataset;
  if(pwClick(t,d))return;
  if(d.soon){soon(t)}
  else if(d.site){S.swap=d.site;S.site=d.site;S.heroDone=S.pwHeroDone=true;S.tab="home";closeSheet();render();scrollTo(0,0)}
  // jump from a SafeGenAI risk to the matching PromptWise section: data-go="site:tab:sectionId"
  else if(d.go){const[s,tb,id]=d.go.split(":");S.site=s;S.tab=tb;closeSheet();render();
    const el=document.getElementById(id);scrollTo({top:el?el.getBoundingClientRect().top+scrollY-headerH()-12:0,behavior:"auto"})}
  else if(d.tab!==undefined){S.tab=d.tab;closeSheet();render();scrollTo(0,0)}
  else if(d.tstep){const c=[...document.querySelectorAll(".tcard")].findIndex(x=>x.classList.contains("on"));tourGo(c+ +d.tstep)}
  else if(d.risk)openRisk(d.risk);
  else if(d.mapopen!==undefined)moveMap("float");
  else if(d.mapmin!==undefined)moveMap("pill");
  else if(d.tog){S.popKey=d.tog;setTimeout(()=>{if(!document.getElementById("flow").classList.contains("on"))announce(`${count()} ${count()===1?"risk matches":"risks match"}`)},0);const[g,k]=d.tog.split(":");const s=S.f[g];s.has(k)?s.delete(k):s.add(k);
    if(document.getElementById("flow").classList.contains("on"))openFlow(S.fstep,true);else if(sheetKind==="filters"){filterSheet();render()}else render()}
  else if(d.flownext!==undefined){S.fstep===0?openFlow(1):closeFlow()}
  else if(d.flowback!==undefined&&S.fstep)openFlow(0);
  else if(d.flowdone!==undefined)closeFlow();
  else if(d.flow!==undefined)openFlow(0);
  else if(d.fsheet!==undefined)filterSheet();
  else if(d.clear!==undefined){S.f.scen.clear();S.f.aud.clear();if(sheetKind==="filters")filterSheet();render()}
  else if(d.goteam!==undefined){const t2=document.querySelector(".team");scrollTo({top:t2.getBoundingClientRect().top+scrollY-headerH()-90,behavior:RM?"auto":"smooth"})}
  else if(d.r3){const el=document.getElementById("r3");el.scrollBy({left:+d.r3*(el.querySelector(".c").offsetWidth+14),behavior:RM?"auto":"smooth"})}
  else if(d.ck!==undefined){S.ck={step:-1,ans:{},who:null};checkup()}
  else if(d.close!==undefined)closeSheet();
  else if(d.who){t.classList.add("picked");S.ck.who=d.who;setTimeout(()=>{S.ck.step=0;checkup()},RM?0:220)}
  else if(d.ans){if(t.classList.contains("picked"))return;t.classList.add("picked");S.ck.ans[S.ck.step]=+d.ans;setTimeout(()=>{S.ck.step++;checkup()},RM?0:220)}
  else if(d.restart!==undefined){S.ck={step:-1,ans:{},who:null};checkup()}
});
document.getElementById("scrim").onclick=closeSheet;
const SOON=document.body.appendChild(Object.assign(document.createElement("div"),{className:"soon",role:"status"}));let soonT;
// "Coming soon" bubble right under the name that was tapped, kept on screen
function soon(btn){const r=btn.getBoundingClientRect();SOON.textContent="Coming soon";SOON.classList.remove("on");
  const w=SOON.offsetWidth,cx=r.left+r.width/2,x=Math.max(12,Math.min(innerWidth-w-12,cx-w/2));
  Object.assign(SOON.style,{left:x+"px",top:(r.bottom+8)+"px"});SOON.style.setProperty("--ax",(cx-x)+"px");
  requestAnimationFrame(()=>SOON.classList.add("on"));clearTimeout(soonT);soonT=setTimeout(()=>SOON.classList.remove("on"),1800)}
addEventListener("scroll",()=>SOON.classList.remove("on"),{passive:true});
addEventListener("resize",()=>document.documentElement.style.setProperty("--hh",headerH()+"px"));
addEventListener("keydown",e=>{
  const fl=document.getElementById("flow"),sh=document.getElementById("sheet");
  if(e.key==="Escape"){if(fl.classList.contains("on"))closeFlow();else closeSheet();return}
  // keep Tab inside an open dialog
  const box=fl.classList.contains("on")?fl:sh.classList.contains("on")?sh:null;if(e.key!=="Tab"||!box)return;
  const f=[...box.querySelectorAll('button:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])')].filter(x=>x.offsetParent!==null);if(!f.length)return;
  const a=f[0],z=f[f.length-1];if(e.shiftKey&&(document.activeElement===a||!box.contains(document.activeElement))){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
function announce(m){const l=document.getElementById("live");l.textContent="";setTimeout(()=>l.textContent=m,60)}
render();
