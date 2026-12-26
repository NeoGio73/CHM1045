// Checks thousands of generated problems: node practice/source/test.js [chapter] [count]
const fs=require('fs'),path=require('path'),vm=require('vm');
const ch=process.argv[2]||'1', COUNT=+(process.argv[3]||1500), rd=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const src=rd('ch'+ch+'.js'), uses=(src.match(/^\/\/ uses: (.*)$/m)||['',''])[1].split(' ').filter(Boolean);
const box={console}; vm.createContext(box);
vm.runInContext(rd('core.js')+'\n'+uses.map(rd).join('\n')+'\n'+src.replace(/^'use strict';/,'')+'\n'+rd('grade.js')+'\nthis.M={makeProblem,makeExamples,SECTIONS,KINDS,subOf,gradePart,sigS,exCount,REFERENCE,ex};',box);
const M=box.M, plain=h=>String(h).replace(/<span class="sr">.*?<\/span>/g,'').replace(/ × 10<sup>(.*?)<\/sup>/g,'e$1').replace(/−/g,'-').replace(/<[^>]+>/g,'').replace(/(\d),(?=\d{3})/g,'$1');
let bad=0, seen={}, total=0; const out=[]; const fail=(m,P)=>{ if(bad++<15) console.log('FAIL',m,'|',P.sub||P.type,plain(P.question).slice(0,160)); };
// Works out the part of a line of math between its last two equal signs, from the numbers that are shown.
const W=T=>{ let sum=0, prod=null, sign=1, op='×'; const put=v=>{ prod=prod===null?v:op==='×'?prod*v:prod/v; };
  for(const t of T){ if(typeof t==='string'){ if(t==='×'||t==='·'){ op='×'; continue; } if(t==='+'||t==='−'){ if(prod!==null) sum+=sign*prod; else if(t==='−'&&prod===null){ sign=-sign; continue; } prod=null; sign=t==='−'?-1:1; op='×'; continue; } return null; }
    let v; if(t.f){ const a=W(t.f[0]), b=W(t.f[1]); if(a===null||b===null) return null; v=a/b; } else if(t.r){ v=W(t.r); if(v===null) return null; v=Math.sqrt(v); } else if(t.p){ v=W(t.p); if(v===null) return null; if(t.pow) v=Math.pow(v,t.pow); } else if(t.t!==undefined) v=1; else if(t.res!==undefined) v=t.res; else if(t.v!==undefined){ v=Number(t.v); if(t.pow) v=Math.pow(v,t.pow); } else if(t.n!==undefined) v=t.n; else return null; put(v); }
  return sum+(prod===null?0:sign*prod); };
let lines=0;
const checkMath=(e,P)=>{ const at=[]; e.forEach((t,i)=>{ if(t==='='||t==='≈') at.push(i); }); if(!at.length) return; const last=at[at.length-1], prev=at.length>1?at[at.length-2]:-1; const l=W(e.slice(prev+1,last)), r=W(e.slice(last+1)); if(l===null||r===null||isNaN(l)||isNaN(r)) return; lines++; const big=Math.max(0,...e.map(t=>t.v!==undefined?Math.abs(Number(t.v)):0)); if(Math.abs(l-r)>Math.max(0.012*Math.abs(r),2.5e-4*big*(e.some(t=>t==='−')?1:0))&&Math.abs(l-r)>1e-9) fail('shown math gives '+l+' not '+r,P); };
for(const s of M.SECTIONS) for(const only of (M.KINDS[s.id]||[]).map(k=>k[0]).concat([''])){ let P=null; for(let i=0;i<COUNT;i++){ total++; try{ P=M.makeProblem(s.id,P,only); }catch(e){ console.log('ERROR',s.id,only,e.stack.split('\n').slice(0,4).join(' | ')); bad++; break; } if(only&&M.subOf(P)!==only) fail('wrong kind '+only,P); seen[s.id+':'+only]=1;
  const all=[P.question,P.guided,P.solution,P.facts,P.fig,...P.hints].concat(...P.parts.map(p=>[p.label,p.show,p.why,p.generic,...(p.errors||[]).map(e=>e.msg),...(p.options||[]).map(o=>o.h),...Object.values(p.errs||{})])).filter(x=>x!==null&&x!=='').join(' | ').replace(/\| undefined \|/g,'|').replace(/\| undefined \|/g,'|').replace(/\| undefined$/,'');
  const junk=all.match(/.{0,30}(undefined|\bNaN\b(?![A-Z]|<sub>3)|Infinity|\bnull\b|\[object|\{[abmn]?\}|function *\(|=>).{0,20}/); if(junk) fail('bad text '+junk[0],P);
  if(P.hints.length!==2) fail('hints',P);
  if(!P.question||!P.guided) fail('empty',P);
  (P.steps||[]).forEach(x=>{ if(x.e){ checkMath(x.e,P); const w=M.ex(x.e,'full').w; if(/[<>]/.test(w)) fail('tags in the words read aloud: '+w,P); } if(x.c){ let v=x.c.start.t.v/(x.c.start.b?x.c.start.b.v:1); x.c.factors.forEach(f=>{ v*=Math.pow(f.t.v/f.b.v,f.p); }); lines++; if(Math.abs(v-x.c.ans)>1e-6*Math.abs(v)) fail("chain",P); } });
  P.parts.forEach(p=>{
    if(p.type==='choice'){ if(M.gradePart(p,p.answer).status!=='correct') fail('choice',P); if(!p.options.some(o=>o.v===p.answer)) fail('option missing '+p.answer,P); if(new Set(p.options.map(o=>o.h)).size!==p.options.length) fail('two options read the same',P); if(p.options.length<2) fail('one option',P); return; }
    if(p.type==='text'){ if(M.gradePart(p,p.typed).status!=='correct') fail('text answer refused: '+p.typed+' '+JSON.stringify(M.gradePart(p,p.typed)),P); (p.slips||[]).forEach(x=>{ if(M.gradePart(p,x).status==='correct') fail('text slip accepted '+x,P); }); return; }
    if(p.type==='eq'){ if(M.gradePart(p,p.answer.join(',')).status!=='correct') fail('equation refused '+p.answer+JSON.stringify(M.gradePart(p,p.answer.join(','))),P); if(M.gradePart(p,p.answer.map(x=>2*x).join(',')).status==='correct') fail('doubled equation accepted',P); return; }
    if(!isFinite(p.answer)) fail('no answer',P);
    const typed=plain(p.show).split(' ')[0].replace(/%$/,''), r=M.gradePart(p,typed); if(r.status!=='correct') fail('shown answer not accepted: '+typed+' -> '+JSON.stringify(r)+' ans '+p.answer,P);
    p.errors.forEach(e=>{ const g=M.gradePart(p,String(e.value)); if(g.status==='correct'||g.status==='sig') fail('slip accepted '+e.value+' vs '+p.answer+' '+e.msg.slice(0,50),P); });
    if(p.strict){ const long=Number(p.raw).toPrecision(9); if(M.gradePart(p,long).status==='correct') fail('unrounded accepted '+long+' '+p.ansS,P);
      if(p.sf>1){ const few=Number(p.raw).toPrecision(p.sf-1); if(Number(few)!==p.answer && M.gradePart(p,few).status==='correct') fail('too few accepted '+few,P); } }
  });
  Object.keys(P.blanks).forEach(k=>{ if(P.guided.indexOf('data-k="'+k+'"')<0) fail('blank '+k+' not shown',P); });
  if((P.guided.match(/data-k="/g)||[]).length!==Object.keys(P.blanks).length) fail('blank count',P);
  if(only&&i<60) out.push({s:s.id,sub:only,key:P.key,q:plain(P.question),facts:P.facts?plain(P.facts):null,ans:P.parts.map(p=>p.type==='choice'?plain(p.options.find(o=>o.v===p.answer).h):p.type==='text'?p.typed:p.type==='eq'?p.answer.join(','):plain(p.show)),labels:P.parts.map(p=>plain(p.label)),C:P.C?{start:[P.C.start.s,P.C.start.ut,P.C.start.b?String(P.C.start.b.v):null,P.C.start.ub],f:P.C.factors.map(f=>[f.t.v,f.ut,f.b.v,f.ub,f.p,f.kind]),end:P.C.end,ans:P.C.ans}:null});
} }
for(const s of M.SECTIONS){ const n=M.makeExamples(s.id).length; if(n!==M.exCount(s.id)){ console.log('example count',s.id,n,M.exCount(s.id)); bad++; } }
console.log('Chapter '+ch+': '+(Object.keys(seen).length-M.SECTIONS.length)+' kinds, '+total+' problems, '+lines+' lines of math checked, '+bad+' failures'); if(process.env.OUT) fs.writeFileSync(process.env.OUT,JSON.stringify(out)); process.exitCode=bad?1:0;
