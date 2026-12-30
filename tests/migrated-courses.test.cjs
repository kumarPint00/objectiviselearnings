const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');const {test}=require('node:test');const base=path.join(__dirname,'../courses');const read=(p)=>fs.readFileSync(path.join(base,p),'utf8');
 test('Specialist course pages and local assets resolve',()=>{for(const name of ["practical","world","storytelling"]){const html=read(name+'/index.html');for(const m of html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g))assert(fs.existsSync(m[1].startsWith('/')?path.join(base,'..',m[1]):path.resolve(base,name,m[1])),name+' '+m[1]);assert.match(html,/import\.html/);}});
 test('All migrated illustrated IDs retain storyboards, practice questions and renderable scenes',()=>{const c={esc:s=>String(s)};vm.runInNewContext(['data.js','storyboards.js','concepts.js','storytelling.js','scene-art.js','story-renderer.js','visuals.js'].map(n=>read('storytelling/'+n)).join('\n')+'\nthis.out={lessons,storyboards,conceptDetails,storytellingDetails,sceneConfig,picture};',c);const d=c.out;assert.equal(d.lessons.length,34);for(let id=531;id<=564;id++){assert(d.lessons.some(x=>x.id===id));assert(d.storyboards.some(x=>x.id===id));assert(d.sceneConfig.some(x=>x.id===id));assert.equal((d.conceptDetails[id]||d.storytellingDetails[id]).questions.length,2);assert.match(d.picture(id),/illustration-canvas/)}});
 test('All standalone curricula preserve unique lessons and exercises',()=>{for(const name of ["practical","world"]){const c={module:{exports:{}}};vm.runInNewContext(read(name+(name==='agentic'?'/data.js':'/lessons.js')),c);const rows=name==='agentic'?c.module.exports.course:c.module.exports;assert.equal(rows.length,({thinking:18,'game-theory':24,practical:50,world:50,agentic:12})[name]);assert.equal(new Set(rows.map(x=>x.title)).size,rows.length);assert(rows.every(x=>x.exercise));}});

test('self-mastery curriculum: unique lessons, meaningful branches, search aliases and valid assets',()=>{
 const pack=require('../courses/self-mastery/lessons.js');
 assert.equal(pack.models.length,42);
 assert.equal(new Set(pack.models.map(x=>x.title.toLowerCase())).size,42);
 for(const [i,m] of pack.models.entries()){
  assert.equal(m.id,i+1);assert.equal(m.steps.length,4);
  for(const k of ['group','title','meaning','scenario','correct','incorrect','why','risk','limits','exercise','prompt'])assert(typeof m[k]==='string'&&m[k].trim().length>0,m.title+' '+k);
  assert.notEqual(m.correct,m.incorrect);assert.notEqual(m.why,m.risk);
 }
 for(const l of pack.links){assert(l.term&&l.url);if(l.url.startsWith('#lesson-'))assert(pack.models.some(m=>m.id===Number(l.url.slice(8))));else assert(l.url.startsWith('https://'));}
 const html=read('self-mastery/index.html');
 for(const m of html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g))assert(fs.existsSync(path.join(base,'..',m[1])),m[1]);
 assert.match(read('index.html'),/self-mastery\/index\.html/);
 assert.match(read('thinking/lab.js'),/extra\.key/);
});
