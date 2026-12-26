'use strict';
/* ============================================================
   Shared by every chapter: numbers, units, conversion chains, and
   the pieces a problem is built from. No page elements are used here,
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
  m3:['m<sup>3</sup>','cubic meters'], cm3:['cm<sup>3</sup>','cubic centimeters'], ft2:['ft<sup>2</sup>','square feet'], in2:['in<sup>2</sup>','square inches'], d:['days','days'], ft3:['ft<sup>3</sup>','cubic feet'], in3:['in<sup>3</sup>','cubic inches'],
  C:['°C','degrees Celsius'], F:['°F','degrees Fahrenheit'], K:['K','kelvins']
};
const uh = u => UNITS[u][0], uw = u => UNITS[u][1];
const unitH = (t,b) => uh(t)+(b ? '/'+uh(b) : '');
const unitW = (t,b) => uw(t)+(b ? ' per '+uw(b).replace(/^(cubic |square )?feet\b/,'$1foot').replace(/^inches\b/,'inch').replace(/^((?:cubic |square )?\w+?)s\b/,'$1') : '');

/* ---------- Numbers ---------- */
const minus = s => String(s).replace(/^-/,'−');
const sciH = (m,e) => minus(m)+' × 10<sup>'+minus(e)+'</sup>';
// A number written as text ('2.54' or '1e-3'), ready to show, to read aloud and to use.
function N(s){
  s=String(s);
  const p=s.split('e');
  return p.length>1 ? {v:Number(s), h:sciH(p[0],p[1]), w:p[0].replace(/^-/,'minus ')+' times 10 to the '+p[1].replace('-','minus ')}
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
const q = s => '<span class="qty'+(s.replace(/<[^>]+>/g,'').length>26 ? ' lg' : '')+'">'+s+'</span>';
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
  const live=mode==='live', full=mode==='full', kp=C.pre||'', s=C.start, gone=[];
  // Which places hold the units that survive: 's' for the starting value, or the number of a factor.
  let top=s.ut, bot=s.b?s.ub:null, kt='s', kb='s'; C.factors.forEach((f,i)=>{ const a=tok(f.ut,f.p), b=tok(f.ub,f.p); if(b===top){ top=a; kt=i; } else if(bot&&a===bot){ bot=b; kb=i; } });
  const u=(t,shown,stay)=>{ if(!full||stay) return shown; if(gone.indexOf(uw(t))<0) gone.push(uw(t)); return cx(shown); };
  const num=(o,k,label)=> o.v===1 && o.h==='1' ? '1' : live ? blankIn(k,label,o.h.indexOf('sup')>0||o.h.length>5) : mode==='ph' ? PH : o.h;
  const side=(o,un,p,k,stay)=>{ const inner=num(o,k,'number of '+uw(un)+(p>1 ? ' inside the parentheses' : ''))+' '+u(tok(un,p),one(o.h,uh(un)),stay);
    return p>1 ? '('+inner+')<sup>'+p+'</sup>' : inner; };
  let out = s.b ? frac(s.t.h+' '+u(s.ut,one(s.t.h,uh(s.ut)),kt==='s'), s.b.h+' '+u(s.ub,uh(s.ub),kb==='s')) : q((C.sd&&!full?prevH(C.sd):s.t.h)+' '+u(s.ut,one(s.t.h,uh(s.ut)),kt==='s'));
  let words = s.b ? 'the fraction '+s.t.w+' '+uw(s.ut)+' over '+s.b.w+' '+uw(s.ub) : (C.sd&&!full?prevW(C.sd):s.t.w)+' '+uw(s.ut);
  const pw = p => p===3 ? ' cubed' : p===2 ? ' squared' : '';
  C.factors.forEach((f,i)=>{
    out+=XOP+frac(side(f.t,f.ut,f.p,kp+'t'+i,kt===i), side(f.b,f.ub,f.p,kp+'b'+i,kb===i));
    const W=(o,un)=> (f.p>1 ? 'the quantity ' : '')+((mode==='ph' && o.h!=='1') ? 'blank' : o.w)+' '+uw(un)+pw(f.p);
    words+=' times the fraction '+W(f.t,f.ut)+' over '+W(f.b,f.ub);
  });
  const an = full ? sig(C.ans,C.sf) : '?', anw = full ? N(sigS(C.ans,C.sf)).w : 'what';
  out+='<span class="grp"><span class="op">=</span><span class="qty'+(full?' ans-final':'')+'">'+an+' '+unitH(C.end.t,C.end.b)+'</span></span>';
  words+=' equals '+anw+' '+unitW(C.end.t,C.end.b)+'.'+(full&&gone.length ? ' Units that cancel: '+gone.join(', ')+'.' : '');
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
  const note=o.note!==undefined ? o.note : /<sup>/.test(sig(v,C.sf)) ? SCI_NOTE : null;
  return {kind:o.kind, type:o.type||o.sub, key:o.key||o.sub, sub:o.sub||null, ctx:o.ctx||'', fig:o.fig||null, facts:o.facts||null, note, question:o.question, parts:[P], blanks, blankMsg, C,
    guided:lab('Your route')+route+lab('Fill in the blanks, then calculate. The units are already arranged so that they cancel.')+chainMath(C,'live'),
    hints:[lab('Hint 1: your route')+route+(o.hint ? txt(o.hint) : facts.length ? txt(cap(facts.join('; '))+'.') : ''), lab('Hint 2: the setup')+chainMath(C,'ph')],
    solution:solWrap(['<b>Map the route.</b>'+route+(facts.length ? txt(cap(facts.join('; '))+'.') : ''), '<b>Write one factor for each step.</b> The lines show the units that cancel.'+chainMath(C,'full'),
      '<b>Round.</b> '+(C.sf ? cap(plural(C.sf,'significant figure'))+', '+P.sfWhy+': <b>'+show+'</b>.' : '')].concat(o.sense ? ['<b>Does it make sense?</b> '+(typeof o.sense==='function' ? o.sense(v) : o.sense)] : []), o.solNote||'')};
}
const LEAD={density:'The density is ',given:'The problem says ',mm:'From the periodic table: ',av:'Avogadro’s number: ',ratio:'From the formula or the balanced equation: ',conc:'The concentration is '};
const eqText = f => (LEAD[f.kind]||'Remember: ')+(f.b.h==='1' ? f.b.h+' '+uh(f.ub)+' = '+f.t.h+' '+uh(f.ut) : f.t.h+' '+uh(f.ut)+' = '+f.b.h+' '+uh(f.ub))+'.';
const cleanErr = (e,ans) => e.filter((x,i,a)=> isFinite(x.value) && Math.abs(x.value-ans)/Math.abs(ans)>0.02 && a.findIndex(y=>Math.abs(y.value-x.value)<=0.011*Math.abs(x.value))===i);
const start = (s,ut,b,ub) => ({s:String(s), t:N(s), ut, b:b?N(b):null, ub:ub||null});


/* ---------- Elements: symbol, name, atomic mass (Burdge and Overby), period, group, kind, family ---------- */
const ELS='H Hydrogen 1.008 1 1 n -;He Helium 4.003 1 18 n noble;Li Lithium 6.941 2 1 m alkali;Be Beryllium 9.012 2 2 m earth;B Boron 10.81 2 13 d -;C Carbon 12.01 2 14 n -;N Nitrogen 14.01 2 15 n -;O Oxygen 16.00 2 16 n chalc;F Fluorine 19.00 2 17 n halo;Ne Neon 20.18 2 18 n noble;Na Sodium 22.99 3 1 m alkali;Mg Magnesium 24.31 3 2 m earth;Al Aluminum 26.98 3 13 m -;Si Silicon 28.09 3 14 d -;P Phosphorus 30.97 3 15 n -;S Sulfur 32.07 3 16 n chalc;Cl Chlorine 35.45 3 17 n halo;Ar Argon 39.95 3 18 n noble;K Potassium 39.10 4 1 m alkali;Ca Calcium 40.08 4 2 m earth;Sc Scandium 44.96 4 3 m trans;Ti Titanium 47.87 4 4 m trans;V Vanadium 50.94 4 5 m trans;Cr Chromium 52.00 4 6 m trans;Mn Manganese 54.94 4 7 m trans;Fe Iron 55.85 4 8 m trans;Co Cobalt 58.93 4 9 m trans;Ni Nickel 58.69 4 10 m trans;Cu Copper 63.55 4 11 m trans;Zn Zinc 65.41 4 12 m -;Ga Gallium 69.72 4 13 m -;Ge Germanium 72.64 4 14 d -;As Arsenic 74.92 4 15 d -;Se Selenium 78.96 4 16 n chalc;Br Bromine 79.90 4 17 n halo;Kr Krypton 83.80 4 18 n noble;Rb Rubidium 85.47 5 1 m alkali;Sr Strontium 87.62 5 2 m earth;Y Yttrium 88.91 5 3 m trans;Zr Zirconium 91.22 5 4 m trans;Nb Niobium 92.91 5 5 m trans;Mo Molybdenum 95.95 5 6 m trans;Tc Technetium 98 5 7 m trans;Ru Ruthenium 101.1 5 8 m trans;Rh Rhodium 102.9 5 9 m trans;Pd Palladium 106.4 5 10 m trans;Ag Silver 107.9 5 11 m trans;Cd Cadmium 112.4 5 12 m -;In Indium 114.8 5 13 m -;Sn Tin 118.7 5 14 m -;Sb Antimony 121.8 5 15 d -;Te Tellurium 127.6 5 16 d chalc;I Iodine 126.9 5 17 n halo;Xe Xenon 131.3 5 18 n noble;Cs Cesium 132.9 6 1 m alkali;Ba Barium 137.3 6 2 m earth;La Lanthanum 138.9 6 3 m trans;Ce Cerium 140.1 6 0 m -;Pr Praseodymium 140.9 6 0 m -;Nd Neodymium 144.2 6 0 m -;Pm Promethium 145 6 0 m -;Sm Samarium 150.4 6 0 m -;Eu Europium 152.0 6 0 m -;Gd Gadolinium 157.3 6 0 m -;Tb Terbium 158.9 6 0 m -;Dy Dysprosium 162.5 6 0 m -;Ho Holmium 164.9 6 0 m -;Er Erbium 167.3 6 0 m -;Tm Thulium 168.9 6 0 m -;Yb Ytterbium 173.0 6 0 m -;Lu Lutetium 175.0 6 0 m -;Hf Hafnium 178.5 6 4 m trans;Ta Tantalum 180.9 6 5 m trans;W Tungsten 183.8 6 6 m trans;Re Rhenium 186.2 6 7 m trans;Os Osmium 190.2 6 8 m trans;Ir Iridium 192.2 6 9 m trans;Pt Platinum 195.1 6 10 m trans;Au Gold 197.0 6 11 m trans;Hg Mercury 200.6 6 12 m -;Tl Thallium 204.4 6 13 m -;Pb Lead 207.2 6 14 m -;Bi Bismuth 209.0 6 15 m -;Po Polonium 209 6 16 d chalc;At Astatine 210 6 17 d halo;Rn Radon 222 6 18 n noble;Fr Francium 223 7 1 m alkali;Ra Radium 226 7 2 m earth;Ac Actinium 227 7 3 m trans;Th Thorium 232.0 7 0 m -;Pa Protactinium 231.0 7 0 m -;U Uranium 238.0 7 0 m -;Np Neptunium 237 7 0 m -;Pu Plutonium 239 7 0 m -;Am Americium 243 7 0 m -;Cm Curium 247 7 0 m -;Bk Berkelium 249 7 0 m -;Cf Californium 252 7 0 m -;Es Einsteinium 252 7 0 m -;Fm Fermium 257 7 0 m -;Md Mendelevium 258 7 0 m -;No Nobelium 259 7 0 m -;Lr Lawrencium 262 7 0 m -;Rf Rutherfordium 261 7 4 m trans;Db Dubnium 262 7 5 m trans;Sg Seaborgium 266 7 6 m trans;Bh Bohrium 272 7 7 m trans;Hs Hassium 277 7 8 m trans;Mt Meitnerium 276 7 9 m trans;Ds Darmstadtium 281 7 10 m trans;Rg Roentgenium 280 7 11 m trans;Cn Copernicium 285 7 12 m -;Nh Nihonium 285 7 13 u -;Fl Flerovium 287 7 14 u -;Mc Moscovium 289 7 15 u -;Lv Livermorium 291 7 16 u -;Ts Tennessine 293 7 17 u -;Og Oganesson 294 7 18 u -'.split(';').map((r,i)=>{ const a=r.split(' '); return {s:a[0],n:a[1].toLowerCase(),m:a[2],p:+a[3],g:+a[4],k:a[5],fam:a[6],z:i+1}; });
const EL=Object.fromEntries(ELS.map(e=>[e.s,e]));

/* ---------- Formulas ---------- */
// Counts the atoms in a formula, with parentheses and a dot for a hydrate: Fe2(SO4)3, CuSO4·5H2O.
function atomsOf(f){
  const out={}; const add=(o,k)=>{ for(const s in o) out[s]=(out[s]||0)+o[s]*k; };
  f.replace(/\^.*$/,'').split('·').forEach(piece=>{ const lead=piece.match(/^\d+/), k=lead?+lead[0]:1; const s=lead?piece.slice(lead[0].length):piece, st=[{}]; const re=/([A-Z][a-z]?)(\d*)|(\()|\)(\d*)/g; let m;
    while((m=re.exec(s))){ if(m[1]){ const t=st[st.length-1]; t[m[1]]=(t[m[1]]||0)+(m[2]?+m[2]:1); } else if(m[3]) st.push({}); else { const t=st.pop(), n=m[4]?+m[4]:1, u=st[st.length-1]; for(const x in t) u[x]=(u[x]||0)+t[x]*n; } }
    add(st[0],k); });
  return out;
}
// Formula as shown: subscripts, and a charge after ^ (SO4^2-).
function fh(f){ const p=f.split('^'); return p[0].replace(/([A-Za-z\)])(\d+)/g,'$1<sub>$2</sub>')+(p[1]?'<sup>'+p[1].replace('-','−')+'</sup>':''); }
const r3 = x => Math.round(x*1e6)/1e6;
const mmV = f => { const a=atomsOf(f); return r3(Object.keys(a).reduce((t,s)=>t+a[s]*Number(EL[s].m),0)); };
const mmS = f => { const v=mmV(f); return v<10 ? (Math.round(v*1000)/1000).toFixed(3) : (Math.round(r3(v*100))/100).toFixed(2); };   // molar mass, as written
const NM={};   // names of substances, for reading aloud
const nm = f => NM[f] || (EL[f] ? EL[f].n : f.replace('^',' ').replace(/-$/,' minus ion').replace(/\+$/,' plus ion'));
function unit(id,shown,words){ UNITS[id]=[shown,words]; return id; }
const gU = f => unit('g:'+f,'g '+fh(f),'grams of '+nm(f)), molU = f => unit('mol:'+f,'mol '+fh(f),'moles of '+nm(f));
const partU = (f,w) => unit(w+':'+f,w+' '+fh(f),w+' of '+nm(f));     // atoms, molecules, formula units, ions
const AV='6.022e23';
const mmTo = f => fac('1',molU(f),mmS(f),gU(f),{kind:'mm',why:'1 mol '+fh(f)+' = '+mmS(f)+' g'}), mmFrom = f => fac(mmS(f),gU(f),'1',molU(f),{kind:'mm',why:'1 mol '+fh(f)+' = '+mmS(f)+' g'});
const avTo = (f,w) => fac(AV,partU(f,w),'1',molU(f),{kind:'av',why:'1 mol = 6.022 × 10<sup>23</sup> '+w}), avFrom = (f,w) => fac('1',molU(f),AV,partU(f,w),{kind:'av',why:'1 mol = 6.022 × 10<sup>23</sup> '+w});
const ratio = (nt,ut,nb,ub,why) => fac(String(nt),ut,String(nb),ub,{kind:'ratio',why:why||''});
function mmShow(f){ const a=atomsOf(f), k=Object.keys(a); return k.map(s=>a[s]+'('+EL[s].m+')').join(' + ')+' = '+mmS(f)+' g/mol'; }

/* ---------- Math written once and shown three ways: with blanks, with question marks, and worked out ---------- */
// {v,u,k,x}: a number with a unit; k makes it a blank, x strikes the unit. {t,x}: a unit alone. {f:[top,bottom]}: a fraction.
// {p:[...],pow}: parentheses. {r}: a square root. {res,u}: the result. {h,w}: anything else, with words. A string is a sign.
unit('J','J','joules'); unit('kJ','kJ','kilojoules'); unit('Hz','s<sup>−1</sup>','per second'); unit('Js','J·s','joule seconds'); unit('ms1','m/s','meters per second'); unit('amu','amu','atomic mass units'); unit('mol','mol','moles'); unit('gmol','g/mol','grams per mole'); unit('kJmol','kJ/mol','kilojoules per mole'); unit('pct','%','percent'); unit('nm','nm','nanometers'); unit('photon','photons','photons'); unit('photon1','photon','photons');
const PI={h:'π',w:'pi',n:Math.PI};
const an = w => (/^[aeiou]/i.test(w)?'an ':'a ')+w;
const sym = (h,w) => ({h,w:w||h});
const OPW={'×':'times','+':'plus','−':'minus','=':'equals','≈':'is about','≥':'is at least','·':'','(':'the quantity',')':'','ln':''};
const val=(v,u,o)=>Object.assign({v:String(v),u:u||''},o||{});
const un=(t,x)=>({t,x});
const over=(a,b)=>({f:[[].concat(a),[].concat(b)]});
const res=(v,sf,u,o)=>Object.assign({res:v,sf,u:u||''},o||{});
// One of something: 1 electron, not 1 electrons.
const one = (v,u) => String(v).replace('-','')==='1' ? u.replace(/^(<[^>]+>)?((?:[a-z]+ )*[a-z]{3,})s\b(?! of)/,'$1$2') : u;
const uH = u => u ? (UNITS[u] ? uh(u) : u) : '', uW = u => u ? (UNITS[u] ? uw(u) : u) : '';
const resH = t => t.txt!==undefined ? t.txt : t.sf ? sig(t.res,t.sf) : minus(String(t.res)), resW = t => t.txt!==undefined ? t.txt.replace(/<[^>]+>/g,'').replace('−','minus ') : t.sf ? N(sigS(t.res,t.sf)).w : String(t.res).replace('-','minus ');
function ex(T,mode){
  let h='', w='';
  T.forEach(t=>{
    if(typeof t==='string'){ h+= t==='×' ? XOP : t==='·' ? '·' : '<span class="op">'+t+'</span>'; w+=' '+(OPW[t]!==undefined?OPW[t]:t); }
    else if(t.f){ const a=ex(t.f[0],mode), b=ex(t.f[1],mode); h+=frac(a.h,b.h); w+=' the fraction'+a.w+' over'+b.w; }
    else if(t.r){ const a=ex(t.r,mode); h+='<span class="rt"><span class="rs2">√</span><span class="rb">'+a.h+'</span></span>'; w+=' the square root of'+a.w; }
    else if(t.p){ const a=ex(t.p,mode); h+='<span class="par">(</span>'+a.h+'<span class="par">)</span>'+(t.pow?'<sup>'+t.pow+'</sup>':''); w+=' the quantity'+a.w+(t.pow===2?' squared':t.pow===3?' cubed':''); }
    else if(t.t!==undefined){ h+='<span class="uo">'+(t.x&&mode==='full'?cx(uH(t.t)):uH(t.t))+'</span>'; w+=' '+uW(t.t).replace(/^(\w+)s\b/,'$1'); }
    else if(t.res!==undefined){ h+='<span class="qty'+(t.mid?'':' ans-final')+'">'+(mode==='full'?resH(t):'?')+(t.u?(t.u==='pct'?'':' ')+(t.x&&mode==='full'?cx(one(t.txt||t.res,uH(t.u))):one(t.txt||t.res,uH(t.u))):'')+'</span>'; w+=' '+(mode==='full'?resW(t):'what')+(t.u?' '+uW(t.u):''); }
    else if(t.h!==undefined){ h+=q(t.h); w+=' '+t.w; }
    else { const n=N(t.v), U=t.u ? (t.u==='pct'?'':' ')+(t.xu&&mode==='full'?t.xu:t.x&&mode==='full'?cx(one(t.v,uH(t.u))):one(t.v,uH(t.u))) : '';
      const num=t.d&&mode!=='full' ? prevH(t.d) : t.k&&mode==='live' ? blankIn(t.k,t.l||('number'+(t.u?' of '+uW(t.u):'')),t.v.length>4) : t.k&&mode==='ph' ? PH : n.h;
      h+='<span class="qty">'+num+U+(t.pow?'<sup>'+t.pow+'</sup>':'')+'</span>'; w+=' '+(t.d&&mode!=='full'?prevW(t.d):t.k&&mode==='ph'?'blank':n.w)+(t.u?' '+uW(t.u):'')+(t.pow===2?' squared':''); }
  });
  return {h,w};
}
const exRow=(T,mode)=>{ const r=ex(T,mode); return mode==='live' ? row(r.h) : mrow(r.h,cap(r.w.trim().replace(/ +/g,' '))+'.'); };
const blanksOf=(T,out)=>{ T.forEach(t=>{ if(typeof t==='string') return; if(t.f){ blanksOf(t.f[0],out); blanksOf(t.f[1],out); } else if(t.r) blanksOf(t.r,out); else if(t.p) blanksOf(t.p,out); else if(t.k) out[t.k]={want:Number(t.v),tol:t.tol,m:t.m,u:t.u}; }); return out; };
// A number to type. errors: [[value, message], ...]
function numPart(label,u,ans,sf,o){
  o=o||{}; const U=uH(u);
  return Object.assign({type:'num',label,unit:U,unitW:uW(u)||'a number',answer:ans,sf:sf||null,sfWhy:'the same as the measured values',show:(sf?sig(ans,sf):minus(String(ans)))+(U?(u==='pct'?'':' ')+U:''),generic:''},o,
    {errors:(o.abs!==undefined ? (o.errors||[]).map(e=>({value:e[0],msg:e[1]})).filter((e,i,a)=>isFinite(e.value)&&Math.abs(e.value-ans)>2*o.abs+1e-9&&a.findIndex(y=>Math.abs(y.value-e.value)<=o.abs)===i) : cleanErr((o.errors||[]).map(e=>({value:e[0],msg:e[1]})),ans))});
}
const intPart=(label,ans,o)=>numPart(label,'',ans,null,Object.assign({abs:0.01},o||{}));
function choicePart(label,answer,opts,o){ o=o||{}; return Object.assign({type:'choice',label,answer:String(answer),options:opts.map(x=>({v:String(x[0]),h:x[1]})),show:opts.find(x=>String(x[0])===String(answer))[1]},o); }
const textPart=(label,typed,accept,o)=>Object.assign({type:'text',label,typed,accept,show:typed},o||{});
// A chain used as one step of a longer problem. pre keeps its blanks apart from those of other chains.
function mkC(start,factors,sf,pre){ const tr=track(start,factors); let v=start.t.v/(start.b?start.b.v:1); factors.forEach(f=>{ v*=Math.pow(f.t.v/f.b.v,f.p); }); return {start,factors,end:{t:tr.top,b:tr.bot},sf,ans:v,pre:pre||''}; }
const chBlanks=(C,out)=>{ C.factors.forEach((f,i)=>{ if(f.t.h!=='1') out[(C.pre||'')+'t'+i]={want:f.t.v,u:f.ut,m:'Check the number next to <b>'+uh(f.ut)+'</b>. '+eqText(f)}; if(f.b.h!=='1') out[(C.pre||'')+'b'+i]={want:f.b.v,u:f.ub,m:'Check the number next to <b>'+uh(f.ub)+'</b>. '+eqText(f)}; }); return out; };
// A value found in an earlier step. The guided setup names the step and does not give the value away.
const prevH=n=>'<span class="prev">step '+n+'</span>', prevW=n=>'your answer from step '+n;
function markPrev(o){
  const given=(o.question+' '+(o.facts||'')+' '+(o.fig||'')).replace(/ × 10<sup>(.*?)<\/sup>/g,'e$1').replace(/−/g,'-').replace(/<[^>]+>/g,' '), R=[]; let no=0;
  const has=v=>new RegExp('(^|[^\\d.])'+String(v).replace(/[.+*]/g,'\\$&')+'($|[^\\d.]|\\.(?!\\d))').test(given);
  const find=v=>{ const x=Math.abs(Number(v)); if(!x||x===1||has(v)) return 0; const r=R.find(r=>Math.abs(x-r.v)<=0.004*r.v); return r?r.n:0; };
  const walk=T=>T.forEach(t=>{ if(typeof t==='string') return; if(t.f){ walk(t.f[0]); walk(t.f[1]); } else if(t.r) walk(t.r); else if(t.p) walk(t.p); else if(t.v!==undefined&&!t.k) t.d=find(t.v); });
  o.steps.forEach(s=>{ if(!(s.e||s.c||s.g)) return; s.no=++no; if(s.e){ const at=s.e.lastIndexOf('='); walk(s.e); s.e.slice(at+1).forEach(t=>{ if(t.res!==undefined&&t.res) R.push({v:Math.abs(t.res),n:no}); }); } if(s.c){ s.c.sd=find(s.c.start.s); R.push({v:Math.abs(s.c.ans),n:no}); } });
  return no;
}
function calcProblem(o){
  o.parts.forEach(p=>{ if(p.type==='num'&&!p.generic) p.generic='Not yet. '+o.hint; }); const bl=o.steps.reduce((a,s)=>s.c?chBlanks(s.c,a):s.e?blanksOf(s.e,a):a,{}), sci=o.parts.some(p=>p.type==='num'&&/10<sup>/.test(p.show));
  const many=markPrev(o)>1, nl=s=>(s.n?lab((many&&s.no?'Step '+s.no+': ':'')+s.n):'');
  return {kind:o.kind,type:o.type||o.sub,sub:o.sub,key:o.key||o.sub,ctx:o.ctx||'',fig:o.fig||null,facts:o.facts||null,note:o.note!==undefined?o.note:sci?SCI_NOTE:null,question:o.question,parts:o.parts,blanks:bl,steps:o.steps,
    blankMsg:g=>{ for(const k in g) if(g[k]&&!g[k].empty&&!g[k].good) return bl[k].m || (Math.abs(g[k].v*bl[k].want-1)<1e-6||(g[k].v&&bl[k].want&&Math.abs(Math.log10(Math.abs(g[k].v/bl[k].want))%1)<1e-6) ? 'Check the power of ten or the decimal point in one of the blanks.' : 'Check the number'+(bl[k].u?' next to <b>'+uH(bl[k].u)+'</b>':' in the red blank')+'.'); return ''; },
    guided:(o.guide||'')+o.steps.map(s=>s.c?nl(s)+chainMath(s.c,'live'):s.e?nl(s)+exRow(s.e,'live'):s.g?nl(s)+txt(s.g):'').join(''),
    hints:[lab('Hint 1')+txt(o.hint), o.hint2 ? lab('Hint 2')+o.hint2 : lab('Hint 2: the setup')+o.steps.map(s=>s.c?(many?nl(s):'')+chainMath(s.c,'ph'):s.e?(many?nl(s):'')+exRow(s.e,'ph'):'').join('')],
    solution:solWrap(o.steps.map(s=>'<b>'+(s.n||'Work it out')+(/[?.:]$/.test(s.n||'')?'':'.')+'</b>'+(s.a?' '+s.a:'')+(s.c?chainMath(s.c,'full'):s.e?exRow(s.e,'full'):'')+(s.b||'')).concat(o.sense?['<b>Does it make sense?</b> '+o.sense]:[]),o.solNote||'')};
}

/* ---------- Banks of short items to sort ---------- */
function makeBank(kind,key,B){
  let L; const want=B.min||Math.min(B.opts.length,3), n=B.n||4;
  for(let i=0;;i++){ L=shuffle(B.items).slice(0,n); if(new Set(L.map(x=>x[1])).size>=Math.min(want,n)||i>400) break; }
  const name=v=>B.opts.find(o=>o[0]===v)[1];
  const parts=L.map(it=>({type:'choice',stack:true,label:it[0],answer:it[1],options:B.opts.map(o=>({v:o[0],h:o[1]})),show:B.keep?name(it[1]):name(it[1]).charAt(0).toLowerCase()+name(it[1]).slice(1),errs:null,wrong:'Not quite. '+B.hint,why:it[2]}));
  return {kind,type:key,sub:key,key,ctx:B.sec||'',fig:null,note:null,facts:B.facts||null,question:B.q,parts,blanks:{},blankMsg:()=>'',guided:lab('How to decide')+B.rule,hints:[lab('Hint 1')+txt(B.hint),lab('Hint 2')+B.rule],
    solution:solWrap(parts.map(p=>p.label.replace(/\.$/,'')+': <b>'+p.show+'</b>. '+p.why))};
}
const ul=L=>'<ul class="plain">'+L.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
// One question with its own choices. o: {q, opts:[[html, message if chosen]], a: index of the right one, why, hint, rule}
function mcProblem(o){
  const L=o.opts.map((x,i)=>({v:'o'+i,h:Array.isArray(x)?x[0]:x,m:Array.isArray(x)?x[1]:''})), S=o.keep?L:shuffle(L), A=L[o.a||0];
  return {kind:o.kind,type:o.sub,sub:o.sub,key:o.key||o.sub,ctx:o.ctx||'',fig:o.fig||null,facts:o.facts||null,note:null,question:o.question,blanks:{},blankMsg:()=>'',
    parts:[{type:'choice',stack:true,label:o.label||'Choose one',answer:A.v,options:S.map(x=>({v:x.v,h:x.h})),show:o.show||A.h,errs:Object.fromEntries(L.map(x=>[x.v,x.m||('Not that one. '+o.hint)])),figs:o.figs}],
    guided:lab('How to decide')+(o.rule||txt(o.hint)),hints:[lab('Hint 1')+txt(o.hint),lab('Hint 2')+(o.rule||txt(o.hint2||o.hint))],solution:solWrap(o.sol||['<b>'+(o.show?cap(o.show):A.h)+'</b>',o.why])};
}

/* ---------- Pictures ---------- */
const svg=(w,h,alt,inner,o)=>'<div class="fig"><svg viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" role="img" aria-label="'+alt.replace(/"/g,'&quot;')+'">'+inner+'</svg></div>';
const T_=(x,y,t,o)=>{ o=o||{}; return '<text x="'+x+'" y="'+y+'" font-size="'+(o.s||15)+'" text-anchor="'+(o.a||'middle')+'" fill="'+(o.c||'#14213D')+'"'+(o.b?' font-weight="700"':'')+'>'+t+'</text>'; };
const L_=(x1,y1,x2,y2,c,w,d)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||'#14213D')+'" stroke-width="'+(w||2)+'"'+(d?' stroke-dasharray="'+d+'"':'')+' stroke-linecap="round"/>';

/* ---------- Choosing problems. A chapter file supplies SECTIONS, KINDS ([id, label, maker] for each section) and MIX. ---------- */
const subOf = P => P.sub||P.type;
function makeKind(section,id,avoid){
  const K=KINDS[section].find(k=>k[0]===id);
  for(let i=0;i<5000;i++){ const P=K[2](id); if(subOf(P)===id && !(i<60 && avoid && avoid.indexOf(P.key+'|'+id)>=0 && P.key!==id && P.key!==P.type)){ P.kind=section; P.question=P.question.replace(/\b([Aa]) (<b>)?(?=(?:8\d*(?:\.\d+)?|11(?:\.\d+)?|18(?:\.\d+)?)(?![\d.]))/g,(m,a,b)=>a+'n '+(b||'')); if(!P.ctx) P.ctx=K[3]||SECTIONS.find(s=>s.id===section).label; return P; } }
  throw new Error('no problem of kind '+section+' '+id);
}
function makeProblem(kind,prev,only){
  if(kind==='mixed'){
    const from=prev&&prev.from, k=pick(MIX.filter(x=>x!==from)), P=makeKind(k,pick(KINDS[k])[0]); P.kind='mixed'; P.from=k; return P;
  }
  const last=prev ? subOf(prev) : null, id=only || pick(KINDS[kind].map(k=>k[0]).filter(x=>x!==last));
  return makeKind(kind,id,prev ? [prev.key+'|'+id] : null);
}
// Worked examples for a section: at least one of every kind.
function makeExamples(kind){
  if(kind==='mixed') return Array.from({length:8},(_,i)=>{ const k=SECTIONS[i%(SECTIONS.length-1)].id, K=pick(KINDS[k]); return {label:SECTIONS.find(s=>s.id===k).label+': '+K[1].charAt(0).toLowerCase()+K[1].slice(1), P:makeKind(k,K[0])}; });
  const n=EX_TWICE.indexOf(kind)>=0||KINDS[kind].length<4 ? 2 : 1, used=[], out=[];
  KINDS[kind].forEach(K=>{ for(let i=0;i<n;i++){ const P=makeKind(kind,K[0],used); used.push(P.key+'|'+K[0]); out.push({label:K[1],P}); } });
  return out;
}
const exCount=id=>id==='mixed'?8:KINDS[id].length*(EX_TWICE.indexOf(id)>=0||KINDS[id].length<4?2:1);
