'use strict';
// uses: compounds.js lewis.js
/* ============================================================
   Chapter 6 problems
   ============================================================ */
const PTABLE=true;
/* ---------- Electronegativity and polarity ---------- */
const EN={H:'2.1',Li:'1.0',Be:'1.5',B:'2.0',C:'2.5',N:'3.0',O:'3.5',F:'4.0',Na:'0.9',Mg:'1.2',Al:'1.5',Si:'1.8',P:'2.1',S:'2.5',Cl:'3.0',K:'0.8',Ca:'1.0',Br:'2.8',I:'2.5',Se:'2.4',Cs:'0.7',Ba:'0.9',As:'2.0'};
const d1=(a,b)=>Math.abs(Math.round((Number(EN[a])-Number(EN[b]))*10)/10), NMT=['H','B','C','N','O','F','Si','P','S','Cl','Br','I','Se','As'], MTL=['Li','Na','K','Mg','Ca','Cs','Ba'];
const enFact=L=>'Electronegativity: '+L.filter((x,i,a)=>a.indexOf(x)===i).map(s=>s+' '+EN[s]).join(', ');
const BT=d=>d<0.5?'non':d<2?'pol':'ion', BTN={non:'Nonpolar covalent',pol:'Polar covalent',ion:'Ionic'};
const BONDR=ul(['<b>Difference below 0.5:</b> nonpolar covalent.','<b>From 0.5 up to 2.0:</b> polar covalent.','<b>2.0 or more:</b> ionic.']);
function mkBt(){
  const t=pick(['non','pol','ion']); let a,b,d; do{ a=pick(t==='ion'?MTL:NMT); b=pick(t==='ion'?['F','O','Cl','Br','N']:NMT); d=d1(a,b); }while(BT(d)!==t||(t!=='ion'&&a!==b&&d===0&&Math.random()<0.7)||(a===b&&['H','N','O','F','Cl','Br','I','C','S','P'].indexOf(a)<0));
  const hi=Number(EN[a])>=Number(EN[b])?a:b, lo=hi===a?b:a;
  return calcProblem({sub:'bt',key:a+b,question:'What kind of bond forms between <b>'+(a===b?'two '+EL[a].n+' atoms':EL[a].n+' and '+EL[b].n)+'</b>?',facts:enFact([a,b]),hint:'Subtract the electronegativities. The size of the difference decides.',hint2:BONDR,
    parts:[numPart('Electronegativity difference','',d,null,{abs:0.051,show:d.toFixed(1),errors:[[Number(EN[a])+Number(EN[b]),'Subtract the two values rather than adding.']]}),choicePart('The bond is',BT(d),Object.keys(BTN).map(k=>[k,BTN[k]]),{wrong:'Not that one. Compare the difference with 0.5 and 2.0.'})],
    steps:[{n:'Subtract',e:[val(EN[hi],'',{k:'a',l:'larger electronegativity',m:'Put the larger electronegativity first.'}),'−',val(EN[lo],'',{k:'b',l:'smaller electronegativity'}),'=',res(d,0,'',{txt:d.toFixed(1)})]},{n:'Decide',g:'Below 0.5 is nonpolar. From 0.5 up to 2.0 is polar. 2.0 or more is ionic.',a:'A difference of '+d.toFixed(1)+' is '+(d<0.5?'below 0.5':d<2?'between 0.5 and 2.0':'2.0 or more')+', so the bond is <b>'+BTN[BT(d)].toLowerCase()+'</b>.'}],solNote:'These cutoffs are guidelines. Bond character changes gradually.'});
}
function mkPolar(){
  let L; for(;;){ L=[]; while(L.length<4){ const a=pick(NMT), b=pick(NMT); if(a!==b&&!L.some(x=>(x[0]===a&&x[1]===b)||(x[0]===b&&x[1]===a))) L.push([a,b]); } const z=L.map(x=>d1(x[0],x[1])).sort((p,q)=>q-p); if(z[0]-z[1]>0.15) break; }
  const S=L.slice().sort((p,q)=>d1(q[0],q[1])-d1(p[0],p[1])), n=x=>x[0]+'–'+x[1];
  return mcProblem({sub:'polar',key:'polar',facts:enFact([].concat(...L)),question:'Which bond is the <b>most polar</b>?',opts:S.map((x,i)=>[n(x),i?'Its difference is '+d1(x[0],x[1]).toFixed(1)+'. One of the others is larger.':'']),hint:'The most polar bond has the largest difference in electronegativity.',sol:['<b>Subtract.</b> '+S.map(x=>n(x)+' '+d1(x[0],x[1]).toFixed(1)).join(', ')+'.','<b>Choose the largest.</b> <b>'+n(S[0])+'</b>']});
}
function mkDelta(){
  let L=[]; while(L.length<4){ const a=pick(NMT), b=pick(NMT); if(d1(a,b)>=0.4&&!L.some(x=>x.indexOf(a)>=0&&x.indexOf(b)>=0)) L.push([a,b]); }
  return Object.assign(makeBank('en','delta',{q:'In each bond, which atom carries the partial negative charge, δ−?',min:2,n:4,opts:[['l','The first atom'],['r','The second atom']],hint:'The more electronegative atom pulls the shared electrons toward itself.',rule:ul(['Electronegativity rises going right and going up in the periodic table.','The more electronegative atom is δ−. The other one is δ+.']),items:L.map(x=>{ const f=Number(EN[x[0]])>Number(EN[x[1]]); return [x[0]+'–'+x[1],f?'l':'r',cap(EL[f?x[0]:x[1]].n)+' is more electronegative: '+EN[f?x[0]:x[1]]+' against '+EN[f?x[1]:x[0]]+'.']; })}),{});
}
const DIP=[['HF','1.82','91.7'],['HCl','1.08','127'],['HBr','0.82','141'],['HI','0.44','161'],['ClF','0.88','163'],['BrF','1.29','176']];
unit('pm1','pm','picometers'); unit('Cm','C·m','coulomb meters'); unit('D','D','debyes');
function mkPic(){
  const x=pick(DIP), r=Number(x[2])*1e-12, mu=Number(x[1])*3.336e-30, Q=mu/r, p=Q/1.602e-19*100;
  return calcProblem({sub:'pic',key:x[0],facts:'1 D = 3.336 × 10<sup>−30</sup> C·m. The charge on one electron is 1.602 × 10<sup>−19</sup> C.',question:'The dipole moment of '+fh(x[0])+' is <b>'+x[1]+' D</b>, and its bond length is <b>'+x[2]+' pm</b>. What is its percent ionic character?',hint:'If one whole electron had moved from one atom to the other, the dipole moment would be the charge of an electron times the bond length. What percent of that is the real value?',
    parts:[numPart('Percent ionic character','pct',p,3,{sf:countSF(x[1]),show:sig(p,countSF(x[1]))+'%',sfWhy:'from the dipole moment',generic:'Not yet. Divide the real dipole moment by the one for a full charge.',errors:[[p/100,'That is the fraction. Multiply by 100.'],[1e4/p,'That is upside down. The real dipole moment goes on top.']]})],
    steps:[{n:'Real dipole moment',e:[val(x[1],'D',{x:1}),'×',over(val('3.336e-30','Cm',{k:'a',l:'coulomb meters in 1 debye'}),val('1','D',{x:1})),'=',res(mu,4,'Cm',{mid:1})]},{n:'If a whole electron had moved',e:[val('1.602e-19','C'),'×',val(x[2],'pm1',{x:1,k:'b',l:'bond length in picometers'}),'×',over(val('1e-12','m'),val('1','pm1',{x:1})),'=',res(1.602e-19*r,4,'Cm',{mid:1})]},{n:'Compare',e:[over(val(sigS(mu,4),'Cm',{x:1}),val(sigS(1.602e-19*r,4),'Cm',{x:1})),'×',val('100','pct'),'=',res(p,countSF(x[1]),'pct')]}],sense:p>30?'This is a very polar bond, but the electrons are still shared.':'The electrons are shared, a little unequally. No bond between two nonmetals is fully ionic.'});
}
UNITS.C=['C','coulombs'];

/* ---------- Drawing Lewis structures ---------- */
const LEWS=['H2O','NH3','CH4','CO2','CS2','HCN','CCl4','CHCl3','CH2Cl2','SiF4','PCl3','NF3','PH3','H2S','OF2','SCl2','CH2O','COCl2','NH4','H3O','BF4','SO2','O3','NO2','NO3','CO3'];
const LEWM=LEWS.map(k=>MOLS.find(m=>m.k===k)).concat(MORE), getL=f=>pick(f?LEWM.filter(f):LEWM);
const veTokens=m=>{ const a=atomsOf(m.k), K='abcdefg', e=[]; Object.keys(a).forEach((s,i)=>{ if(i) e.push('+'); e.push({p:[val(a[s],s,{}),'×',val(VE(s),'electrons',{k:K[i],l:'valence electrons in '+EL[s].n,m:'The group number gives the valence electrons. For '+s+', group '+EL[s].g+', it is '+VE(s)+'.'})]}); }); if(m.q){ e.push(m.q<0?'+':'−'); e.push(val(Math.abs(m.q),'',{k:'z',l:'electrons for the charge'})); } return e; };
function mkVe(){
  const m=getL(), v=veTot(m);
  return calcProblem({sub:'ve',key:m.k+m.q,question:'How many valence electrons go into the Lewis structure of '+m.name+', <b>'+mh(m)+'</b>?',hint:'Add up the valence electrons of every atom.'+(m.q?' Then adjust for the charge: '+(m.q<0?'add one for each negative charge.':'take one away for each positive charge.'):''),
    parts:[intPart('Valence electrons',v,{errors:m.q?[[v+m.q,'Now account for the charge. '+(m.q<0?'A negative charge means extra electrons.':'A positive charge means missing electrons.')],[v+2*m.q,'The charge goes the other way. '+(m.q<0?'A negative charge means extra electrons.':'A positive charge means missing electrons.')]]:[[v/2,'That is the number of pairs.']]})],
    steps:[{n:'Add them up',e:veTokens(m).concat(['=',res(v,0,'electrons')])}],sense:'That is '+(v/2)+' pairs to place as bonds and lone pairs.'});
}
function mkCent(){
  const L=[['CHCl3','C',['H','Cl'],'Carbon is less electronegative than chlorine, and hydrogen can never be in the center.'],['H2O','O',['H'],'Hydrogen can form only one bond, so it is never in the center.'],['NH3','N',['H'],'Hydrogen can form only one bond, so it is never in the center.'],['SO2','S',['O'],'Sulfur is less electronegative than oxygen.'],['PCl3','P',['Cl'],'Phosphorus is less electronegative than chlorine.'],['HCN','C',['H','N'],'Carbon is less electronegative than nitrogen, and hydrogen can never be in the center.'],['COCl2','C',['O','Cl'],'Carbon is the least electronegative of the three.'],['OF2','O',['F'],'Oxygen is less electronegative than fluorine.'],['NO3^-','N',['O'],'Nitrogen is less electronegative than oxygen.'],['SiF4','Si',['F'],'Silicon is less electronegative than fluorine.'],['CO3^2-','C',['O'],'Carbon is less electronegative than oxygen.'],['BrF5','Br',['F'],'Bromine is less electronegative than fluorine.']];
  const x=pick(L); return mcProblem({sub:'cent',key:x[0],question:'Which atom belongs in the center of <b>'+fh(x[0])+'</b>?',opts:[[x[1]]].concat(x[2].map(s=>[s,s==='H'?'Hydrogen can form only one bond, so it is always on the outside.':cap(EL[s].n)+' is more electronegative. The least electronegative atom goes in the center.'])),hint:'The least electronegative atom goes in the center. Hydrogen never does.',why:x[3]});
}
function mkCount(){
  const m=pick(LEWM.filter(x=>x.cen)), c=m.atoms[0][0], bp=m.bonds.reduce((t,b)=>t+b[2],0), lp=m.lp.reduce((a,b)=>a+b,0), v=veTot(m);
  return calcProblem({sub:'count',key:m.k+m.q,question:'Draw the Lewis structure of '+m.name+', <b>'+mh(m)+'</b>, on paper'+(m.k==='SO2'?', with eight electrons around every atom':'')+'. Then count these.',hint:'There are '+v+' valence electrons, or '+(v/2)+' pairs. Put '+c+' in the center, connect the atoms, and give the outer atoms their octets first.',hint2:txt((lp+bp)+' pairs in all. '+(m.bonds.some(b=>b[2]>1)?'With single bonds only, '+c+' does not reach eight electrons, so share more pairs.':'Single bonds are enough here.')),
    guide:lab('The steps')+ul(['Count the valence electrons: '+v+'.','Put '+c+' in the center and draw a single bond to each atom.','Complete the octets of the outer atoms. Hydrogen needs only two electrons.','Put any electrons left over on '+c+'.','If '+c+' has fewer than eight, turn lone pairs into double or triple bonds.']),
    parts:[intPart('Bonding pairs in the whole structure',bp,{errors:[[m.bonds.length,'Count a double bond as two pairs and a triple bond as three.']].filter(e=>e[0]!==bp)}),intPart('Lone pairs in the whole structure',lp,{errors:[[2*lp,'That is the number of electrons. Count pairs.']].filter(e=>e[0]!==lp)}),intPart('Lone pairs on '+c,m.lp[0],{errors:[[2*m.lp[0],'That is the number of electrons. Count pairs.']].filter(e=>e[0]!==m.lp[0])})],
    steps:[{n:'Count the electrons',a:'There are '+v+', which is '+(v/2)+' pairs.'},{n:'Draw the structure',a:lewFig(m)},{n:'Count the pairs',e:[val(bp,'bonding pairs',{k:'p',l:'bonding pairs'}),'+',val(lp,'lone pairs',{k:'q',l:'lone pairs'}),'=',res(bp+lp,0,'pairs')]}],sense:'The total matches the '+(v/2)+' pairs you started with.'});
}
const clone=m=>JSON.parse(JSON.stringify(m));
function variants(m){
  const out=[], c=m.atoms[0][0], put=(x,msg)=>{ const key=JSON.stringify([x.bonds,x.lp]); if(key!==JSON.stringify([m.bonds,m.lp])&&!out.some(o=>o.key===key)) out.push({key,x,msg}); };
  if(m.bonds.some(b=>b[2]>1)){ const x=clone(m); x.bonds.forEach(b=>{ if(b[2]>1){ const k=b[2]-1; b[2]=1; const j=b[1]; x.lp[j]+=k; } }); put(x,'The total is right, but '+c+' has only '+around(x,0)+' electrons around it. Share more pairs to give it eight.');
    const y=clone(m); y.lp[0]+=1; put(y,'That has '+eDrawn(y)+' electrons, but there should be '+veTot(m)+'.'); }
  else { const y=clone(m); if(m.lp[0]>0){ y.lp[0]=0; put(y,'That has only '+eDrawn(y)+' electrons. There should be '+veTot(m)+', and '+c+' should have an octet.'); } const z=clone(m); z.lp[0]+=1; put(z,'That has '+eDrawn(z)+' electrons, but there should be '+veTot(m)+'.'); }
  const o=m.atoms.findIndex((a,i)=>i&&m.lp[i]>0); if(o>0){ const w=clone(m); m.atoms.forEach((a,i)=>{ if(i) w.lp[i]=0; }); put(w,'The outer atoms are missing their lone pairs. Only '+eDrawn(w)+' of the '+veTot(m)+' electrons are shown.'); }
  else { const h=m.atoms.findIndex(a=>a[0]==='H'); if(h>0){ const w=clone(m); m.atoms.forEach((a,i)=>{ if(a[0]==='H') w.lp[i]=1; }); if(m.lp[0]===0||out.length<2) put(w,'Hydrogen holds only two electrons, the pair in its bond. It never has lone pairs.'); } }
  return out;
}
function mkBest(){
  for(;;){ const m=pick(LEWM.filter(x=>x.cen)), V=variants(m).slice(0,3); if(V.length<2) continue;
    return mcProblem({sub:'best',key:m.k+m.q,question:'Which is the correct Lewis structure of '+m.name+', <b>'+mh(m)+'</b>?',opts:[[lewisSVG(m,{fc:false,alt:'Structure'})]].concat(V.map(v=>[lewisSVG(v.x,{fc:false,alt:'Structure'}),v.msg])),show:'the structure with '+eDrawn(m)+' electrons and complete octets',hint:'Check two things. Does it show exactly '+veTot(m)+' electrons? Does every atom have an octet, or two electrons for hydrogen?',
      sol:['<b>Count the valence electrons.</b> There should be '+veTot(m)+'.','<b>Check the octets.</b>'+lewFig(m)+'This one uses all '+veTot(m)+' electrons, and every atom has a full shell.']}); }
}

/* ---------- Formal charge ---------- */
const FCM=[].concat(LEWM,ODD.slice(1),['SO3'].map(k=>MOLS.find(m=>m.k===k)));
function mkFca(){
  let m,i; do{ m=pick(FCM); i=rint(0,m.atoms.length-1); }while(m.atoms[i][0]==='H'||(fcOf(m,i)===0&&Math.random()<0.75));
  const s=m.atoms[i][0], v=VE(s), n=2*m.lp[i]+(m.rad===i?1:0), b=m.bonds.reduce((t,x)=>t+(x[0]===i||x[1]===i?x[2]:0),0), f=fcOf(m,i);
  return calcProblem({sub:'fca',key:m.k+i,note:'Type a charge such as −1 as <b>-1</b>.',fig:lewFig(m,{fc:false,mark:i}),question:'What is the formal charge on the highlighted '+EL[s].n+' atom in <b>'+mh(m)+'</b>?',hint:'Formal charge = valence electrons − electrons in lone pairs − number of bonds.',
    parts:[intPart('Formal charge',f,{show:f>0?'+'+f:minus(f),errors:[[-f,'The size is right, but the sign is not. Start with the valence electrons and subtract.'],[v-n-2*b,'Count each bond once. The atom gets one electron from each shared pair.'],[v-m.lp[i]-b,'Count the lone electrons one by one, not as pairs.']].filter(e=>e[0]!==f)})],
    steps:[{n:'Valence electrons − lone electrons − bonds',e:[val(v,'valence electrons',{k:'a',l:'valence electrons in '+EL[s].n}),'−',val(n,'lone electrons',{k:'b',l:'electrons in lone pairs on this atom'}),'−',val(b,b===1?'bond':'bonds',{k:'c',l:'bonds to this atom, a double bond counts as two'}),'=',res(f,0,'',{txt:f>0?'+'+f:minus(f)})]}],sense:f===0?'':undefined,solNote:cap(EL[s].n)+' has '+v+' valence electrons, '+n+' electrons in lone pairs'+(m.rad===i?' or alone':'')+', and '+b+' bond'+(b===1?'':'s')+' (a double bond counts as two, and a triple bond as three).'});
}
function mkFcs(){
  const m=pick(FCM.filter(x=>x.atoms.length<=5&&x.atoms.some((a,i)=>fcOf(x,i)!==0))), ix=m.atoms.map((a,i)=>i).filter(i=>m.atoms[i][0]!=='H');
  const seen=[], L=ix.filter(i=>{ const k=m.atoms[i][0]+fcOf(m,i)+m.lp[i]; if(seen.indexOf(k)>=0) return false; seen.push(k); return true; }), f=x=>x>0?'+'+x:minus(x), desc=i=>{ const s=m.atoms[i][0], b=m.bonds.filter(x=>x[0]===i||x[1]===i), one=ix.filter(j=>m.atoms[j][0]===s).length===1; return one?'the '+EL[s].n:i===0&&m.cen?'the central '+EL[s].n:'the '+EL[s].n+' with a '+['','single','double','triple'][b[0][2]]+' bond'; };
  return calcProblem({sub:'fcs',key:m.k+m.q,note:'Type a charge such as −1 as <b>-1</b>.',fig:lewFig(m,{fc:false}),question:'Find the formal charge on each of these atoms in <b>'+mh(m)+'</b>.',hint:'For each atom: valence electrons − electrons in lone pairs − number of bonds.',
    parts:L.map(i=>intPart(cap(desc(i)),fcOf(m,i),{show:f(fcOf(m,i)),errors:fcOf(m,i)?[[-fcOf(m,i),'The size is right, but the sign is not.']]:[]})),
    steps:L.map((i,j)=>{ const s=m.atoms[i][0], n=2*m.lp[i]+(m.rad===i?1:0), b=m.bonds.reduce((t,x)=>t+(x[0]===i||x[1]===i?x[2]:0),0); return {n:cap(desc(i)),e:[val(VE(s),'valence electrons',{k:'a'+j}),'−',val(n,'lone electrons',{k:'b'+j}),'−',val(b,b===1?'bond':'bonds',{k:'c'+j,l:'bonds'}),'=',res(fcOf(m,i),0,'',{txt:f(fcOf(m,i))})]}; }).concat([{n:'Check the total',a:lewFig(m)+'The formal charges add up to '+(m.q?f(m.q)+', the charge on the ion':'0, as they must for a neutral molecule')+'.'}])});
}
const lin=(k,name,A,b,lp,q)=>mol(k,name,A.map((s,i)=>[s,i,0]),b.map((n,i)=>[i,i+1,n]),lp,q);
const FCB=[['OCN','the cyanate ion',['O','C','N'],-1,[[[1,3],[3,0,1]],[[2,2],[2,0,2]],[[3,1],[1,0,3]]],0,'The −1 belongs on oxygen, the most electronegative atom.'],['SCN','the thiocyanate ion',['S','C','N'],-1,[[[2,2],[2,0,2]],[[1,3],[3,0,1]],[[3,1],[1,0,3]]],0,'The formal charges are small, and the −1 is on nitrogen, the most electronegative atom.'],['N2O','dinitrogen monoxide',['N','N','O'],0,[[[3,1],[1,0,3]],[[2,2],[2,0,2]],[[1,3],[3,0,1]]],0,'The −1 is on oxygen, the most electronegative atom.'],['CO2','carbon dioxide',['O','C','O'],0,[[[2,2],[2,0,2]],[[1,3],[3,0,1]]],0,'Every formal charge is zero.'],['HCN','hydrogen cyanide',['H','C','N'],0,[[[1,3],[0,0,1]],[[1,2],[0,1,1]]],0,'Every formal charge is zero, and every atom has a full shell.']].slice(0,4);
function mkFcb(){
  const x=pick(FCB), S=x[4].map(z=>lin(x[0],x[1],x[2],z[0],z[1],x[3])), say=m=>m.atoms.map((a,i)=>{ const f=fcOf(m,i); return a[0]+' '+(f>0?'+'+f:minus(f)); }).join(', ');
  return mcProblem({sub:'fcb',key:x[0],question:'All of these structures of '+x[1]+', <b>'+mh(S[0])+'</b>, have complete octets. Which one is best, judged by formal charge?',opts:S.map((m,i)=>[lewisSVG(m,{alt:'Structure'}),i?'Its formal charges are '+say(m)+'. Another structure has '+(x[0]==='CO2'?'none at all.':'smaller charges, or puts the negative charge on a more electronegative atom.'):'']),show:'the structure with formal charges '+say(S[0]),hint:'Small formal charges are better. If two structures tie, the negative charge should be on the more electronegative atom.',
    rule:ul(['Formal charges of zero are best.','Small charges are better than large ones.','A negative charge belongs on the more electronegative atom.']),sol:['<b>Compare.</b> '+S.map((m,i)=>(i?'Another has ':'One has ')+say(m)).join('; ')+'.','<b>Choose.</b>'+lewFig(S[0])+x[6]]});
}

/* ---------- Resonance ---------- */
const RES=['SO2','O3','NO2','NO3','CO3'].map(k=>MOLS.find(m=>m.k===k));
function mkRnum(){
  const m=pick(RES), n=m.res;
  return calcProblem({sub:'rnum',key:m.k,question:'How many equivalent resonance structures does '+m.name+', <b>'+mh(m)+'</b>, have? What is the average bond order of its bonds to oxygen?',hint:'Draw one structure. The double bond could go to any of the '+numWord(m.n)+' oxygen atoms.',
    fig:lewFig(m),parts:[intPart('Resonance structures',n,{errors:[[1,'The double bond could just as well go to another oxygen.']]}),numPart('Average bond order','',m.rb,null,{abs:0.012,show:m.rb===1.5?'1.5':'1.33',errors:[[m.n+1,'That is the number of bonding pairs. Divide by the number of places they are spread over.'],[2,'Only one of the bonds is double in any one structure. Average over all of them.'],[1,'One pair is shared among all of the bonds. Average it in.']]})],
    steps:[{n:'Move the double bond',g:'Count the oxygen atoms it could go to.',a:'It can go to any of '+m.n+' oxygen atoms: <b>'+n+' structures</b>.'},{n:'Average the bonds',e:[over(val(m.n+1,'bonding pairs',{k:'a',l:'bonding pairs between the center and the oxygens'}),val(m.n,'bonds to oxygen',{k:'b',l:'places the pairs are spread over'})),'=',res(m.rb,3,'',{txt:m.rb===1.5?'1.5':'1.33'})]}],solNote:'The real bonds are all the same length, between a single bond and a double bond.'});
}
const RESB={q:'Does each one need resonance structures to describe it?',min:2,opts:[['y','Yes'],['n','No']],hint:'Look for a double bond that could just as well be drawn to a different atom of the same kind.',rule:ul(['<b>Yes:</b> a multiple bond could go to two or more equivalent atoms.','<b>No:</b> only one good way to place the bonds.']),
  items:[['O<sub>3</sub>','y','The double bond could go to either end.'],['NO<sub>3</sub><sup>−</sup>','y','The double bond could go to any of three oxygens.'],['CO<sub>3</sub><sup>2−</sup>','y','The double bond could go to any of three oxygens.'],['NO<sub>2</sub><sup>−</sup>','y','The double bond could go to either oxygen.'],['SO<sub>2</sub>','y','The double bond could go to either oxygen.'],['C<sub>6</sub>H<sub>6</sub>, benzene','y','The three double bonds could be drawn in two ways around the ring.'],['CO<sub>2</sub>','n','Both bonds are double in the one good structure.'],['H<sub>2</sub>O','n','It has only single bonds.'],['CH<sub>2</sub>O','n','There is only one oxygen for the double bond.'],['NH<sub>4</sub><sup>+</sup>','n','It has only single bonds.'],['HCN','n','The triple bond has only one place to go.'],['CCl<sub>4</sub>','n','It has only single bonds.']]};
const RULB={q:'Is each statement about resonance true or false?',min:2,opts:[['t','True'],['f','False']],hint:'Resonance structures are drawings of one molecule. Only the electrons move, and the real molecule never switches back and forth.',rule:ul(['Atoms stay where they are. Only electrons move.','The real molecule is one structure, an average of the drawings.','Every structure has the same number of electrons.']),
  items:[['Resonance structures of a molecule have the atoms in the same places','t','If atoms move, it is a different molecule.'],['Every resonance structure has the same number of valence electrons','t','The electrons are only drawn in different places.'],['The two oxygen–oxygen bonds in ozone are the same length','t','Each is between a single and a double bond.'],['The real molecule is an average of its resonance structures','t','No single drawing is right on its own.'],['Ozone switches rapidly between its two structures','f','It never switches. It is always the average.'],['Resonance structures may have the atoms connected in a different order','f','Only electrons may move.'],['One bond in the nitrate ion is shorter than the other two','f','All three are the same length.'],['A molecule with resonance is less stable than any one drawing suggests','f','Spreading electrons out makes it more stable.']]};
function mkRoth(){
  const m=pick(RES), sw=clone(m), i=m.bonds.findIndex(b=>b[2]===2), j=m.bonds.findIndex(b=>b[2]===1); sw.bonds[i][2]=1; sw.bonds[j][2]=2; sw.lp[i+1]=3; sw.lp[j+1]=2;
  const both=clone(m); both.bonds[j][2]=2; both.lp[j+1]=2; const no=clone(m); no.bonds[i][2]=1; no.lp[i+1]=3;
  const x=[[lewisSVG(sw,{fc:false,alt:'Structure'})],[lewisSVG(both,{fc:false,alt:'Structure'}),'The central atom has '+around(both,0)+' electrons around it, more than an octet. When one bond becomes double, the other one becomes single.'],[lewisSVG(no,{fc:false,alt:'Structure'}),'The central atom has only '+around(no,0)+' electrons. Keep one double bond.']];
  return mcProblem({sub:'roth',key:m.k,fig:lewFig(m,{fc:false}),question:'Here is one resonance structure of <b>'+mh(m)+'</b>. Which drawing is another one?',opts:x,show:'the structure with the double bond moved to another oxygen',hint:'Move the double bond to a different oxygen. The numbers of bonds and lone pairs stay the same.',why:lewFig(sw)+'A lone pair on one oxygen becomes a bond, and a bond to the other oxygen becomes a lone pair. The atoms stay in place.'});
}

/* ---------- Exceptions to the octet rule ---------- */
const EXN={ok:'Follows the octet rule',inc:'Incomplete octet',odd:'Odd number of electrons',exp:'Expanded octet'};
const EXI=MOLS.filter(m=>m.ex).map(m=>[mh(m),m.ex,m.ex==='inc'?cap(EL[m.atoms[0][0]].n)+' has only '+around(m,0)+' electrons around it.':cap(EL[m.atoms[0][0]].n)+' has '+around(m,0)+' electrons around it.']).concat([['NO','odd','It has 11 valence electrons.'],['NO<sub>2</sub>','odd','It has 17 valence electrons.'],['ClO<sub>2</sub>','odd','It has 19 valence electrons.'],['H<sub>2</sub>O','ok','Oxygen has eight electrons.'],['NH<sub>3</sub>','ok','Nitrogen has eight electrons.'],['CO<sub>2</sub>','ok','Each atom has eight electrons.'],['PCl<sub>3</sub>','ok','Phosphorus has eight electrons.'],['CCl<sub>4</sub>','ok','Each atom has eight electrons.'],['OF<sub>2</sub>','ok','Each atom has eight electrons.']]);
const mkExb=()=>{ const g=k=>shuffle(EXI.filter(x=>x[1]===k)).slice(0,1); return makeBank('except','exb',{q:'How does each one fit the octet rule? Look at the central atom.',keep:true,min:3,opts:Object.keys(EXN).map(k=>[k,EXN[k]]),hint:'Count the valence electrons. An odd total cannot make octets. Then ask whether the central atom is Be or B (too few), or has more than four pairs (too many).',rule:ul(['<b>Incomplete:</b> Be and B often have fewer than eight.','<b>Odd:</b> the total number of electrons is odd.','<b>Expanded:</b> elements from period 3 down can hold more than eight.']),items:[].concat(g('ok'),g('inc'),g('odd'),g('exp'))}); };
function mkEal(){
  const m=pick(MOLS.filter(x=>x.ex)), a=around(m,0), c=m.atoms[0][0], bp=m.bonds.length;
  return calcProblem({sub:'eal',key:m.k+m.q,question:'In '+m.name+', <b>'+mh(m)+'</b>, how many lone pairs are on the central '+EL[c].n+' atom, and how many electrons are around it in all?',hint:'There are '+veTot(m)+' valence electrons. Draw a single bond to each outer atom, give the outer atoms full shells, and put what is left on '+c+'.',hint2:txt('Bonds use '+(2*bp)+' electrons, and lone pairs on the outer atoms use '+(2*m.lp.slice(1).reduce((x,y)=>x+y,0))+'.'),
    parts:[intPart('Lone pairs on '+c,m.lp[0],{errors:[[2*m.lp[0],'That is the number of electrons. Count pairs.']].filter(e=>e[0]!==m.lp[0])}),intPart('Electrons around '+c,a,{errors:[[a/2,'That is the number of pairs. Each pair is two electrons.'],[8,'This one is an exception to the octet rule. Count again.']]})],
    steps:[{n:'Electrons left for the center',e:[val(veTot(m),'electrons',{k:'a',l:'total valence electrons'}),'−',val(2*bp,'in bonds',{k:'b'}),'−',val(2*m.lp.slice(1).reduce((x,y)=>x+y,0),'on outer atoms',{k:'c'}),'=',res(2*m.lp[0],0,'electrons',{mid:1})],b:txt('That is '+plural(m.lp[0],'lone pair').replace('zero','no')+' on '+c+'.')},{n:'Electrons around the center',e:[val(2*bp,'in bonds',{k:'d',l:'electrons in bonds'}),'+',val(2*m.lp[0],'in lone pairs',{k:'e',l:'electrons in lone pairs on the center'}),'=',res(a,0,'electrons')],b:lewFig(m)}],
    sense:m.ex==='exp'?cap(EL[c].n)+' is in period '+EL[c].p+', so it can hold more than eight electrons.':cap(EL[c].n)+' often has fewer than eight electrons in its compounds.'});
}
function mkCan(){
  const ok=pick(['P','S','Cl','Br','Xe','I','Se','As']), no=shuffle(['C','N','O','F']).slice(0,3);
  return mcProblem({sub:'can',key:ok,question:'Which atom can have <b>more than eight</b> electrons around it in a molecule?',opts:[[ok]].concat(no.map(s=>[s,cap(EL[s].n)+' is in period 2. Its valence shell has only one s and three p orbitals, room for eight electrons.'])),hint:'Atoms in period 2 can never have more than eight. Which one is lower in the table?',why:cap(EL[ok].n)+' is in period '+EL[ok].p+'. Atoms from period 3 down are larger and can hold more than eight electrons.'});
}

const TITLE='Chapter 6 Practice Problems';
const INTRO='Practice for Chapter 6, Representing Molecules. Each section has worked examples and then problems to try. The problems change every time, so do as many as you like. Nothing here is graded, and nothing you enter is saved or sent.';
const SECTIONS=[
  {id:'en',label:'Electronegativity and polarity',sec:'6.2',lede:'Electronegativity is the pull an atom has on shared electrons. The bigger the difference between two atoms, the more polar the bond.'},
  {id:'draw',label:'Lewis structures',sec:'6.3',lede:'Count the valence electrons first. Then every electron has to be somewhere: in a bond or in a lone pair.'},
  {id:'fc',label:'Formal charge',sec:'6.4',lede:'Formal charge compares the electrons an atom owns in a drawing with the ones it started with. It helps you choose between structures.'},
  {id:'reson',label:'Resonance',sec:'6.5',lede:'Some molecules cannot be shown with one drawing. The real molecule is the average of the drawings.'},
  {id:'except',label:'Exceptions to the octet rule',sec:'6.6',lede:'Some atoms have too few electrons, some have too many, and some molecules have an odd number.'},
  {id:'mixed',label:'Mixed practice',sec:'all sections',lede:'Problems from every section, in random order, as on an exam. Decide what kind of problem it is before you start.'}
].map(s=>Object.assign({sec:''},s));
const KINDS={
  en:[['bt','Kind of bond',mkBt,'Section 6.2'],['polar','Most polar bond',mkPolar,'Section 6.2'],['delta','Partial charges',mkDelta,'Section 6.2'],['pic','Percent ionic character',mkPic,'Section 6.2']],
  draw:[['ve','Count valence electrons',mkVe,'Section 6.3'],['cent','Choose the central atom',mkCent,'Section 6.3'],['count','Bonds and lone pairs',mkCount,'Section 6.3'],['best','Pick the right structure',mkBest,'Section 6.3']],
  fc:[['fca','One atom',mkFca,'Section 6.4'],['fcs','Every atom',mkFcs,'Section 6.4'],['fcb','Choose the best structure',mkFcb,'Section 6.4']],
  reson:[['rnum','How many, and what bond order',mkRnum,'Section 6.5'],['roth','Draw another one',mkRoth,'Section 6.5'],['resb','Who has resonance',()=>makeBank('reson','resb',RESB),'Section 6.5'],['rtf','True or false',()=>makeBank('reson','rtf',RULB),'Section 6.5']],
  except:[['exb','Which kind of exception',mkExb,'Section 6.6'],['eal','Electrons around the center',mkEal,'Section 6.6'],['can','Who can expand',mkCan,'Section 6.6']]
};
const MIX=['en','draw','draw','draw','fc','fc','reson','except'], EX_TWICE=['draw'];
const REFERENCE='<h3>Drawing a Lewis structure</h3><ol><li>Count the valence electrons. Add one for each negative charge, and take one away for each positive charge.</li><li>Put the least electronegative atom in the center. Hydrogen is never in the center.</li><li>Draw a single bond to each outer atom.</li><li>Complete the octets of the outer atoms. Hydrogen needs only two electrons.</li><li>Put any electrons left over on the central atom.</li><li>If the central atom has fewer than eight, turn lone pairs into double or triple bonds.</li></ol><h3>Formal charge</h3><div class="refeq">'+mrow(q('formal charge = valence electrons − lone electrons − bonds'),'formal charge equals valence electrons minus lone electrons minus bonds.')+'</div><h3>Electronegativity</h3><p>'+Object.keys(EN).map(s=>s+' '+EN[s]).join(', ')+'</p>'+BONDR;
