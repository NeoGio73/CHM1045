// Builds each lab page as one self-contained file: node prelabs/source/build.js [name]
const fs=require('fs'),path=require('path'),MK=require('./markup.js'),at=f=>path.join(__dirname,f),rd=f=>fs.readFileSync(at(f),'utf8');
const DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<linearGradient id="g-shine"><stop offset="0" stop-color="#3F6188" stop-opacity=".26"/><stop offset=".07" stop-color="#fff" stop-opacity=".05"/><stop offset=".13" stop-color="#fff" stop-opacity=".75"/><stop offset=".21" stop-color="#fff" stop-opacity=".1"/><stop offset=".72" stop-color="#fff" stop-opacity="0"/><stop offset=".9" stop-color="#fff" stop-opacity=".32"/><stop offset="1" stop-color="#3F6188" stop-opacity=".24"/></linearGradient>
<linearGradient id="g-liq"><stop offset="0" stop-color="#0B2A55" stop-opacity=".2"/><stop offset=".22" stop-color="#fff" stop-opacity=".16"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0B2A55" stop-opacity=".22"/></linearGradient>
<linearGradient id="g-metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3F6FA"/><stop offset=".5" stop-color="#D3DCE8"/><stop offset="1" stop-color="#AEBBCC"/></linearGradient>
<linearGradient id="g-rod"><stop offset="0" stop-color="#77869B"/><stop offset=".35" stop-color="#E2E9F1"/><stop offset="1" stop-color="#6A798F"/></linearGradient>
<linearGradient id="g-dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8D9BB0"/><stop offset="1" stop-color="#5B6B82"/></linearGradient>
<linearGradient id="g-shineV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3F6188" stop-opacity=".28"/><stop offset=".12" stop-color="#fff" stop-opacity=".2"/><stop offset=".24" stop-color="#fff" stop-opacity=".8"/><stop offset=".38" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#3F6188" stop-opacity=".3"/></linearGradient>
<radialGradient id="g-glow" cx=".5" cy=".72" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".45" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="g-ball" cx=".34" cy=".3" r=".78"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".3" stop-color="#fff" stop-opacity=".18"/><stop offset=".62" stop-color="#000" stop-opacity=".02"/><stop offset="1" stop-color="#001030" stop-opacity=".42"/></radialGradient>
<radialGradient id="g-floor"><stop offset="0" stop-color="#0B2A55" stop-opacity=".2"/><stop offset="1" stop-color="#0B2A55" stop-opacity="0"/></radialGradient>
</defs></svg>`;
const only=process.argv[2];
const tag=s=>s.replace(/<h3>(Try it|Worked example|Practice|Detective game): (.)/g,(m,k,x)=>`<h3><span class="tag">${k}</span> <span>`+x.toUpperCase()).replace(/(<h3><span class="tag">[^<]*<\/span> <span>(?:(?!<\/h3>).)*)<\/h3>/g,'$1</span></h3>').replace(/<h3>Worked example<\/h3>/g,'<h3><span class="tag">Worked example</span></h3>');
const strong=s=>s.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/(^|[\s(])\*([^*\n]+?)\*(?=[\s.,;:)]|$)/g,'$1<em>$2</em>');
function md(src){ // paragraphs, lists, headings; blocks that start with a tag or {{ are left alone
  return src.trim().split(/\n\s*\n/).map(b=>{ b=b.trim();
    if(!b) return '';
    if(/^### /.test(b)){ const i=b.indexOf('\n'); return '<h3>'+strong(b.slice(4,i<0?undefined:i))+'</h3>'+(i<0?'':'\n'+md(b.slice(i+1))); }
    if(/^- /.test(b)) return '<ul class="tips">'+b.split(/\n(?=- )/).map(x=>'<li>'+strong(x.slice(2))+'</li>').join('')+'</ul>';
    if(/^\d+\. /.test(b)) return '<ol class="steps">'+b.split(/\n(?=\d+\. )/).map(x=>'<li>'+strong(x.replace(/^\d+\. /,''))+'</li>').join('')+'</ol>';
    if(/^[<{]/.test(b)) return strong(b);
    return '<p class="prose">'+strong(b)+'</p>'; }).join('\n');
}
for(const f of fs.readdirSync(__dirname).filter(x=>x.endsWith('.lab.html'))){
  const name=f.replace('.lab.html',''); if(only&&only!==name) continue;
  const src=rd(f), si=src.lastIndexOf('<script>'), body=src.slice(0,si), js=src.slice(si+8,src.lastIndexOf('</script>'));
  const head={}; const first=body.indexOf('\n@@ '); body.slice(0,first).split('\n').forEach(l=>{ const m=l.match(/^(\w+): (.*)$/); if(m) head[m[1]]=m[2]; });
  const secs=body.slice(first+1).split(/^@@ /m).filter(Boolean).map(s=>{ const i=s.indexOf('\n'),[id,t]=s.slice(0,i).split('|').map(x=>x.trim()); return {id,t,b:s.slice(i+1)}; });
  if(!secs.some(s=>s.id==='check')) throw new Error(name+': no check section');
  const html=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${head.lab}: Prelab Review</title>
<link rel="icon" href="data:,">
<style>${rd('base.css')}</style>
</head>
<body>
<a class="skip" href="#main">Skip to the review</a>
<header class="masthead"><div class="masthead-inner">
<p class="eyebrow"><span class="course">General Chemistry I · CHM 2045C</span><span>Prelab review: ${MK.expand(head.lab)}</span></p>
<h1>${MK.expand(head.title)}</h1>
<p class="dek">${MK.expand(head.dek)}</p>
</div></header>
${DEFS}
<div class="sheet"><main id="main" tabindex="-1">
<p class="made-up">${strong(MK.expand(head.madeup))}</p>
<nav class="contents" aria-label="In this review"><p>In this review</p><ol>${secs.map(s=>`<li><a href="#${s.id}">${MK.expand(s.t)}</a></li>`).join('')}</ol></nav>
${secs.map((s,i)=>`<section id="${s.id}" aria-labelledby="${s.id}-t"><h2 id="${s.id}-t"><span class="step" aria-hidden="true">${i+1}</span>${MK.expand(s.t)}</h2>\n${MK.expand(md(s.b))}${s.id==='check'?'\n<p class="prose">Pick an answer to see whether it is right and why. Nothing is recorded.</p><ol class="quiz" id="quiz"></ol><p class="score" id="score" role="status"></p>':''}\n</section>`).join('\n')}
<div class="next"><p>${strong(MK.expand(head.before))}</p></div>
<p class="credit">${MK.expand(head.credit)} Nothing on this page is graded or recorded. Prof. John Picione, General Chemistry I.</p>
</main></div>
<script>
${rd('markup.js')}
${rd('base.js')}
${js.trim()}
</script>
</body>
</html>
`;
  const bad=html.replace(/<script>[\s\S]*<\/script>/,'').match(/\{\{.{0,60}|\]\]|\[\[.{0,30}|\*\*.{0,30}/); if(bad) throw new Error(name+': unexpanded notation '+bad[0]);
  fs.mkdirSync(at('../'+name),{recursive:true}); fs.writeFileSync(at('../'+name+'/index.html'),tag(html.slice(0,html.lastIndexOf('<script>')))+html.slice(html.lastIndexOf('<script>'))); console.log(name,(html.length/1024|0)+' KB',secs.length+' sections');
}
