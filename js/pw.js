// PromptWise: its pages (Home, Learn, Practice), the prompt builder and the two practice activities.
// Built from the same components as SafeGenAI; app.js routes to these when the PromptWise site is open.
const PWLOGO=`<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="pwg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--brand)"/><stop offset="1" style="stop-color:var(--accent)"/></linearGradient></defs><path d="M6 4h20a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H14l-6.5 5.2A.8.8 0 0 1 6.2 27.6V23H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z" fill="url(#pwg)"/><path d="m10.5 10.5 3.5 3-3.5 3" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.5 17h5" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const PART=Object.fromEntries(PW_PARTS.map(p=>[p.k,p]));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const PW={b:{},fix:{i:0,picks:new Set(),shown:false},cs:{i:0,ans:null}};
const arrow=d=>`<svg class="i" viewBox="0 0 24 24">${d<0?'<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>':'<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>'}</svg>`;

/* ============ HOME ============ */
function PWHome(){
  return `<div class="wrap">
  <section class="hero ${S.pwHeroDone||RM?"":"intro"}"><h1 style="--d:0">Better prompts, better answers</h1><p style="--d:1">Increasing AI literacy one prompt at a time: write clearer prompts, check what comes back, and use AI fairly.</p><button class="faces stack" data-goteam style="--d:2" aria-label="By eight Hampton University students. Meet the team"><span>${PW_TEAM.map(([n,,f],i)=>`<img src="assets/team/promptwise/${f}.jpg" alt="" style="--j:${i}">`).join("")}</span>By eight Hampton University students</button><button class="btn" data-pwbuild style="--d:3" aria-haspopup="dialog">Build a prompt</button></section>
  <section class="sec"><span class="eyebrow" style="--ec:var(--c2)">What is prompt engineering?</span><h2>The skill of giving AI clear instructions so it gives you better answers.</h2>
   <div class="pwvs"><div class="card"><span class="lvl" style="background:var(--ph)">Vague</span><p>“${PW_FIX[0].bad}”</p></div><div class="card"><span class="lvl" style="background:var(--pl)">Clear</span><p>“${PW_FIX[0].good}”</p></div></div></section>
  <section class="sec"><h2>Six skills to practice</h2>
   <div class="r3 r6" id="r3" role="region" aria-label="Six skills" tabindex="0">${PW_SKILLS.map((r,i)=>`<div class="c" role="group" aria-label="Skill ${i+1} of 6" style="background:var(--c${i%5+1})"><div class="top"><span class="nb">${i+1}</span>${ic(r.icon)}</div><h3>${r.t}</h3><p>${r.line}</p><div class="do">${r.do}</div></div>`).join("")}</div>
   <div class="tnav" id="r3nav"><button class="navb" data-r3="-1" aria-label="Previous skill">${arrow(-1)}</button><div class="tdots" aria-hidden="true">${PW_SKILLS.map(()=>"<i></i>").join("")}</div><button class="navb" data-r3="1" aria-label="Next skill">${arrow(1)}</button></div></section>
  <section class="sec"><h2>What goes in a strong prompt</h2><p class="muted" style="margin-top:0">You don’t need every part every time. Pick what matters for your goal.</p>
   <div class="parts">${PW_PARTS.map((p,i)=>`<div class="card part"><b><span class="pn" style="background:var(--c${i%5+1})">${i+1}</span>${p.t}</b><span>${p.q}</span><em>“${p.eg}”</em></div>`).join("")}</div>
   <div style="text-align:center;margin-top:22px"><button class="btn" data-pwbuild aria-haspopup="dialog">Try the prompt builder</button></div></section>
  <section class="sec"><h2>Common prompting mistakes</h2><div class="mist">${PW_MISTAKES.map(([t,d])=>`<div><b>${t}</b><span class="muted">${d}</span></div>`).join("")}</div></section>
  <section class="sec"><div class="card trust" id="trust" data-k="pwTrust"><span class="eyebrow" style="--ec:var(--c5)">Checklist</span><h2 style="margin:0 0 14px">Before you send a prompt, ask:</h2>
   ${PW_SENDCHECK.map(t=>`<div class="row ${S.pwTrust?'done':''}"><span class="box"><svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg></span>${t}</div>`).join("")}</div></section>
  <section class="sec"><span class="eyebrow" style="--ec:var(--c1)">Workshops</span><h2>The PromptWise workshop</h2><p class="muted" style="margin-top:0">Five hands-on challenges for students and community groups. <button class="linkbtn" data-tab="practice">Try two of them now →</button></p>
   <ol class="chal">${PW_CHALLENGES.map(([t,d])=>`<li><b>${t}</b><span class="muted">${d}</span></li>`).join("")}</ol>
   <div class="card survey"><div><h3 style="margin:0 0 4px">At a workshop?</h3><p class="muted" style="margin:0">Help us improve: take the short survey before the workshop starts, and again at the end.</p></div><div class="sbtns"><a class="btn" href="${PW_SURVEY.pre}" target="_blank" rel="noopener">Before: pre-survey</a><a class="btn ghost" href="${PW_SURVEY.post}" target="_blank" rel="noopener">After: post-survey</a></div></div></section>
  <section class="sec"><h2 style="text-align:center">Meet the team</h2><p class="muted" style="text-align:center;margin-top:0">PromptWise · Hampton University · Google REACH 2026</p>
   <div class="teamwrap" style="margin-top:22px"><div class="tstack" aria-hidden="true">${PW_TEAM.map(([n,,f],i)=>`<img src="assets/team/promptwise/${f}.jpg" alt="" style="--i:${i}">`).join("")}</div><div class="team ${S.pwTeamDone||RM?"":"pre"}">${PW_TEAM.map(([n,m,f],i)=>`<div style="--i:${i}"><img src="assets/team/promptwise/${f}.jpg" alt=""><b>${n}</b><span>${m}</span></div>`).join("")}</div></div></section></div>`;
}

/* ============ LEARN ============ */
function PWLearn(){
  return `<div class="wrap"><div class="pagehead"><h1>Use AI fairly and carefully</h1><p class="muted" style="margin:0">Where AI bias comes from, how to check an answer, and the ground rules for school.</p></div>
  <section class="sec" id="pw-bias" style="padding-top:20px"><h2>AI bias in real life</h2><p class="muted" style="margin-top:0">AI learns from people, so it can repeat the unfairness in its data. Tap a case to see what happened.</p>
   <div class="rcg">${PW_BIAS.map((b,i)=>`<button class="tile" aria-haspopup="dialog" style="--tb:var(--c${i%5+1})" data-pwbias="${b.id}">${ic(b.icon)}<div><b>${b.t}</b></div></button>`).join("")}</div>
   <div class="card grit"><span class="eyebrow" style="--ec:var(--c4)">Fairer prompts</span><h3 style="margin:0 0 4px">Use GRIT</h3><p class="muted" style="margin:0 0 14px">Vague prompts leave room for stereotypes. Spell these out instead.</p>
    <div class="gritrow">${PW_GRIT.map(([l,t,d])=>`<div><span>${l}</span><b>${t}</b><small class="muted">${d}</small></div>`).join("")}</div>
    <p class="small" style="margin:14px 0 0"><b>Try:</b> instead of “Describe the ideal leader,” ask “List leadership skills that can be shown in different ways. Don’t assume they depend on gender, race, age, disability or personality.”</p></div></section>
  <section class="sec" id="pw-check"><h2>How to check an AI answer</h2><p class="muted" style="margin-top:0">AI predicts likely words; it doesn’t look facts up. It can sound sure and still be wrong. Three checks:</p>
   <div class="parts three">${PW_AUDITS.map((a,i)=>`<div class="card part">${ric(a.icon,`var(--c${[2,1,4][i]})`)}<b>${a.t}</b><span>${a.d}</span></div>`).join("")}</div>
   <div class="twocol"><div class="card pad"><h3>Checking citations</h3><ol class="steps2">${PW_CITE.map(s=>`<li>${s}</li>`).join("")}</ol></div>
    <div class="card pad"><h3>Green or yellow flag?</h3><div class="flag"><span class="lvl" style="background:var(--lo)">Green</span><span>You opened a trusted or official source, and it backs up the claim.</span></div><div class="flag"><span class="lvl" style="background:var(--mid)">Yellow</span><span>No source yet, or a weak one. Check further before you use it.</span></div></div></div></section>
  <section class="sec" id="pw-school"><h2>Using AI for school</h2><p class="muted" style="margin-top:0">Your syllabus has the final say. In general:</p>
   <div class="school">${PW_SCHOOL.map(x=>`<div style="background:${x.c}"><b>${x.t}</b><p>${x.d}</p></div>`).join("")}</div></section></div>`;
}
const ric=(icn,bg)=>`<span class="ricon" style="background:${bg}">${ic(icn)}</span>`;
function openBias(id){const b=PW_BIAS.find(x=>x.id===id);
  openSheet(`<div style="display:flex;gap:12px;align-items:center;margin:8px 48px 12px 0">${ric(b.icon,`var(--c${PW_BIAS.indexOf(b)%5+1})`)}<h2 style="margin:0;font-size:24px">${b.t}</h2></div>
  <p style="margin:0 0 10px">${b.what}</p><div class="kv"><div><b>Why it matters</b>${b.why}</div><div><b>What helps</b><ul class="fix">${b.fix.map(f=>`<li>${f}</li>`).join("")}</ul></div><div><b>Source</b>${b.src}</div></div>`,"pwbias")}

/* ============ PRACTICE ============ */
function PWPractice(){
  return `<div class="wrap"><div class="pagehead"><h1>Practice</h1><p class="muted" style="margin:0">Two quick activities from the PromptWise workshop.</p></div>
  <section class="sec" style="padding-top:20px"><span class="eyebrow" style="--ec:var(--c2)">Challenge 1</span><h2>Fix the prompt</h2><div class="card act" id="pwfix">${fixCard()}</div></section>
  <section class="sec"><span class="eyebrow" style="--ec:var(--c3)">Challenge 2</span><h2>Responsible or not?</h2><div class="card act" id="pwcase">${caseCard()}</div></section></div>`;
}
const counter=(i,n,key)=>`<div class="actnav"><span class="muted small">${i+1} of ${n}</span><div class="tnav" style="margin:0"><button class="navb" data-${key}="-1" aria-label="Previous" ${i?'':'disabled'}>${arrow(-1)}</button><button class="navb" data-${key}="1" aria-label="Next" ${i<n-1?'':'disabled'}>${arrow(1)}</button></div></div>`;
function fixCard(){const f=PW.fix,x=PW_FIX[f.i];
  const chip=p=>{const on=f.picks.has(p.k),hit=x.has.includes(p.k);const cls=f.shown?(hit?"chip on":on?"chip miss":"chip"):on?"chip on":"chip";
    return `<button class="${cls}" aria-pressed="${on}" data-pwpick="${p.k}" ${f.shown?'disabled':''}>${f.shown&&hit?'✓ ':''}${p.t}</button>`};
  return `${counter(f.i,PW_FIX.length,"pwfixgo")}<div class="quote bad"><span class="lvl" style="background:var(--ph)">Vague</span>“${x.bad}”</div>
  <p style="margin:16px 0 10px"><b>${f.shown?"What the better prompt adds":"What’s missing? Pick all that apply."}</b></p><div class="chips">${PW_PARTS.map(chip).join("")}</div>
  ${f.shown?`<div class="quote good reveal"><span class="lvl" style="background:var(--pl)">Clearer</span>“${x.good}”<p class="small" style="margin:10px 0 0">${x.why} ${fixScore(f,x)}</p></div>
   <div class="actfoot">${f.i<PW_FIX.length-1?`<button class="btn" data-pwfixgo="1">Next prompt</button>`:`<button class="btn" data-pwfixgo="restart">Start over</button>`}</div>`
  :`<div class="actfoot"><button class="btn" data-pwreveal ${f.picks.size?'':'disabled'}>Show a better prompt</button></div>`}`}
function fixScore(f,x){const got=x.has.filter(k=>f.picks.has(k)).length;return `<span class="muted">You spotted ${got} of ${x.has.length}.</span>`}
function caseCard(){const c=PW.cs,x=PW_CASES[c.i],a=c.ans;
  const right=a!==null&&(a===x.ok);
  return `${counter(c.i,PW_CASES.length,"pwcasego")}<p class="scen">${x.s}</p>
  <div class="yn">${[[true,"Responsible"],[false,"Not responsible"]].map(([v,l])=>`<button class="opt ${a===v?'picked':''}" data-pwans="${v}" ${a!==null?'disabled':''}>${l}</button>`).join("")}</div>
  ${a!==null?`<div class="kv reveal"><div><b>${right?"Good call":"Take another look"}: ${x.ok?"responsible":"not responsible"}</b>${x.why}</div>${x.ask?`<div><b>Talk about it</b>${x.ask}</div>`:""}</div>
   <div class="actfoot">${c.i<PW_CASES.length-1?`<button class="btn" data-pwcasego="1">Next scenario</button>`:`<button class="btn" data-pwcasego="restart">Start over</button>`}</div>`:""}`}
function redrawAct(id){const el=document.getElementById(id);if(!el)return;el.innerHTML=id==="pwfix"?fixCard():caseCard()}

/* ============ PROMPT BUILDER ============ */
const built=()=>PW_PARTS.filter(p=>(PW.b[p.k]||"").trim()).map(p=>`${p.t}: ${PW.b[p.k].trim()}`).join("\n");
function builder(){
  openSheet(`<h2 style="margin:6px 48px 4px 0">Build a prompt</h2><p class="muted" style="margin-top:0">Fill in what matters for your task. Skip the rest.</p>
  <div class="bform">${PW_PARTS.map((p,i)=>`<label><span><b>${p.t}</b> <span class="muted small">${p.q}</span></span><textarea rows="${i?1:2}" data-pwfield="${p.k}" placeholder="${esc(p.ph)}">${esc(PW.b[p.k]||"")}</textarea></label>`).join("")}</div>
  <p class="small muted" style="margin:12px 0 0">${ic("lock")} Leave out names, passwords, account numbers and health details.</p>
  <div class="bprev"><b class="small">Your prompt</b><pre id="bout">${esc(built())||'<span class="muted">Start typing above, or fill in the example.</span>'}</pre></div>
  <div class="sheetfoot"><div><button class="linkbtn" data-pwex>Fill in the example</button><button class="linkbtn" data-pwclr>Clear</button></div><button class="btn" data-pwcopy ${built()?'':'disabled'}>Copy prompt</button></div>`,"pwbuild");
  const s=document.getElementById("sheet");s.querySelectorAll("textarea").forEach(grow);
}
function grow(t){t.style.height="auto";t.style.height=t.scrollHeight+2+"px"}
document.addEventListener("input",e=>{const t=e.target;if(!t.dataset||!t.dataset.pwfield)return;PW.b[t.dataset.pwfield]=t.value;grow(t);
  const o=document.getElementById("bout"),b=built();o.innerHTML=b?esc(b):'<span class="muted">Start typing above, or fill in the example.</span>';document.querySelector("[data-pwcopy]").disabled=!b});
async function copyPrompt(btn){const txt=built();
  try{await navigator.clipboard.writeText(txt)}catch(e){const ta=Object.assign(document.createElement("textarea"),{value:txt});document.body.appendChild(ta);ta.select();try{document.execCommand("copy")}catch(_){}ta.remove()}
  btn.textContent="Copied";announce("Prompt copied");setTimeout(()=>{if(btn.isConnected)btn.textContent="Copy prompt"},1600)}

/* ============ clicks (called from app.js; returns true when handled) ============ */
function pwClick(t,d){
  if(d.pwbuild!==undefined){builder();return true}
  if(d.pwex!==undefined){PW_PARTS.forEach(p=>PW.b[p.k]=p.ph);builder();return true}
  if(d.pwclr!==undefined){PW.b={};builder();return true}
  if(d.pwcopy!==undefined){copyPrompt(t);return true}
  if(d.pwbias){openBias(d.pwbias);return true}
  if(d.pwpick){const s=PW.fix.picks;s.has(d.pwpick)?s.delete(d.pwpick):s.add(d.pwpick);redrawAct("pwfix");document.querySelector(`[data-pwpick="${d.pwpick}"]`)?.focus();return true}
  if(d.pwreveal!==undefined){PW.fix.shown=true;redrawAct("pwfix");announce("Better prompt shown");return true}
  if(d.pwfixgo){const n=d.pwfixgo==="restart"?0:Math.max(0,Math.min(PW_FIX.length-1,PW.fix.i+ +d.pwfixgo));PW.fix={i:n,picks:new Set(),shown:false};redrawAct("pwfix");announce(`Prompt ${n+1} of ${PW_FIX.length}`);return true}
  if(d.pwans){PW.cs.ans=d.pwans==="true";redrawAct("pwcase");return true}
  if(d.pwcasego){const n=d.pwcasego==="restart"?0:Math.max(0,Math.min(PW_CASES.length-1,PW.cs.i+ +d.pwcasego));PW.cs={i:n,ans:null};redrawAct("pwcase");announce(`Scenario ${n+1} of ${PW_CASES.length}`);return true}
  return false}
