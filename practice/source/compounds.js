/* ============================================================
   Names and formulas, used by several chapters
   ============================================================ */
// Cations: [symbol, charge, name, needs a Roman numeral]
const CAT=[['Li',1,'lithium'],['Na',1,'sodium'],['K',1,'potassium'],['Rb',1,'rubidium'],['Cs',1,'cesium'],['Mg',2,'magnesium'],['Ca',2,'calcium'],['Sr',2,'strontium'],['Ba',2,'barium'],['Al',3,'aluminum'],['Zn',2,'zinc'],['Ag',1,'silver'],['Cd',2,'cadmium'],['NH4',1,'ammonium'],
  ['Fe',2,'iron',1],['Fe',3,'iron',1],['Cu',1,'copper',1],['Cu',2,'copper',1],['Co',2,'cobalt',1],['Co',3,'cobalt',1],['Sn',2,'tin',1],['Sn',4,'tin',1],['Pb',2,'lead',1],['Pb',4,'lead',1],['Cr',2,'chromium',1],['Cr',3,'chromium',1],['Mn',2,'manganese',1],['Ni',2,'nickel',1]];
const ANI=[['F',1,'fluoride'],['Cl',1,'chloride'],['Br',1,'bromide'],['I',1,'iodide'],['O',2,'oxide'],['S',2,'sulfide'],['N',3,'nitride'],['P',3,'phosphide'],
  ['OH',1,'hydroxide',1],['NO3',1,'nitrate',1],['NO2',1,'nitrite',1],['SO4',2,'sulfate',1],['SO3',2,'sulfite',1],['CO3',2,'carbonate',1],['HCO3',1,'hydrogen carbonate',1],['PO4',3,'phosphate',1],['ClO4',1,'perchlorate',1],['ClO3',1,'chlorate',1],['ClO2',1,'chlorite',1],['ClO',1,'hypochlorite',1],['CN',1,'cyanide',1],['C2H3O2',1,'acetate',1],['MnO4',1,'permanganate',1],['CrO4',2,'chromate',1],['Cr2O7',2,'dichromate',1]];
const ROM=['','I','II','III','IV'], gcd=(a,b)=>b?gcd(b,a%b):a;
const catName=c=>c[2]+(c[3]?'('+ROM[c[1]]+')':'');
const grp=(f,n)=>n===1?f:(/[A-Z].*[A-Z]|\d/.test(f)?'('+f+')':f)+n;
const subs=(c,a)=>{ const g=gcd(c[1],a[1]); return [a[1]/g,c[1]/g]; };
const ionicF=(c,a)=>{ const n=subs(c,a); return grp(c[0],n[0])+grp(a[0],n[1]); };
const ionicN=(c,a)=>catName(c)+' '+a[2];
const ionS=(f,q)=>f+'^'+(Math.abs(q)>1?Math.abs(q):'')+(q>0?'+':'-');
const ionH=(f,q)=>fh(ionS(f,q));
// Pairs that make a real, ordinary compound.
function okPair(c,a){
  const m=c[0], q=c[1], x=a[0];
  if(m==='NH4') return ['O','OH','N','P','ClO','ClO2','HCO3'].indexOf(x)<0;
  if(x==='N') return ['Li','Mg','Ca','Sr','Ba','Al','Zn'].indexOf(m)>=0; if(x==='P') return ['Na','K','Ca','Mg','Al','Zn'].indexOf(m)>=0;
  if(x==='HCO3') return ['Na','K','Li','Ca','Mg'].indexOf(m)>=0; if(x==='ClO'||x==='ClO2') return ['Na','K','Li','Ca','Ba'].indexOf(m)>=0;
  if(m==='Ag') return ['F','Cl','Br','I','O','S','NO3','CO3','PO4','SO4','CrO4','C2H3O2','CN'].indexOf(x)>=0;
  if(m==='Al') return ['F','Cl','Br','I','O','S','OH','NO3','SO4','PO4','ClO4','C2H3O2'].indexOf(x)>=0;
  if(m==='Cu'&&q===1) return ['Cl','Br','I','O','S','CN'].indexOf(x)>=0; if(m==='Pb'&&q===4) return ['O','C2H3O2'].indexOf(x)>=0; if(m==='Sn'&&q===4) return ['Cl','F','O','S','Br'].indexOf(x)>=0; if(m==='Co'&&q===3) return ['F','O','OH'].indexOf(x)>=0;
  if((m==='Fe'&&q===3)||(m==='Cu'&&q===2)||m==='Cr') return ['F','Cl','Br','O','S','OH','NO3','SO4','PO4','ClO4','C2H3O2'].indexOf(x)>=0&&!(m==='Cr'&&x==='S');
  if(c[3]) return ['F','Cl','Br','I','O','S','OH','NO3','SO4','CO3','PO4','ClO4','C2H3O2'].indexOf(x)>=0;
  if(['MnO4','CrO4','Cr2O7','CN','NO2','SO3'].indexOf(x)>=0) return ['Na','K','Li','Ca','Ba','Mg'].indexOf(m)>=0;
  return !(m==='Be');
}
function pairOf(f){ for(;;){ const c=pick(CAT), a=pick(ANI); if(okPair(c,a)&&(!f||f(c,a))) return [c,a]; } }
const lev=(a,b)=>{ const d=Array.from({length:a.length+1},(_,i)=>[i]); for(let j=0;j<=b.length;j++) d[0][j]=j; for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++) d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)); return d[a.length][b.length]; };
const cleanF=r=>String(r).replace(/[₀₁₂₃₄₅₆₇₈₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).replace(/[\s_]/g,'').replace(/[•*.]/g,'·');
const cleanN=r=>String(r).toLowerCase().replace(/\s+/g,' ').replace(/ ?\( ?/g,'(').replace(/ ?\) ?/g,') ').replace(/\s+/g,' ').trim();
const sameAtoms=(a,b)=>{ const x=atomsOf(a), y=atomsOf(b), k=Object.keys(x); return k.length===Object.keys(y).length&&k.every(s=>x[s]===y[s]); };
const FNOTE='Type subscripts as ordinary numbers, and mind the capitals: <b>Ca3(PO4)2</b>.';
// A formula to type. wrong: {typed: message}
function formPart(label,want,wrong,o){
  o=o||{};
  return textPart(label,want,raw=>{ const r=cleanF(raw); if(r===want||(o.any&&/^[A-Za-z0-9()·]+$/.test(r)&&r.length>=want.length-2&&sameAtoms(r,want))) return {ok:true};
    if(/[+−-]/.test(r)) return {ok:false,msg:'Leave the charges out of the finished formula. They add up to zero.'};
    if(wrong&&wrong[r]) return {ok:false,msg:wrong[r]};
    if(r.toLowerCase()===want.toLowerCase()) return {ok:false,msg:'Check the capital letters. Each symbol starts with a capital, and a second letter is lowercase.'};
    if(/1(?!\d)/.test(r)&&cleanF(r.replace(/([A-Za-z)])1(?!\d)/g,'$1'))===want) return {ok:false,msg:'Right, but leave out the 1. No subscript means one.'};
    return {ok:false,msg:o.wrong||'Not yet. Check each symbol and each subscript.'}; },{show:'<span class="cfg">'+fh(want)+'</span>',slips:Object.keys(wrong||{}).slice(0,2)});
}
// A name to type. tips: [[test on the cleaned answer, message]]
function namePart(label,want,tips,o){
  const alt=(o&&o.alt||[]).map(cleanN), W=cleanN(want);
  return textPart(label,want,raw=>{ const r=cleanN(raw); if(r===W||alt.indexOf(r)>=0) return {ok:true};
    for(const t of tips||[]) if(t[0](r)) return {ok:false,msg:t[1]};
    if(lev(r,W)<=2) return {ok:false,msg:'Very close. Check the spelling and the ending.'};
    const a=r.split(' '), b=W.split(' '); if(a[0]===b[0]) return {ok:false,msg:'The first part is right. Check the rest.'}; if(a[a.length-1]===b[b.length-1]) return {ok:false,msg:'The last part is right. Check the first part.'};
    return {ok:false,msg:(o&&o.wrong)||'Not yet. Name each part in turn.'}; },{slips:(o&&o.slips)||[]});
}
/* ---------- Molecular compounds ---------- */
const PRE1=['','mono','di','tri','tetra','penta','hexa','hepta','octa','nona','deca'], IDE={O:'oxide',F:'fluoride',Cl:'chloride',Br:'bromide',I:'iodide',S:'sulfide',N:'nitride'};
const pfx=(n,w)=>{ let p=PRE1[n]; if(w==='oxide') p=p.replace(/[ao]$/,''); return p+w; };
const MOLC=['CO','CO2','SO2','SO3','N2O','NO2','N2O3','N2O4','N2O5','PCl3','PCl5','PF3','PF5','PBr3','SF4','SF6','CCl4','CF4','CBr4','SiCl4','SiF4','SiO2','BF3','BCl3','P4O10','P4O6','NF3','NCl3','ClF3','BrF5','IF5','IF7','XeF4','XeF6','S2Cl2','OF2','ClO2','Cl2O7','CS2','SeF6','ICl3','As2O3','N2F4','SeO2','TeF6','AsF5'];
const molParts=f=>{ const m=f.match(/^([A-Z][a-z]?)(\d*)([A-Z][a-z]?)(\d*)$/); return [m[1],+(m[2]||1),m[3],+(m[4]||1)]; };
const molName=f=>{ const [a,n,b,k]=molParts(f); return (n>1?PRE1[n]:'')+EL[a].n+' '+pfx(k,IDE[b]); };
const ACIDS=[['HF','hydrofluoric acid','fluoride','F'],['HCl','hydrochloric acid','chloride','Cl'],['HBr','hydrobromic acid','bromide','Br'],['HI','hydroiodic acid','iodide','I'],['H2S','hydrosulfuric acid','sulfide','S'],['HCN','hydrocyanic acid','cyanide','CN'],['HNO3','nitric acid','nitrate','NO3'],['HNO2','nitrous acid','nitrite','NO2'],['H2SO4','sulfuric acid','sulfate','SO4'],['H2SO3','sulfurous acid','sulfite','SO3'],['H2CO3','carbonic acid','carbonate','CO3'],['H3PO4','phosphoric acid','phosphate','PO4'],['HClO4','perchloric acid','perchlorate','ClO4'],['HClO3','chloric acid','chlorate','ClO3'],['HClO2','chlorous acid','chlorite','ClO2'],['HClO','hypochlorous acid','hypochlorite','ClO'],['HC2H3O2','acetic acid','acetate','C2H3O2']];
/* ---------- Substances with everyday uses, and names for reading aloud ---------- */
Object.assign(NM,{H2O:'water',CO2:'carbon dioxide',CO:'carbon monoxide',NaCl:'sodium chloride',C12H22O11:'sucrose',C6H12O6:'glucose',C8H10N4O2:'caffeine',C9H8O4:'aspirin',NaHCO3:'sodium hydrogen carbonate',CaCO3:'calcium carbonate',NH3:'ammonia',CH4:'methane',C3H8:'propane',C4H10:'butane',C2H6:'ethane',C2H6O:'ethanol',C2H5OH:'ethanol',C8H18:'octane',H2SO4:'sulfuric acid',HCl:'hydrochloric acid',Al2O3:'aluminum oxide',Fe2O3:'iron(III) oxide',KNO3:'potassium nitrate',TiO2:'titanium(IV) oxide',N2O:'dinitrogen monoxide',H2O2:'hydrogen peroxide',C6H8O6:'vitamin C',C13H18O2:'ibuprofen',C8H9NO2:'acetaminophen',MgO:'magnesium oxide',CaO:'calcium oxide',NaOH:'sodium hydroxide',KOH:'potassium hydroxide',O2:'oxygen',H2:'hydrogen',N2:'nitrogen',Cl2:'chlorine',Br2:'bromine',F2:'fluorine',I2:'iodine',O3:'ozone',SO2:'sulfur dioxide',SO3:'sulfur trioxide',HNO3:'nitric acid',NO:'nitrogen monoxide',NO2:'nitrogen dioxide',C2H2:'acetylene',C2H4:'ethylene',C3H6O:'acetone',CH3OH:'methanol',KClO3:'potassium chlorate',KCl:'potassium chloride',AgNO3:'silver nitrate',AgCl:'silver chloride',BaCl2:'barium chloride',BaSO4:'barium sulfate',Na2SO4:'sodium sulfate',PbI2:'lead(II) iodide',KI:'potassium iodide','Pb(NO3)2':'lead(II) nitrate','Ca3(PO4)2':'calcium phosphate','(NH4)2SO4':'ammonium sulfate',NH4NO3:'ammonium nitrate',CaCl2:'calcium chloride',ZnCl2:'zinc chloride',AlCl3:'aluminum chloride',FeCl3:'iron(III) chloride',Na2CO3:'sodium carbonate','Ca(OH)2':'calcium hydroxide','Mg(OH)2':'magnesium hydroxide',H3PO4:'phosphoric acid',KMnO4:'potassium permanganate',CuSO4:'copper(II) sulfate',KHP:'potassium hydrogen phthalate',NaF:'sodium fluoride',MgCl2:'magnesium chloride',PCl3:'phosphorus trichloride',PCl5:'phosphorus pentachloride',P4:'phosphorus',S8:'sulfur',CS2:'carbon disulfide',CCl4:'carbon tetrachloride',NaN3:'sodium azide',Li3N:'lithium nitride',LiOH:'lithium hydroxide',Li2CO3:'lithium carbonate',HF:'hydrogen fluoride',SF6:'sulfur hexafluoride',C6H6:'benzene',C2H4O2:'acetic acid',HC2H3O2:'acetic acid',CaSO4:'calcium sulfate',Cr2O3:'chromium(III) oxide',CuO:'copper(II) oxide',ZnO:'zinc oxide',Na2O:'sodium oxide',NaBr:'sodium bromide'});
