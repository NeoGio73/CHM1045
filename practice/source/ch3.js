'use strict';
/* ============================================================
   Chapter 3 problems
   ============================================================ */
const H='6.63e-34', C_='3.00e8', RH='2.18e-18', hv=6.63e-34, cv=3.00e8, rh=2.18e-18;
const PHYS='Constants: <i>c</i> = 3.00 × 10<sup>8</sup> m/s; <i>h</i> = 6.63 × 10<sup>−34</sup> J·s';
unit('kgu','kg·m<sup>2</sup>/s','kilogram square meters per second'); unit('kgu2','kg·m<sup>2</sup>/s<sup>2</sup>','kilogram square meters per second squared');
const Hs=val(H,'Js',{xu:'J·'+cx('s')}), Cf=o=>over(val(C_,'m',Object.assign({x:1},o||{})),val('1','s',{x:1}));
const lam=sym('λ','wavelength'), nu=sym('ν','frequency'), Es=sym('E','energy');
const nmToM=(L,k)=>[val(L,'nm',{x:1}),'×',over(val('1e-9','m',k?{k:k,l:'meters in 1 nanometer',m:'Nano means 1 × 10<sup>−9</sup>.'}:{}),val('1','nm',{x:1})),'=',res(Number(L)*1e-9,3,'m',{mid:1})];
const mTo=(m)=>N(sigS(m,3)).h;
const NOTM='The wavelength has to be in meters, because the speed of light is in meters per second.';

/* ---------- Energy ---------- */
const MOV=[['An electron','9.11e-31',1.05,8.95,'e6'],['A helium atom','6.65e-27',1.05,2.45,'e3'],['A baseball','0.145',25.5,44.5,''],['A motorcycle with its rider','285',12.5,31.5,''],['A surfer on a board','82.5',5.15,11.5,''],['A nitrogen molecule','4.65e-26',4.15,6.95,'e2'],['A car','1.45e3',11.5,29.5,''],['A golf ball','0.0459',45.5,72.5,'']];
const spd=c=>gN(c[2],c[3])+c[4];
const FIXU=u=>{ const v=Number(u); return sigS(v,3); };
function mkKE(){
  const c=pick(MOV), u=FIXU(spd(c)), m=c[1], E=0.5*Number(m)*Number(u)*Number(u);
  return calcProblem({sub:'ke',key:c[0],question:c[0]+' has a mass of <b>'+N(m).h+' kg</b> and moves at <b>'+N(u).h+' m/s</b>. What is its kinetic energy in joules?',hint:'Kinetic energy is one half of the mass times the speed squared. Square the speed only.',
    parts:[numPart('Kinetic energy','J',E,3,{generic:'Not yet. Use one half × mass × speed squared.',errors:[[2*E,'It looks like the one half was left out.'],[0.5*m*u,'The speed has to be squared.'],[0.25*m*m*u*u,'Square only the speed, not the mass.'],[Math.pow(0.5*m*u,2),'Square only the speed, not the whole product.']]})],
    steps:[{n:'Kinetic energy = ½ × mass × speed squared',e:[over(val('1'),val('2')),'×',val(m,'kg',{k:'a'}),'×',{p:[val(u,'m/s',{k:'b',l:'speed in meters per second'})],pow:2},'=',res(E,3,'J')],b:txt('1 J = 1 kg·m<sup>2</sup>/s<sup>2</sup>, so the units come out in joules.')}]});
}
function mkSpeed(){
  const c=pick(MOV), u0=Number(FIXU(spd(c))), m=c[1], E=sigS(0.5*Number(m)*u0*u0,3), u=Math.sqrt(2*Number(E)/Number(m)), nmv=c[0].charAt(0).toLowerCase()+c[0].slice(1);
  return calcProblem({sub:'speed',key:c[0],question:'How fast is '+nmv+' moving if its mass is <b>'+N(m).h+' kg</b> and its kinetic energy is <b>'+N(E).h+' J</b>?',hint:'Solve kinetic energy = ½ × mass × speed squared for the speed: double the energy, divide by the mass, and take the square root.',
    parts:[numPart('Speed','m/s',u,3,{unitW:'meters per second',generic:'Not yet. Speed is the square root of (2 × energy ÷ mass).',errors:[[u*u,'That is the speed squared. Take the square root.'],[u/Math.SQRT2,'It looks like the 2 was left out.'],[u/2,'Double the energy, rather than halving it.']]})],
    steps:[{n:'Solve for the speed',e:[sym('speed'),'=',{r:[over([val('2'),'×',val(E,'J',{k:'a'})],val(m,'kg',{k:'b'}))]},'=',res(u,3,'m/s')],b:txt('1 J = 1 kg·m<sup>2</sup>/s<sup>2</sup>. Dividing by kilograms leaves m<sup>2</sup>/s<sup>2</sup>, and the square root is m/s.')}]});
}
const KPB={q:'Is each one kinetic energy or potential energy?',min:2,opts:[['k','Kinetic energy'],['p','Potential energy']],hint:'Is the energy there because something is moving, or because of where it is or how it is held together?',rule:ul(['<b>Kinetic:</b> the energy of motion. Thermal energy is one form of it.','<b>Potential:</b> stored energy, from position or from attraction and repulsion. Chemical energy is one form of it.']),
  items:[['A skateboarder rolls along a flat path','k','The skateboarder is moving.'],['Gas molecules fly around a room','k','The molecules are moving.'],['The random motion of particles in a hot cup of coffee','k','Thermal energy is the motion of particles.'],['An electron moves through a wire','k','The electron is moving.'],['Water is held behind a dam','p','Its height stores energy.'],['A battery sits on a shelf','p','Its chemicals store energy.'],['A sandwich has 500 Calories','p','The energy is stored in chemical bonds.'],['A proton and an electron are held apart','p','Opposite charges attract, so their positions store energy.'],['A stretched rubber band is held still','p','Stretching it stores energy.'],['A roller coaster stops for a moment at the very top','p','It is not moving, but its height stores energy.']]};
function mkCoul(){
  let a,b,A,B,r; for(;;){ a=[pick([1,2,3]),-pick([1,2,3])]; b=[pick([1,2]),-pick([1,2])]; A=100*rint(1,4); B=100*rint(1,4); r=(a[0]*-a[1]/A)/(b[0]*-b[1]/B); if(Math.abs(r-1)>0.2&&a[0]*-a[1]!==b[0]*-b[1]) break; }
  const c=x=>Math.abs(x)+(x>0?'+':'−'), P=a[0]*-a[1], Q=b[0]*-b[1];
  return calcProblem({sub:'coul',key:'coul',note:null,question:'Pair 1 has charges of <b>'+c(a[0])+'</b> and <b>'+c(a[1])+'</b>, <b>'+A+' pm</b> apart. Pair 2 has charges of <b>'+c(b[0])+'</b> and <b>'+c(b[1])+'</b>, <b>'+B+' pm</b> apart. How many times as large is the electrostatic energy of attraction in pair 1 as in pair 2?',hint:'Electrostatic energy depends on the product of the charges divided by the distance between them. Find that for each pair, then compare.',
    parts:[numPart('Pair 1 ÷ pair 2','',r,null,{abs:0.02*r,show:String(Number(r.toPrecision(3))),unitW:'times',generic:'Not yet. For each pair, multiply the charges and divide by the distance.',errors:[[1/r,'That is pair 2 divided by pair 1. Turn it over.'],[P/Q,'That compares only the charges. Divide by the distances as well.'],[(P/(A*A))/(Q/(B*B)),'Energy depends on the distance, not on the distance squared. The square goes with force.'],[P*A/(Q*B),'A larger distance makes the energy smaller, so divide by the distance.']]})],
    steps:[{n:'Compare charge × charge ÷ distance',a:'The signs show attraction, so compare sizes only.',e:[over([val(a[0]),'×',val(-a[1],'',{k:'a',l:'size of the negative charge in pair 1'})],val(A,'pm',{k:'b',x:1})),'×',over(val(B,'pm',{x:1}),[val(b[0]),'×',val(-b[1],'',{k:'c',l:'size of the negative charge in pair 2'})]),'=',res(r,0,'',{txt:String(Number(r.toPrecision(3)))})]}],
    sense:'Larger charges and shorter distances both make the attraction stronger.'});
}

/* ---------- Light ---------- */
const VIS=[['A green laser pointer','nm',515,535],['A sodium street lamp','nm',588,590],['A red traffic light','nm',625,690],['A blue LED','nm',452,478],['A violet laser in a disc player','nm',404,406]];
const LWAV=[['green laser pointer','nm',521,543],['sodium street lamp','nm',588,590],['red traffic light','nm',625,689],['blue LED','nm',452,479],['violet laser','nm',402,411],['tanning lamp','nm',315,389],['germ-killing ultraviolet lamp','nm',251,257],['medical X-ray tube','nm',0.0215,0.0985],['TV remote control','nm',921,959]];
const lw=()=>{ const c=pick(LWAV); let s; for(let i=0;i<200;i++){ s=gN(c[2],c[3]); if(s) break; } return {n:c[0],s}; };
function mkL2F(){
  const w=lw(), L=Number(w.s)*1e-9, f=cv/L;
  return calcProblem({sub:'lf',key:w.n,question:'Light from a '+w.n+' has a wavelength of <b>'+w.s+' nm</b>. What is its frequency?',hint:'Wavelength × frequency = the speed of light. '+NOTM,facts:'<i>c</i> = 3.00 × 10<sup>8</sup> m/s',
    parts:[numPart('Frequency','Hz',f,3,{generic:'Not yet. Divide the speed of light by the wavelength in meters.',errors:[[cv/Number(w.s),NOTM+' Convert nanometers first.'],[L/cv,'That is upside down. Divide the speed of light by the wavelength.'],[L*cv,'It looks like you multiplied. Divide the speed of light by the wavelength.']]})],
    steps:[{n:'Wavelength in meters',e:nmToM(w.s,'a')},{n:'Frequency = speed of light ÷ wavelength',e:[nu,'=',over(val(C_,'m',{x:1,k:'b',l:'speed of light'}),val('1','s')),'×',over(val('1'),val(sigS(L,3),'m',{x:1})),'=',res(f,3,'Hz')]}],sense:'Light waves are very short, so an enormous number of them pass each second.'});
}
const FS=[['An FM radio station broadcasts at {}.','m',0.885e8,1.075e8,'m'],['A microwave oven runs at {}.','cm',2.44e9,2.46e9,'cm'],['A Wi-Fi router sends a signal at {}.','cm',5.15e9,5.85e9,'cm'],['A yellow light has a frequency of {}.','nm',5.05e14,5.25e14,'nm'],['A blue light has a frequency of {}.','nm',6.15e14,6.65e14,'nm'],['An ultraviolet lamp has a frequency of {}.','nm',8.05e14,1.19e15,'nm']];
function mkF2L(){
  const c=pick(FS), f=sigS(c[2]+(c[3]-c[2])*Math.random(),3), L=cv/Number(f), k={m:1,cm:1e-2,nm:1e-9}[c[1]], A=L/k;
  const st=[{n:'Wavelength = speed of light ÷ frequency',e:[lam,'=',over(val(C_,'m',{k:'a',l:'speed of light'}),val('1','s',{x:1})),'×',over(val('1','s',{x:1}),val(f,'',{k:'b',l:'frequency',m:'Use the frequency from the question.'})),'=',res(L,3,'m',{mid:c[1]!=='m'})]}];
  if(c[1]!=='m') st.push({n:'Convert the unit',e:[val(sigS(L,3),'m',{x:1}),'×',over(val('1',c[1]),val(c[1]==='nm'?'1e-9':'1e-2','m',{k:'c',x:1})),'=',res(A,3,c[1])]});
  return calcProblem({sub:'fl',key:c[0],question:c[0].replace('{}','<b>'+N(f).h+' s<sup>−1</sup></b>')+' What is its wavelength in '+uw(c[1])+'?',facts:'<i>c</i> = 3.00 × 10<sup>8</sup> m/s',hint:'Wavelength × frequency = the speed of light, so divide the speed of light by the frequency. The answer comes out in meters.',
    parts:[numPart('Wavelength',c[1],A,3,{generic:'Not yet. Divide the speed of light by the frequency'+(c[1]==='m'?'.':', then convert meters to '+uw(c[1])+'.'),errors:[[L,'That is in meters. Convert it to '+uw(c[1])+'.'],[L*k,'The last conversion went the wrong way. There are many '+uw(c[1])+' in a meter.'],[Number(f)/cv,'That is upside down. Divide the speed of light by the frequency.']]})],steps:st});
}
const REG=[['gamma','Gamma rays'],['x','X rays'],['uv','Ultraviolet'],['vis','Visible'],['ir','Infrared'],['mw','Microwaves'],['rad','Radio waves']];
const REGV={gamma:['nm',0.0012,0.0085],x:['nm',0.05,1.9],uv:['nm',105,345],vis:['nm',425,675],ir:['um',1.5,95],mw:['cm',0.5,12],rad:['m',2.5,350]};
function mkOrder(){
  const L=shuffle(REG).slice(0,4), ix=x=>REG.indexOf(x), by=pick(['w','f','e']), top=L.slice().sort((a,b)=>by==='w'?ix(b)-ix(a):ix(a)-ix(b))[0], low=L.slice().sort((a,b)=>by==='w'?ix(a)-ix(b):ix(b)-ix(a))[0];
  const what={w:'longest wavelength',f:'highest frequency',e:'most energy in each photon'}[by];
  return mcProblem({sub:'order',key:'order',question:'Which kind of light has the <b>'+what+'</b>?',opts:[top].concat(L.filter(x=>x!==top)).map(x=>[x[1],x===top?'':x===low?'That one is at the opposite end. Short wavelength goes with high frequency and high energy.':'Not that one. Put all four in order first.']),hint:'From short wavelength to long: gamma, X rays, ultraviolet, visible, infrared, microwaves, radio.',hint2:'Short wavelength means high frequency and high energy. Long wavelength means low frequency and low energy.',
    sol:['<b>Put them in order.</b> From short wavelength to long: '+L.slice().sort((a,b)=>ix(a)-ix(b)).map(x=>x[1].charAt(0)==='X'?x[1]:x[1].toLowerCase()).join(', ')+'.','<b>Choose.</b> '+(by==='w'?'The longest wavelength is at the radio end':'High '+(by==='f'?'frequency':'energy')+' goes with short wavelength, at the gamma end')+': <b>'+top[1]+'</b>.']});
}
function mkRegion(){
  const L=shuffle(REG).slice(0,4).map(r=>{ const v=REGV[r[0]], s=sigS(v[1]+(v[2]-v[1])*Math.random(),2); return [N(s).h+' '+uh(v[0]),r[0],r[1]+': the wavelength is in the usual range for this kind of light.']; });
  const P=makeBank('light','region',{q:'Which kind of light has each wavelength?',keep:true,opts:REG,items:L,hint:'Visible light runs from about 400 nm to 700 nm. Decide whether the wavelength is shorter or longer than that, and by how much.',
    rule:ul(['<b>Gamma:</b> below about 0.01 nm. <b>X rays:</b> about 0.01 nm to 10 nm.','<b>Ultraviolet:</b> about 10 nm to 400 nm. <b>Visible:</b> 400 nm to 700 nm.','<b>Infrared:</b> 700 nm to about 1 mm.','<b>Microwaves:</b> about 1 mm to 1 m. <b>Radio:</b> longer than about 1 m.'])}); return P;
}

/* ---------- Quantum theory ---------- */
const EofL=(L,ks)=>[Es,'=',val(H,'Js',Object.assign({xu:'J·'+cx('s')},ks?{k:ks[0],l:'Planck’s constant'}:{})),'×',over(val(C_,'m',Object.assign({x:1},ks?{k:ks[1],l:'speed of light'}:{})),val('1','s',{x:1})),'×',over(val('1'),val(sigS(L,3),'m',{x:1}))];
function mkPh(){
  const w=lw(), L=Number(w.s)*1e-9, E=hv*cv/L;
  return calcProblem({sub:'pl',key:w.n,facts:PHYS,question:'Light from a '+w.n+' has a wavelength of <b>'+w.s+' nm</b>. What is the energy of one photon?',hint:'The energy of a photon is Planck’s constant times the speed of light, divided by the wavelength in meters.',
    parts:[numPart('Energy of one photon','J',E,3,{generic:'Not yet. Multiply <i>h</i> by <i>c</i> and divide by the wavelength in meters.',errors:[[hv*cv/Number(w.s),NOTM+' Convert nanometers first.'],[cv/L,'That is the frequency. Multiply it by Planck’s constant.'],[hv*cv*L,'It looks like you multiplied by the wavelength. Divide by it.'],[hv/L,'The speed of light seems to be missing.']]})],
    steps:[{n:'Wavelength in meters',e:nmToM(w.s,'a')},{n:'Energy of one photon',e:EofL(L,['b','c']).concat(['=',res(E,3,'J')])}],sense:'One photon carries a tiny amount of energy, so a very small number is right.'});
}
function mkPf(){
  const c=pick(FS), f=sigS(c[2]+(c[3]-c[2])*Math.random(),3), E=hv*Number(f);
  return calcProblem({sub:'pf',key:c[0],facts:'<i>h</i> = 6.63 × 10<sup>−34</sup> J·s',question:c[0].replace('{}','<b>'+N(f).h+' s<sup>−1</sup></b>')+' What is the energy of one of its photons?',hint:'The energy of a photon is Planck’s constant times the frequency.',
    parts:[numPart('Energy of one photon','J',E,3,{generic:'Not yet. Multiply Planck’s constant by the frequency.',errors:[[hv/Number(f),'Multiply by the frequency rather than dividing.'],[cv/Number(f),'That is the wavelength. The energy is Planck’s constant times the frequency.']]})],
    steps:[{n:'Energy = Planck’s constant × frequency',e:[Es,'=',val(H,'Js',{k:'a',l:'Planck’s constant',xu:'J·'+cx('s')}),'×',over(val(f,'',{k:'b',l:'frequency',m:'Use the frequency from the question.'}),val('1','s',{x:1})),'=',res(E,3,'J')]}]});
}
function mkPmol(){
  const w=lw(), L=Number(w.s)*1e-9, E=hv*cv/L, A=E*6.022e23/1000;
  return calcProblem({sub:'pmol',key:w.n,facts:PHYS,question:'What is the energy, in kilojoules, of <b>one mole of photons</b> from a '+w.n+' with a wavelength of <b>'+w.s+' nm</b>?',hint:'Find the energy of one photon first. Then multiply by Avogadro’s number, and change joules to kilojoules.',
    parts:[numPart('Energy of one mole of photons','kJmol',A,3,{generic:'Not yet. Energy of one photon × 6.022 × 10<sup>23</sup>, then divide by 1000.',errors:[[A*1000,'That is in joules. Divide by 1000 to get kilojoules.'],[E,'That is the energy of one photon, in joules. A mole is 6.022 × 10<sup>23</sup> photons.'],[E/1000,'That is the energy of one photon, in kilojoules. Multiply by Avogadro’s number.']]})],
    steps:[{n:'Wavelength in meters',e:nmToM(w.s,'a')},{n:'Energy of one photon',e:EofL(L).concat(['=',res(E,3,'J',{mid:1})])},{n:'Energy of one mole',e:[over(val(sigS(E,4),'J',{x:1}),val('1','photon1',{x:1})),'×',over(val(AV,'photon',{x:1,k:'b',l:'photons in one mole'}),val('1','mol')),'×',over(val('1','kJ'),val('1000','J',{x:1,k:'c'})),'=',res(A,3,'kJmol')]}],
    sense:A>2000?'High-energy light like this carries far more than the energy of a chemical bond, a few hundred kJ/mol. That is why it can do damage.':'Chemical bonds take a few hundred kJ/mol to break, so this is '+(A>300?'enough to break some bonds.':'less than most bonds need.')});
}
function mkNph(){
  const w=pick([['A green laser pointer','532'],['A red laser in a barcode scanner','655'],['A violet laser','405'],['An eye surgery laser','193']]), L=Number(w[1])*1e-9, E=hv*cv/L, P=gN(1.05,9.75)+'e-3', n=Number(P)/E;
  return calcProblem({sub:'nph',key:w[0],facts:PHYS,question:w[0]+' with a wavelength of <b>'+w[1]+' nm</b> gives off a pulse of <b>'+N(P).h+' J</b>. How many photons are in the pulse?',hint:'Find the energy of one photon. Then ask how many of them add up to the pulse.',
    parts:[numPart('Photons in the pulse','photon',n,3,{generic:'Not yet. Divide the energy of the pulse by the energy of one photon.',errors:[[1/n,'That is upside down. Divide the pulse by the energy of one photon.'],[E,'That is the energy of one photon. Now divide the pulse by it.'],[Number(P)*E,'It looks like you multiplied. Divide the pulse by the energy of one photon.']]})],
    steps:[{n:'Wavelength in meters',e:nmToM(w[1],'a')},{n:'Energy of one photon',e:EofL(L).concat(['=',res(E,3,'J',{mid:1})])},{n:'Number of photons',e:[val(P,'J',{x:1,k:'b',l:'energy of the pulse'}),'×',over(val('1','photon1'),val(sigS(E,4),'J',{x:1})),'=',res(n,3,'photon')]}],sense:'Each photon is tiny, so even a weak pulse holds an enormous number of them.'});
}
const WF=[['cesium','3.43e-19'],['potassium','3.68e-19'],['sodium','4.41e-19'],['calcium','4.60e-19'],['magnesium','5.86e-19'],['zinc','6.94e-19'],['silver','7.43e-19']];
function mkPE(){
  let m,L,E,K; for(;;){ m=pick(WF); L=gN(155,480); E=hv*cv/(Number(L)*1e-9); K=E-Number(m[1]); if(K>0.6e-19&&K<9e-19&&Math.abs(K-Number(m[1]))>0.3e-19) break; }
  const e4=sigS(E,4), W4=Number(m[1])/1e-19;
  return calcProblem({sub:'pe',key:m[0],facts:PHYS,question:'Light with a wavelength of <b>'+L+' nm</b> shines on '+m[0]+' metal, which has a work function of <b>'+N(m[1]).h+' J</b>. What is the kinetic energy of the electrons that are ejected?',hint:'Each photon gives its energy to one electron. Part of it pays the cost of leaving the metal, the work function. The rest is kinetic energy.',
    parts:[numPart('Energy of one photon','J',E,3,{generic:'Not yet. Use <i>hc</i> divided by the wavelength in meters.',errors:[[hv*cv/Number(L),NOTM+' Convert nanometers first.'],[cv/(Number(L)*1e-9),'That is the frequency. Multiply it by Planck’s constant.']]}),numPart('Kinetic energy of an electron','J',K,3,{dec:undefined,abs:Math.max(0.012*K,0.006e-19*1.2),sfWhy:'',generic:'Not yet. Subtract the work function from the energy of the photon.',errors:[[E+Number(m[1]),'Subtract the work function. It is the cost of leaving the metal.'],[E,'That is the energy of the whole photon. Subtract the work function.']]})],
    steps:[{n:'Wavelength in meters',e:nmToM(L,'a')},{n:'Energy of one photon',e:EofL(Number(L)*1e-9).concat(['=',res(E,4,'J',{mid:1})])},{n:'Subtract the work function',e:[val(e4,'J'),'−',val(m[1],'J',{k:'b',l:'work function'}),'=',res(K,3,'J')]}],sense:'The photon has more energy than the work function, so electrons do come out, with a little energy to spare.'});
}
function mkThr(){
  const m=pick(WF), L=hv*cv/Number(m[1]), A=L*1e9;
  return calcProblem({sub:'thr',key:m[0],facts:PHYS,question:'The work function of '+m[0]+' is <b>'+N(m[1]).h+' J</b>. What is the longest wavelength of light, in nanometers, that can eject an electron?',hint:'At the longest wavelength, a photon has just enough energy: exactly the work function. Solve <i>E</i> = <i>hc</i>/λ for λ.',
    parts:[numPart('Longest wavelength','nm',A,3,{note:null,generic:'Not yet. Divide <i>hc</i> by the work function, then change meters to nanometers.',errors:[[L,'That is in meters. Convert it to nanometers.'],[Number(m[1])/hv,'That is the lowest frequency. The question asks for a wavelength.']]})],
    steps:[{n:'Solve for the wavelength',e:[lam,'=',val(H,'Js',{xu:cx('J·s'),k:'a',l:'Planck’s constant'}),'×',over(val(C_,'m',{k:'b',l:'speed of light'}),val('1','s',{x:1})),'×',over(val('1'),val(m[1],'J',{x:1})),'=',res(L,3,'m',{mid:1})]},{n:'Convert to nanometers',e:[val(sigS(L,4),'m',{x:1}),'×',over(val('1','nm'),val('1e-9','m',{x:1,k:'c'})),'=',res(A,3,'nm')]}],
    sense:A>400&&A<700?'This is visible light. Any longer wavelength ejects nothing, however bright it is.':A<400?'This is ultraviolet light, so visible light cannot eject electrons from '+m[0]+', however bright it is.':'Any longer wavelength ejects nothing, however bright it is.'});
}

/* ---------- Bohr ---------- */
const diffT=(nf,ni,ks)=>({p:[over(val('1'),val(nf,'',{pow:2,k:ks&&ks[0],l:'final n'})),'−',over(val('1'),val(ni,'',{pow:2,k:ks&&ks[1],l:'initial n'}))]});
const BOHR='Constant: 2.18 × 10<sup>−18</sup> J for hydrogen';
const levels=(ni,nf)=>{ const y=n=>n===7?30:30+170*(1/(n*n)), Y=n=>210-(1-1/(n*n))*180; let s=''; [1,2,3,4,5,6].forEach(n=>{ s+=L_(60,Y(n),250,Y(n),'#003087',2)+(n===4?T_(258,Y(n)+3,'n = 4',{a:'start',s:13}):n<4?T_(52,Y(n)+5,'n = '+n,{a:'end',s:13}):''); });
  const up=nf>ni, x=155, a=Y(ni), b=Y(nf), c=up?'#8A5A00':'#B3261E'; s+=L_(x,a,x,b+(up?8:-8),c,3)+'<path d="M'+(x-6)+' '+(b+(up?10:-10))+'L'+(x+6)+' '+(b+(up?10:-10))+'L'+x+' '+b+'Z" fill="'+c+'"/>'; return svg(305,225,'Energy levels of hydrogen, with an arrow from n equals '+ni+' to n equals '+nf,s); };
function jump(maxN){ let a,b; do{ a=rint(1,maxN); b=rint(1,maxN); }while(a===b); return [a,b]; }
function mkDE(){
  const [ni,nf]=jump(5), d=1/(nf*nf)-1/(ni*ni), E=-rh*d;
  return calcProblem({sub:'de',key:ni+'-'+nf,facts:BOHR,fig:levels(ni,nf),question:'What is the energy change, Δ<i>E</i>, when the electron in a hydrogen atom goes from <b><i>n</i> = '+ni+'</b> to <b><i>n</i> = '+nf+'</b>? Include the sign.',hint:'Find 1/<i>n</i><sup>2</sup> for the final level and subtract 1/<i>n</i><sup>2</sup> for the initial level. Then multiply by −2.18 × 10<sup>−18</sup> J.',
    parts:[numPart('ΔE','J',E,3,{sfWhy:'the same as the constant',generic:'Not yet. Final level first, then initial level, inside the parentheses.',errors:[[-E,'The size is right, but the sign is not. '+(E<0?'The electron drops to a lower level, so the atom loses energy.':'The electron climbs to a higher level, so the atom gains energy.')],[-rh*(1/nf-1/ni),'Square each <i>n</i> before you divide.']]})],
    steps:[{n:'Energy change',e:[sym('ΔE','the change in energy'),'=','−',val(RH,'J',{k:'c',l:'constant for hydrogen in joules'}),'×',diffT(nf,ni,['a','b']),'=',res(E,3,'J')]}],sense:E<0?'The electron drops, so energy leaves the atom as a photon. The sign should be negative, and it is.':'The electron climbs, so the atom takes in energy. The sign should be positive, and it is.'});
}
function mkBL(){
  const [nf,ni]=pick([[1,2],[1,3],[1,4],[2,3],[2,4],[2,5],[2,6],[3,4],[3,5],[3,6]]), d=1/(nf*nf)-1/(ni*ni), E=rh*d, L=hv*cv/E, A=L*1e9, reg=A<400?'ultraviolet':A<700?'visible':'infrared';
  return calcProblem({sub:'bl',key:ni+'-'+nf,facts:PHYS+'; 2.18 × 10<sup>−18</sup> J for hydrogen',fig:levels(ni,nf),question:'What wavelength of light, in nanometers, does a hydrogen atom give off when its electron drops from <b><i>n</i> = '+ni+'</b> to <b><i>n</i> = '+nf+'</b>?',hint:'Two steps. First find the size of the energy change. That is the energy of the photon, so use it in λ = <i>hc</i>/<i>E</i>.',
    parts:[numPart('Wavelength','nm',A,3,{sfWhy:'the same as the constants',generic:'Not yet. Find the energy of the photon first, then the wavelength.',errors:[[L,'That is in meters. Convert it to nanometers.'],[hv*cv/(rh*(1/nf-1/ni))*1e9,'Square each <i>n</i> before you divide.']]}),choicePart('This light is',reg,[['ultraviolet','Ultraviolet'],['visible','Visible'],['infrared','Infrared']],{errs:{ultraviolet:'Ultraviolet is shorter than 400 nm.',visible:'Visible light runs from about 400 nm to 700 nm.',infrared:'Infrared is longer than 700 nm.'}})],
    steps:[{n:'Energy of the photon',e:[Es,'=',val(RH,'J'),'×',diffT(nf,ni,['a','b']),'=',res(E,3,'J',{mid:1})]},{n:'Wavelength',e:[lam,'=',val(H,'Js',{xu:cx('J·s'),k:'c',l:'Planck’s constant'}),'×',over(val(C_,'m',{k:'d',l:'speed of light'}),val('1','s',{x:1})),'×',over(val('1'),val(sigS(E,4),'J',{x:1})),'=',res(L,3,'m',{mid:1})]},{n:'In nanometers',e:[val(sigS(L,4),'m',{x:1}),'×',over(val('1','nm'),val('1e-9','m',{x:1})),'=',res(A,3,'nm')]}],
    sense:'Drops to <i>n</i> = '+nf+' are '+{1:'the largest drops, and give ultraviolet light',2:'medium-sized drops. Most of these lines are visible',3:'small drops, and give infrared light'}[nf]+'.'});
}
function mkEA(){
  const L=[]; while(L.length<4){ const j=jump(6); if(!L.some(x=>x[0]===j[0]&&x[1]===j[1])&&!(L.length===3&&new Set(L.map(x=>x[0]>x[1])).size===1&&(j[0]>j[1])===(L[0][0]>L[0][1]))) L.push(j); }
  return makeBank('bohr','ea',{q:'Is light given off or taken in when the electron makes each jump?',min:2,opts:[['e','Given off'],['a','Taken in']],hint:'Down to a smaller <i>n</i>, the atom loses energy. Up to a larger <i>n</i>, it needs energy.',rule:ul(['<b>Down</b> (smaller <i>n</i>): a photon is given off.','<b>Up</b> (larger <i>n</i>): a photon is taken in.']),items:L.map(j=>['From <i>n</i> = '+j[0]+' to <i>n</i> = '+j[1],j[0]>j[1]?'e':'a',j[0]>j[1]?'The electron drops, and a photon carries the energy away.':'The electron climbs, and a photon supplies the energy.'])});
}
function mkLong(){
  let L; for(;;){ L=shuffle([[2,1],[3,1],[3,2],[4,1],[4,2],[4,3],[5,2],[5,3],[5,4],[6,2],[6,3]]).slice(0,4).map(j=>({j,d:1/(j[1]*j[1])-1/(j[0]*j[0])})); const z=L.map(x=>x.d).sort((a,b)=>a-b); if(z[1]/z[0]>1.12&&z[3]/z[2]>1.08) break; }
  const lg=Math.random()<0.5, s=L.slice().sort((a,b)=>lg?a.d-b.d:b.d-a.d), n=x=>'<i>n</i> = '+x.j[0]+' to <i>n</i> = '+x.j[1];
  return mcProblem({sub:'long',key:'long',question:'Which drop in a hydrogen atom gives off light with the <b>'+(lg?'longest':'shortest')+' wavelength</b>?',opts:s.map((x,i)=>[n(x),i===3?'That one is the opposite: it has the '+(lg?'largest':'smallest')+' energy change.':'Not that one. Compare 1/<i>n</i><sup>2</sup> for the two levels in each drop.']),hint:'Long wavelength means a small energy change. The levels are far apart at the bottom and crowd together toward the top.',hint2:'For each drop, find 1/(final <i>n</i>)<sup>2</sup> − 1/(initial <i>n</i>)<sup>2</sup>. The '+(lg?'smallest':'largest')+' one is the answer.',
    sol:['<b>Compare the energy changes.</b> The energy goes with 1/<i>n</i><sup>2</sup> (final) − 1/<i>n</i><sup>2</sup> (initial): '+s.map(x=>n(x)+', '+x.d.toFixed(3)).join('; ')+'.','<b>Choose.</b> '+(lg?'The smallest energy gives the longest wavelength':'The largest energy gives the shortest wavelength')+': <b>'+n(s[0])+'</b>.']});
}

/* ---------- Matter waves ---------- */
function mkDB(){
  const c=pick(MOV), u=FIXU(spd(c)), m=c[1], L=hv/(Number(m)*Number(u)), small=Number(m)>1e-20;
  return calcProblem({sub:'db',key:c[0],facts:'<i>h</i> = 6.63 × 10<sup>−34</sup> kg·m<sup>2</sup>/s, the same as J·s',question:c[0]+' has a mass of <b>'+N(m).h+' kg</b> and moves at <b>'+N(u).h+' m/s</b>. What is its de Broglie wavelength?',hint:'The de Broglie wavelength is Planck’s constant divided by mass times speed.',
    parts:[numPart('Wavelength','m',L,3,{generic:'Not yet. Divide Planck’s constant by the product of mass and speed.',errors:[[hv*Number(u)/Number(m),'Both mass and speed go on the bottom.'],[hv*Number(m)*Number(u),'Divide by mass times speed, rather than multiplying.'],[1/L,'That is upside down. Planck’s constant goes on top.']]})],
    steps:[{n:'Wavelength = h ÷ (mass × speed)',e:[lam,'=',over(val(H,'kgu',{k:'a',l:'Planck’s constant',xu:cx('kg')+'·m<sup>2</sup>/'+cx('s')}),[val(m,'kg',{x:1,k:'b'}),'×',val(u,'m/s',{xu:'m/'+cx('s'),k:'c',l:'speed'})]),'=',res(L,3,'m')]}],
    sense:small?'This is far smaller than an atom, or even a nucleus. For everyday objects, the wave is too small to notice.':'This is '+(L>5e-11&&L<1e-9?'about the size of an atom, which is why matter waves matter for something this light.':'a size that can be measured, which is why matter waves matter for something this light.')});
}
function mkDBu(){
  const c=pick([['an electron','9.11e-31',0.105,0.985],['a neutron','1.67e-27',0.105,0.485],['a proton','1.67e-27',0.105,0.385]]), Ln=gN(c[2],c[3]), L=Number(Ln)*1e-9, u=hv/(Number(c[1])*L);
  return calcProblem({sub:'dbu',key:c[0],facts:'<i>h</i> = 6.63 × 10<sup>−34</sup> kg·m<sup>2</sup>/s',question:'How fast does '+c[0]+', mass <b>'+N(c[1]).h+' kg</b>, have to move to have a wavelength of <b>'+Ln+' nm</b>?',hint:'Solve λ = <i>h</i>/(mass × speed) for the speed. The wavelength has to be in meters.',
    parts:[numPart('Speed','m/s',u,3,{unitW:'meters per second',generic:'Not yet. Divide Planck’s constant by the product of mass and wavelength.',errors:[[hv/(Number(c[1])*Number(Ln)),'Convert the wavelength to meters first.'],[hv*L/Number(c[1]),'The wavelength goes on the bottom, with the mass.']]})],
    steps:[{n:'Wavelength in meters',e:nmToM(Ln,'a')},{n:'Speed = h ÷ (mass × wavelength)',e:[sym('speed'),'=',over(val(H,'kgu',{k:'b',l:'Planck’s constant',xu:cx('kg')+'·m<sup>2</sup>/s'}),[val(c[1],'kg',{x:1,k:'c'}),'×',val(sigS(L,3),'m')]),'=',res(u,3,'m/s')]}],b:''});
}
function mkHU(){
  const c=pick([['an electron','9.11e-31',1,1.05,9.75,['e4','e5','e6']],['a proton','1.67e-27',1,1.05,9.75,['e1','e2','e3']],['a baseball','0.145',1,1.05,9.75,['e-2','e-1']]]), du=sigS(Number(gN(c[3],c[4])+pick(c[5])),3), dx=hv/(4*Math.PI*Number(c[1])*Number(du));
  return calcProblem({sub:'hu',key:c[0],facts:'<i>h</i> = 6.63 × 10<sup>−34</sup> kg·m<sup>2</sup>/s',question:'The speed of '+c[0]+', mass <b>'+N(c[1]).h+' kg</b>, is known to within <b>'+N(du).h+' m/s</b>. What is the smallest possible uncertainty in its position?',hint:'The uncertainty in position times the uncertainty in momentum is at least <i>h</i>/4π. The uncertainty in momentum is mass times the uncertainty in speed.',
    parts:[numPart('Smallest uncertainty in position','m',dx,3,{generic:'Not yet. Divide <i>h</i> by 4π, by the mass, and by the uncertainty in speed.',errors:[[dx*4*Math.PI,'It looks like the 4π was left out.'],[dx*Math.PI,'Divide by 4π, not only by 4.'],[dx*4,'Divide by 4π, not only by π.'],[dx*16*Math.PI*Math.PI/4/4,'Put the π on the bottom, with the 4.'],[1/dx,'That is upside down. Planck’s constant goes on top.']]})],
    steps:[{n:'Smallest uncertainty in position',e:[sym('Δx','the uncertainty in position'),'=',over(val(H,'kgu',{k:'a',l:'Planck’s constant',xu:cx('kg')+'·m<sup>2</sup>/'+cx('s')}),[val('4'),'×',PI,'×',val(c[1],'kg',{x:1,k:'b'}),'×',val(du,'m/s',{xu:'m/'+cx('s'),k:'c',l:'uncertainty in speed'})]),'=',res(dx,3,'m')]}],
    sense:c[0]==='a baseball'?'This is unimaginably small. For everyday objects, the uncertainty principle makes no difference.':'An atom is about 1 × 10<sup>−10</sup> m across, so this is '+(dx>2e-10?'larger than an atom':dx>4e-11?'about the size of an atom':'smaller than an atom')+'. '+(dx>4e-11?'We cannot say exactly where the particle is.':'')});
}
const QMB={q:'Which idea does each statement describe?',opts:[['b','Bohr’s model'],['d','De Broglie’s hypothesis'],['h','Uncertainty principle'],['s','Schrödinger’s equation']],keep:true,hint:'Look for the key word: fixed circles, wave, both at once, or probability.',rule:ul(['<b>Bohr:</b> electrons in fixed circular orbits.','<b>De Broglie:</b> moving matter behaves like a wave.','<b>Heisenberg’s uncertainty principle:</b> position and momentum cannot both be known exactly.','<b>Schrödinger:</b> an equation whose answers give the probability of finding the electron.']),
  items:[['An electron travels around the nucleus in one of a set of circles','b','It works for hydrogen and other one-electron ions, but not for larger atoms.'],['An electron gives off a photon when it drops from one allowed orbit to a lower one','b','This explained the lines of hydrogen.'],['A beam of electrons can be diffracted, as light can','d','Moving particles have wavelengths.'],['Wavelength equals Planck’s constant divided by mass times speed','d','This gives any moving object a wavelength.'],['The better you know where an electron is, the less you know about its momentum','h','The two uncertainties multiply to at least <i>h</i>/4π.'],['An exact path for an electron cannot be drawn','h','A path needs an exact position and an exact momentum at once.'],['Its solutions describe orbitals','s','Each wave function describes an orbital.'],['It gives the probability of finding the electron in a region of space','s','The probability comes from the square of the wave function.']]};

/* ---------- Quantum numbers and orbitals ---------- */
const LL='spdf', ell='<i>ℓ</i>', mls='<i>m<sub>ℓ</sub></i>', mss='<i>m<sub>s</sub></i>', pm1=x=>x>0?'+'+x:minus(x);
function qset(kind){
  let n,l,m,s=pick(['+½','−½']); 
  if(kind==='l'){ n=rint(1,4); l=n+(Math.random()<0.7?0:1); m=rint(-Math.min(l,2),Math.min(l,2)); }
  else if(kind==='m'){ n=rint(1,4); l=rint(0,n-1); m=pick([-1,1])*(l+1); }
  else if(kind==='s'){ n=rint(1,4); l=rint(0,n-1); m=rint(-l,l); s=pick(['0','+1','−1']); }
  else { n=rint(1,5); l=rint(0,Math.min(3,n-1)); m=rint(-l,l); }
  return {n,l,m,s,kind};
}
function mkAllow(){
  const W={ok:'Allowed',l:ell+' is not allowed',m:mls+' is not allowed',s:mss+' is not allowed'}, ks=shuffle(['ok','l','m','s','ok']).slice(0,3), L=ks.map(qset);
  if(new Set(L.map(x=>[x.n,x.l,x.m,x.s].join())).size<3) return mkAllow();
  const why=x=>x.kind==='ok'?'This is an electron in a '+x.n+LL[x.l]+' orbital.':x.kind==='l'?'With <i>n</i> = '+x.n+', '+ell+' can be '+(x.n===1?'only 0':'0 to '+(x.n-1))+'.':x.kind==='m'?'With '+ell+' = '+x.l+', '+mls+' can be '+(x.l===0?'only 0':'−'+x.l+' to +'+x.l)+'.':mss+' can be only +½ or −½.';
  return makeBank('qn','allow',{q:'Is each set of quantum numbers allowed? If not, which number is the problem?',n:3,min:1,opts:Object.keys(W).map(k=>[k,W[k]]),keep:true,hint:'Check them in order: '+ell+' against <i>n</i>, then '+mls+' against '+ell+', then '+mss+'.',rule:ul([ell+' runs from 0 to <i>n</i> − 1.',mls+' runs from −'+ell+' to +'+ell+'.',mss+' is +½ or −½.']),items:L.map(x=>['<i>n</i> = '+x.n+', '+ell+' = '+x.l+', '+mls+' = '+pm1(x.m)+', '+mss+' = '+x.s,x.kind,why(x)])});
}
function mkName(){
  const n=rint(2,6), l=rint(0,Math.min(3,n-1)), o=n+LL[l], opts=[[o]]; const add=(t,m)=>{ if(!opts.some(x=>x[0]===t)) opts.push([t,m]); };
  add(n+LL[l===3?2:l+1],'The letter goes with '+ell+': 0 is s, 1 is p, 2 is d, 3 is f.'); if(l>0) add(n+LL[l-1],'The letter goes with '+ell+': 0 is s, 1 is p, 2 is d, 3 is f.'); add((n+1)+LL[l],'The number in front is <i>n</i> itself.'); if(opts.length<4) add((n-1)+LL[l],'The number in front is <i>n</i> itself.');
  return mcProblem({sub:'name',key:o,question:'Which subshell has <b><i>n</i> = '+n+'</b> and <b>'+ell+' = '+l+'</b>?',opts:opts.slice(0,4),hint:'The number is <i>n</i>. The letter stands for '+ell+': 0 is s, 1 is p, 2 is d, and 3 is f.',why:'<i>n</i> = '+n+' gives the number, and '+ell+' = '+l+' is the letter '+LL[l]+'. It has '+plural(2*l+1,'orbital')+' and holds up to '+(4*l+2)+' electrons.'});
}
function mkQN(){
  const n=rint(2,6), l=rint(0,Math.min(3,n-1)), k=2*l+1;
  return calcProblem({sub:'qn',key:n+LL[l],question:'For the <b>'+n+LL[l]+'</b> subshell, find each of these.',hint:'The number is <i>n</i>. The letter gives '+ell+': s is 0, p is 1, d is 2, f is 3. Then '+mls+' runs from −'+ell+' to +'+ell+', one value for each orbital.',
    parts:[intPart('The value of <i>n</i>',n),intPart('The value of '+ell,l,{labelW:'The value of l',errors:[[l+1,'Start counting at 0: s is 0, p is 1, d is 2, f is 3.']]}),intPart('Number of orbitals',k,{errors:[[4*l+2,'That is the number of electrons. Each orbital holds two.'],[l,'Count every value of '+mls+' from −'+ell+' to +'+ell+', with 0 included.'],[2*l,'Count 0 as one of the values of '+mls+'.']].filter(e=>e[0]!==k)}),intPart('Most electrons it can hold',2*k,{errors:[[k,'That is the number of orbitals. Each one holds two electrons.']]})],
    steps:[{n:'n and ℓ',g:'Read the number, then turn the letter into a number.',a:'<i>n</i> = <b>'+n+'</b>. The letter '+LL[l]+' means '+ell+' = <b>'+l+'</b>.'},{n:'Orbitals',a:mls+' can be '+Array.from({length:k},(_,i)=>pm1(i-l)).join(', ').replace('+0','0')+'.',e:[val('2'),'×',val(l,'',{k:'a',l:'value of l'}),'+',val('1'),'=',res(k,0,k===1?'orbital':'orbitals')]},{n:'Electrons',e:[val(k,k===1?'orbital':'orbitals',{x:1}),'×',over(val('2','electrons',{k:'b',l:'electrons in each orbital'}),val('1','orbital',{x:1})),'=',res(2*k,0,'electrons')]}]});
}
function mkShell(){
  const n=rint(1,5);
  return calcProblem({sub:'shell',key:'n'+n,question:'For the shell with <b><i>n</i> = '+n+'</b>, find each of these.',hint:'The number of subshells is <i>n</i>. The number of orbitals is <i>n</i><sup>2</sup>. Each orbital holds two electrons.',
    parts:[intPart('Number of subshells',n,{errors:[[n-1,ell+' runs from 0 to <i>n</i> − 1. Count the 0.']]}),intPart('Number of orbitals',n*n,{errors:[[2*n*n,'That is the number of electrons.'],[2*n,'Square <i>n</i>, rather than doubling it.']].filter(e=>e[0]!==n*n)}),intPart('Most electrons it can hold',2*n*n,{errors:[[n*n,'That is the number of orbitals. Each one holds two electrons.']]})],
    steps:[{n:'Subshells',g:'Count the values of ℓ, from 0 to n − 1.',a:ell+' = '+Array.from({length:n},(_,i)=>i).join(', ')+', so there '+(n===1?'is':'are')+' <b>'+n+'</b>'+(n<5?': '+Array.from({length:n},(_,i)=>n+LL[i]).join(', '):'')+'.'},{n:'Orbitals',e:[{p:[val(n,'',{k:'a',l:'value of n'})],pow:2},'=',res(n*n,0,n===1?'orbital':'orbitals')]},{n:'Electrons',e:[val(n*n,n===1?'orbital':'orbitals',{x:1}),'×',over(val('2','electrons',{k:'b',l:'electrons in each orbital'}),val('1','orbital',{x:1})),'=',res(2*n*n,0,'electrons')]}]});
}
function mkNoSub(){
  const bad=pick([['1p',1],['2d',2],['3f',3],['1d',1]]), good=shuffle(['1s','2s','2p','3s','3p','3d','4s','4p','4d','4f','5s','5p','5d','5f','6s','6p']).slice(0,3);
  return mcProblem({sub:'nosub',key:bad[0],question:'Which of these subshells does <b>not</b> exist?',opts:[[bad[0]]].concat(good.map(g=>[g,'That one exists: '+ell+' = '+LL.indexOf(g[1])+' is smaller than <i>n</i> = '+g[0]+'.'])),hint:'The value of '+ell+' has to be smaller than <i>n</i>.',rule:ul(['s ('+ell+' = 0) starts at <i>n</i> = 1.','p ('+ell+' = 1) starts at <i>n</i> = 2.','d ('+ell+' = 2) starts at <i>n</i> = 3.','f ('+ell+' = 3) starts at <i>n</i> = 4.']),why:'With <i>n</i> = '+bad[1]+', '+ell+' can be '+(bad[1]===1?'only 0':'at most '+(bad[1]-1))+', and the letter '+bad[0][1]+' means '+ell+' = '+LL.indexOf(bad[0][1])+'.'});
}
const ORBB={q:'Which kind of orbital does each statement describe?',opts:[['s','s orbital'],['p','p orbital'],['d','d orbital']],hint:'Think of the shape and of how many there are: one s, three p, five d.',rule:ul(['<b>s:</b> a sphere, one in each shell.','<b>p:</b> two lobes, three in each shell from <i>n</i> = 2.','<b>d:</b> most have four lobes, five in each shell from <i>n</i> = 3.']),
  items:[['It is shaped like a sphere','s','An s orbital looks the same from every direction.'],['There is only one of them in each shell','s',ell+' = 0 allows only '+mls+' = 0.'],['It is the only kind in the first shell','s','With <i>n</i> = 1, '+ell+' can be only 0.'],['It has two lobes, on opposite sides of the nucleus','p','The lobes lie along one axis.'],['The three of them point along the x, y, and z axes','p','They are labeled p<sub>x</sub>, p<sub>y</sub>, and p<sub>z</sub>.'],['They first appear in the second shell','p',ell+' = 1 needs <i>n</i> of at least 2.'],['Most of them have four lobes','d','One of the five looks different, with a ring around it.'],['There are five of them in a subshell','d',mls+' runs from −2 to +2.'],['They first appear in the third shell','d',ell+' = 2 needs <i>n</i> of at least 3.']]};

const TITLE='Chapter 3 Practice Problems';
const INTRO='Practice for Chapter 3, Quantum Theory and the Electronic Structure of Atoms. Each section has worked examples and then problems to try. The numbers change every time, so do as many as you like. Nothing here is graded, and nothing you enter is saved or sent.';
const SECTIONS=[
  {id:'energy',label:'Energy',sec:'3.1',lede:'Kinetic energy is the energy of motion. Potential energy is stored, and charged particles store it by where they are.'},
  {id:'light',label:'Light',sec:'3.2',lede:'Every kind of light travels at the same speed. Long waves have low frequency, and short waves have high frequency.'},
  {id:'quantum',label:'Photons',sec:'3.3',lede:'Light comes in packets called photons. The shorter the wavelength, the more energy each photon carries.'},
  {id:'bohr',label:'The hydrogen atom',sec:'3.4',lede:'An electron in hydrogen can have only certain energies. When it drops, the difference leaves as one photon.'},
  {id:'wave',label:'Matter waves',sec:'3.5 and 3.6',lede:'Moving particles also behave like waves. That matters for something as light as an electron, and not at all for a baseball.'},
  {id:'qn',label:'Quantum numbers and orbitals',sec:'3.7 and 3.8',lede:'Four quantum numbers describe each electron. The rules for them decide which orbitals exist and how many electrons fit.'},
  {id:'mixed',label:'Mixed practice',sec:'all sections',lede:'Problems from every section, in random order, as on an exam. Decide what kind of problem it is before you start.'}
];
const KINDS={
  energy:[['ke','Kinetic energy',mkKE,'Section 3.1'],['speed','Speed from kinetic energy',mkSpeed,'Section 3.1'],['coul','Compare electrostatic energies',mkCoul,'Section 3.1'],['kp','Kinetic or potential',()=>makeBank('energy','kp',KPB),'Section 3.1']],
  light:[['lf','Wavelength to frequency',mkL2F,'Section 3.2'],['fl','Frequency to wavelength',mkF2L,'Section 3.2'],['region','Name the kind of light',mkRegion,'Section 3.2'],['order','Compare kinds of light',mkOrder,'Section 3.2']],
  quantum:[['pl','Photon energy from wavelength',mkPh,'Section 3.3'],['pf','Photon energy from frequency',mkPf,'Section 3.3'],['pmol','A mole of photons',mkPmol,'Section 3.3'],['nph','Count the photons',mkNph,'Section 3.3'],['pe','Photoelectric effect',mkPE,'Section 3.3'],['thr','Longest wavelength that works',mkThr,'Section 3.3']],
  bohr:[['de','Energy change',mkDE,'Section 3.4'],['bl','Wavelength of a line',mkBL,'Section 3.4'],['ea','Given off or taken in',mkEA,'Section 3.4'],['long','Compare transitions',mkLong,'Section 3.4']],
  wave:[['db','De Broglie wavelength',mkDB,'Section 3.5'],['dbu','Speed from a wavelength',mkDBu,'Section 3.5'],['hu','Uncertainty principle',mkHU,'Section 3.6'],['qm','Whose idea',()=>makeBank('wave','qm',QMB),'Sections 3.4 to 3.6']],
  qn:[['allow','Allowed or not',mkAllow,'Section 3.7'],['name','Name the subshell',mkName,'Section 3.7'],['qn','Orbitals and electrons in a subshell',mkQN,'Sections 3.7 and 3.8'],['shell','Orbitals and electrons in a shell',mkShell,'Sections 3.7 and 3.8'],['nosub','Which one does not exist',mkNoSub,'Section 3.8'],['orb','s, p, and d orbitals',()=>makeBank('qn','orb',ORBB),'Section 3.8']]
};
const MIX=['energy','light','light','quantum','quantum','bohr','bohr','wave','qn','qn'], EX_TWICE=[];
const REFERENCE='<div class="refeq">'+mrow(q('<i>E</i><sub>k</sub> = ½<i>mu</i><sup>2</sup>'),'kinetic energy equals one half times mass times speed squared.')+mrow(q('<i>c</i> = λν'),'speed of light equals wavelength times frequency.')+mrow(q('<i>E</i> = <i>h</i>ν =')+frac('<i>hc</i>','λ'),'energy equals h times frequency equals the fraction h c over wavelength.')+mrow(q('kinetic energy = <i>h</i>ν − <i>W</i>'),'kinetic energy of an ejected electron equals h times frequency minus the work function.')+mrow(q('Δ<i>E</i> = −2.18 × 10<sup>−18</sup> J')+'<span class="par">(</span>'+frac('1','<i>n</i><sub>f</sub><sup>2</sup>')+'<span class="op">−</span>'+frac('1','<i>n</i><sub>i</sub><sup>2</sup>')+'<span class="par">)</span>','delta E equals minus 2.18 times 10 to the minus 18 joules, times the quantity 1 over final n squared minus 1 over initial n squared.')+mrow(q('λ =')+frac('<i>h</i>','<i>mu</i>'),'wavelength equals h over the product of mass and speed.')+mrow(q('Δ<i>x</i> · <i>m</i>Δ<i>u</i> ≥')+frac('<i>h</i>','4π'),'uncertainty in position times mass times uncertainty in speed is at least h over 4 pi.')+'</div><p><i>c</i> = 3.00 × 10<sup>8</sup> m/s. <i>h</i> = 6.63 × 10<sup>−34</sup> J·s. 1 J = 1 kg·m<sup>2</sup>/s<sup>2</sup>.</p>';
