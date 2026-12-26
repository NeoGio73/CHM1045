/* ============================================================
   Page
   ============================================================ */
if(typeof document!=='undefined'){

const $ = (s,r) => (r||document).querySelector(s);
const view=$('#view'), nav=$('#tabs');
const LET='abcdef';
const MODES=[
  {id:'guided', label:'Guided setup'},
  {id:'hint',   label:'Hints if I ask'},
  {id:'solo',   label:'On my own'}
];
const TABS=[{id:'start',label:'Start'}].concat(SECTIONS.map((s,i)=>({id:s.id,label:s.label,n:i+1})));
const state={tab:'start'};
SECTIONS.forEach(s=>{ state[s.id]={mode:'guided', P:null, misses:0, hint:0, done:false, solved:0, streak:0, partDone:[], only:'', ex:null}; });

/* ---------- Tabs: arrow keys move, as in any tab list ---------- */
function renderTabs(){
  nav.innerHTML=TABS.map(t=>{ const on=state.tab===t.id;
    return '<button role="tab" id="tab-'+t.id+'" aria-controls="view" data-tab="'+t.id+'"'+(t.n?' data-n="'+t.n+'"':'')+' aria-selected="'+on+'" tabindex="'+(on?0:-1)+'">'+(t.n?'<span class="tn">'+t.n+'</span>':'')+t.label+'</button>'; }).join('');
  view.setAttribute('aria-labelledby','tab-'+state.tab);
}
function go(id, focusTab){
  state.tab=id; render();
  if(focusTab) $('#tab-'+id).focus();
  try{ history.replaceState(null,'', id==='start' ? location.pathname+location.search : '#'+id); }catch(e){}
}
nav.addEventListener('click',e=>{ const b=e.target.closest('button[data-tab]'); if(b) go(b.dataset.tab,true); });
nav.addEventListener('keydown',e=>{
  const i=TABS.findIndex(t=>t.id===state.tab), n=TABS.length;
  const to={ArrowRight:(i+1)%n, ArrowDown:(i+1)%n, ArrowLeft:(i+n-1)%n, ArrowUp:(i+n-1)%n, Home:0, End:n-1}[e.key];
  if(to===undefined) return; e.preventDefault(); go(TABS[to].id,true);
});
function render(){
  renderTabs();
  if(state.tab==='start') renderStart(); else renderPractice(state.tab);
}

/* ---------- Start ---------- */
function renderStart(){
  view.innerHTML='<section><h2>Choose a section</h2>'+
    '<ul class="cards">'+SECTIONS.map((s,i)=>'<li><button type="button" data-go="'+s.id+'"><b>'+(i+1)+'. '+s.label+'</b><small>'+(!s.sec ? '' : (s.sec.indexOf(' ')<0 ? 'Section '+s.sec : s.sec==='all sections' ? 'All sections' : 'Sections '+s.sec)+' · ')+exCount(s.id)+' examples'+(state[s.id].solved ? ' · '+state[s.id].solved+' solved' : '')+'</small></button></li>').join('')+'</ul>'+
    '<h2>How it works</h2><ul class="how"><li><b>Start with the worked examples</b> in any section. Open one to see every step.</li><li><b>Pick how much help you want:</b> a guided setup, hints only if you ask, or none.</li>'+
    '<li><b>Miss a problem twice</b> and you can open the worked solution. Every problem also has one after you solve it.</li>'+
    '<li><b>To type a power of ten,</b> enter 7.5 × 10<sup>−6</sup> as 7.5e-6 or 7.5 x 10^-6.</li></ul>'+
    '<h2>Reference</h2>'+REFERENCE+'</section>';
  view.onclick=e=>{ const b=e.target.closest('button[data-go]'); if(b){ view.onclick=null; go(b.dataset.go,false); const h=$('#sech'); if(h) h.focus(); } };
}

/* ---------- Periodic table ---------- */
function ptable(){
  const cell=e=>e ? '<td class="k-'+e.k+'"><abbr title="'+e.n+'"><small>'+e.z+'</small><b>'+e.s+'</b><small>'+e.m+'</small></abbr></td>' : '<td class="no"></td>';
  let h='<div class="scroll" tabindex="0" role="region" aria-label="Periodic table"><table class="pt"><caption class="sr">Periodic table. Each cell gives the atomic number, the symbol, and the atomic mass in amu.</caption><thead><tr><td class="no"></td>'+Array.from({length:18},(_,i)=>'<th scope="col">'+(i+1)+'</th>').join('')+'</tr></thead><tbody>';
  for(let p=1;p<=7;p++){ h+='<tr><th scope="row">'+p+'</th>'; for(let g=1;g<=18;g++) h+=cell(ELS.find(e=>e.p===p&&e.g===g)); h+='</tr>'; }
  [6,7].forEach(p=>{ const L=ELS.filter(e=>e.p===p&&e.g===0); h+='<tr class="fb"><th scope="row">'+p+'</th><td class="no"></td><td class="no"></td>'+L.map(cell).join('')+Array(16-L.length).fill('<td class="no"></td>').join('')+'</tr>'; });
  return h+'</tbody></table></div><p class="ptk"><span class="k-m">Metal</span> <span class="k-d">Metalloid</span> <span class="k-n">Nonmetal</span></p>';
}

/* ---------- Answer boxes ---------- */
function partHTML(part, i, multi){
  const nm = multi ? '('+LET[i]+') ' : '';
  if(part.type==='choice'){
    return '<li><fieldset class="part'+(part.stack||part.options.length>2?' stack':'')+'"><legend class="plab">'+nm+(part.label)+'</legend>'+
      '<span class="pctl"><span class="choice" id="pc'+i+'">'+part.options.map(o=>'<label class="opt"><input type="radio" name="p'+i+'" value="'+o.v+'"><span>'+o.h+'</span></label>').join('')+
      '</span><span class="pmark" id="pm'+i+'"></span></span><p class="why" id="why'+i+'"></p></fieldset></li>';
  }
  if(part.type==='eq'){
    const term=(t,j)=>'<span class="eqt"><input class="blank" data-j="'+j+'" type="text" inputmode="numeric" autocomplete="off" aria-label="coefficient of '+t.w+'"><span>'+t.h+'</span></span>', n=part.left.length;
    return '<li><fieldset class="part stack"><legend class="plab">'+nm+part.label+'</legend><span class="pctl"><span class="choice eqn" id="pc'+i+'">'+part.left.map(term).join('<span class="op">+</span>')+'<span class="op" role="img" aria-label="yields">→</span>'+part.right.map((t,j)=>term(t,j+n)).join('<span class="op">+</span>')+'</span><span class="pmark" id="pm'+i+'"></span></span></fieldset></li>';
  }
  const box='<input id="pin'+i+'" class="pin'+(part.type==='text'?' wide':'')+'" type="text" inputmode="text" autocomplete="off" spellcheck="false" aria-describedby="un'+i+'">'+
    '<span class="unit" aria-hidden="true">'+(part.unit||'')+'</span><span class="sr" id="un'+i+'">'+(part.type==='text'||!part.unit ? part.unitW||'' : 'in '+part.unitW)+'</span><span class="pmark" id="pm'+i+'"></span>';
  if(!multi) return '<div class="ansrow"><label for="pin0">'+part.label+'</label>'+box+'<button class="btn primary" type="submit">Check answer</button></div>';
  return '<li class="part"><label class="plab" for="pin'+i+'">'+nm+(part.labelW ? '<span aria-hidden="true">'+part.label+'</span><span class="sr">'+part.labelW+'</span>' : part.label)+'</label><span class="pctl">'+box+'</span></li>';
}

/* ---------- Feedback and practice sections ---------- */
function setFb(type, html){
  const fb=$('#fb'), ic={ok:'✓',bad:'✗',warn:'!',info:'i'}[type];
  fb.className='fb show '+type;
  fb.innerHTML='<span class="ic" aria-hidden="true">'+ic+'</span><div>'+html+'</div>';
}
function lock(){
  document.querySelectorAll('#ans input, #ans button').forEach(el=>{ el.disabled=true; });
}
function readPart(parts, i){
  if(parts[i].type==='choice'){ const c=$('#ans input[name="p'+i+'"]:checked'); return c ? c.value : ''; }
  if(parts[i].type==='eq'){ const v=[...$('#pc'+i).querySelectorAll('input')].map(x=>x.value.trim()); return v.every(x=>!x) ? '' : v.join(','); }
  return $('#pin'+i).value;
}
function markPart(parts, i, good){
  const box = parts[i].type==='choice'||parts[i].type==='eq', el = box ? $('#pc'+i) : $('#pin'+i), pm=$('#pm'+i);
  el.classList.remove('ok','no'); el.classList.add(good?'ok':'no');
  pm.className='pmark '+(good?'ok':'no'); pm.innerHTML='<span aria-hidden="true">'+(good?'✓':'✗')+'</span><span class="sr">'+(good?'Correct':'Not correct yet')+'</span>';
  if(!box){ if(good) el.removeAttribute('aria-invalid'); else el.setAttribute('aria-invalid','true'); }
  if(good){
    if(box){ el.querySelectorAll('input').forEach(x=>{ x.disabled=true; }); const w=$('#why'+i); if(w && parts[i].why) w.innerHTML=parts[i].why; }
    else el.disabled=true;
  }
}
const sigMsg = (part, lead) => '<p>'+lead+'The value is right. Report it with '+part.sf+' significant figure'+(part.sf===1?'':'s')+', '+part.sfWhy+': <b>'+part.show+'</b>.</p>';

/* ---------- Practice sections ---------- */
function nextProblem(kind){
  const S=state[kind];
  S.P=makeProblem(kind, S.P, S.only); S.misses=0; S.hint=0; S.done=false; S.partDone=[];
}
function renderPractice(kind){
  const S=state[kind], ix=SECTIONS.findIndex(x=>x.id===kind), m=SECTIONS[ix], n=ix+1;
  if(!S.P) nextProblem(kind);
  view.onclick=null;
  view.innerHTML=
    '<section>'+
    '<h2 id="sech" tabindex="-1">'+n+'. '+m.label+'</h2>'+
    '<p class="lede">'+m.lede+'</p>'+
    '<div class="exbar"><h3 id="exh">Worked examples</h3><button type="button" class="btn" id="exnew">New examples</button></div>'+
    '<p class="exnote">Open one to see every step.</p><div class="exs" id="exs"></div>'+
    '<h3 class="turn">Your turn</h3>'+
    (KINDS[kind] ? '<div class="kindbar"><label for="only">Kind of problem</label><select id="only"><option value="">All kinds, in random order</option>'+KINDS[kind].map(k=>'<option value="'+k[0]+'"'+(S.only===k[0]?' selected':'')+'>'+k[1]+'</option>').join('')+'</select></div>' : '')+
    '<div class="modebar"><span class="modebar-label" id="ml">How much help</span>'+
      '<div class="seg" role="group" aria-labelledby="ml">'+
      MODES.map(o=>'<button type="button" data-mode="'+o.id+'" aria-pressed="'+(S.mode===o.id)+'">'+o.label+'</button>').join('')+
      '</div></div>'+
    '<div class="tools">'+(typeof PTABLE!=='undefined' ? '<details><summary>Periodic table</summary>'+ptable()+'</details>' : '')+'<details><summary>Reference</summary><div class="refin">'+REFERENCE+'</div></details></div>'+
    '<article class="problem" id="problem"></article>'+
    '<p class="tally" id="tally" role="status"></p>'+
    '</section>';
  $('.seg',view).addEventListener('click',e=>{
    const b=e.target.closest('button[data-mode]'); if(!b) return;
    setMode(kind, b.dataset.mode);
  });
  $('#problem').addEventListener('click',e=>{
    const b=e.target.closest('button[data-act]'); if(!b) return;
    const act=b.dataset.act;
    if(act==='hint'){ S.hint++; drawHelp(kind); drawActions(kind); }
    else if(act==='solution'){ revealSolution(kind); }
    else if(act==='next'){ nextProblem(kind); drawProblem(kind,true); }
    else if(act==='levelup'){ setMode(kind, S.mode==='guided' ? 'hint' : 'solo'); const f=$('#problem .pin'); if(f) f.focus(); }
  });
  if(!S.ex) S.ex=makeExamples(kind);
  drawExamples(kind);
  $('#exnew').addEventListener('click',()=>{ const open=[...view.querySelectorAll('.exs details')].map(d=>d.open); S.ex=makeExamples(kind); drawExamples(kind,open); });
  if($('#only')) $('#only').addEventListener('change',e=>{ S.only=e.target.value; nextProblem(kind); drawProblem(kind,false); });
  drawProblem(kind,false);
}
function drawExamples(kind, open){
  $('#exs').innerHTML=state[kind].ex.map((x,i)=>'<details'+(open&&open[i]?' open':'')+'><summary><span class="exn">'+(i+1)+'</span><span class="exq"><b>'+x.label+'</b><span>'+x.P.question+'</span></span></summary><div class="exbody">'+(x.P.fig||'')+(x.P.facts ? '<p class="facts">'+x.P.facts+'</p>' : '')+x.P.solution.replace('<h3>Worked solution</h3>','')+'</div></details>').join('');
}
// Changing the help level keeps whatever the student has already typed.
function setMode(kind, mode){
  const S=state[kind];
  S.mode=mode; S.hint=0;
  view.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.mode===mode)));
  if(S.done){ nextProblem(kind); drawProblem(kind,false); }
  else { drawHelp(kind); drawActions(kind); }
}
function drawProblem(kind, focus){
  const S=state[kind], P=S.P, multi=P.parts.length>1;
  $('#problem').innerHTML=
    '<p class="sect">'+P.ctx+'</p>'+
    '<p class="q" id="q" tabindex="-1">'+P.question+'</p>'+(P.fig||'')+(P.facts ? '<p class="facts">'+P.facts+'</p>' : '')+
    '<form id="ans" novalidate autocomplete="off">'+
      '<div id="help" aria-live="polite"></div>'+
      (multi ? '<ol class="parts">'+P.parts.map((p,i)=>partHTML(p,i,true)).join('')+'</ol>'+
               '<div class="checkrow"><button class="btn primary" type="submit">Check answers</button></div>'
             : P.parts[0].type==='choice'||P.parts[0].type==='eq' ? '<ol class="parts one">'+partHTML(P.parts[0],0,false)+'</ol><div class="checkrow"><button class="btn primary" type="submit">Check answer</button></div>' : partHTML(P.parts[0],0,false))+
    '</form>'+(P.note ? '<p class="entry">'+P.note+'</p>' : '')+
    '<div id="fb" class="fb" role="status" aria-live="polite"></div>'+
    '<div id="sol"></div>'+
    '<div class="actions" id="actions"></div>';
  $('#ans').addEventListener('submit',e=>{ e.preventDefault(); check(kind); });
  drawHelp(kind); drawActions(kind); drawTally(kind);
  if(focus){ $('#q').focus(); }
}
function drawHelp(kind){
  const S=state[kind], P=S.P; let out='';
  if(S.mode==='guided') out=P.guided;
  else if(S.mode==='hint') out=P.hints.slice(0,S.hint).join('');
  $('#help').innerHTML=out;
}
function drawActions(kind){
  const S=state[kind]; let out='';
  if(S.mode==='hint' && !S.done && S.hint<2)
    out+='<button type="button" class="btn" data-act="hint">'+(S.hint===0?'Show a hint':'Show another hint')+'</button>';
  if(!S.done && S.misses>=2)
    out+='<button type="button" class="btn" data-act="solution">Show worked solution</button>';
  out+='<button type="button" class="btn'+(S.done?' primary':'')+'" data-act="next">'+(S.done?'Next problem':'Skip to a new problem')+'</button>';
  $('#actions').innerHTML=out;
}
function drawTally(kind){
  const S=state[kind];
  $('#tally').textContent = S.solved===0 ? 'No problems solved yet this session.'
    : 'Solved this session: '+S.solved+(S.streak>1 ? ' ('+S.streak+' in a row)' : '');
}
// Marks each filled blank right or wrong and returns the most useful message.
function checkBlanks(P){
  const res={any:false, allOK:true, msg:''}, got={};
  Object.keys(P.blanks).forEach(k=>{
    const i=$('#help input[data-k="'+k+'"]'); if(!i) return;
    const raw=i.value.trim(), inp=parseInput(raw), v=inp ? inp.value : NaN;
    i.classList.remove('ok','no'); i.removeAttribute('aria-invalid');
    if(!raw){ res.allOK=false; got[k]={empty:true}; return; }
    res.any=true;
    const want=P.blanks[k].want;
    const good=isFinite(v) && Math.abs(v-want)<=(P.blanks[k].tol===undefined ? 1e-6 : P.blanks[k].tol)*Math.abs(want)+1e-12;
    i.classList.add(good?'ok':'no'); if(!good){ i.setAttribute('aria-invalid','true'); res.allOK=false; }
    got[k]={v, good};
  });
  res.msg=P.blankMsg(got)||'';
  return res;
}
function check(kind){
  const S=state[kind], P=S.P; if(S.done) return;
  const multi=P.parts.length>1, tagOf=i=> multi ? '<b>('+LET[i]+')</b> ' : '';
  const bl = S.mode==='guided' ? checkBlanks(P) : {any:false, allOK:true, msg:''};
  const res=P.parts.map((part,i)=> S.partDone[i] ? {status:'done'} : gradePart(part, readPart(P.parts,i)));
  const open=res.filter(r=>r.status!=='done');

  if(open.every(r=>r.status==='empty')){
    if(bl.any && bl.msg) setFb('bad','<p>'+bl.msg+'</p>');
    else if(bl.any && bl.allOK) setFb('info','<p>The setup is right. Now run the numbers and enter your answer'+(multi?'s':'')+'.</p>');
    else if(bl.any) setFb('info','<p>Good so far. Fill in the remaining blanks, then calculate.</p>');
    else setFb('info','<p>Enter your answer'+(multi?'s':'')+', then select Check answer'+(multi?'s':'')+'.</p>');
    return;
  }
  const inv=res.findIndex(r=>r.status==='invalid');
  if(inv>=0){ setFb('info','<p>'+tagOf(inv)+res[inv].msg+'</p>'); return; }

  const wrong=[], sigs=[], newlyRight=[];
  res.forEach((r,i)=>{
    if(r.status==='correct' || r.status==='sig'){ S.partDone[i]=true; markPart(P.parts,i,true); newlyRight.push(i); if(r.status==='sig') sigs.push(i); }
    else if(r.status==='wrong' || r.status==='close'){ markPart(P.parts,i,false); wrong.push(i); }
  });
  const sigNote=sigs.map(i=>sigMsg(P.parts[i], tagOf(i))).join('');

  if(P.parts.every((p,i)=>S.partDone[i])){
    S.done=true; S.solved++; S.streak++;
    let html = multi
      ? '<p><b>All parts correct.</b> '+P.parts.map((p,i)=>'('+LET[i]+') '+p.show).join('; ')+'</p>'+sigNote
      : (sigs.length ? sigMsg(P.parts[0], '<b>Correct value.</b> ') : '<p><b>Correct.</b> '+P.parts[0].show+'</p>');
    if(S.streak>=2 && S.mode!=='solo'){
      html+='<p>That is '+S.streak+' in a row. Ready for less help?</p>'+
            '<button type="button" class="btn inline" data-act="levelup">Try one '+(S.mode==='guided'?'with hints only if you ask':'on your own')+'</button>';
    }
    setFb('ok', html); lock();
    $('#sol').innerHTML='<details class="soldet"><summary>See the worked solution</summary>'+P.solution+'</details>';
    drawActions(kind); drawTally(kind);
    const nx=$('#actions [data-act="next"]'); if(nx) nx.focus();
    return;
  }
  if(wrong.length){
    S.misses++; S.streak=0;
    let msg;
    if(!multi) msg='<p>'+(bl.msg || res[0].msg)+'</p>';
    else msg=(bl.msg ? '<p><b>Setup.</b> '+bl.msg+'</p>' : '')+wrong.map(i=>'<p>'+tagOf(i)+res[i].msg+'</p>').join('')+sigNote;
    if(S.misses===2) msg+='<p>You can try again or open the worked solution below.</p>';
    const onlyClose = !bl.msg && wrong.every(i=>res[i].status==='close');
    setFb(onlyClose ? 'warn' : 'bad', msg);
  } else {
    const todo=P.parts.map((p,i)=>i).filter(i=>!S.partDone[i]);
    const rest='part'+(todo.length>1?'s ':' ')+todo.map(i=>'('+LET[i]+')').join(' and ');
    const msg=(bl.msg ? '<p><b>Setup.</b> '+bl.msg+'</p>' : '')+
      '<p>'+(newlyRight.length ? 'Right so far. ' : '')+'Now answer '+rest+'.</p>'+sigNote;
    setFb(bl.msg ? 'bad' : 'info', msg);
  }
  drawActions(kind); drawTally(kind);
}
function revealSolution(kind){
  const S=state[kind];
  S.done=true; S.streak=0; lock();
  $('#sol').innerHTML=S.P.solution;
  setFb('info','<p>Read through each step, then try a new problem with different numbers.</p>');
  drawActions(kind); drawTally(kind);
}

window.addEventListener('hashchange',()=>{ const id=location.hash.slice(1); if(TABS.some(t=>t.id===id) && id!==state.tab) go(id,false); });
if(TABS.some(t=>t.id===location.hash.slice(1))) state.tab=location.hash.slice(1);
render();
}
