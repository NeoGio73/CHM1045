// Checks thousands of generated problems: node practice/source/test.js [chapter] [count]
const fs=require('fs'),path=require('path'),vm=require('vm');
const ch=process.argv[2]||'1', COUNT=+(process.argv[3]||4000), rd=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const box={module:{exports:{}},console}; vm.createContext(box); vm.runInContext(rd('ch'+ch+'.js')+'\n'+rd('grade.js'),box);
const M=box.module.exports, plain=h=>h.replace(/ × 10<sup>(.*?)<\/sup>/,'e$1').replace(/−/g,'-').replace(/<[^>]+>/g,'');
let bad=0, seen={}; const out=[]; const fail=(m,P)=>{ if(bad++<15) console.log('FAIL',m,'|',P.type,plain(P.question)); };
for(const s of M.SECTIONS){ let P=null; for(let i=0;i<COUNT;i++){ P=M.makeProblem(s.id,P); seen[P.type+':'+(P.type==='convert'?P.key:'')]=(seen[P.type+':'+(P.type==='convert'?P.key:'')]||0)+1;
  const all=[P.question,P.guided,P.solution,P.facts||'',...P.hints].join(' ');
  if(/undefined|NaN|Infinity|null|\[object|\{[abmn]?\}/.test(all)) fail('bad text '+all.match(/.{30}(undefined|NaN|Infinity|null|\[object|\{[abmn]?\}).{20}/),P);
  if(P.hints.length!==2) fail('hints',P);
  P.parts.forEach(p=>{
    if(p.type==='choice'){ if(M.gradePart(p,p.answer).status!=='correct') fail('choice',P); if(!p.options.some(o=>o.v===p.answer)) fail('option missing',P); return; }
    const typed=plain(p.show).split(' ')[0], r=M.gradePart(p,typed); if(r.status!=='correct') fail('shown answer not accepted: '+typed+' -> '+JSON.stringify(r)+' ans '+p.answer,P);
    p.errors.forEach(e=>{ const g=M.gradePart(p,String(e.value)); if(g.status==='correct'||g.status==='sig') fail('slip accepted '+e.value+' vs '+p.answer+' '+e.msg.slice(0,50),P); });
    if(p.strict){ const long=Number(p.raw).toPrecision(9); if(M.gradePart(p,long).status==='correct') fail('unrounded accepted '+long+' '+p.ansS,P);
      if(p.sf>1){ const few=Number(p.raw).toPrecision(p.sf-1); if(Number(few)!==p.answer && M.gradePart(p,few).status==='correct') fail('too few accepted '+few,P); } }
  });
  // every blank has a home and is graded
  Object.keys(P.blanks).forEach(k=>{ if(P.guided.indexOf('data-k="'+k+'"')<0) fail('blank '+k+' not shown',P); });
  if((P.guided.match(/data-k="/g)||[]).length!==Object.keys(P.blanks).length) fail('blank count',P);
  if(i<2500) out.push({s:s.id,type:P.type,key:P.key,q:plain(P.question),facts:P.facts?plain(P.facts):null,nums:P.parts.map(p=>p.num||null),ans:P.parts.map(p=>p.type==='choice'?p.answer:plain(p.show)),C:P.C?{start:[P.C.start.s,P.C.start.ut,P.C.start.b?String(P.C.start.b.v):null,P.C.start.ub],f:P.C.factors.map(f=>[f.t.v,f.ut,f.b.v,f.ub,f.p,f.kind]),end:P.C.end,ans:P.C.ans}:null});
} }
console.log(Object.keys(seen).length+' problem types, '+COUNT*M.SECTIONS.length+' problems, '+bad+' failures'); if(process.env.OUT) fs.writeFileSync(process.env.OUT,JSON.stringify(out)); process.exitCode=bad?1:0;
