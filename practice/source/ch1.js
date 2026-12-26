'use strict';
/* ============================================================
   Chapter 1 problems. No page elements are used in this file,
   so test.js can run it on its own.
   ============================================================ */

/* ---------- Units: [as shown, as read aloud] ---------- */
const UNITS = {
  Tm:['Tm','terameters'], Gm:['Gm','gigameters'], Mm:['Mm','megameters'], km:['km','kilometers'], m:['m','meters'], cm:['cm','centimeters'], mm:['mm','millimeters'],
  um:['µm','micrometers'], nm:['nm','nanometers'], pm:['pm','picometers'],
  kg:['kg','kilograms'], g:['g','grams'], mg:['mg','milligrams'], ug:['µg','micrograms'],
  L:['L','liters'], dL:['dL','deciliters'], mL:['mL','milliliters'], uL:['µL','microliters'],
  s:['s','seconds'], ms:['ms','milliseconds'], us:['µs','microseconds'], min:['min','minutes'], h:['h','hours'],
  in:['in','inches'], ft:['ft','feet'], mi:['mi','miles'], lb:['lb','pounds'], gal:['gal','gallons'], drop:['drops','drops'],
  m2:['m<sup>2</sup>','square meters'], cm2:['cm<sup>2</sup>','square centimeters'],
  m3:['m<sup>3</sup>','cubic meters'], cm3:['cm<sup>3</sup>','cubic centimeters'], ft3:['ft<sup>3</sup>','cubic feet'], in3:['in<sup>3</sup>','cubic inches'],
  C:['°C','degrees Celsius'], F:['°F','degrees Fahrenheit'], K:['K','kelvins']
};
const uh = u => UNITS[u][0], uw = u => UNITS[u][1];
const unitH = (t,b) => uh(t)+(b ? '/'+uh(b) : '');
const unitW = (t,b) => uw(t)+(b ? ' per '+uw(b).replace(/^cubic (\w+)s$/,'cubic $1').replace(/^feet$/,'foot').replace(/s$/,'') : '');

/* ---------- Numbers ---------- */
const minus = s => String(s).replace(/^-/,'−');
const sciH = (m,e) => m+' × 10<sup>'+minus(e)+'</sup>';
// A number written as text ('2.54' or '1e-3'), ready to show, to read aloud and to use.
function N(s){
  s=String(s);
  const p=s.split('e');
  return p.length>1 ? {v:Number(s), h:sciH(p[0],p[1]), w:p[0]+' times 10 to the '+p[1].replace('-','minus ')}
                    : {v:Number(s), h:minus(s), w:s.replace(/^-/,'minus ')};
}
// x with n significant figures, in a form where every digit's meaning is clear.
function sigS(x,n){
  if(x===0) return '0';
  const e=Number(Number(x).toExponential(n-1).split('e')[1]);
  const s=Number(x).toPrecision(n);
  if(e<-3 || e>=n || (s.indexOf('.')<0 && /0$/.test(s) && n>1)){ const p=Number(x).toExponential(n-1).split('e'); return p[0]+'e'+Number(p[1]); }
  return s;
}
const sig = (x,n) => N(sigS(x,n)).h;
const pick = a => a[Math.floor(Math.random()*a.length)];
const rint = (a,b) => a+Math.floor(Math.random()*(b-a+1));
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=rint(0,i); [a[i],a[j]]=[a[j],a[i]]; } return a; }
// Text with exactly n clear significant figures and no power of ten, or null.
function fmtN(v,n){
  const s=Number(v).toPrecision(n);
  if(s.indexOf('e')>=0 || (s.indexOf('.')<0 && /0$/.test(s))) return null;
  return s;
}
function gN(lo,hi,n){ for(;;){ const s=fmtN(lo+(hi-lo)*Math.random(),n||3); if(s && Number(s)>=lo && Number(s)<=hi) return s; } }
// How many significant figures a written number has (no ambiguous trailing zeros are ever passed in).
function countSF(s){
  s=String(s).split('e')[0].replace('-','');
  return s.indexOf('.')>=0 ? s.replace('.','').replace(/^0+/,'').length : s.replace(/^0+/,'').length;
}
const decimals = s => { const i=String(s).indexOf('.'); return i<0 ? 0 : String(s).length-i-1; };
const numWord = n => ['zero','one','two','three','four','five','six','seven','eight'][n] || String(n);
const plural = (n,w) => numWord(n)+' '+w+(n===1?'':'s');
const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
// True when a rounding step would land exactly on a 5 (those problems are thrown away).
function isTie(x,n){ const e=Math.floor(Math.log10(Math.abs(x)))-n+1, q=Math.abs(x)/Math.pow(10,e); return Math.abs(q-Math.floor(q)-0.5)<1e-6; }

/* ---------- Small HTML builders ---------- */
const sr = t => '<span class="sr">'+t+'</span>';
const frac = (t,b) => '<span class="frac"><span class="t">'+t+'</span><span class="b">'+b+'</span></span>';
const XOP = '<span class="op" aria-hidden="true">×</span>';
const PH = '<span class="ph" role="img" aria-label="blank">?</span>';
const cx = t => '<span class="cx">'+t+'</span>';
const lab = t => '<p class="helplab">'+t+'</p>';
const txt = t => '<p class="helptext">'+t+'</p>';
const blankIn = (k,label,wide) => '<input class="blank'+(wide?' wide':'')+'" data-k="'+k+'" type="text" inputmode="text" autocomplete="off" spellcheck="false" aria-label="'+label+'">';
const row = inner => '<div class="chain">'+inner+'</div>';
// Math that is only looked at: shown as symbols, read aloud as words.
const mrow = (inner,words) => '<div class="chain">'+sr(words)+'<span class="vis" aria-hidden="true">'+inner+'</span></div>';
const q = s => '<span class="qty">'+s+'</span>';
const eqs = s => '<span class="op">=</span>'+s;
const solWrap = (items,note) => '<div class="solution"><h3>Worked solution</h3><ol>'+items.map(t=>'<li>'+t+'</li>').join('')+'</ol>'+(note ? '<p class="note">'+note+'</p>' : '')+'</div>';
const SCI_NOTE = 'To type a power of ten, enter 7.5 × 10<sup>−6</sup> as <b>7.5e-6</b> or <b>7.5 x 10^-6</b>.';

/* ---------- Unit chains ---------- */
// One conversion factor. p = 2 or 3 squares or cubes the whole fraction. exact: a definition.
function fac(nt,ut,nb,ub,o){
  o=o||{};
  return {t:N(nt), ut, b:N(nb), ub, p:o.p||1, blank:o.blank!==false, why:o.why||'', kind:o.kind||'unit'};
}
const tok = (u,p) => p>1 ? u+p : u;
const PREFIX = {T:12,G:9,M:6,k:3,d:-1,c:-2,m:-3,u:-6,n:-9,p:-12};
const PNAME = {T:'tera',G:'giga',M:'mega',k:'kilo',d:'deci',c:'centi',m:'milli',u:'micro',n:'nano',p:'pico'};
const baseOf = u => u.length>1 && PREFIX[u[0]]!==undefined ? u.slice(1) : u;
const pre = u => baseOf(u)===u ? '' : u[0];
// Prefixed unit to base unit, or back, the way the slides write it: 1 mm = 1 × 10^-3 m.
const toBase = u => fac('1e'+PREFIX[pre(u)], baseOf(u), '1', u, {why:PNAME[pre(u)]+' means 1 × 10<sup>'+minus(PREFIX[pre(u)])+'</sup>'});
const fromBase = u => fac('1', u, '1e'+PREFIX[pre(u)], baseOf(u), {why:PNAME[pre(u)]+' means 1 × 10<sup>'+minus(PREFIX[pre(u)])+'</sup>'});
const K1000 = {kmFromM:()=>fac('1','km','1000','m'), mFromCm:p=>fac('1','m','100','cm',{p}), cmFromM:p=>fac('100','cm','1','m',{p}), LfromML:()=>fac('1','L','1000','mL'), mLfromL:()=>fac('1000','mL','1','L'), kgFromG:()=>fac('1','kg','1000','g')};

function chainMath(C, mode){
  const live=mode==='live', full=mode==='full', keep=[C.end.t,C.end.b];
  const u=(t,shown)=> full && keep.indexOf(t)<0 ? cx(shown) : shown;
  const num=(o,k,label)=> o.v===1 && o.h==='1' ? '1' : live ? blankIn(k,label,o.h.indexOf('sup')>0) : mode==='ph' ? PH : o.h;
  const side=(o,un,p,k)=>{ const inner=num(o,k,'number of '+uw(un)+(p>1 ? ' inside the parentheses' : ''))+' '+u(tok(un,p),uh(un));
    return p>1 ? '('+inner+')<sup>'+p+'</sup>' : inner; };
  const s=C.start;
  let out = s.b ? frac(s.t.h+' '+u(s.ut,uh(s.ut)), s.b.h+' '+u(s.ub,uh(s.ub))) : q(s.t.h+' '+u(s.ut,uh(s.ut)));
  let words = s.b ? 'the fraction '+s.t.w+' '+uw(s.ut)+' over '+s.b.w+' '+uw(s.ub) : s.t.w+' '+uw(s.ut);
  const pw = p => p===3 ? ' cubed' : p===2 ? ' squared' : '';
  C.factors.forEach((f,i)=>{
    out+=XOP+frac(side(f.t,f.ut,f.p,'t'+i), side(f.b,f.ub,f.p,'b'+i));
    const W=(o,un)=> (f.p>1 ? 'the quantity ' : '')+((mode==='ph' && o.h!=='1') ? 'blank' : o.w)+' '+uw(un)+pw(f.p);
    words+=' times the fraction '+W(f.t,f.ut)+' over '+W(f.b,f.ub);
  });
  const an = full ? sig(C.ans,C.sf) : '?', anw = full ? N(sigS(C.ans,C.sf)).w : 'what';
  out+='<span class="grp"><span class="op">=</span><span class="qty'+(full?' ans-final':'')+'">'+an+' '+unitH(C.end.t,C.end.b)+'</span></span>';
  words+=' equals '+anw+' '+unitW(C.end.t,C.end.b)+'.';
  if(full){
    const gone=[]; const add=t=>{ if(keep.indexOf(t)<0 && gone.indexOf(uw(t))<0) gone.push(uw(t)); };
    add(s.ut); if(s.b) add(s.ub); C.factors.forEach(f=>{ add(tok(f.ut,f.p)); add(tok(f.ub,f.p)); });
    words+=' Units that cancel: '+gone.join(', ')+'.';
  }
  return live ? row(out) : mrow(out,words);
}
const node = (t,c) => '<li class="rn '+c+'">'+t+'</li>';
const ARR = '<li class="rs" aria-hidden="true">→</li>';
// Follow the units through the chain. Throws if a factor does not cancel anything.
function track(start,factors){
  let top=start.ut, bot=start.b ? start.ub : null; const T=[top], B=bot?[bot]:[];
  factors.forEach(f=>{
    const a=tok(f.ut,f.p), b=tok(f.ub,f.p);
    if(b===top){ top=a; T.push(a); } else if(bot && a===bot){ bot=b; B.push(b); } else throw new Error('factor does not cancel: '+a+'/'+b+' after '+top+'/'+bot);
  });
  return {top,bot,T,B};
}
function routeHTML(tr){
  const line=(L,name)=>'<ol class="route" aria-label="'+name+'">'+L.map((u,i)=>node(uh(u), i===0 ? 'a' : i===L.length-1 ? 'b' : 'c')).join(ARR)+'</ol>';
  if(tr.B.length>1) return '<p class="rlab">On top</p>'+line(tr.T,'Route for the unit on top')+'<p class="rlab">On the bottom</p>'+line(tr.B,'Route for the unit on the bottom');
  return line(tr.T,'Route');
}
function chainProblem(o){
  const tr=track(o.start,o.factors), C={start:o.start, factors:o.factors, end:{t:tr.top,b:tr.bot}, sf:o.sf||countSF(o.start.s)};
  const r=f=>Math.pow(f.t.v/f.b.v,f.p); let v=o.start.t.v/(o.start.b ? o.start.b.v : 1); const part=[];
  o.factors.forEach(f=>{ v*=r(f); part.push(v); }); C.ans=v;
  const err=[], n=o.factors.length;
  o.factors.forEach(f=>{ if(f.p>1){ const one=f.t.v/f.b.v; err.push({value:v/Math.pow(one,f.p-1), msg:'It looks like '+(f.p===3?'a cubed':'a squared')+' unit got a plain factor. '+(f.p===3?'Cube':'Square')+' everything inside the parentheses, the number as well as the unit.'}); } });
  o.factors.forEach(f=>{ const x=r(f), a=uh(f.ut), b=uh(f.ub); if(Math.abs(x-1)>1e-9){
    err.push({value:v/(x*x), msg:'One factor looks upside down. Check the one with '+a+' and '+b+': the unit you want to lose goes on the opposite side from where it is now.'}); } });
  o.factors.forEach((f,i)=>{ if(i<n-1){ const t2=track(o.start,o.factors.slice(0,i+1)); err.push({value:part[i], msg:'That is the value in '+unitH(t2.top,t2.bot)+'. Keep going until only '+unitH(tr.top,tr.bot)+' is left.'}); } });
  o.factors.forEach(f=>{ const x=r(f); if(n>1 && Math.abs(x-1)>1e-9) err.push({value:v/x, msg:'One step seems to be missing: the factor that connects '+uh(f.ub)+' and '+uh(f.ut)+'.'}); });
  (o.errors||[]).forEach(e=>err.push(e));
  const U=unitH(tr.top,tr.bot), show=sig(v,C.sf)+' '+U;
  const P={type:'num', label:o.label||'Your answer', unit:U, unitW:unitW(tr.top,tr.bot), answer:v, sf:C.sf, sfWhy:o.sfWhy||'the same as the measured value you started with', errors:cleanErr(err,v), show,
    generic:o.generic||'Not yet. Write each factor so the unit you want to lose cancels, then multiply across the top and divide by everything on the bottom.'};
  const blanks={}; o.factors.forEach((f,i)=>{ if(!(f.t.h==='1')) blanks['t'+i]={want:f.t.v,f,u:f.ut}; if(!(f.b.h==='1')) blanks['b'+i]={want:f.b.v,f,u:f.ub}; });
  const facts=o.factors.filter(f=>f.why).map(f=>f.why).filter((x,i,a)=>a.indexOf(x)===i);
  const blankMsg=got=>{ for(const k in got){ const g=got[k]; if(g && !g.empty && !g.good){ const f=blanks[k].f;
      if(Math.abs(g.v*blanks[k].want-1)<1e-6 && f.kind==='unit') return 'That power of ten has the wrong sign. '+cap(f.why)+'.';
      return 'Check the number next to <b>'+uh(blanks[k].u)+'</b>. '+eqText(f); } } return ''; };
  const route=routeHTML(tr);
  const note=o.note||null;
  return {kind:o.kind, type:o.type, key:o.key, ctx:o.ctx, facts:o.facts||null, note, question:o.question, parts:[P], blanks, blankMsg, C,
    guided:lab('Your route')+route+lab('Fill in the blanks, then calculate. The units are already arranged so that they cancel.')+chainMath(C,'live'),
    hints:[lab('Hint 1: your route')+route+(o.hint ? txt(o.hint) : facts.length ? txt(cap(facts.join('; '))+'.') : ''), lab('Hint 2: the setup')+chainMath(C,'ph')],
    solution:solWrap(['<b>Map the route.</b>'+route+(facts.length ? txt(cap(facts.join('; '))+'.') : ''), '<b>Write one factor for each step.</b> The lines show the units that cancel.'+chainMath(C,'full'),
      '<b>Round.</b> '+(C.sf ? cap(plural(C.sf,'significant figure'))+', '+P.sfWhy+': <b>'+show+'</b>.' : '')].concat(o.sense ? ['<b>Does it make sense?</b> '+(typeof o.sense==='function' ? o.sense(v) : o.sense)] : []), o.solNote||'')};
}
const eqText = f => (f.kind==='density' ? 'The density is ' : 'Remember: ')+(f.b.h==='1' ? f.b.h+' '+uh(f.ub)+' = '+f.t.h+' '+uh(f.ut) : f.t.h+' '+uh(f.ut)+' = '+f.b.h+' '+uh(f.ub))+'.';
const cleanErr = (e,ans) => e.filter((x,i,a)=> isFinite(x.value) && Math.abs(x.value-ans)/Math.abs(ans)>0.02 && a.findIndex(y=>Math.abs(y.value-x.value)<=0.011*Math.abs(x.value))===i);
const start = (s,ut,b,ub) => ({s:String(s), t:N(s), ut, b:b?N(b):null, ub:ub||null});

/* ---------- 1. Units and prefixes ---------- */
// [sentence with {}, given unit, low, high, wanted units]
const PRE_CTX = [
  ['A red blood cell is about {} across.','um',6.2,8.2,['m','nm']], ['Green light has a wavelength of {}.','nm',501,565,['m','um']],
  ['Two bonded atoms in a molecule are {} apart.','pm',112,235,['m','nm']], ['A grain of beach sand is {} wide.','mm',0.12,1.9,['m','um']],
  ['A cyclist rides {}.','km',5.1,42,['m']], ['A pain-relief tablet contains {} of its active ingredient.','mg',201,499,['g','ug']],
  ['A cup of coffee contains {} of caffeine.','mg',71,135,['g','ug']], ['A vitamin tablet contains {} of vitamin B-12.','ug',2.4,98,['g','mg']],
  ['A nurse draws a blood sample of {}.','mL',2.6,9.8,['L','uL']], ['A micropipette delivers {} of solution.','uL',21,198,['L','mL']],
  ['A sports drink bottle holds {}.','mL',355,945,['L','dL']], ['A camera flash lasts {}.','ms',0.15,4.8,['s','us']],
  ['The Moon is {} from Earth.','Mm',364,405,['m','km']], ['A spacecraft is {} from Earth.','Gm',1.2,9.6,['m','km']],
  ['A bacterium has a mass of about {}.','pg',0.62,1.4,['g']]
].filter(c=>UNITS[c[1]]);
function makePrefix(prev){
  if(Math.random()<0.18 && !(prev && prev.type==='compare')) return makeCompare();
  let c; do{ c=pick(PRE_CTX); }while(prev && prev.key===c[0]);
  const s=gN(c[2],c[3]), to=pick(c[4]), base=baseOf(c[1]);
  const back=to===base && Math.random()<0.4;      // start from the base unit instead
  if(back){
    const v=sigS(Number(s)*Math.pow(10,PREFIX[pre(c[1])]),3), st=start(v,base);
    return chainProblem({kind:'prefix',type:'prefix',key:c[0],ctx:'Section 1.2',question:c[0].replace('{}','<b>'+N(v).h+' '+uh(base)+'</b>')+' What is that in '+uw(c[1])+'?',start:st,factors:[fromBase(c[1])],sf:3,note:SCI_NOTE,sense:PSENSE(base,c[1])});
  }
  const F=to===base ? [toBase(c[1])] : [toBase(c[1]),fromBase(to)];
  return chainProblem({kind:'prefix',type:'prefix',key:c[0],ctx:'Section 1.2',question:c[0].replace('{}','<b>'+s+' '+uh(c[1])+'</b>')+' What is that in '+uw(to)+'?',start:start(s,c[1]),factors:F,sf:3,note:SCI_NOTE,
    hint:to===base ? '' : 'There are two prefixes here, so go through the base unit, '+uw(base)+'. '+F.map(f=>cap(f.why)).join('. ')+'.', sense:PSENSE(c[1],to)});
}
const PSENSE=(a,b)=>{ const A=pre(a)?PREFIX[pre(a)]:0, B=pre(b)?PREFIX[pre(b)]:0; return B<A ? 'A '+uw(b).replace(/s$/,'')+' is smaller than a '+uw(a).replace(/s$/,'')+', so it takes more of them. The number should go up, and it does.' : 'A '+uw(b).replace(/s$/,'')+' is larger than a '+uw(a).replace(/s$/,'')+', so it takes fewer of them. The number should go down, and it does.'; };
function makeCompare(){
  const big=Math.random()<0.5, un=shuffle(['nm','um','mm','cm','m','km']).slice(0,4); let vals;
  for(;;){ vals=un.map(()=>0.5+Math.random()*8); const z=vals.slice().sort((a,b)=>a-b); if(z.every((x,i)=>i===0||x/z[i-1]>1.25)) break; }
  const opts=un.map((u,i)=>{ const p=pre(u)?PREFIX[pre(u)]:0, s=sigS(vals[i]/Math.pow(10,p),2); return {u,s,m:Number(s)*Math.pow(10,p),h:N(s).h+' '+uh(u)}; });
  const best=opts.reduce((a,b)=> (big ? b.m>a.m : b.m<a.m) ? b : a), biggest=opts.reduce((a,b)=> (big ? Number(b.s)>Number(a.s) : Number(b.s)<Number(a.s)) ? b : a);
  const word=big?'longest':'shortest', order=opts.slice().sort((a,b)=>big?b.m-a.m:a.m-b.m);
  const conv=opts.map(o=>pre(o.u) ? chainMath({start:start(o.s,o.u),factors:[toBase(o.u)],end:{t:'m',b:null},ans:o.m,sf:2},'full') : mrow(q('<b>'+o.h+'</b> is already in meters.'),o.h.replace(/<[^>]+>/g,'')+' is already in meters.')).join('');
  const rule=lab('Put every length in meters first')+'<ul class="plain">'+opts.filter(o=>pre(o.u)).map(o=>'<li>1 '+uh(o.u)+' = 1 × 10<sup>'+minus(PREFIX[pre(o.u)])+'</sup> m</li>').join('')+'</ul>';
  return {kind:'prefix',type:'compare',key:'compare',ctx:'Section 1.2',note:null,question:'Which length is the <b>'+word+'</b>?',blanks:{},blankMsg:()=>'',
    parts:[{type:'choice',label:'The '+word+' length is',answer:best.u,options:opts.map(o=>({v:o.u,h:o.h})),show:best.h,errs:Object.fromEntries(opts.map(o=>[o.u, o===biggest && o!==best ? 'That one has the '+(big?'largest':'smallest')+' number, but the units differ. Convert every length to meters, then compare.' : 'Not that one. In meters it is '+N(sigS(o.m,2)).h+' m. Convert the others and compare.']))}],
    guided:rule, hints:[lab('Hint 1')+txt('You can only compare numbers that have the same unit. A big number with a small unit can still be a short length.'), rule],
    solution:solWrap(['<b>Convert every length to meters.</b>'+conv,'<b>Compare.</b> From '+(big?'longest to shortest':'shortest to longest')+': '+order.map(o=>N(sigS(o.m,2)).h+' m').join(', ')+'. The '+word+' is <b>'+best.h+'</b>.'])};
}

/* ---------- 2. Temperature ---------- */
const TFACT = [ // [sentence, scale, value or range]
  ['Liquid oxygen boils at {}.','K',90],['Liquid argon boils at {}.','K',87],['Liquid methane boils at {}.','K',112],['Liquid helium boils at {}.','K',4],
  ['Ethanol boils at {}.','C',78],['Acetone boils at {}.','C',56],['Mercury freezes at {}.','C',-39],['Table salt melts at {}.','C',801],['Aluminum melts at {}.','C',660],
  ['Gold melts at {}.','C',1064],['Lead melts at {}.','C',327],['Sulfur melts at {}.','C',115],['An autoclave sterilizes lab tools at {}.','C',121],
  ['A lab freezer is set to {}.','C',[-28,-15]],['A water bath is held at {}.','C',[31,68]],['A lab classroom is at {}.','C',[19,26]],
  ['A Florida afternoon reaches {}.','F',[84,98]],['An oven is set to {}.','F',[325,450]],['A refrigerator is at {}.','F',[34,40]],['A hot tub is at {}.','F',[98,104]],
  ['A winter night in Minnesota drops to {}.','F',[-28,-3]],['A patient’s temperature is {}.','F',[97,104]]
];
const r0 = x => minus(String(Math.round(x)+0)), r1s = x => minus((Math.round(x*100)/100).toFixed(2).replace(/0$/,''));
const TW = {C:'degrees Celsius',F:'degrees Fahrenheit',K:'kelvins'};
const wn = x => String(x).replace('−','minus ');
const paren = s => s.charAt(0)==='−' ? '('+s+')' : s;
function makeTemp(prev){
  if(Math.random()<0.15 && !(prev && prev.type==='tchange')) return makeTChange();
  let c; do{ c=pick(TFACT); }while(prev && prev.key===c[0]);
  const v=Array.isArray(c[2]) ? rint(c[2][0],c[2][1]) : c[2], from=c[1];
  const to=pick(from==='C'?['F','K']:from==='F'?['C','C','K']:['C','F']);
  const V=minus(v), G=V+' '+uh(from);
  const cel = from==='C' ? v : from==='K' ? v-273.15 : (v-32)*5/9;
  const ans = to==='C' ? cel : to==='K' ? cel+273.15 : cel*9/5+32;
  const two = (from==='K'&&to==='F')||(from==='F'&&to==='K');
  const cs=r1s(cel), CS=two ? cs : V;
  // each step: [name, live row, shown row]
  const steps=[];
  const add=(name,live,ph,vis,words)=>steps.push({name,live:row(live),ph:mrow(ph,words.replace(/equals [^.]*\.$/,'equals what?')),full:mrow(vis,words)});
  if(from==='K') add('Kelvin to Celsius', q(V+' − ')+blankIn('z','number to subtract',true)+eqs(q('? °C')), q(V+' − ')+PH+eqs(q('? °C')),
      q('°C = '+V+' − 273.15')+eqs(q((two?cs:'<b>'+r0(cel)+'</b>')+' °C')), 'degrees Celsius equals '+wn(V)+' minus 273.15 equals '+wn(two?cs:r0(cel))+' degrees Celsius.');
  if(from==='F'){ const d=minus(v-32);
    add('Fahrenheit to Celsius', q('('+V+' °F − ')+blankIn('o','degrees Fahrenheit to subtract')+q(' °F)')+XOP+frac(blankIn('n5','number of degrees Celsius')+' °C',blankIn('n9','number of degrees Fahrenheit')+' °F')+eqs(q('? °C')),
      q('('+V+' °F − ')+PH+q(' °F)')+XOP+frac(PH+' °C',PH+' °F')+eqs(q('? °C')),
      q('('+V+' °F − 32 °F)')+XOP+frac('5 °C','9 °F')+eqs(q(d+' '+cx('°F')))+XOP+frac('5 °C','9 '+cx('°F'))+eqs(q((two?cs:'<b>'+r0(cel)+'</b>')+' °C')),
      'the quantity '+wn(V)+' degrees Fahrenheit minus 32 degrees Fahrenheit, times the fraction 5 degrees Celsius over 9 degrees Fahrenheit. Degrees Fahrenheit cancel. This equals '+wn(two?cs:r0(cel))+' degrees Celsius.'); }
  if(to==='K') add('Celsius to kelvin', q((two?'your °C':V)+' + ')+blankIn('z','number to add',true)+eqs(q('? K')), q((two?'your °C':V)+' + ')+PH+eqs(q('? K')),
      q('K = '+CS+' + 273.15')+eqs(q('<b>'+r0(ans)+'</b> K')), 'kelvins equals '+wn(CS)+' plus 273.15 equals '+wn(r0(ans))+' kelvins.');
  if(to==='F') add('Celsius to Fahrenheit', frac(blankIn('n9','number of degrees Fahrenheit')+' °F',blankIn('n5','number of degrees Celsius')+' °C')+XOP+q((two?'your ':paren(V)+' ')+'°C')+q(' + ')+blankIn('o','degrees Fahrenheit to add')+q(' °F')+eqs(q('? °F')),
      frac(PH+' °F',PH+' °C')+XOP+q((two?'your ':paren(V)+' ')+'°C')+q(' + ')+PH+q(' °F')+eqs(q('? °F')),
      frac('9 °F','5 '+cx('°C'))+XOP+q(paren(CS)+' '+cx('°C'))+q(' + 32 °F')+eqs(q('<b>'+r0(ans)+'</b> °F')),
      'the fraction 9 degrees Fahrenheit over 5 degrees Celsius times '+wn(CS)+' degrees Celsius plus 32 degrees Fahrenheit. Degrees Celsius cancel. This equals '+wn(r0(ans))+' degrees Fahrenheit.');
  const E=[]; const e=(value,msg)=>E.push({value,msg});
  if(from==='K'&&to==='C') e(v+273.15,'Going from kelvins to Celsius, subtract 273.15. It looks like you added.');
  if(from==='C'&&to==='K') e(v-273.15,'Going from Celsius to kelvins, add 273.15. It looks like you subtracted.');
  if(from==='C'&&to==='F'){ e((v+32)*9/5,'Multiply by 9/5 first, then add 32.'); e(v*9/5,'You multiplied by 9/5. Now add 32, because the two scales have different zeros.'); e(v*5/9+32,'The fraction is upside down. A Fahrenheit degree is smaller, so there are more of them: use 9/5.'); }
  if(from==='F'&&to==='C'){ e(v*5/9-32,'Subtract 32 first, then multiply by 5/9.'); e(v*5/9,'Subtract 32 before you multiply by 5/9. The two scales have different zeros.'); e((v-32)*9/5,'The fraction is upside down. Going to Celsius, use 5/9.'); e((v+32)*5/9,'Subtract 32, rather than adding it.'); }
  if(two){ e(cel,'That is the Celsius temperature. One more step: go from Celsius to '+(to==='F'?'Fahrenheit':'kelvins')+'.');
    if(from==='K') { e(v*9/5+32,'That formula needs degrees Celsius. Convert kelvins to Celsius first.'); e(cel*5/9+32,'The first step is fine, but the fraction is upside down. Going to Fahrenheit, use 9/5.'); }
    else { e(v+273.15,'Convert to Celsius first. The 273.15 only connects Celsius and kelvins.'); e((v-32)*9/5+273.15,'The fraction is upside down. Going to Celsius, use 5/9.'); } }
  const tol=two?1.01:0.56, P={type:'num',abs:tol,label:'Your answer',unit:uh(to),unitW:TW[to],answer:ans,sf:null,show:r0(ans)+' '+uh(to),errors:E.filter(x=>Math.abs(x.value-ans)>2*tol+0.5),
    generic:'Not yet. '+(two ? 'This takes two steps, through Celsius.' : 'Check which equation connects these two scales, and the order of the steps.')};
  const blanks={}; if(from==='K'||to==='K') blanks.z={want:273.15,tol:0.0006}; if(from==='F'||to==='F'){ blanks.o={want:32}; blanks.n5={want:5}; blanks.n9={want:9}; }
  const blankMsg=g=>{ const bad=k=>g[k]&&!g[k].empty&&!g[k].good; if(bad('o')) return 'Water freezes at 0 °C and at 32 °F. That is the number to use here.'; if(bad('n5')||bad('n9')) return 'A change of 5 °C is the same as a change of 9 °F.'; if(bad('z')) return 'The Celsius and kelvin scales differ by 273.15.'; return ''; };
  const which = two ? 'There is no single equation from '+(from==='K'?'kelvins to Fahrenheit':'Fahrenheit to kelvins')+'. Go through Celsius: two steps.' : from==='K'||to==='K' ? 'The Celsius and kelvin scales have degrees of the same size. Only the zero is different.' : 'The Celsius and Fahrenheit scales have a different zero and a different size of degree, so two numbers are needed: 32 and the fraction 9/5 or 5/9.';
  return {kind:'temp',type:'temp',key:c[0],ctx:'Section 1.2',question:c[0].replace('{}','<b>'+G+'</b>')+' What is that in '+TW[to]+', to the nearest whole number?',parts:[P],blanks,blankMsg,note:null,
    guided:steps.map((s,i)=>lab((two?'Step '+(i+1)+': ':'')+s.name)+s.live).join(''),
    hints:[lab('Hint 1')+txt(which), lab('Hint 2: the setup')+steps.map(s=>s.ph).join('')],
    solution:solWrap(steps.map(s=>'<b>'+s.name+'.</b>'+s.full).concat(two?['<b>Round once, at the end:</b> '+P.show+'.']:[]), from==='F'||to==='F' ? 'The 32, the 9, and the 5 are exact.' : 'Adding or subtracting 273 is fine here, because the temperature is given to a whole number.')};
}
function makeTChange(){
  const d=5*rint(2,16), up=Math.random()<0.5, w=up?'rises':'falls';
  const f=d*9/5, words='the fraction 9 degrees Fahrenheit over 5 degrees Celsius times '+d+' degrees Celsius equals '+f+' degrees Fahrenheit. Degrees Celsius cancel.';
  const p1={type:'num',abs:0.06,label:'Change in kelvins',unit:'K',unitW:'kelvins',answer:d,sf:null,show:d+' K',generic:'Not yet. A kelvin and a Celsius degree are the same size.',errors:[{value:d+273.15,msg:'That converts a temperature reading, but this is a change. The 273.15 moves the zero and drops out of a change.'},{value:d+273,msg:'That converts a temperature reading, but this is a change. The 273 moves the zero and drops out of a change.'}]};
  const p2={type:'num',abs:0.06,label:'Change in degrees Fahrenheit',unit:'°F',unitW:'degrees Fahrenheit',answer:f,sf:null,show:f+' °F',generic:'Not yet. Every 5 °C of change is 9 °F of change.',errors:[{value:f+32,msg:'That converts a temperature reading, but this is a change. The 32 moves the zero and drops out of a change.'},{value:d*5/9,msg:'The fraction is upside down. Fahrenheit degrees are smaller, so there are more of them.'}].filter(x=>Math.abs(x.value-f)>0.2)};
  return {kind:'temp',type:'tchange',key:'tchange',ctx:'Section 1.2',note:null,question:'During an experiment, the temperature of the water '+w+' by <b>'+d+' °C</b>. By how much did it change on the other two scales?',parts:[p1,p2],
    blanks:{n9:{want:9},n5:{want:5}}, blankMsg:g=>['n9','n5'].some(k=>g[k]&&!g[k].empty&&!g[k].good)?'From freezing to boiling, water goes up 100 °C, which is 180 °F. That is 5 to 9.':'',
    guided:lab('Is this a reading or a change?')+txt('It is a change, so only the size of each degree matters. A kelvin is the same size as a Celsius degree.')+lab('For Fahrenheit')+row(q(d+' °C')+XOP+frac(blankIn('n9','number of degrees Fahrenheit')+' °F',blankIn('n5','number of degrees Celsius')+' °C')+eqs(q('? °F'))),
    hints:[lab('Hint 1')+txt('This is a change in temperature, not a reading. Numbers that only move the zero, 273.15 and 32, drop out.'), lab('Hint 2')+txt('From freezing to boiling, water changes by 100 K, by 100 °C, and by 180 °F.')],
    solution:solWrap(['<b>Kelvins.</b> A kelvin and a Celsius degree are the same size, so the change is <b>'+d+' K</b>.','<b>Fahrenheit.</b> Every 5 °C is 9 °F.'+mrow(q(d+' '+cx('°C'))+XOP+frac('9 °F','5 '+cx('°C'))+eqs(q('<b>'+f+' °F</b>')),words)],'The 273.15 and the 32 only move the zero of the scale, so they drop out of a change.')};
}

/* ---------- 3. Density ---------- */
const METALS=[['aluminum','2.70'],['titanium','4.51'],['zinc','7.13'],['iron','7.87'],['copper','8.96'],['silver','10.5'],['lead','11.3'],['gold','19.3']];
const LIQ=[['ethanol','0.789'],['acetone','0.784'],['glycerol','1.26'],['mercury','13.6'],['olive oil','0.913'],['seawater','1.03'],['gasoline','0.745']];
const dfac = (d,toMass,v) => toMass ? fac(d,'g','1',v||'mL',{kind:'density'}) : fac('1',v||'mL',d,'g',{kind:'density'});
function makeDensity(prev){
  const types=['find','vol','mass','disp','block'].filter(t=>!prev||prev.type!==t); const type=pick(types);
  if(type==='vol'||type==='mass'){
    const solid=Math.random()<0.4, [name,d]=pick(solid?METALS:LIQ), vu=solid?'cm3':'mL', what=solid?'a piece of '+name:name;
    const V=()=>gN(5,95);
    if(type==='mass'){ const v=V(); return chainProblem({kind:'density',type,key:name,ctx:'Section 1.2',facts:'Density of '+name+': '+d+' g/'+uh(vu),question:'What is the mass, in grams, of '+(solid?what+' with a volume of <b>'+v+' '+uh(vu)+'</b>':'<b>'+v+' mL</b> of '+name)+'?',
        start:start(v,vu),factors:[dfac(d,true,vu)],sf:3,note:null,sfWhy:'the same as both measured values',hint:'Density is a conversion factor between volume and mass. Put '+uh(vu)+' on the bottom so that it cancels.',
        generic:'Not yet. Multiply the volume by the density, written with grams on top.',sense:v0=>dSense(name,d,'mass')}); }
    let m; for(;;){ m=fmtN(Number(gN(4,90))*Number(d),3); if(m && Number(m)>=2 && Number(m)<1000) break; }
    return chainProblem({kind:'density',type,key:name,ctx:'Section 1.2',facts:'Density of '+name+': '+d+' g/'+uh(vu),question:'What is the volume, in '+uw(vu)+', of '+(solid?what+' with a mass of <b>'+m+' g</b>':'<b>'+m+' g</b> of '+name)+'?',
        start:start(m,'g'),factors:[dfac(d,false,vu)],sf:3,note:null,sfWhy:'the same as both measured values',hint:'Density is a conversion factor between mass and volume. Turn it over so that grams are on the bottom and cancel.',
        generic:'Not yet. Turn the density over, so that grams are on the bottom, and multiply.',sense:v0=>dSense(name,d,'vol')});
  }
  if(type==='find'){
    const solid=Math.random()<0.5, [name,d]=pick(solid?METALS:LIQ), vu=solid?'cm3':'mL'; let v,m;
    for(;;){ v=gN(5,60); const mv=Number(d)*Number(v)*(0.995+Math.random()*0.01); m=mv.toFixed(2); if(countSF(m)>=3 && !isTie(Number(m)/Number(v),3)) break; }
    const ans=Number(m)/Number(v), U='g/'+uh(vu), uW='grams per '+uw(vu).replace(/s$/,'');
    const P={type:'num',label:'Your answer',unit:U,unitW:uW,answer:ans,sf:3,sfWhy:'because the volume has three',show:sig(ans,3)+' '+U,generic:'Not yet. Density is mass divided by volume.',errors:cleanErr([{value:Number(v)/Number(m),msg:'That is volume divided by mass. Density is mass divided by volume: grams on top.'},{value:Number(v)*Number(m),msg:'It looks like you multiplied. Density is mass divided by volume.'}],ans)};
    const mk=(a,b)=>frac(a,b);
    return {kind:'density',type,key:name,ctx:'Section 1.2',note:null,question:(solid?'A piece of '+name+' has':'A sample of '+name+' has')+' a mass of <b>'+m+' g</b> and a volume of <b>'+v+' '+uh(vu)+'</b>. What is its density, in '+U+'?',parts:[P],
      blanks:{a:{want:Number(m)},b:{want:Number(v)}},blankMsg:g=>{ if(g.a&&!g.a.empty&&!g.a.good&&Math.abs(g.a.v-Number(v))<1e-9) return 'Those are switched. Mass goes on top.'; return ['a','b'].some(k=>g[k]&&!g[k].empty&&!g[k].good)?'Mass goes on top, in grams. Volume goes on the bottom.':''; },
      guided:lab('Density is mass divided by volume')+row(q('density =')+mk(blankIn('a','mass in grams',true)+' g',blankIn('b','volume in '+uw(vu),true)+' '+uh(vu))+eqs(q('? '+U))),
      hints:[lab('Hint 1')+txt('The unit '+U+' tells you what to do: grams divided by '+uw(vu)+'.'),lab('Hint 2: the setup')+mrow(q('density =')+mk('mass','volume')+eqs(mk(PH+' g',PH+' '+uh(vu))),'density equals the fraction mass over volume.')],
      solution:solWrap(['<b>Divide mass by volume.</b>'+mrow(q('density =')+mk(m+' g',v+' '+uh(vu))+eqs(q('<b>'+P.show+'</b>')),'density equals the fraction '+m+' grams over '+v+' '+uw(vu)+' equals '+sigS(ans,3)+' '+uW+'.'),'<b>Round.</b> Three significant figures, because the volume, '+v+' '+uh(vu)+', has three.','<b>Does it make sense?</b> '+dSense(name,d,'find')])};
  }
  if(type==='disp'){
    const M=pick(METALS), near=shuffle(METALS.filter(x=>x!==M)).slice(0,3); let v1,v2,dv,m,ans,sfn;
    for(;;){ const x1=rint(200,600), k=rint(52,248); v1=(x1/10).toFixed(1); v2=((x1+k)/10).toFixed(1); dv=(k/10).toFixed(1); m=(Number(M[1])*k/10*(0.996+Math.random()*0.008)).toFixed(2); ans=Number(m)/Number(dv); sfn=countSF(dv); if(Number(v2)<=100 && !isTie(ans,sfn) && Number(m)<900) break; }
    const opts=shuffle([M].concat(near)).map(x=>({v:x[0],h:cap(x[0])}));
    const pa={type:'num',label:'Volume of the metal',unit:'mL',unitW:'milliliters',answer:Number(dv),sf:sfn,dec:true,sfWhy:'good to one decimal place, like both readings',show:dv+' mL',generic:'Not yet. The metal pushes the water up by its own volume: final reading minus starting reading.',errors:cleanErr([{value:Number(v2),msg:'That is the final reading, water and metal together. Subtract the starting volume of water.'},{value:Number(v1)+Number(v2),msg:'Subtract the two readings rather than adding them.'}],Number(dv))};
    const pb={type:'num',label:'Density of the metal',unit:'g/mL',unitW:'grams per milliliter',answer:ans,sf:sfn,sfWhy:'because the volume from part (a) has '+numWord(sfn),show:sig(ans,sfn)+' g/mL',generic:'Not yet. Divide the mass by the volume from part (a).',errors:cleanErr([{value:Number(m)/Number(v2),msg:'It looks like you divided by the final reading. Divide by the volume of the metal alone, from part (a).'},{value:Number(m)/Number(v1),msg:'It looks like you divided by the volume of the water. Divide by the volume of the metal alone, from part (a).'},{value:Number(dv)/Number(m),msg:'That is volume divided by mass. Grams go on top.'}],ans)};
    const pc={type:'choice',label:'The metal is most likely',answer:M[0],options:opts,show:M[0],errs:Object.fromEntries(opts.map(o=>[o.v,'Not that one. Its density is '+METALS.find(x=>x[0]===o.v)[1]+' g/mL. Which density is closest to yours?']))};
    return {kind:'density',type,key:'disp',ctx:'Section 1.2',note:null,facts:'Densities (g/mL): '+opts.map(o=>o.v+' '+METALS.find(x=>x[0]===o.v)[1]).join(', '),question:'A piece of metal has a mass of <b>'+m+' g</b>. A graduated cylinder holds <b>'+v1+' mL</b> of water. When the metal is lowered in, the water rises to <b>'+v2+' mL</b>. What is the metal?',parts:[pa,pb,pc],
      blanks:{a:{want:Number(v2)},b:{want:Number(v1)},c:{want:Number(m)},d:{want:Number(dv)}},blankMsg:g=>{ const bad=k=>g[k]&&!g[k].empty&&!g[k].good; if(bad('a')||bad('b')) return 'Final reading first, then the starting reading.'; if(bad('c')) return 'The mass of the metal goes on top.'; if(bad('d')) return 'The bottom is the volume of the metal alone, from part (a).'; return ''; },
      guided:lab('(a) How far did the water rise?')+row(blankIn('a','final reading',true)+q(' mL − ')+blankIn('b','starting reading',true)+q(' mL')+eqs(q('? mL')))+lab('(b) Mass divided by volume')+row(frac(blankIn('c','mass in grams',true)+' g',blankIn('d','volume of the metal in milliliters',true)+' mL')+eqs(q('? g/mL')))+lab('(c) Compare your density with the list'),
      hints:[lab('Hint 1')+txt('A sunken object pushes aside its own volume of water. The rise in the water level is the volume of the metal.'),lab('Hint 2')+txt('Density is mass divided by volume. Then look for the closest density in the list. Density does not depend on the size of the piece, so it can identify the metal.')],
      solution:solWrap(['<b>Volume of the metal.</b>'+mrow(q(v2+' mL − '+v1+' mL')+eqs(q('<b>'+dv+' mL</b>')),v2+' milliliters minus '+v1+' milliliters equals '+dv+' milliliters.')+'Both readings are good to one decimal place, so the difference is too. It has '+plural(sfn,'significant figure')+'.','<b>Density.</b>'+mrow(frac(m+' g',dv+' mL')+eqs(q('<b>'+pb.show+'</b>')),'the fraction '+m+' grams over '+dv+' milliliters equals '+sigS(ans,sfn)+' grams per milliliter.')+cap(plural(sfn,'significant figure'))+', limited by the volume.','<b>Identify it.</b> The closest density in the list is <b>'+M[0]+'</b>, '+M[1]+' g/mL.'])};
  }
  // block: volume from an edge, then density, then float or sink
  const S=pick([['pine','0.48'],['oak','0.73'],['ice','0.917'],['polyethylene plastic','0.95'],['PVC plastic','1.38'],['aluminum','2.70'],['brick','1.92'],['granite','2.68']]); let e,m,vol,ans;
  for(;;){ e=gN(2.1,8.9); vol=Math.pow(Number(e),3); m=fmtN(vol*Number(S[1])*(0.99+Math.random()*0.02),4); if(!m) continue; ans=Number(m)/vol; if(!isTie(vol,3)&&!isTie(ans,3)&&Math.abs(ans-1)>0.03) break; }
  const f=ans<1, pa={type:'num',label:'Volume of the block',unit:'cm<sup>3</sup>',unitW:'cubic centimeters',answer:vol,sf:3,sfWhy:'because the edge has three',show:sig(vol,3)+' cm<sup>3</sup>',generic:'Not yet. The volume of a cube is edge × edge × edge.',errors:cleanErr([{value:Number(e)*3,msg:'That is three times the edge. Multiply the edge by itself three times: edge × edge × edge.'},{value:Number(e)*Number(e),msg:'That is the area of one face. Multiply by the edge once more.'}],vol)};
  const pb={type:'num',label:'Density of the block',unit:'g/cm<sup>3</sup>',unitW:'grams per cubic centimeter',answer:ans,sf:3,sfWhy:'because the edge has three',show:sig(ans,3)+' g/cm<sup>3</sup>',generic:'Not yet. Divide the mass by the volume from part (a).',errors:cleanErr([{value:vol/Number(m),msg:'That is volume divided by mass. Grams go on top.'},{value:Number(m)/Number(e),msg:'Divide by the volume, not by the edge.'}],ans)};
  const pc={type:'choice',label:'In water, 1.00 g/cm<sup>3</sup>, the block',answer:f?'float':'sink',options:[{v:'float',h:'Floats'},{v:'sink',h:'Sinks'}],show:f?'floats':'sinks',errs:{float:'Compare the density from part (b) with 1.00 g/cm<sup>3</sup>. A denser object sinks.',sink:'Compare the density from part (b) with 1.00 g/cm<sup>3</sup>. A less dense object floats.'}};
  return {kind:'density',type:'block',key:'block',ctx:'Section 1.2',note:null,question:'A solid cube measures <b>'+e+' cm</b> on each edge and has a mass of <b>'+m+' g</b>. Will it float in water?',parts:[pa,pb,pc],
    blanks:{a:{want:Number(e)},b:{want:Number(e)},c:{want:Number(e)},d:{want:Number(m)}},blankMsg:g=>['a','b','c'].some(k=>g[k]&&!g[k].empty&&!g[k].good)?'Every edge of a cube is the same length.':g.d&&!g.d.empty&&!g.d.good?'The mass goes on top.':'',
    guided:lab('(a) Volume of a cube')+row(blankIn('a','edge in centimeters',true)+q(' cm')+XOP+blankIn('b','edge in centimeters',true)+q(' cm')+XOP+blankIn('c','edge in centimeters',true)+q(' cm')+eqs(q('? cm<sup>3</sup>')))+lab('(b) Mass divided by volume')+row(frac(blankIn('d','mass in grams',true)+' g','volume from part (a)')+eqs(q('? g/cm<sup>3</sup>')))+lab('(c) Compare with water, 1.00 g/cm<sup>3</sup>'),
    hints:[lab('Hint 1')+txt('You need the density, so you need the volume first. For a cube, volume = edge × edge × edge.'),lab('Hint 2')+txt('Mass alone does not decide whether something floats. Compare densities: less dense than water floats, denser sinks.')],
    solution:solWrap(['<b>Volume.</b>'+mrow(q(e+' cm')+XOP+q(e+' cm')+XOP+q(e+' cm')+eqs(q('<b>'+pa.show+'</b>')),e+' centimeters times '+e+' centimeters times '+e+' centimeters equals '+N(sigS(vol,3)).w+' cubic centimeters.'),'<b>Density.</b> Carry an extra digit in the volume and round at the end.'+mrow(frac(m+' g',sig(vol,4)+' cm<sup>3</sup>')+eqs(q('<b>'+pb.show+'</b>')),'the fraction '+m+' grams over '+N(sigS(vol,4)).w+' cubic centimeters equals '+sigS(ans,3)+' grams per cubic centimeter.'),'<b>Compare.</b> '+sig(ans,3)+' g/cm<sup>3</sup> is '+(f?'less':'more')+' than 1.00 g/cm<sup>3</sup>, so the cube <b>'+pc.show+'</b>.'])};
}
function dSense(name,d,t){
  const D=Number(d), hi=D>1;
  if(t==='find') return 'Water is 1.00 g/mL. '+cap(name)+' is '+(hi?'denser':'less dense')+' than water, so a value '+(hi?'above':'below')+' 1.00 is right.';
  return cap(name)+' is '+(hi?'denser':'less dense')+' than water, so the number of grams should be '+(hi?'larger':'smaller')+' than the number of milliliters. It is.';
}

/* ---------- 4. Significant figures ---------- */
const strictNum = (label,unit,uWd,ansS,raw,o) => Object.assign({type:'num',strict:true,label,unit,unitW:uWd,answer:Number(ansS),ansS,raw,sf:countSF(ansS),show:N(ansS).h+' '+unit,errors:[]},o);
function makeSigfig(prev){
  const type=pick(['count','round','add','add','mult','mult','both','exact','accuracy'].filter(t=>!prev||prev.type!==t));
  if(type==='count') return sfCount(); if(type==='round') return sfRound(); if(type==='add') return sfAdd(); if(type==='mult') return sfMult();
  if(type==='both') return sfBoth(); if(type==='exact') return sfExact(); return sfAccuracy();
}
const nz=()=>String(rint(1,9));
function sfCount(){
  const mk={ lead:()=>'0.'+'0'.repeat(rint(1,3))+nz()+nz()+(Math.random()<0.5?nz():''), leadTrail:()=>'0.'+'0'.repeat(rint(1,3))+nz()+nz()+'0', mid:()=>nz()+'0'+(Math.random()<0.5?'0':'')+nz()+(Math.random()<0.5?'.'+nz():''), midDec:()=>nz()+nz()+'.0'+nz(), trail:()=>nz()+(Math.random()<0.5?nz():'')+'.'+nz()+'0'+(Math.random()<0.4?'0':''), whole:()=>nz()+'0.0', sci:()=>nz()+'.'+nz()+'0e'+pick([-5,-4,-3,4,5,6]) };
  const L=shuffle(['lead',pick(['leadTrail','trail']),pick(['mid','midDec']),pick(['whole','sci'])]), us=shuffle([['g','grams'],['mL','milliliters'],['m','meters'],['s','seconds']]);
  const whyOf=s=>{ const m=s.split('e')[0], b=[]; if(/^0\./.test(m)) b.push('zeros in front never count'); if(/[1-9]\.?0+\.?[1-9]|[1-9]0+\.?0*[1-9]/.test(m.replace(/^0\.0*/,''))) b.push('zeros between nonzero digits count'); if(/\./.test(m)&&/0$/.test(m)) b.push('zeros at the end, with a decimal point, count'); if(s.indexOf('e')>0) b.push('the power of ten does not add any'); return b.join('; '); };
  const parts=L.map((k,i)=>{ const s=mk[k](), n=countSF(s), m=s.split('e')[0], all=m.replace('.','').length, noTrail=m.replace('.','').replace(/^0+/,'').replace(/0+$/,'').length, noZero=m.replace(/[.0]/g,'').length;
    const E=[]; const e=(v,msg)=>{ if(v!==n && !E.some(x=>x.value===v)) E.push({value:v,msg}); };
    e(all,'Zeros in front of the first nonzero digit only locate the decimal point. They do not count.'); e(noTrail,'Zeros at the end of a number that has a decimal point were measured. They count.'); e(noZero,'Some zeros here do count. Which ones are between nonzero digits, or at the end after a decimal point?');
    return {type:'num',abs:0.01,label:N(s).h+' '+us[i][0],labelW:N(s).w+' '+us[i][1],unit:'significant figures',unitW:'significant figures',answer:n,sf:null,show:String(n),errors:E,generic:'Not yet. Start at the first nonzero digit and decide on each zero after it.',why:whyOf(s),num:s}; });
  const rules=lab('What is each zero doing?')+'<ul class="plain"><li><b>In front</b> of the first nonzero digit: does not count.</li><li><b>Between</b> nonzero digits: counts.</li><li><b>At the end, with a decimal point</b>: counts.</li></ul>'+txt('In scientific notation, look only at the number in front of the power of ten.');
  return {kind:'sigfig',type:'count',key:'count',ctx:'Section 1.3',note:null,question:'How many significant figures does each measurement have?',parts,blanks:{},blankMsg:()=>'',guided:rules,hints:[lab('Hint 1')+txt('Nonzero digits always count. The only question is what each zero is doing.'),rules],
    solution:solWrap(parts.map(p=>'<b>'+p.label+'</b>: '+plural(p.answer,'significant figure')+(p.why?'. '+cap(p.why)+'.':'. Every digit is nonzero.')))};
}
function sfRound(){
  let s,n,ans; for(;;){ const d=nz()+Array.from({length:5},()=>rint(0,9)).join('').replace(/0$/,nz()), ex=pick([-4,-3,-2,0,1,2,5]); n=rint(2,4); s=(Number(d)*Math.pow(10,ex-5)); s=ex>=5?d:Number(s).toFixed(5-ex); if(isTie(Number(s),n)) continue; ans=sigS(Number(s),n); break; }
  const u=pick([['g','grams'],['m','meters'],['L','liters']]), next=s.replace('.','').replace(/^0+/,'')[n];
  const big=Number(s)>=1e4;
  const P=strictNum('Your answer',u[0],u[1],ans,Number(s),{need:'The question asks for '+plural(n,'significant figure')+'.',generic:'Not yet. Find the first nonzero digit, count '+numWord(n)+' digits from there, and round.'});
  const alt=(()=>{ const p=Number(s).toExponential(n-1).split('e'); return p[0]+'e'+Number(p[1]); })();
  const shown=alt!==ans ? P.show+', or '+N(alt).h+' '+u[0] : P.show;
  return {kind:'sigfig',type:'round',key:'round',ctx:'Section 1.3',note:SCI_NOTE,question:'Round <b>'+s+' '+u[0]+'</b> to <b>'+plural(n,'significant figure')+'</b>.',parts:[P],blanks:{},blankMsg:()=>'',
    guided:lab('Step 1')+txt('Find the first nonzero digit, and count '+numWord(n)+' digits from there.')+lab('Step 2')+txt('Look at the next digit. If it is 5 or more, round the last kept digit up. If it is 4 or less, leave it alone.')+(big?lab('Step 3')+txt('Zeros at the end of a whole number are unclear, so write this one in scientific notation.'):''),
    hints:[lab('Hint 1')+txt('Zeros in front of the first nonzero digit do not count. Start counting at '+s.replace('.','').replace(/^0+/,'')[0]+'.'),lab('Hint 2')+txt('The digit that decides the rounding is '+next+'.')],
    solution:solWrap(['<b>Count.</b> Start at the first nonzero digit and keep '+plural(n,'digit')+'.','<b>Look at the next digit.</b> It is '+next+', so '+(Number(next)>=5?'round up':'leave the last digit alone')+'.','<b>Write it.</b> '+shown+'.'], big?'Without the power of ten, the zeros at the end would make the number of significant figures unclear.':'')};
}
// Exact decimal arithmetic for sums, using whole numbers.
function sfAdd(){
  const sub=Math.random()<0.45, C=pick(sub?[['A beaker with a sample has a mass of','The empty beaker has a mass of','What is the mass of the sample?','g','grams'],['A graduated cylinder starts at','After some water is poured out, it reads','What volume was poured out?','mL','milliliters']]:[['One sample has a mass of','A second sample has a mass of','What is their total mass?','g','grams'],['One piece of wire is','A second piece is','What is their total length?','cm','centimeters']]);
  let a,b,da,db,raw,ansS,sc,R,k; for(;;){ da=rint(0,3); db=rint(0,3); if(da===db) continue; const A=sub?rint(4000,24000):rint(150,9900), B=sub?rint(300,A/100*90):rint(150,9900); a=(A/100).toFixed(da); b=(B/100).toFixed(db);
    if(da===3) a=(A/100+rint(1,9)/1000).toFixed(3); if(db===3) b=(B/100+rint(1,9)/1000).toFixed(3); if([a,b].some(s=>s.indexOf('.')<0&&/0$/.test(s))) continue; if([a,b].some(s=>/0$/.test(s)&&Math.random()<0.6)) continue;
    k=Math.min(da,db); R=Math.round(Number(a)*1000)+(sub?-1:1)*Math.round(Number(b)*1000); if(R<=0) continue; raw=R/1000; const st=Math.pow(10,3-k), rem=R%st; if(rem*2===st||rem===0) continue; ansS=((R-rem+(rem*2>st?st:0))/1000).toFixed(k); if(k===0&&/0$/.test(ansS)) continue; if(Number(ansS)<=0.5) continue; if(C[3]==='mL'&&(Number(a)>100||da>2||db>2)) continue; break; }
  const mx=Math.max(da,db), rawS=(R/1000).toFixed(mx), fewer=da<db?a:b, u=C[3];
  const sfMin=Math.min(countSF(a),countSF(b)), byMult=sigS(raw,sfMin);
  const P=strictNum('Your answer',u,C[4],ansS,raw,{need:'For adding and subtracting, count decimal places. '+fewer+' '+u+' has the fewest, '+numWord(k)+'.',generic:'Not yet. '+(sub?'Subtract':'Add')+' first, then round to the fewest decimal places.',errors:[]});
  if(Number(byMult)!==Number(ansS)) P.errors.push({value:Number(byMult),exact:true,msg:'That rounds by significant figures, which is the rule for multiplying and dividing. For '+(sub?'subtracting':'adding')+', keep the fewest <b>decimal places</b>.'});
  if(!sub) P.errors.push({value:Math.abs(Number(a)-Number(b)),msg:'It looks like you subtracted.'}); else P.errors.push({value:Number(a)+Number(b),msg:'It looks like you added.'});
  const dpt=n=>n===0?'no decimal places':plural(n,'decimal place');
  const col='<table class="sum"><caption class="sr">'+(sub?'Subtraction':'Addition')+' set up in columns</caption><tbody><tr><th scope="row">'+(sub?'Start with':'First')+'</th><td>'+pad(a,mx)+' '+u+'</td><td>'+dpt(da)+'</td></tr><tr><th scope="row">'+(sub?'Subtract':'Add')+'</th><td>'+(sub?'− ':'+ ')+pad(b,mx)+' '+u+'</td><td>'+dpt(db)+'</td></tr><tr class="tot"><th scope="row">Calculator</th><td>'+pad(rawS,mx)+' '+u+'</td><td>round to '+dpt(k)+'</td></tr></tbody></table>';
  return {kind:'sigfig',type:'add',key:'add',ctx:'Section 1.3',note:null,question:C[0]+' <b>'+a+' '+u+'</b>. '+C[1]+' <b>'+b+' '+u+'</b>. '+C[2]+' Report it with the right number of digits.',parts:[P],
    blanks:{a:{want:da},b:{want:db}},blankMsg:g=>['a','b'].some(x=>g[x]&&!g[x].empty&&!g[x].good)?'Count only the digits after the decimal point. A number with no decimal point has 0.':'',
    guided:lab('Count the decimal places')+row(q('<b>'+a+' '+u+'</b> has ')+blankIn('a','decimal places in '+a)+q('decimal places'))+row(q('<b>'+b+' '+u+'</b> has ')+blankIn('b','decimal places in '+b)+q('decimal places'))+lab((sub?'Subtract':'Add')+', then keep the fewest decimal places'),
    hints:[lab('Hint 1')+txt('This is '+(sub?'subtraction':'addition')+', so count <b>decimal places</b>, not significant figures.'),lab('Hint 2')+txt('Keep '+dpt(k)+', because '+fewer+' '+u+' has only that many.')],
    solution:solWrap(['<b>Line up the decimal points.</b>'+col,'<b>Round.</b> '+fewer+' '+u+' has the fewest decimal places, so the answer keeps '+dpt(k)+': <b>'+P.show+'</b>.'])};
}
const pad=(s,mx)=>s+'<span class="pad" aria-hidden="true">'+(decimals(s)===0&&mx>0?'.':'')+'0'.repeat(mx-decimals(s))+'</span>';
function sfMult(){
  const div=Math.random()<0.5; let a,b,na,nb,raw,n,ansS; const C=div?pick([['g','mL','g/mL','grams per milliliter','A liquid has a mass of {a} and a volume of {b}. What is its density?',12,90,8,50],['m','s','m/s','meters per second','A runner covers {a} in {b}. What is the average speed?',52,410,9,58]]):pick([['cm','cm','cm<sup>2</sup>','square centimeters','A sheet of foil measures {a} by {b}. What is its area?',2.1,29,2.1,29],['m','m','m<sup>2</sup>','square meters','A garden plot measures {a} by {b}. What is its area?',2.1,19,2.1,19]]);
  for(;;){ na=rint(2,4); nb=rint(2,4); if(na===nb&&Math.random()<0.85) continue; a=gN(C[5],C[6],na); b=gN(C[7],C[8],nb); n=Math.min(na,nb); raw=div?Number(a)/Number(b):Number(a)*Number(b); if(isTie(raw,n)) continue; ansS=sigS(raw,n); if(ansS.indexOf('e')>0) continue; if(Number(raw.toPrecision(8))===Number(ansS)) continue; break; }
  const few=na<=nb?a:b, fu=na<=nb?C[0]:C[1], calc=String(Number(raw.toPrecision(7)));
  const P=strictNum('Your answer',C[2],C[3],ansS,raw,{need:'For multiplying and dividing, count significant figures. '+few+' '+fu+' has the fewest, '+numWord(n)+'.',generic:'Not yet. '+(div?'Divide the first value by the second':'Multiply the two lengths')+', then round to the fewest significant figures.',errors:[div?{value:Number(b)/Number(a),msg:'That is upside down. The unit '+C[2]+' says to divide '+(C[0]==='g'?'grams by milliliters':'meters by seconds')+'.'}:{value:2*(Number(a)+Number(b)),msg:'That is the distance around it. Area is length times width.'}]});
  P.errors=P.errors.filter(e=>Math.abs(e.value-raw)/raw>0.05);
  const vis=div?frac(a+' '+C[0],b+' '+C[1]):q(a+' '+C[0])+XOP+q(b+' '+C[1]), words=div?'the fraction '+a+' '+uw(C[0])+' over '+b+' '+uw(C[1]):a+' '+uw(C[0])+' times '+b+' '+uw(C[1]);
  return {kind:'sigfig',type:'mult',key:'mult',ctx:'Section 1.3',note:null,question:C[4].replace('{a}','<b>'+a+' '+C[0]+'</b>').replace('{b}','<b>'+b+' '+C[1]+'</b>')+' Report it with the right number of digits.',parts:[P],
    blanks:{a:{want:na},b:{want:nb}},blankMsg:g=>['a','b'].some(x=>g[x]&&!g[x].empty&&!g[x].good)?'Count again. Zeros at the end after a decimal point count.':'',
    guided:lab('Count the significant figures')+row(q('<b>'+a+' '+C[0]+'</b> has ')+blankIn('a','significant figures in '+a)+q('significant figures'))+row(q('<b>'+b+' '+C[1]+'</b> has ')+blankIn('b','significant figures in '+b)+q('significant figures'))+lab((div?'Divide':'Multiply')+', then keep the fewest significant figures'),
    hints:[lab('Hint 1')+txt('This is '+(div?'division':'multiplication')+', so count <b>significant figures</b>, not decimal places.'),lab('Hint 2')+txt('Keep '+plural(n,'significant figure')+', because '+few+' '+fu+' has only that many.')],
    solution:solWrap(['<b>Calculate.</b>'+mrow(vis+eqs(q(calc+' '+C[2]))+q('on the calculator'),words+' equals '+calc+' '+C[3]+' on the calculator.'),'<b>Round.</b> '+a+' '+C[0]+' has '+numWord(na)+' significant figures and '+b+' '+C[1]+' has '+numWord(nb)+'. Keep the fewest, '+numWord(n)+': <b>'+P.show+'</b>.'])};
}
function sfBoth(){
  let e,f,v,dS,raw,ansS,n,df,kd; for(;;){ v=pick(['25.00','50.00','10.00']); const V=Number(v), de=pick([1,2,2,3]), dfu=pick([1,2,3]); if(de===dfu) continue; const E=20+Math.random()*90, D=0.7+Math.random()*0.9; e=E.toFixed(de); f=(E+D*V).toFixed(dfu); kd=Math.min(de,dfu); const R=Math.round(Number(f)*1000)-Math.round(Number(e)*1000), st=Math.pow(10,3-kd); dS=(R/1000).toFixed(Math.max(de,dfu)); const rnd=(Math.round(R/st)*st/1000).toFixed(kd); n=countSF(rnd); if(Number(rnd)<1||(R%st)*2===st) continue; n=Math.min(n,4); raw=R/1000/V; if(isTie(raw,n)) continue; ansS=sigS(raw,n); df=rnd; break; }
  const early=Number(df)/Number(v), earlyS=sigS(early,n), P=strictNum('Your answer','g/mL','grams per milliliter',ansS,raw,{need:'The subtraction is good to '+plural(kd,'decimal place')+', so the mass of liquid has '+plural(countSF(df),'significant figure')+'. That limits the answer to '+numWord(n)+'.',generic:'Not yet. Subtract to get the mass of the liquid, then divide by the volume.',errors:[{value:Number(f)/Number(v),msg:'It looks like the flask was not subtracted. Find the mass of the liquid alone first.'}]});
  if(earlyS!==ansS) P.errors.push({value:Number(earlyS),exact:true,msg:'Very close. It looks like you rounded after the subtraction. Keep the extra digit and round once, at the end.'});
  return {kind:'sigfig',type:'both',key:'both',ctx:'Section 1.3',note:null,question:'An empty flask has a mass of <b>'+e+' g</b>. Filled with <b>'+v+' mL</b> of a liquid, it has a mass of <b>'+f+' g</b>. What is the density of the liquid? Report it with the right number of digits.',parts:[P],
    blanks:{a:{want:Number(f)},b:{want:Number(e)},c:{want:Number(v)}},blankMsg:g=>['a','b'].some(x=>g[x]&&!g[x].empty&&!g[x].good)?'Full flask minus empty flask.':g.c&&!g.c.empty&&!g.c.good?'Divide by the volume of the liquid.':'',
    guided:lab('Step 1: subtract, and count decimal places')+row(blankIn('a','mass of the full flask',true)+q(' g − ')+blankIn('b','mass of the empty flask',true)+q(' g')+eqs(q('mass of liquid')))+lab('Step 2: divide, and count significant figures')+row(frac('mass of liquid',blankIn('c','volume in milliliters',true)+' mL')+eqs(q('? g/mL'))),
    hints:[lab('Hint 1')+txt('There are two steps, and each has its own rule. Subtracting: count decimal places. Dividing: count significant figures.'),lab('Hint 2')+txt('After subtracting, only '+plural(countSF(df),'digit')+' of the mass '+(countSF(df)===1?'is':'are')+' significant. Keep the extra digits in your calculator, but remember that number.')],
    solution:solWrap(['<b>Subtract.</b>'+mrow(q(f+' g − '+e+' g')+eqs(q(dS+' g')),f+' grams minus '+e+' grams equals '+dS+' grams.')+'The fewest decimal places is '+numWord(kd)+', so this is good only to '+df+' g: '+plural(countSF(df),'significant figure')+'. Keep the extra digit'+(decimals(dS)-kd>1?'s':'')+' for now.','<b>Divide.</b>'+mrow(frac(dS+' g',v+' mL')+eqs(q('<b>'+P.show+'</b>')),'the fraction '+dS+' grams over '+v+' milliliters equals '+ansS+' grams per milliliter.'),'<b>Round once, at the end.</b> '+cap(plural(n,'significant figure'))+(countSF(df)<4?', limited by the subtraction.':', as in both numbers.')])};
}
function sfExact(){
  const C=pick([['tablets','A bottle holds {n} tablets, and each one contains <b>{m} g</b> of aspirin. What is the total mass of aspirin?',0.081,0.5],['pennies','A roll holds {n} pennies, and each one has a mass of <b>{m} g</b>. What is the total mass?',2.41,2.59],['test tubes','A rack holds {n} test tubes, and each one has a mass of <b>{m} g</b>. What is the total mass?',7.1,14.8]]); let k,m,raw,ansS;
  for(;;){ k=pick(C[0]==='pennies'?[50]:C[0]==='tablets'?[24,36,50,100]:[6,12,24]); m=gN(C[2],C[3],3); raw=Number((k*Number(m)).toPrecision(12)); if(isTie(raw,3)) continue; ansS=sigS(raw,3); if(ansS.indexOf('e')>0) continue; break; }
  const low=Number(sigS(raw,Math.max(1,countSF(String(k).replace(/0+$/,''))))), P=strictNum('Your answer','g','grams',ansS,raw,{need:'The '+k+' was counted, so it is exact and never limits. Only '+m+' g counts, and it has three significant figures.',generic:'Not yet. Multiply the number of '+C[0]+' by the mass of each one.',errors:[]});
  return {kind:'sigfig',type:'exact',key:'exact',ctx:'Section 1.3',note:null,question:C[1].replace('{n}','<b>'+k+'</b>').replace('{m}',m)+' Report it with the right number of digits.',parts:[P],blanks:{},blankMsg:()=>'',
    guided:lab('Which number was measured?')+txt('The '+k+' '+C[0]+' were counted, so '+k+' is exact. The '+m+' g came from a balance, so it was measured. Only the measured number limits the digits.')+row(q(k+' '+C[0])+XOP+frac(m+' g','1 '+C[0].replace(/ies$/,'y').replace(/s$/,''))+eqs(q('? g'))),
    hints:[lab('Hint 1')+txt('One of these numbers was counted and one was measured. Counted numbers are exact.'),lab('Hint 2')+txt('Exact numbers never limit significant figures. Go by '+m+' g.')],
    solution:solWrap(['<b>Multiply.</b>'+mrow(q(k+' '+cx(C[0]))+XOP+frac(m+' g','1 '+cx(C[0].replace(/ies$/,'y').replace(/s$/,'')))+eqs(q('<b>'+P.show+'</b>')),k+' '+C[0]+' times the fraction '+m+' grams over 1 '+C[0].replace(/ies$/,'y').replace(/s$/,'')+' equals '+ansS+' grams.'),'<b>Round.</b> The '+k+' is exact, so the answer keeps three significant figures, from '+m+' g.'])};
}
function sfAccuracy(){
  const T=pick([10,20,25,50]), kind=pick(['both','prec','acc','neither']); let r,avg,H; const c2=x=>(x/100).toFixed(2);
  for(;;){ const off={both:rint(-1,1),prec:pick([-1,1])*rint(35,90),acc:0,neither:pick([-1,1])*rint(70,120)}[kind]; const sp=kind==='both'||kind==='prec'?[-1,0,1]:[-rint(70,110),rint(-10,10),0]; if(kind==='acc'||kind==='neither') sp[2]=-(sp[0]+sp[1])+pick([-3,0,3]); r=shuffle(sp).map(x=>T*100+off+x); H=r.reduce((a,b)=>a+b,0); if(H%3!==0) continue; avg=H/3; if(new Set(r).size<3) continue; break; }
  const spread=Math.max(...r)-Math.min(...r), miss=Math.abs(avg-T*100), LBL={both:'Accurate and precise',prec:'Precise, not accurate',acc:'Accurate, not precise',neither:'Neither'};
  const pa={type:'num',abs:0.006,label:'Average of the three readings',unit:'g',unitW:'grams',answer:avg/100,sf:null,show:c2(avg)+' g',generic:'Not yet. Add the three readings and divide by 3.',errors:[{value:H/100,msg:'That is the sum. Divide it by 3.'}]};
  const ex={both:'The average is '+c2(miss)+' g from the true value, and the readings are within '+c2(spread)+' g of one another.',prec:'The readings agree to within '+c2(spread)+' g, but the average is off by '+c2(miss)+' g. A balance like this needs to be calibrated.',acc:'The average is only '+c2(miss)+' g from the true value, but the readings are spread over '+c2(spread)+' g.',neither:'The average is off by '+c2(miss)+' g, and the readings are spread over '+c2(spread)+' g.'}[kind];
  const pb={type:'choice',label:'As a set, the readings are',answer:kind,options:['both','prec','acc','neither'].map(v=>({v,h:LBL[v]})),show:LBL[kind].toLowerCase(),errs:{both:'Check both ideas. How far is the average from '+T+'.00 g? How far apart are the readings?',prec:'Precise means the readings agree with one another. Accurate means the average is close to '+T+'.00 g.',acc:'Accurate means the average is close to '+T+'.00 g. Precise means the readings agree with one another.',neither:'Look again. Either the average is close to '+T+'.00 g, or the readings are close to one another.'}};
  return {kind:'sigfig',type:'accuracy',key:'accuracy',ctx:'Section 1.3',note:null,question:'A standard mass of exactly <b>'+T+'.00 g</b> is weighed three times. The balance reads <b>'+r.map(x=>c2(x)+' g').join('</b>, <b>')+'</b>. What do the readings say about the balance?',parts:[pa,pb],blanks:{},blankMsg:()=>'',
    guided:lab('Two separate questions')+'<ul class="plain"><li><b>Accurate?</b> Is the average close to the true value, '+T+'.00 g?</li><li><b>Precise?</b> Are the readings close to one another?</li></ul>',
    hints:[lab('Hint 1')+txt('Accuracy is how close you are to the true value. Precision is how close the readings are to one another.'),lab('Hint 2')+txt('The readings run from '+c2(Math.min(...r))+' g to '+c2(Math.max(...r))+' g.')],
    solution:solWrap(['<b>Average.</b>'+mrow(frac(r.map(x=>c2(x)+' g').join(' + '),'3')+eqs(q('<b>'+c2(avg)+' g</b>')),'the sum of the three readings divided by 3 equals '+c2(avg)+' grams.'),'<b>Judge.</b> '+ex+' The set is <b>'+LBL[kind].toLowerCase()+'</b>.'])};
}

/* ---------- 5. Unit conversions ---------- */
const X='exact';
const F1 = {ftin:p=>fac('12','in','1','ft',{p}), inft:()=>fac('1','ft','12','in'), incm:p=>fac('2.54','cm','1','in',{p}), cmin:p=>fac('1','in','2.54','cm',{p}), mikm:()=>fac('1.609','km','1','mi'), mift:()=>fac('5280','ft','1','mi'), lbg:()=>fac('453.6','g','1','lb'), galL:()=>fac('3.785','L','1','gal'), Lgal:()=>fac('1','gal','3.785','L'),
  mLcm3:()=>fac('1','mL','1','cm3'), cm3mL:()=>fac('1','cm3','1','mL'), hmin:()=>fac('1','h','60','min'), mins:()=>fac('1','min','60','s'), minh:()=>fac('60','min','1','h'), smin:()=>fac('60','s','1','min')};
const EQS = {ftin:'1 ft = 12 in',incm:'1 in = 2.54 cm (exact)',mikm:'1 mi = 1.609 km',mift:'1 mi = 5280 ft',lb:'1 lb = 453.6 g',gal:'1 gal = 3.785 L',mL:'1 mL = 1 cm<sup>3</sup>'};
const CONV = [
  ['wave',()=>{ const v=gN(2.6,12); return {question:'The surf report calls for waves of <b>'+v+' ft</b>. How tall is that in meters?',start:start(v,'ft'),factors:[F1.ftin(),F1.incm(),K1000.mFromCm()],eq:['ftin','incm'],sense:'A meter is a little more than 3 ft, so the number of meters should be a bit less than a third of the number of feet.'}; }],
  ['board',()=>{ const v=gN(8.1,12.6); return {question:'A paddleboard is <b>'+v+' ft</b> long. How long is it in centimeters?',start:start(v,'ft'),factors:[F1.ftin(),F1.incm()],eq:['ftin','incm'],sense:'A foot is about 30 cm, so the number should be about 30 times larger.'}; }],
  ['height',()=>{ const v=gN(152,198); return {question:'A student is <b>'+v+' cm</b> tall. How tall is that in feet?',start:start(v,'cm'),factors:[F1.cmin(),F1.inft()],eq:['ftin','incm'],sense:'Most adults are between 5 ft and 6.5 ft tall, so the answer is reasonable.'}; }],
  ['drive',()=>{ const v=gN(11,69); return {question:'A student drives <b>'+v+' mi</b> to campus. How far is that in kilometers?',start:start(v,'mi'),factors:[F1.mikm()],eq:['mikm'],sense:'A kilometer is shorter than a mile, so there should be more of them.'}; }],
  ['dog',()=>{ const v=gN(12,89); return {question:'A dog weighs <b>'+v+' lb</b>. What is its mass in kilograms?',start:start(v,'lb'),factors:[F1.lbg(),K1000.kgFromG()],eq:['lb'],sense:'A kilogram is a little more than 2 lb, so the number of kilograms should be a bit less than half the number of pounds.'}; }],
  ['tank',()=>{ const v=gN(5.1,54); return {question:'An aquarium holds <b>'+v+' gal</b> of water. What is that in milliliters?',start:start(v,'gal'),factors:[F1.galL(),K1000.mLfromL()],eq:['gal'],sense:'A gallon is nearly 4 L, or 4000 mL, so a large number is right.'}; }],
  ['speed',()=>{ const v=gN(35,75); return {question:'A car travels at <b>'+v+' mi/h</b>. What is its speed in meters per second?',start:start(v,'mi','1','h'),factors:[F1.mift(),F1.ftin(),F1.incm(),K1000.mFromCm(),F1.hmin(),F1.mins()],eq:['mift','ftin','incm'],sense:'The number of meters per second should be a little less than half the number of miles per hour.'}; }],
  ['sprint',()=>{ const v=gN(7.1,10.4); return {question:'A sprinter runs at <b>'+v+' m/s</b>. What is that in kilometers per hour?',start:start(v,'m','1','s'),factors:[K1000.kmFromM(),F1.smin(),F1.minh()],eq:[],sense:'A city speed limit is about 40 km/h to 50 km/h. A sprinter just below that is right.'}; }],
  ['drip',()=>{ let L,h; do{ L=pick(['1.00','0.500']); h=gN(4,12,2); }while(isTie(Number(L)*15000/Number(h)/60,2)); return {question:'A <b>'+L+' L</b> bag of saline runs in over <b>'+h+' h</b>. The tubing delivers <b>15 drops</b> for each milliliter. How many drops per minute is that?',start:start(L,'L',h,'h'),factors:[K1000.mLfromL(),fac('15','drop','1','mL'),F1.hmin()],eq:[],sf:2,sfWhy:'because '+h+' h has two',sense:'That is about one drop every '+(60/(Number(L)*15000/Number(h)/60)).toFixed(1)+' s, slow enough to count.',solNote:'This is practice with units, not clinical guidance.'}; }],
  ['wood',()=>{ const v=gN(125,985); return {question:'A block of wood has a volume of <b>'+v+' cm<sup>3</sup></b>. What is that in cubic meters?',start:start(v,'cm3'),factors:[K1000.mFromCm(3)],eq:[],sci:true,sense:'A cubic meter is as big as a washing machine. A block of wood is a tiny part of one, so a very small number is right.'}; }],
  ['fridge',()=>{ const v=gN(14.1,28.9); return {question:'A refrigerator has a volume of <b>'+v+' ft<sup>3</sup></b>. What is that in liters?',start:start(v,'ft3'),factors:[F1.ftin(3),F1.incm(3),F1.mLcm3(),K1000.LfromML()],eq:['ftin','incm','mL'],sense:'A cubic foot is about 28 L, so a few hundred liters is right.'}; }],
  ['panel',()=>{ const v=gN(1.25,2.35); return {question:'A solar panel has an area of <b>'+v+' m<sup>2</sup></b>. What is that in square centimeters?',start:start(v,'m2'),factors:[K1000.cmFromM(2)],eq:[],sci:true,sense:'One square meter is 100 cm × 100 cm = 10,000 cm<sup>2</sup>, so a five-digit number is right.'}; }],
  ['engine',()=>{ const v=gN(251,1290); return {question:'A motorcycle engine has a displacement of <b>'+v+' cm<sup>3</sup></b>. What is that in cubic inches?',start:start(v,'cm3'),factors:[F1.cmin(3)],eq:['incm'],sense:'A cubic inch is about 16 cm<sup>3</sup>, so the number should be about 16 times smaller.'}; }],
  ['dens',()=>{ const M=pick(METALS); return {question:'The density of '+M[0]+' is <b>'+M[1]+' g/cm<sup>3</sup></b>. What is that in kilograms per cubic meter?',start:start(M[1],'g','1','cm3'),factors:[K1000.kgFromG(),K1000.cmFromM(3)],eq:[],sci:true,sense:'Water is 1000 kg/m<sup>3</sup>, and '+M[0]+' is '+M[1]+' times as dense as water, so the size is right.'}; }],
  ['fuel',()=>{ const v=gN(2.1,17.9); return {question:'A motorcycle’s gas tank holds <b>'+v+' L</b> of gasoline with a density of <b>0.745 g/mL</b>. What is the mass of the gasoline in kilograms?',start:start(v,'L'),factors:[K1000.mLfromL(),dfac('0.745',true,'mL'),K1000.kgFromG()],eq:[],sfWhy:'the same as both measured values',sense:'A liter of water is 1 kg, and gasoline is less dense, so the number of kilograms should be smaller than the number of liters.'}; }],
  ['mpg',()=>{ const v=gN(18.1,58.9); return {question:'A car gets <b>'+v+' mi/gal</b>. What is that in kilometers per liter?',start:start(v,'mi','1','gal'),factors:[F1.mikm(),F1.Lgal()],eq:['mikm','gal'],sense:'The number should drop to a bit less than half, because a liter is much smaller than a gallon.'}; }],
  ['faucet',()=>{ const v=gN(1.05,2.45); return {question:'A shower uses <b>'+v+' gal/min</b> of water. What is that in milliliters per second?',start:start(v,'gal','1','min'),factors:[F1.galL(),K1000.mLfromL(),F1.mins()],eq:['gal'],sense:'That is about a small cup of water every second or two, which is right for a shower.'}; }]
];
function makeConvert(prev){
  let c; do{ c=pick(CONV); }while(prev && prev.key===c[0]);
  const o=c[1]();
  return chainProblem(Object.assign({kind:'convert',type:'convert',key:c[0],ctx:'Section 1.4',sf:3,facts:o.eq.length?'Useful equalities: '+o.eq.map(k=>EQS[k]).join('; '):null,note:o.sci?SCI_NOTE:null},o));
}

/* ---------- 6. Matter and its changes ---------- */
const BANK = {
  matter:{q:'Classify each sample of matter.',sec:'Section 1.5',opts:[['element','Element'],['compound','Compound'],['homo','Homogeneous mixture'],['hetero','Heterogeneous mixture']],
    rule:'<ul class="plain"><li><b>One substance or more than one?</b> One is a pure substance. More than one is a mixture.</li><li><b>Pure substance:</b> only one kind of atom is an element. Two or more elements combined is a compound.</li><li><b>Mixture:</b> the same throughout is homogeneous. Parts you can tell apart is heterogeneous.</li></ul>',
    hint:'Start by asking whether the sample is one substance or a mixture.',
    items:[['Copper wire (pure copper)','element','Only copper atoms.'],['Helium in a balloon','element','Only helium atoms.'],['Mercury in an old thermometer','element','Only mercury atoms.'],['A tank of pure oxygen gas','element','O<sub>2</sub> molecules contain only one element.'],['Graphite, a form of carbon','element','Only carbon atoms.'],
      ['Distilled water','compound','One substance, made of hydrogen and oxygen.'],['Table sugar (sucrose)','compound','One substance, made of carbon, hydrogen, and oxygen.'],['Dry ice (solid CO<sub>2</sub>)','compound','One substance, made of carbon and oxygen.'],['Baking soda (sodium hydrogen carbonate)','compound','One substance that contains four elements.'],['Propane, C<sub>3</sub>H<sub>8</sub>','compound','One substance, made of carbon and hydrogen.'],
      ['Sweet tea with all of its sugar dissolved','homo','More than one substance, but the same throughout.'],['Clean, dry air','homo','Nitrogen, oxygen, argon, and other gases, evenly mixed.'],['Sterling silver','homo','Silver and copper mixed evenly. A solid can be a mixture.'],['Clear vinegar','homo','Acetic acid dissolved evenly in water.'],['Brass','homo','Copper and zinc mixed evenly.'],
      ['Trail mix','hetero','You can see and pick out the different parts.'],['Oil and vinegar salad dressing','hetero','The oil and the vinegar form separate layers or drops.'],['Beach sand with bits of shell','hetero','You can see different kinds of grains.'],['Orange juice with pulp','hetero','The pulp is separate from the liquid.'],['Concrete','hetero','You can see stones and sand held in cement.']]},
  change:{q:'Is each change physical or chemical?',sec:'Section 1.6',opts:[['phys','Physical change'],['chem','Chemical change']],
    rule:'<ul class="plain"><li><b>Physical:</b> the substance is still the same afterward. Changes of state, dissolving, and cutting are physical.</li><li><b>Chemical:</b> a new substance forms.</li></ul>',hint:'Ask whether it is still the same substance afterward.',
    items:[['Ice melts in a glass','phys','It is still water.'],['Sugar dissolves in tea','phys','The sugar molecules are still sugar. Let the water evaporate and the sugar is left.'],['Rubbing alcohol evaporates from your skin','phys','The molecules spread out into a gas, but they are the same molecules.'],['Paper is cut into strips','phys','Every strip is still paper.'],['Water drops form on a cold can','phys','Water vapor from the air condensed to liquid water.'],['Dry ice turns into a gas','phys','It is carbon dioxide before and after.'],['Candle wax melts','phys','It is still wax.'],['Water boils','phys','The bubbles are water vapor, still H<sub>2</sub>O.'],
      ['An iron nail rusts','chem','Iron combines with oxygen and water to form a new substance.'],['Wood burns in a campfire','chem','Wood and oxygen turn into carbon dioxide, water, and ash.'],['Milk turns sour','chem','Bacteria turn the milk sugar into lactic acid.'],['An egg is fried','chem','Heat changes the structure of the proteins and makes new bonds. It cannot be undone by cooling.'],['Baking soda fizzes in vinegar','chem','The gas is carbon dioxide, a new substance.'],['Silver tarnishes','chem','Silver reacts with sulfur compounds in the air to form silver sulfide.'],['Natural gas burns on a stove','chem','Methane and oxygen turn into carbon dioxide and water.'],['Bleach removes a grape juice stain','chem','The colored molecules react and become different, colorless ones.']]},
  prop:{q:'Is each statement about a physical property or a chemical property?',sec:'Section 1.6',opts:[['phys','Physical property'],['chem','Chemical property']],
    rule:'<ul class="plain"><li><b>Physical property:</b> you can observe it without changing what the substance is.</li><li><b>Chemical property:</b> you can observe it only by trying to turn the substance into something else.</li></ul>',hint:'Could you observe it and still have the same substance?',
    items:[['Ethanol boils at 78 °C','phys','Boiled ethanol is still ethanol.'],['Copper conducts electricity','phys','The copper is unchanged.'],['Gold is yellow','phys','Looking at gold does not change it.'],['Lead has a density of 11.3 g/cm<sup>3</sup>','phys','Mass and volume can be measured without changing the lead.'],['Iron is attracted to a magnet','phys','It is still iron.'],['Sugar dissolves in water','phys','The sugar molecules stay the same.'],
      ['Gasoline is flammable','chem','You see this only when gasoline burns and becomes new substances.'],['Iron rusts in moist air','chem','Rust is a new substance.'],['Sodium reacts violently with water','chem','New substances form: sodium hydroxide and hydrogen gas.'],['Silver tarnishes in air','chem','The dark coating is a new substance.'],['Hydrogen peroxide breaks down into water and oxygen','chem','New substances form.'],['Gold does not react with oxygen','chem','Whether or not something reacts is a chemical property.']]},
  extint:{q:'Is each property extensive or intensive?',sec:'Section 1.6',opts:[['ext','Extensive'],['int','Intensive']],
    rule:'<ul class="plain"><li><b>Extensive:</b> depends on how much you have. Cut the sample in half and the value is cut in half.</li><li><b>Intensive:</b> does not depend on how much you have. Each half has the same value as the whole.</li></ul>',hint:'Imagine cutting the sample in half. Does the value change?',
    items:[['Mass of a gold bar','ext','Half the bar has half the mass.'],['Volume of water in a glass','ext','Half the water has half the volume.'],['Number of atoms in a copper penny','ext','Half the penny has half the atoms.'],['Energy needed to melt a block of ice','ext','Half the ice needs half the energy.'],['Length of a piece of wire','ext','It depends on how much wire you have.'],
      ['Density of aluminum','int','Every piece of aluminum has the same density.'],['Boiling point of water','int','A cup and a pot of water boil at the same temperature.'],['Temperature of a cup of coffee','int','Pour out half and the temperature is the same.'],['Color of copper(II) sulfate crystals','int','A large and a small crystal are both blue.'],['Melting point of lead','int','It is the same for any amount of lead.'],['Hardness of diamond','int','It does not depend on the size of the diamond.']]},
  method:{q:'Is each statement an observation, a hypothesis, a law, or a theory?',sec:'Section 1.1',opts:[['obs','Observation'],['hyp','Hypothesis'],['law','Law'],['thy','Theory']],
    rule:'<ul class="plain"><li><b>Observation:</b> something seen or measured.</li><li><b>Hypothesis:</b> a tentative explanation that can be tested.</li><li><b>Law:</b> a statement of a pattern that always holds. It says what happens.</li><li><b>Theory:</b> a well-tested explanation of why it happens.</li></ul>',hint:'Does the statement say what happened once, what always happens, or why it happens?',
    items:[['The solution turned from blue to colorless after 3 minutes.','obs','It reports what was seen.'],['The water in the beaker is at 24.5 °C.','obs','It is a measurement.'],['Bubbles formed when the metal was placed in the acid.','obs','It reports what was seen.'],
      ['The plants near the road may be wilting because of salt in the soil.','hyp','It is a possible explanation that can be tested.'],['Maybe the reaction is slow because the water is cold.','hyp','It is a possible explanation that can be tested.'],['The battery might last longer if it is stored in a cool place.','hyp','It is an idea that can be tested.'],
      ['The total mass does not change during a chemical reaction.','law','It states a pattern that always holds, without saying why.'],['At constant temperature, squeezing a gas to half its volume doubles its pressure.','law','It states a pattern, without saying why.'],['Opposite charges attract, and the force weakens as they move apart.','law','It states a pattern, without saying why.'],
      ['Gases exert pressure because their particles are always moving and strike the walls.','thy','It explains why, and it has been tested many times.'],['Mass is conserved because reactions only rearrange atoms, which are neither created nor destroyed.','thy','It explains why the law holds.'],['Matter behaves as it does because it is made of tiny particles called atoms.','thy','It is a broad explanation with an enormous amount of evidence.']]},
  sep:{q:'Which method would separate each mixture best?',sec:'Section 1.5',opts:[['mag','Magnet'],['filt','Filtration'],['dist','Distillation'],['chrom','Chromatography']],
    rule:'<ul class="plain"><li><b>Magnet:</b> one part is magnetic.</li><li><b>Filtration:</b> a solid that is not dissolved, in a liquid.</li><li><b>Distillation:</b> substances that boil at different temperatures.</li><li><b>Chromatography:</b> substances that cling differently to paper or another material.</li></ul>',hint:'What property is different between the parts of the mixture?',
    items:[['Iron filings mixed with sulfur powder','mag','Iron is magnetic. Sulfur is not.'],['Steel paper clips mixed with plastic beads','mag','Steel is magnetic. Plastic is not.'],['Sand in water','filt','The grains of sand are too big to pass through the paper.'],['Coffee grounds in brewed coffee','filt','The grounds stay on the filter.'],['Solid crystals that formed in a cold solution','filt','The solid stays on the paper and the liquid passes through.'],
      ['Pure water from seawater','dist','Water boils away and is condensed. The salt stays behind.'],['Most of the ethanol from a mixture of ethanol and water','dist','Ethanol boils at 78 °C and water at 100 °C.'],['The dyes in black ink','chrom','Each dye travels a different distance along the paper.'],['The colored pigments from a leaf','chrom','Each pigment clings to the paper by a different amount.'],['The food colorings in a candy coating','chrom','Each coloring travels a different distance.']]},
  state:{q:'Which state of matter does each statement describe?',sec:'Section 1.5',opts:[['s','Solid'],['l','Liquid'],['g','Gas']],
    rule:'<ul class="plain"><li><b>Solid:</b> its own shape and a fixed volume. Particles close together, in order.</li><li><b>Liquid:</b> the shape of the bottom of its container, but a fixed volume. Particles close together, not in order.</li><li><b>Gas:</b> fills its whole container. Particles far apart.</li></ul>',hint:'Check two things: does it keep its own shape, and does it keep its own volume?',
    items:[['It keeps its own shape and its own volume.','s','Both shape and volume are fixed.'],['Its particles vibrate in place, in an orderly pattern.','s','The particles do not trade places.'],['It keeps its volume but takes the shape of the bottom of its container.','l','Fixed volume, no fixed shape.'],['Its particles are close together but slide past one another.','l','Close together, but free to move around.'],['It spreads out to fill any container completely.','g','No fixed shape or volume.'],['Its particles are very far apart and move freely.','g','Mostly empty space.'],['It is easy to squeeze into a much smaller volume.','g','There is a lot of empty space between the particles.'],['Water vapor in the air is in this state.','g','Water vapor is invisible. A cloud you can see is made of liquid drops.'],['The white cloud above a boiling kettle is mostly in this state.','l','The cloud is tiny drops of liquid water that condensed in cooler air.']]},
  exact:{q:'Is each number exact or measured?',sec:'Section 1.3',opts:[['ex','Exact'],['me','Measured']],
    rule:'<ul class="plain"><li><b>Exact:</b> counted, or true by definition.</li><li><b>Measured:</b> read from an instrument, so the last digit is always a little uncertain.</li></ul>',hint:'Did the number come from counting, from a definition, or from an instrument?',
    items:[['24 students in a lab section','ex','They were counted.'],['1 in = 2.54 cm','ex','It is a definition.'],['1000 mL in 1 L','ex','It is a definition.'],['6 test tubes in a rack','ex','They were counted.'],['60 s in 1 min','ex','It is a definition.'],['A nickel has a mass of 5.0 g','me','It came from a balance.'],['The room is 22 °C','me','It came from a thermometer.'],['A beaker holds 48.5 mL of water','me','It was read from a scale.'],['A race time of 12.61 s','me','It came from a timer.'],['A table is 1.83 m long','me','It came from a tape measure.']]}
};
function makeMatter(prev){
  const k=pick(Object.keys(BANK).filter(x=>!prev||prev.key!==x)), B=BANK[k]; let L;
  for(;;){ L=shuffle(B.items).slice(0,4); if(new Set(L.map(x=>x[1])).size>=Math.min(B.opts.length,k==='matter'||k==='method'||k==='sep'||k==='state'?3:2)) break; }
  const name=v=>B.opts.find(o=>o[0]===v)[1];
  const parts=L.map(it=>({type:'choice',stack:true,label:it[0],answer:it[1],options:B.opts.map(o=>({v:o[0],h:o[1]})),show:name(it[1]).toLowerCase(),errs:null,wrong:'Not quite. '+B.hint,why:it[2]}));
  return {kind:'matter',type:k,key:k,ctx:B.sec,note:null,question:B.q,parts,blanks:{},blankMsg:()=>'',guided:lab('How to decide')+B.rule,hints:[lab('Hint 1')+txt(B.hint),lab('Hint 2')+B.rule],
    solution:solWrap(parts.map(p=>p.label.replace(/\.$/,'')+': <b>'+p.show+'</b>. '+p.why))};
}

/* ---------- 7. Mixed practice ---------- */
const MAKERS={prefix:makePrefix,temp:makeTemp,density:makeDensity,sigfig:makeSigfig,convert:makeConvert,matter:makeMatter};
function makeProblem(kind,prev){
  if(kind!=='mixed') return MAKERS[kind](prev);
  const from=prev&&prev.from, k=pick(['prefix','temp','density','density','sigfig','sigfig','convert','convert','matter'].filter(x=>x!==from));
  const P=MAKERS[k](null); P.kind='mixed'; P.from=k; return P;
}

/* ---------- The sections on the page ---------- */
const TITLE='Chapter 1 Practice Problems';
const INTRO='Practice for Chapter 1, Chemistry: The Science of Change. The numbers change every time, so do as many as you like. Nothing here is graded, and nothing you enter is saved or sent.';
const SECTIONS=[
  {id:'prefix',label:'Units and prefixes',sec:'1.2',lede:'A prefix is a power of ten with a name. To change prefixes, go through the base unit: meters, grams, liters, or seconds.'},
  {id:'temp',label:'Temperature',sec:'1.2',lede:'Celsius and kelvin have degrees of the same size but a different zero. Celsius and Fahrenheit differ in both.'},
  {id:'density',label:'Density',sec:'1.2',lede:'Density is mass divided by volume. It is also a conversion factor: it turns a volume into a mass, and a mass into a volume.'},
  {id:'sigfig',label:'Significant figures',sec:'1.3',lede:'An answer is only as good as the measurements behind it. In this section the digits count: 2.5 and 2.50 are different answers.'},
  {id:'convert',label:'Unit conversions',sec:'1.4',lede:'Write each conversion factor as a fraction, with the unit you want to lose on the opposite side so that it cancels. If the units come out right, the setup is right.'},
  {id:'matter',label:'Matter and its changes',sec:'1.1, 1.5, and 1.6',lede:'Sort, classify, and decide. These questions cover the words of the chapter: kinds of matter, physical and chemical changes, properties, and how science works.'},
  {id:'mixed',label:'Mixed practice',sec:'all sections',lede:'Problems from every section, in random order, as on an exam. Decide what kind of problem it is before you start.'}
];
const REFERENCE='<h3>Equations</h3>'+
  '<div class="refeq">'+mrow(q('K = °C + 273.15'),'kelvins equals degrees Celsius plus 273.15.')+mrow(q('°F =')+frac('9 °F','5 °C')+XOP+q('°C + 32 °F'),'degrees Fahrenheit equals the fraction 9 degrees Fahrenheit over 5 degrees Celsius, times degrees Celsius, plus 32 degrees Fahrenheit.')+mrow(q('density =')+frac('mass','volume'),'density equals the fraction mass over volume.')+'</div>'+
  '<h3>Prefixes</h3><div class="scroll" tabindex="0" role="region" aria-label="Table of prefixes"><table class="ref"><caption class="sr">SI prefixes and their powers of ten</caption><thead><tr><th scope="col">Prefix</th><th scope="col">Symbol</th><th scope="col">Multiplies by</th></tr></thead><tbody>'+
  ['T','G','M','k','d','c','m','u','n','p'].map(k=>'<tr><th scope="row">'+PNAME[k]+'</th><td>'+(k==='u'?'µ':k)+'</td><td>10<sup>'+minus(PREFIX[k])+'</sup></td></tr>').join('')+'</tbody></table></div>';

if(typeof module!=='undefined' && module.exports) module.exports={makeProblem,SECTIONS,BANK,CONV,METALS,LIQ,TFACT,countSF,sigS,isTie,N,UNITS,N};
