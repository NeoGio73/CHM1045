// Builds one self-contained page for each chapter: node practice/source/build.js
const fs=require('fs'), path=require('path'), at=f=>path.join(__dirname,f), rd=f=>fs.readFileSync(at(f),'utf8');
for(const f of fs.readdirSync(__dirname).filter(x=>/^ch\d+\.js$/.test(x))){
  const js=rd(f), n=f.match(/\d+/)[0], title=js.match(/const TITLE='([^']+)'/)[1], intro=js.match(/const INTRO='([^']+)'/)[1];
  const html=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="icon" href="data:,">
<style>${rd('style.css')}</style>
</head>
<body>
<a class="skip" href="#view">Skip to the problems</a>
<div class="app">
  <header class="top">
    <p class="course">General Chemistry I</p>
    <h1>${title}</h1>
    <p>${intro}</p>
  </header>
  <nav aria-label="Sections"><div class="tabs" id="tabs" role="tablist" aria-label="Sections"></div></nav>
  <main><div id="view" role="tabpanel" tabindex="-1"></div></main>
  <noscript><p>These problems need JavaScript turned on.</p></noscript>
  <footer class="foot"><p>Prof. John Picione. ${/sec:'\d/.test(js) ? 'Section numbers follow' : 'The chapter follows'} Burdge and Overby, <i>Chemistry: Atoms First</i>, 5th edition. The problems here are original.</p></footer>
</div>
<script>
${rd('core.js')}
${(js.match(/^\/\/ uses: (.*)$/m)||['',''])[1].split(' ').filter(Boolean).map(rd).join('\n')}
${js.replace(/^'use strict';/,'')}
${rd('grade.js').replace(/\n'use strict';/,'')}
${rd('page.js')}</script>
</body>
</html>
`;
  fs.mkdirSync(at('../ch'+n),{recursive:true}); fs.writeFileSync(at('../ch'+n+'/index.html'),html); console.log('ch'+n, (html.length/1024|0)+' KB');
}
