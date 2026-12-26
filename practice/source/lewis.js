/* ============================================================
   Lewis structures: a list of molecules and a way to draw them
   ============================================================ */
const VE=s=>{ const e=EL[s]; return e.s==='He'?2:e.g>2?e.g-10:e.g; };
const ANG={1:[0],2:[180,0],3:[210,330,90],4:[180,0,90,270],5:[90,18,-54,-126,162],6:[90,30,-30,-90,-150,150]};
// Around one central atom. L: atoms bonded to it, b: bond orders, lp: lone pairs on the center.
function ctr(k,name,c,L,b,lp,q,o){
  o=o||{}; const n=L.length, dom=n+lp; let A=ANG[n];
  if(n===2&&lp>0&&dom<5) A=[205,335]; if(n===3&&lp>0&&dom===4) A=[180,0,270]; if(n===3&&dom===5) A=[180,0,270]; if(n===4&&dom===5) A=[145,35,215,325]; if(n===4&&dom===6) A=[180,0,90,270]; if(n===5&&dom===6) A=[90,180,0,235,305];
  const atoms=[[c,0,0]].concat(L.map((s,i)=>[s,Math.cos(A[i]*Math.PI/180),-Math.sin(A[i]*Math.PI/180)]));
  const lps=[lp].concat(L.map((s,i)=>s==='H'?0:o.ll?o.ll[i]:4-b[i]));
  return Object.assign({k,name,atoms,bonds:L.map((s,i)=>[0,i+1,b[i]]),lp:lps,q:q||0,dom,n,cen:true},o);
}
const mol=(k,name,atoms,bonds,lp,q,o)=>Object.assign({k,name,atoms,bonds,lp,q:q||0},o||{});
const fcOf=(m,i)=>VE(m.atoms[i][0])-2*m.lp[i]-(m.rad===i?1:0)-m.bonds.reduce((t,b)=>t+(b[0]===i||b[1]===i?b[2]:0),0);
const veTot=m=>m.atoms.reduce((t,a)=>t+VE(a[0]),0)-m.q;
const eDrawn=m=>2*m.lp.reduce((a,b)=>a+b,0)+(m.rad!==undefined?1:0)+2*m.bonds.reduce((t,b)=>t+b[2],0);
const around=(m,i)=>2*m.lp[i]+(m.rad===i?1:0)+2*m.bonds.reduce((t,b)=>t+(b[0]===i||b[1]===i?b[2]:0),0);
const mh=m=>m.q?ionH(m.k,m.q):fh(m.k);
const LPA={'2,3':[90,232,308],'3,2':[52,128],'4,2':[45,225],'5,1':[270]};   // room for lone pairs on a crowded center
// Draws a structure. o: fc (show formal charges, circled), mark (box around atom i), noLp, alt
function lewisSVG(m,o){
  o=Object.assign({fc:true},o||{}); const S=o.s||50, P=32; const xs=m.atoms.map(a=>a[1]*S), ys=m.atoms.map(a=>a[2]*S), x0=Math.min(...xs)-P-4, y0=Math.min(...ys)-P, W=Math.max(...xs)-x0+P+4, Hh=Math.max(...ys)-y0+P, ion=m.q&&!o.nobr, pad=ion?14:0;
  const X=i=>xs[i]-x0+pad, Y=i=>ys[i]-y0; let s='', words=[];
  m.bonds.forEach(([a,b,n])=>{ const dx=X(b)-X(a), dy=Y(b)-Y(a), d=Math.hypot(dx,dy), ux=dx/d, uy=dy/d, g=12; for(let j=0;j<n;j++){ const k=(j-(n-1)/2)*5.5, ox=-uy*k, oy=ux*k; s+=L_((X(a)+ux*g+ox).toFixed(1),(Y(a)+uy*g+oy).toFixed(1),(X(b)-ux*g+ox).toFixed(1),(Y(b)-uy*g+oy).toFixed(1),'#14213D',2); } words.push(m.atoms[a][0]+' '+['','single','double','triple'][n]+' bond to '+m.atoms[b][0]); });
  m.atoms.forEach((a,i)=>{
    const used=m.bonds.filter(b=>b[0]===i||b[1]===i).map(b=>{ const j=b[0]===i?b[1]:b[0]; return Math.atan2(-(Y(j)-Y(i)),X(j)-X(i))*180/Math.PI; });
    const gap=(t)=>used.length?Math.min(...used.map(u=>{ const d=Math.abs(((t-u)%360+540)%360-180); return d; })):180;
    const take=()=>{ let best=0,bs=-1; for(let t=0;t<360;t+=15){ const sc=gap(t)+(t%90===0?9:t%45===0?3:0); if(sc>bs+1e-9){ bs=sc; best=t; } } used.push(best); return best; };
    const LA=i===0&&m.cen&&LPA[m.n+','+m.lp[0]]; for(let j=0;j<m.lp[i];j++){ const t=(LA?(used.push(LA[j]),LA[j]):take())*Math.PI/180, R=LA?16:14, cx0=X(i)+Math.cos(t)*R, cy0=Y(i)-Math.sin(t)*R, px=Math.sin(t)*3.6, py=Math.cos(t)*3.6; s+='<circle cx="'+(cx0+px).toFixed(1)+'" cy="'+(cy0+py).toFixed(1)+'" r="2.1" fill="#003087"/><circle cx="'+(cx0-px).toFixed(1)+'" cy="'+(cy0-py).toFixed(1)+'" r="2.1" fill="#003087"/>'; }
    if(m.rad===i){ const t=take()*Math.PI/180; s+='<circle cx="'+(X(i)+Math.cos(t)*14).toFixed(1)+'" cy="'+(Y(i)-Math.sin(t)*14).toFixed(1)+'" r="2.1" fill="#003087"/>'; }
    if(o.mark===i) s+='<rect x="'+(X(i)-10.5)+'" y="'+(Y(i)-10.5)+'" width="21" height="21" rx="4" fill="#FFF4CC" stroke="#8A5A00" stroke-width="1.6"/>';
    s+=T_(X(i).toFixed(1),(Y(i)+6).toFixed(1),a[0],{s:17,b:1});
    const f=fcOf(m,i); if(o.fc&&f!==0){ let t=45,bs=-1; [45,135,-45,-135,60,120,30,150,-30,-60,-120,-150].forEach(k=>{ const sc=gap(k); if(sc>bs+6){ bs=sc; t=k; } }); const r=t*Math.PI/180, fr=bs<46&&(m.lp[i]>1||m.lp[i]&&used.length>2)?23.5:20, fx=X(i)+Math.cos(r)*fr, fy=Y(i)-Math.sin(r)*fr; s+='<circle cx="'+fx.toFixed(1)+'" cy="'+fy.toFixed(1)+'" r="7.4" fill="#fff" stroke="#B3261E" stroke-width="1.5"/>'+T_(fx.toFixed(1),(fy+3.9).toFixed(1),(Math.abs(f)>1?Math.abs(f):'')+(f>0?'+':'−'),{s:Math.abs(f)>1?9.5:12,b:1,c:'#B3261E'}); }
    const l=m.lp[i]; words.push(a[0]+(m.atoms.length>2?' (atom '+(i+1)+')':'')+' has '+(l?l+' lone pair'+(l>1?'s':''):'no lone pairs')+(m.rad===i?' and one single electron':'')+(o.fc&&f?', formal charge '+f:'')); });
  const Wt=W+pad*2+(ion?22:0);
  if(ion) s+='<path d="M10 4H4V'+(Hh-4)+'H10M'+(W+pad*2-10)+' 4H'+(W+pad*2-4)+'V'+(Hh-4)+'H'+(W+pad*2-10)+'" fill="none" stroke="#14213D" stroke-width="1.7"/>'+T_(W+pad*2,15,(Math.abs(m.q)>1?Math.abs(m.q):'')+(m.q>0?'+':'−'),{a:'start',s:15,b:1});
  return '<svg viewBox="0 0 '+Wt.toFixed(0)+' '+Hh.toFixed(0)+'" width="'+Wt.toFixed(0)+'" height="'+Hh.toFixed(0)+'" role="img" aria-label="'+(o.alt||'Lewis structure of '+m.name)+': '+words.join('; ')+(ion?'; overall charge '+m.q:'')+'">'+s+'</svg>';
}
const lewFig=(m,o)=>'<div class="fig">'+lewisSVG(m,o)+'</div>';
const h2='H';
const MOLS=[
  ctr('H2O','water','O',['H','H'],[1,1],2,0,{pol:1}), ctr('NH3','ammonia','N',['H','H','H'],[1,1,1],1,0,{pol:1}), ctr('CH4','methane','C',['H','H','H','H'],[1,1,1,1],0,0,{pol:0}), ctr('CO2','carbon dioxide','C',['O','O'],[2,2],0,0,{pol:0}),
  ctr('CS2','carbon disulfide','C',['S','S'],[2,2],0,0,{pol:0}), ctr('HCN','hydrogen cyanide','C',['H','N'],[1,3],0,0,{pol:1}), ctr('CCl4','carbon tetrachloride','C',['Cl','Cl','Cl','Cl'],[1,1,1,1],0,0,{pol:0}), ctr('CHCl3','chloroform','C',['Cl','Cl','H','Cl'],[1,1,1,1],0,0,{pol:1}), ctr('CH2Cl2','dichloromethane','C',['H','Cl','H','Cl'],[1,1,1,1],0,0,{pol:1}),
  ctr('SiF4','silicon tetrafluoride','Si',['F','F','F','F'],[1,1,1,1],0,0,{pol:0}), ctr('PCl3','phosphorus trichloride','P',['Cl','Cl','Cl'],[1,1,1],1,0,{pol:1}), ctr('NF3','nitrogen trifluoride','N',['F','F','F'],[1,1,1],1,0,{pol:1}), ctr('PH3','phosphine','P',['H','H','H'],[1,1,1],1,0,{pol:1}), ctr('H2S','hydrogen sulfide','S',['H','H'],[1,1],2,0,{pol:1}), ctr('OF2','oxygen difluoride','O',['F','F'],[1,1],2,0,{pol:1}), ctr('SCl2','sulfur dichloride','S',['Cl','Cl'],[1,1],2,0,{pol:1}),
  ctr('CH2O','formaldehyde','C',['H','H','O'],[1,1,2],0,0,{pol:1}), ctr('COCl2','phosgene','C',['Cl','Cl','O'],[1,1,2],0,0,{pol:1}),
  ctr('NH4','the ammonium ion','N',['H','H','H','H'],[1,1,1,1],0,1), ctr('H3O','the hydronium ion','O',['H','H','H'],[1,1,1],1,1), ctr('BF4','the tetrafluoroborate ion','B',['F','F','F','F'],[1,1,1,1],0,-1),
  ctr('SO2','sulfur dioxide','S',['O','O'],[2,1],1,0,{pol:1,res:2,rb:1.5,ro:'O'}), ctr('O3','ozone','O',['O','O'],[2,1],1,0,{pol:1,res:2,rb:1.5,ro:'O'}), ctr('NO2','the nitrite ion','N',['O','O'],[2,1],1,-1,{res:2,rb:1.5,ro:'O'}), ctr('NO3','the nitrate ion','N',['O','O','O'],[1,1,2],0,-1,{res:3,rb:4/3,ro:'O'}), ctr('CO3','the carbonate ion','C',['O','O','O'],[1,1,2],0,-2,{res:3,rb:4/3,ro:'O'}), ctr('SO3','sulfur trioxide','S',['O','O','O'],[1,1,2],0,0,{pol:0,res:3,rb:4/3,ro:'O'}),
  ctr('BF3','boron trifluoride','B',['F','F','F'],[1,1,1],0,0,{pol:0,ex:'inc'}), ctr('BCl3','boron trichloride','B',['Cl','Cl','Cl'],[1,1,1],0,0,{pol:0,ex:'inc'}), ctr('BeCl2','beryllium chloride','Be',['Cl','Cl'],[1,1],0,0,{pol:0,ex:'inc'}), ctr('BeH2','beryllium hydride','Be',['H','H'],[1,1],0,0,{pol:0,ex:'inc'}), ctr('BH3','borane','B',['H','H','H'],[1,1,1],0,0,{pol:0,ex:'inc'}),
  ctr('PCl5','phosphorus pentachloride','P',['Cl','Cl','Cl','Cl','Cl'],[1,1,1,1,1],0,0,{pol:0,ex:'exp'}), ctr('PF5','phosphorus pentafluoride','P',['F','F','F','F','F'],[1,1,1,1,1],0,0,{pol:0,ex:'exp'}), ctr('SF6','sulfur hexafluoride','S',['F','F','F','F','F','F'],[1,1,1,1,1,1],0,0,{pol:0,ex:'exp'}), ctr('SF4','sulfur tetrafluoride','S',['F','F','F','F'],[1,1,1,1],1,0,{pol:1,ex:'exp'}), ctr('ClF3','chlorine trifluoride','Cl',['F','F','F'],[1,1,1],2,0,{pol:1,ex:'exp'}), ctr('BrF3','bromine trifluoride','Br',['F','F','F'],[1,1,1],2,0,{pol:1,ex:'exp'}), ctr('XeF2','xenon difluoride','Xe',['F','F'],[1,1],3,0,{pol:0,ex:'exp'}), ctr('I3','the triiodide ion','I',['I','I'],[1,1],3,-1,{ex:'exp'}), ctr('BrF5','bromine pentafluoride','Br',['F','F','F','F','F'],[1,1,1,1,1],1,0,{pol:1,ex:'exp'}), ctr('IF5','iodine pentafluoride','I',['F','F','F','F','F'],[1,1,1,1,1],1,0,{pol:1,ex:'exp'}), ctr('XeF4','xenon tetrafluoride','Xe',['F','F','F','F'],[1,1,1,1],2,0,{pol:0,ex:'exp'}), ctr('SeF4','selenium tetrafluoride','Se',['F','F','F','F'],[1,1,1,1],1,0,{pol:1,ex:'exp'}),
  ctr('ClO2','chlorine dioxide','Cl',['O','O'],[2,1],1,0,{ex:'odd',rad:0,skip:1})
];
MOLS.pop();
const MB=Object.fromEntries(MOLS.map(m=>[m.k+(m.q?'^':''),m]));
// Molecules without one center
const MORE=[
  mol('N2','nitrogen',[['N',0,0],['N',1,0]],[[0,1,3]],[1,1]), mol('O2','oxygen',[['O',0,0],['O',1,0]],[[0,1,2]],[2,2]), mol('Cl2','chlorine',[['Cl',0,0],['Cl',1,0]],[[0,1,1]],[3,3]), mol('CO','carbon monoxide',[['C',0,0],['O',1,0]],[[0,1,3]],[1,1]), mol('CN','the cyanide ion',[['C',0,0],['N',1,0]],[[0,1,3]],[1,1],-1), mol('HCl','hydrogen chloride',[['H',0,0],['Cl',1,0]],[[0,1,1]],[0,3]),
  mol('C2H4','ethylene',[['C',0,0],['C',1.1,0],['H',-0.6,-0.75],['H',-0.6,0.75],['H',1.7,-0.75],['H',1.7,0.75]],[[0,1,2],[0,2,1],[0,3,1],[1,4,1],[1,5,1]],[0,0,0,0,0,0]), mol('C2H2','acetylene',[['H',-1,0],['C',0,0],['C',1.1,0],['H',2.1,0]],[[0,1,1],[1,2,3],[2,3,1]],[0,0,0,0]), mol('C2H6','ethane',[['C',0,0],['C',1.1,0],['H',-1,0],['H',0,-1],['H',0,1],['H',2.1,0],['H',1.1,-1],['H',1.1,1]],[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[1,5,1],[1,6,1],[1,7,1]],[0,0,0,0,0,0,0,0]),
  mol('CH3OH','methanol',[['C',0,0],['O',1.1,0],['H',-1,0],['H',0,-1],['H',0,1],['H',2.1,0]],[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[1,5,1]],[0,2,0,0,0,0]), mol('H2O2','hydrogen peroxide',[['H',-1,0],['O',0,0],['O',1.1,0],['H',2.1,0]],[[0,1,1],[1,2,1],[2,3,1]],[0,2,2,0]), mol('N2H4','hydrazine',[['N',0,0],['N',1.1,0],['H',-1,0],['H',0,1],['H',2.1,0],['H',1.1,1]],[[0,1,1],[0,2,1],[0,3,1],[1,4,1],[1,5,1]],[1,1,0,0,0,0]),
  mol('CH3COOH','acetic acid',[['C',0,0],['C',1.1,0],['O',1.1,-1.05],['O',2.2,0],['H',-1,0],['H',0,-1],['H',0,1],['H',3.2,0]],[[0,1,1],[1,2,2],[1,3,1],[0,4,1],[0,5,1],[0,6,1],[3,7,1]],[0,0,2,2,0,0,0,0]), mol('CH3CN','acetonitrile',[['C',0,0],['C',1.1,0],['N',2.2,0],['H',-1,0],['H',0,-1],['H',0,1]],[[0,1,1],[1,2,3],[0,3,1],[0,4,1],[0,5,1]],[0,0,1,0,0,0]), mol('CH3COCH3','acetone',[['C',0,0],['C',1.1,0],['C',2.2,0],['O',1.1,-1.05],['H',-1,0],['H',0,-1],['H',0,1],['H',3.2,0],['H',2.2,-1],['H',2.2,1]],[[0,1,1],[1,2,1],[1,3,2],[0,4,1],[0,5,1],[0,6,1],[2,7,1],[2,8,1],[2,9,1]],[0,0,0,2,0,0,0,0,0,0]),
  mol('CH3NH2','methylamine',[['C',0,0],['N',1.1,0],['H',-1,0],['H',0,-1],['H',0,1],['H',2.1,0],['H',1.1,1]],[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[1,5,1],[1,6,1]],[0,1,0,0,0,0,0]), mol('HCOOH','formic acid',[['C',0,0],['O',0,-1.05],['O',1.1,0],['H',-1,0],['H',2.1,0]],[[0,1,2],[0,2,1],[0,3,1],[2,4,1]],[0,2,2,0,0]), mol('CH2CHCl','vinyl chloride',[['C',0,0],['C',1.1,0],['H',-0.6,-0.75],['H',-0.6,0.75],['H',1.7,-0.75],['Cl',1.75,0.8]],[[0,1,2],[0,2,1],[0,3,1],[1,4,1],[1,5,1]],[0,0,0,0,0,3])
];
MORE.concat(MOLS).forEach(m=>{ NM[m.k]=NM[m.k]||m.name.replace(/^the /,''); if(eDrawn(m)!==veTot(m)) throw new Error('electron count '+m.k+' '+eDrawn(m)+' '+veTot(m)); });
const ODD=[mol('NO','nitrogen monoxide',[['N',0,0],['O',1,0]],[[0,1,2]],[1,2],0,{rad:0}),ctr('NO2','nitrogen dioxide','N',['O','O'],[2,1],0,0,{rad:0})];
const Lk=k=>MOLS.concat(MORE,ODD).find(m=>m.k===k);
