/* ============================================================
   Reading and grading answers
   ============================================================ */
// Reads what a student typed: 2.50, .25, 1.2e23, 1.2 x 10^23, with or without units after it.
function parseInput(raw){
  const s=String(raw).trim().replace(/,/g,'').replace(/[−–]/g,'-').replace(/^(\d+)\s*([+-])$/,'$2$1');   // a charge may be typed 2+ or 2-
  const m=s.match(/^([+-]?\s*(?:\d+\.?\d*|\.\d+))(?:\s*(?:[eE]|[xX×*·]\s*10\s*(?:\^|\*\*)?\s*)([+-]?\d+))?/);
  if(!m) return null;
  const mant=m[1].replace(/\s+/g,'');
  const value=Number(mant)*Math.pow(10, m[2] ? Number(m[2]) : 0);
  if(!isFinite(value)) return null;
  let d=mant.replace(/^[+-]/,''), sfMin, sfMax;
  if(d.indexOf('.')>=0){
    d=d.replace('.','').replace(/^0+/,'');
    sfMin=sfMax=Math.max(d.length,1);
  } else {
    d=d.replace(/^0+/,'');
    sfMax=Math.max(d.length,1);
    sfMin=Math.max(d.replace(/0+$/,'').length,1);   // trailing zeros without a decimal point are ambiguous
  }
  return {value, sfMin, sfMax};
}


// status: 'empty', 'invalid', 'correct', 'sig' (right value, digits to fix), 'close' or 'wrong'.
function gradePart(part, raw){
  if(String(raw).trim()==='') return {status:'empty'};
  if(part.type==='choice'){
    if(raw===part.answer) return {status:'correct'};
    return {status:'wrong', msg:(part.errs && part.errs[raw]) || part.wrong || 'Not quite.'};
  }
  if(part.type==='text'){ const r=part.accept(String(raw).trim()); return r.ok ? {status:'correct'} : {status:r.inv?'invalid':'wrong', msg:r.msg||part.wrong||'Not quite.'}; }
  if(part.type==='eq') return gradeEq(part, raw);
  const inp=parseInput(raw);
  if(!inp) return {status:'invalid', msg:'Enter your answer as a number, such as 2.50 or 1.51e-3.'};
  const v=inp.value, ans=part.answer, diff=Math.abs(v-ans);
  if(part.strict) return gradeStrict(part, inp);
  if(part.abs!==undefined){
    if(diff<=part.abs) return {status:'correct'};
    for(const e of part.errors) if(Math.abs(v-e.value)<=part.abs) return {status:'wrong', msg:e.msg};
    if(ans!==0 && Math.abs(v+ans)<=part.abs && Math.abs(ans)>part.abs) return {status:'wrong', msg:'The number is right but the sign is not. Check it.'};
    if(diff<=3*part.abs && !part.why) return {status:'close', msg:'Close. Keep extra digits through the middle steps and round only at the end.'};
    return {status:'wrong', msg:part.generic};
  }
  let tol=0.01*Math.abs(ans);
  // An answer correctly rounded to the required significant figures always counts.
  if(part.sf) tol=Math.max(tol, 0.5001*Math.pow(10, Math.floor(Math.log10(Math.abs(ans)))-part.sf+1));
  if(part.dec) tol=0.001;
  if(diff<=tol) return {status: (!part.sf || (inp.sfMin<=part.sf && part.sf<=inp.sfMax)) ? 'correct' : 'sig'};
  for(const e of part.errors) if(Math.abs(v-e.value)<=0.01*Math.abs(e.value)) return {status:'wrong', msg:e.msg};
  if(diff<=3*tol) return {status:'close', msg:'Close. This is usually a rounding issue: keep extra digits through the middle steps and round only at the end.'};
  if(v>0 && ans>0){
    const lg=Math.log10(v/ans);
    if(Math.round(lg)!==0 && Math.abs(lg-Math.round(lg))<0.005) return {status:'wrong', msg:'The digits are right but the power of ten is off. Check the exponents, and check how you typed the answer.'};
  }
  return {status:'wrong', msg:part.generic};
}
// A balanced equation: whole numbers, every element (and the charge) equal on both sides, lowest terms. An empty box counts as 1.
function gradeEq(part, raw){
  const c=String(raw).split(',').map(x=>x.trim()===''?1:Number(x)), n=part.left.length;
  if(c.some(x=>!(x>0)||Math.round(x)!==x)) return {status:'invalid', msg:'Use whole numbers, 1 or larger.'};
  const T=part.left.concat(part.right), els=[]; T.forEach(t=>{ for(const e in t.a) if(els.indexOf(e)<0) els.push(e); });
  for(const e of els){ let L=0,R=0; T.forEach((t,j)=>{ const k=(t.a[e]||0)*c[j]; if(j<n) L+=k; else R+=k; });
    if(L!==R) return {status:'wrong', msg: e==='charge' ? 'The atoms balance, but the charge does not: '+(L>0?'+':'')+L+' on the left and '+(R>0?'+':'')+R+' on the right.' : 'Not balanced yet. Count <b>'+e+'</b>: '+L+' on the left and '+R+' on the right.'}; }
  const g=c.reduce((a,b)=>{ while(b){ [a,b]=[b,a%b]; } return a; });
  if(g>1) return {status:'wrong', msg:'It is balanced. Now divide every number by '+g+' to get the smallest whole numbers.'};
  return {status:'correct'};
}
// Significant figure problems: the value and the number of digits both have to be right.
function gradeStrict(part, inp){
  const same=(x,y)=>Math.abs(x-y)<=1e-9*Math.max(Math.abs(x),Math.abs(y)), v=inp.value;
  if(same(v,part.answer)){
    if(inp.sfMin<=part.sf && part.sf<=inp.sfMax){
      return inp.sfMin===inp.sfMax || part.ansS.indexOf('e')<0 ? {status:'correct'} : {status:'wrong', msg:'The value is right, but the zeros at the end leave the number of significant figures unclear. Write it in scientific notation.'};
    }
    return {status:'wrong', msg:'The value is right, but it has '+(inp.sfMax<part.sf?'too few':'too many')+' digits. '+part.need};
  }
  for(const e of part.errors) if(e.exact ? same(v,e.value) : Math.abs(v-e.value)<=0.02*Math.abs(e.value)) return {status:'wrong', msg:e.msg};
  // The arithmetic is right if the answer is the raw result rounded to however many digits were typed.
  for(let n=inp.sfMin;n<=Math.max(inp.sfMax,inp.sfMin);n++){
    const unit=Math.pow(10, Math.floor(Math.log10(Math.abs(part.raw)))-n+1);
    if(Math.abs(v-part.raw)<=0.5001*unit) return {status:'wrong', msg:'The arithmetic is right, but the answer has '+(n>part.sf?'too many':'too few')+' digits. '+part.need};
  }
  if(Math.abs(v-part.raw)/Math.abs(part.raw)<0.02) return {status:'wrong', msg:'Very close. Check the last digit: if the next digit is 5 or more, round up. If it is 4 or less, leave it alone.'};
  return {status:'wrong', msg:part.generic};
}

if(typeof module!=='undefined' && module.exports) Object.assign(module.exports,{parseInput,gradePart});
