/* ============================================================
   Balanced equations, used by several chapters
   ============================================================ */
function parseRx(t){
  const side=x=>x.split(' + ').map(s=>{ const m=s.trim().match(/^(\d*)\s*(.+?)(?:\((s|l|g|aq)\))?$/); return {n:+(m[1]||1),f:m[2],st:m[3]||''}; });
  const [a,b]=t.split(' -> ').map(side); return {L:a,R:b,all:a.concat(b)};
}
const rxOK=r=>{ const c={}; const add=(x,k)=>{ const a=atomsOf(x.f); for(const s in a) c[s]=(c[s]||0)+k*a[s]*x.n; const q=x.f.split('^')[1]; if(q){ const m=q.match(/^(\d*)([+-])$/); c.charge=(c.charge||0)+k*x.n*(m[1]?+m[1]:1)*(m[2]==='+'?1:-1); } }; r.L.forEach(x=>add(x,1)); r.R.forEach(x=>add(x,-1)); return Object.values(c).every(v=>v===0); };
const stH=s=>s?'(<i>'+s+'</i>)':'';
const spH=(x,co)=>(co!==false&&x.n>1?x.n+' ':'')+fh(x.f)+stH(x.st);
const rxH=(r,co)=>'<span class="rxn"><span class="sr">'+[r.L,r.R].map(S=>S.map(x=>(co!==false&&x.n>1?x.n+' ':'')+nm(x.f)).join(' and ')).join(' yields ')+'. </span><span aria-hidden="true">'+r.L.map(x=>spH(x,co)).join(' + ')+' → '+r.R.map(x=>spH(x,co)).join(' + ')+'</span></span>';
const rxFig=r=>'<span class="eqline">'+rxH(r)+'</span>';
const chargeOf=f=>{ const q=f.split('^')[1]; if(!q) return 0; const m=q.match(/^(\d*)([+-])$/); return (m[1]?+m[1]:1)*(m[2]==='+'?1:-1); };
const eqPart=(r,label)=>{ const T=x=>{ const a=Object.assign({},atomsOf(x.f)), q=chargeOf(x.f); if(r.all.some(y=>chargeOf(y.f))) a.charge=q; return {h:fh(x.f)+stH(x.st),w:nm(x.f),a}; }; return {type:'eq',label:label||'Fill in every coefficient. A box left empty counts as 1.',left:r.L.map(T),right:r.R.map(T),answer:r.all.map(x=>x.n),show:rxH(r)}; };
const co=(r,f)=>r.all.find(x=>x.f===f).n;
// Mole ratio between two substances in a balanced equation, as a conversion factor with a on top.
const rat=(r,a,b)=>ratio(co(r,a),molU(a),co(r,b),molU(b),'the equation relates '+co(r,a)+' mol '+fh(a)+' and '+co(r,b)+' mol '+fh(b));
