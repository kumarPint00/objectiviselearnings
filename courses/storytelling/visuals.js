// Individually curated scene subjects by immutable lesson ID. All entries use illustrated art, not font glyphs.
const sceneSubjects = storyboards.map(s=>s.subjects);
const chapterSceneIds = [531];
const chapterPalettes = [
['#374b69','#15243a','#faaf75'],['#18675e','#103c3a','#93e0c2'],['#524e89','#24254b','#ccc2ff'],['#2f5e7a','#172d42','#89cbea'],['#4b735d','#203b35','#cfe5a8'],
['#5c5a91','#242449','#f4d7a5'],['#405d82','#21334b','#d4e4ff'],['#6f5270','#342641','#efbbdf'],['#826349','#463124','#ffd7a1'],['#925c76','#43263e','#ffccd3'],
['#596c43','#283722','#dfed99'],['#315d86','#162e4d','#b5d5ff'],['#396c6d','#1d4042','#ace6df'],['#5d5488','#2f2848','#cfc5ff'],['#78653c','#42351f','#f6df98'],
['#3c806f','#1d4d43','#b4eac5'],['#4a7491','#264153','#ffd2a3'],['#98714d','#4b382b','#ffdbb1'],['#826083','#453145','#f3c3f4'],['#456b78','#213c49','#bee6ef'],['#4e627b','#193c45','#f3cc8e'],['#985b47','#4f312f','#f0d19d']
];
const visualModes=['orbit','sequence','focus','boundary','weather','pulse','shift','scatter','pour','pause','reveal','boundary','stop','shift','conceal','boundary','pause','shift','stop','sequence','shift','conceal','pulse','shift','sequence'];
function visualMode(id){
  if(id===1)return 'ship'; if(id===2)return 'barber'; if(id===3)return 'circus'; if(id===4)return 'fence'; if(id===5)return 'weather';
  return storyboards.find(x=>x.id===id).action;
}
// Illustrated scenes: individual lesson storyboards + themed settings and authentic object motion.
const artPalettes=[
 ['#c5d9d6','#6c9c9c','#284e5b','#e4bb86'],['#e6ded0','#9cbaaa','#4e7e77','#ddb58b'],
 ['#dad9e7','#99a7bb','#566c8b','#e2bf91'],['#bfd6de','#84adba','#3c7180','#dfba87'],
 ['#d6e0cd','#94aa7a','#4c7a68','#e8bf85'],['#e8dcca','#bcb6a3','#7c928c','#eac187'],
 ['#c8d9e4','#90b2c1','#4c7b94','#ddbd9b'],['#e3d6dc','#bba5b1','#796b86','#e8c298'],
 ['#e9dfc7','#b3b394','#6a927b','#e4b488'],['#e7d9da','#c1a6ae','#966e80','#e7bd96'],
 ['#e4e1c8','#aab99a','#698e75','#dfc18a'],['#d2e0e1','#98b7be','#547d8c','#e5b48c'],
 ['#c6dfd7','#82b4aa','#497f78','#e6be8c'],['#ddd9e5','#b1b1c6','#77799b','#dcbf96'],
 ['#e8dbcb','#b8ab95','#7f8b79','#e5b087'],['#d8e6d9','#a0c1a6','#629784','#ead0a1'],
 ['#c3dce5','#89b1bc','#507e91','#e7bb8b'],['#e9ddcb','#c1b19a','#987d69','#e4b38d'],
 ['#e7d9e2','#bdaac5','#896e91','#e4b48b'],['#d7e1d7','#a5b8a5','#6b9692','#e2be8b'],['#d2e3e2','#8aabbc','#365c6a','#e0bc8e'],['#e8d1bc','#c99b80','#875744','#e4c28e']
];
const inSet=(items,...keys)=>keys.some(x=>items.includes(x));
function sceneSetting(id){const s=storyboards.find(x=>x.id===id).subjects,l=lessons.find(x=>x.id===id),title=l.title.toLowerCase();
 const overrides={7:'workshop',12:'beachside',17:'home',25:'harbor',44:'workshop',54:'meadow',63:'studio',65:'studio',79:'workshop',85:'meadow',92:'beachside',119:'nightroom',142:'workshop',153:'home',159:'meadow',189:'nightroom',216:'meadow',260:'meadow',283:'workshop',297:'harbor',303:'harbor',319:'workshop',320:'harbor',353:'neighborhood',379:'nightroom',388:'home',391:'home',405:'beachside',406:'home',414:'beachside',441:'workshop',497:'night'};if(overrides[id])return overrides[id];
 if(id===1)return 'harbor';if(id===2)return 'salon';if(id===3)return 'circus';if(id===4)return 'neighborhood';if(id===5)return 'weather';
 if(inSet(s,'ship','sailboat','canoe','wave','swimmer','fish','lifebuoy','net','oyster'))return 'harbor';
 if(inSet(s,'storm','rain','umbrella','showers','rainbow','tornado'))return 'weather';
 if(inSet(s,'house','cottage','village','city','fence','castle','bank','temple','car','truck','road','rail','subway','trafficlight','bridge'))return 'neighborhood';
 if(inSet(s,'tree','pine','sprout','wheat','herb','palm','mountain','landscape','camp','beach','sunrise','sunset','sunflower','rose','rabbit','turtle','bird','duck','horse','bull','dog','sheep','rock','footprints','kangaroo'))return 'meadow';
 if(inSet(s,'cake','pie','pudding','bread','milk','pot','pan','cup','teapot','jug','egg','lemon','plate','lunch','burger','meat'))return 'kitchen';
 if(inSet(s,'hammer','axe','pickaxe','wrench','gear','crane','tools','brick','bricks','toolbox','scissors','needle','thread','log','ruler','triangle','ladder','wheel','robot','swords'))return 'workshop';
 if(inSet(s,'football','tennis','flag','target','stadium','boxing','goal','runner','trophy'))return 'field';
 if(inSet(s,'bed','chair','rug','pottedplant','window','mirror','candle','lamp','family','baby','hug','ring','gift'))return 'home';
 if(inSet(s,'stars','moon','darkmoon','telescope','rocket'))return 'night';
 if(inSet(s,'book','books','notebook','bluebook','redbook','paper','pen','pencil','clipboard','notes','newspaper','scroll','laptop','brain','magnifier','testtube','chart','chartdown','barchart','calendar','wallet','clock','hourglass'))return 'studio';
 return ['studio','home','studio','meadow','workshop','studio','weather','home','home','home','studio','studio','field','studio','studio','home','meadow','home','workshop','meadow'][l.category]||'studio'
}
const sceneConfig=lessons.map(l=>({id:l.id,subjects:storyboards.find(x=>x.id===l.id).subjects,setting:sceneSetting(l.id),mode:visualMode(l.id),action:storyboards.find(x=>x.id===l.id).action,variation:l.id%7}));
const TWO_PI=Math.PI*2;
function water(c,y,t,p){c.fillStyle=shade(c,0,y,640,400-y,p[1],p[2]);c.fillRect(0,y,640,400-y);for(let i=0;i<14;i++){const yy=y+13+i*13,xx=((i*83+t*70)%720)-40;curve(c,[xx,yy],[[xx+26,yy-5,xx+58,yy],[xx+91,yy+4,xx+126,yy]],null,i%3?'#e2e9d94d':'#f5eee0aa',2)}}
function background(c,s,p,id,t){
 const outdoor=['harbor','weather','neighborhood','meadow','field','night'].includes(s);c.fillStyle=shade(c,0,0,640,400,p[0],outdoor?p[1]:p[3]);c.fillRect(0,0,640,400);
 if(outdoor){
   ellipse(c,490,91,59,59,s==='night'?'#f5e3b3':s==='weather'?'#e8d9ad66':'#f4d197',null);
   if(s==='night'){c.fillStyle='#294e63';c.fillRect(0,0,640,400);ellipse(c,490,91,54,54,'#e8d7a3',null);for(let i=0;i<18;i++)star(c,(i*113+id*13)%640,14+(i*47)%153,2+i%3,'#e7dbb2',null,4)}
   for(let i=0;i<4;i++){const x=40+i*187+Math.sin(t*TWO_PI+i)*7,y=40+(i%2)*38;c.save();c.globalAlpha=s==='night'?.16:.42;ellipse(c,x,y,45,13,artCream,null);ellipse(c,x+28,y-10,28,17,artCream,null);ellipse(c,x+52,y,37,12,artCream,null);c.restore()}
   shape(c,[[0,233],[82,150],[150,208],[250,112],[351,205],[458,135],[550,209],[640,157],[640,400],[0,400]],p[1],null);
   curve(c,[0,239],[[110,192,243,245],[389,205,640,235],[640,400],[0,400]],p[2],null,0,true);
   if(s==='harbor'){water(c,244,t,p);shape(c,[[0,291],[170,291],[214,341],[0,341]],'#926b52',null);line(c,[[0,291],[170,291]],'#d7b48b',5);for(let i=0;i<6;i++)line(c,[[i*29,296],[i*36,338]],'#5b5045',1.6)}
   else{curve(c,[0,281],[[170,231,327,280],[480,232,640,270],[640,400],[0,400]],p[3],null,0,true);shape(c,[[0,348],[160,322],[400,336],[640,314],[640,400],[0,400]],p[1],null);
   if(s==='neighborhood'){for(let i=0;i<4;i++){c.save();c.globalAlpha=.72;artSubject(c,i%2?'cottage':'house',45+i*183,221,110,0);c.restore()}shape(c,[[0,339],[640,339],[640,400],[0,400]],'#8c9d99',null);for(let i=0;i<8;i++)line(c,[[i*95,371],[i*95+37,371]],'#e9dfba',4)}
   if(s==='meadow'||s==='field'||s==='weather'||s==='night'){for(let i=0;i<6;i++){let x=(i*109+id*37)%640;for(let j=0;j<4;j++)line(c,[[x+j*4,351+i%2*19],[x+j*4-3,339+i%2*19]],s==='night'?'#8caca3':'#6e9b76',1.7)}if(s==='meadow'){artSubject(c,'tree',53,252,158,t);artSubject(c,'pine',605,246,128,t)}}
   if(s==='field'){line(c,[[0,347],[640,347]],'#f6e9c8',3);line(c,[[313,276],[313,400]],'#f6e9c8',2);ellipse(c,313,347,91,33,null,'#f6e9c8',2)}
   if(s==='weather'){c.fillStyle='#516e7750';c.fillRect(0,0,640,400);for(let i=0;i<35;i++){let x=(i*53+id*17)%640,y=(i*23+t*110)%380;line(c,[[x,y],[x-8,y+23]],'#e2e9e789',1.8)}}}
 }else{
   // Architectural windows, shelves and an isometric working surface anchor the subjects in a room.
   rect(c,20,20,600,244,p[0],null,9);for(let i=0;i<5;i++)line(c,[[20+i*150,20],[20+i*150,264]],'#ffffff28',1.8);
   if(s==='salon'){rect(c,22,25,128,195,'#b0cac7',artInk,12);rect(c,35,40,102,166,'#d6e7dd',null,7);line(c,[[48,157],[113,56]],'#fff8e2',5);rect(c,0,253,640,147,'#c29370',null,0);for(let i=0;i<12;i++)shape(c,[[i*60-40,255],[i*60+20,255],[i*60+85,400],[i*60+25,400]],i%2?'#b78b70':'#d3af91',null)}
   else if(s==='circus'){for(let i=0;i<10;i++)shape(c,[[0,0],[i*68,0],[320,170]],i%2?'#ecd5ac':'#bb7568',null);shape(c,[[0,175],[640,175],[640,400],[0,400]],'#ead2a6',null);ellipse(c,315,343,266,49,'#b88b69',null)}
   else{rect(c,42,36,146,131,'#759b9e',artInk,8);rect(c,51,45,128,113,'#b2d0c8',null,4);line(c,[[115,45],[115,158]],'#f1ebd9',5);line(c,[[51,102],[179,102]],'#f1ebd9',5);shape(c,[[51,155],[77,110],[115,144],[144,86],[179,155]],'#8dab94',null);rect(c,425,50,184,8,'#a78a68',null);rect(c,437,116,173,8,'#a78a68',null);
      if(s==='studio'||s==='home'||s==='workshop'){for(let i=0;i<5;i++)rect(c,440+i*22,62+(i%2)*9,16,53-(i%2)*9,[p[2],artCoral,artGold,artTeal,'#8c899b'][i],null,2);artSubject(c,s==='workshop'?'toolbox':s==='home'?'pottedplant':'books',568,95,66,0)}
      else if(s==='kitchen'){artSubject(c,'jar',456,87,66,0);artSubject(c,'vessel',516,87,62,0);artSubject(c,'cup',580,97,56,0)}
      shape(c,[[0,275],[640,275],[640,400],[0,400]],'#a88c71',null);shape(c,[[0,271],[640,271],[640,331],[0,331]],p[3],null);line(c,[[0,331],[640,331]],'#8c745c',4);for(let i=0;i<9;i++)line(c,[[0,280+i*7],[640,280+i*7]],'#856c4d11',1);}
 }
 // Fine paper texture, painted foreground detail, and a quiet cinematic vignette.
 c.save();c.globalAlpha=.15;for(let i=0;i<65;i++){let x=(i*73+id*47)%640,y=(i*137+id*23)%400;line(c,[[x,y],[x+4+(i%3),y]],'#faf2d8',1)}c.restore()
}
function place(c,k,x,base,size,t,angle=0,shadow=true){if(shadow){ellipse(c,x,base+2,size*.36,size*.074,'#18343d29',null)}artSubject(c,k,x,base-size*.46,size,t,angle)}
const keyScenes={
 1(c,t,p){place(c,'person',62,317,138,t);place(c,'raisedhand',151,318,147,t);artSubject(c,'mouth',133,168,58,t);for(let i=0;i<3;i++){let a=(t+i*.23)%1;artSubject(c,'speech',212+a*186,152+a*46,65-a*9,t,.05,1-a*.41)}const sinking=Math.max(0,Math.sin(t*Math.PI))*.75;place(c,'ship',459,321+sinking*37,226,t,sinking*.27);water(c,354,t,p)},
 2(c,t){place(c,'barber',86,313,139,t);place(c,'chair',266,330,129,t);place(c,'person',264,304,158,t);place(c,'barber-person',404,329,171,t);artSubject(c,'scissors',340,161,104,t,-.38);artSubject(c,'coin',523,290+Math.sin(t*TWO_PI)*7,97,t);},
 3(c,t){place(c,'tent',189,310,218,t);place(c,'monkey',273,329,133,t);place(c,'walker',471+Math.sin(t*Math.PI)*34,330,168,t);line(c,[[365,344],[560,344]],'#a67a57',2)},
 4(c,t){place(c,'house',132,313,205,t);place(c,'cottage',501,313,202,t);place(c,'fence',318,337,173,t);place(c,'raisedhand',229,342,111,t);place(c,'raisedhand',412,342,111,t);},
 5(c,t){place(c,'storm',172,180,176,t,0,false);place(c,'umbrella',258,253,167,t);place(c,'person',257,333,128,t);place(c,'walker',473+Math.sin(t*Math.PI)*23,334,173,t);ellipse(c,527,80,38,38,'#efd69a',null)},
 9(c,t){place(c,'jug',165,311,183,t,-.12-Math.sin(t*TWO_PI)*.22);place(c,'cup',438,323,177,t);for(let i=0;i<3;i++){let a=(t+i*.23)%1;artSubject(c,'drop',254+a*89,210+a*61,24,t,0,1-a*.3)}},
 25(c,t){place(c,'bridge',320,308,298,t);place(c,'walker',110+t*91,325,117,t);artSubject(c,'map',512,200,92,t)},
 76(c,t){place(c,'pit',400,325,213,t);place(c,'walker',174+Math.sin(t*TWO_PI)*14,322,171,t);artSubject(c,'eyes',180,108,85,t)},
 79(c,t){place(c,'ruler',184,298,177,t);place(c,'triangle',350,313,163,t);place(c,'scissors',495,302,157,t)},
 101(c,t){place(c,'turtle',140+t*116,337,150,t);place(c,'rabbit',407-Math.sin(t*TWO_PI)*20,333,154,t);place(c,'flag',558,329,128,t)},
 102(c,t){for(let i=0;i<3;i++)place(c,i===2?'wheat':'sprout',140+i*179,333,130+i*24,t);for(let i=0;i<6;i++)ellipse(c,50+i*19,344,5,3,artGold,null)},
 126(c,t,p){place(c,'hourglass',136,318,190,t);water(c,332,t,p);place(c,'wave',320,352,184,t);place(c,'clock',505,321,158,t)},
 134(c,t){place(c,'bird',195+Math.sin(t*TWO_PI)*16,321,179,t);place(c,'worm',367,332,92,t);artSubject(c,'sunrise',515,152,133,t)},
 151(c,t){place(c,'cloud',207,187,205,t,0,false);artSubject(c,'suncloud',398+t*54,158,207,t);for(let i=0;i<4;i++)star(c,350+i*30,224-i*11,7,artGold,null,4)},
 158(c,t){place(c,'lemon',141,311,157,t);place(c,'jug',318,304,172,t,-.15*Math.sin(t*TWO_PI));place(c,'glass',493,326,160,t);for(let i=0;i<3;i++)ellipse(c,219+i*6,326,13,7,artGold,artInk,1)},
 176(c,t){place(c,'calm',302,333,185,t);artSubject(c,'ice',190+Math.sin(t*Math.PI)*50,143+Math.sin(t*TWO_PI)*8,105,t);artSubject(c,'brain',405,141,112+Math.sin(t*TWO_PI)*4,t);},
 177(c,t){place(c,'milk',120,320,161,t,-.6-Math.sin(t*TWO_PI)*.15);place(c,'cup',306,323,160,t,.2);ellipse(c,341,333,55+t*32,11+t*4,'#f5ecd7',null);for(let i=0;i<3;i++){let f=(t+i*.27)%1;ellipse(c,176+f*69,221+f*82,4,7,'#f5ecd7',null)}place(c,'broom',516,331,145,t,Math.sin(t*TWO_PI)*.1)},
 251(c,t){place(c,'basket',154,326,168,t);place(c,'basket',466,326,168,t);for(let i=0;i<4;i++)artSubject(c,'egg',122+i*18,260-(i%2)*12,49,t);for(let i=0;i<3;i++)artSubject(c,'egg',437+i*24,260-(i%2)*13,49,t);artSubject(c,'egg',185+t*254,248-Math.sin(t*Math.PI)*87,49,t,Math.sin(t*TWO_PI)*.16)},
 252(c,t){place(c,'piggybank',405,330,223,t);artSubject(c,'coin',231+Math.sin(t*Math.PI)*53,118+t*84,93,t);place(c,'moneybag',121,331,146,t)},
 276(c,t){place(c,'door',366,335,240,t);place(c,'walker',173+t*77,336,183,t);artSubject(c,'star',465,100,55,t)},
 301(c,t){for(let i=0;i<5;i++)artSubject(c,'chain',65+i*125,205+Math.sin(t*TWO_PI+i)*6,157,t,i%2?.18:-.18);artSubject(c,'warning',362,306,66,t)},
 351(c,t){place(c,'person',172,329,176,t);artSubject(c,'crown',202+t*174,120+t*127,110,t,t*.55);place(c,'kneeler',468,340,146,t)},
 376(c,t){place(c,'heart',158,319,169,t);place(c,'scale',320,326,178,t);place(c,'diamond',497,320,150,t)},
 426(c,t){place(c,'house',318,328,249,t);artSubject(c,'heart',320,168,78*(1+.05*Math.sin(t*TWO_PI)),t);place(c,'person',124,337,138,t);place(c,'person',509,337,142,t)},
 451(c,t){place(c,'box',230,334,230,t);artSubject(c,'bulb',398,135+Math.sin(t*TWO_PI)*8,190,t);for(let i=0;i<4;i++)star(c,430+i*25,218-i*30,8+i%2*4,artGold,null,4)},
 476(c,t){place(c,'fence',321,334,193,t);for(let i=0;i<4;i++){place(c,'sprout',95+i*38,337,79,t);place(c,'sprout',407+i*38,337,112,t)}place(c,'person',211,324,126,t)}
};
function paintScene(canvas,id,phase=0,kind=canvas.dataset?.kind||'metaphor'){if(kind==='conversation')return paintDialogue(canvas,id,Math.max(0,Math.min(.999,phase)));const cfg=sceneConfig.find(x=>x.id===id);if(!cfg)return;const c=canvas.getContext('2d');if(!c)return;const t=((phase%1)+1)%1,l=lessons.find(x=>x.id===id),p=artPalettes[l.category],story=storyboards.find(x=>x.id===id);c.save();c.setTransform(canvas.width/640,0,0,canvas.height/400,0,0);c.clearRect(0,0,640,400);
 backdrop(c,cfg,story,t,p);
 if(directedScenes[id])directedScenes[id](c,t,p);else if(keyScenes[id])keyScenes[id](c,t,p);else paintAuthoredAction(c,cfg,story,t,p);
 finishFrame(c,id);c.restore()
}
function picture(id,compact=false,hideAnswer=false,kind='metaphor'){const l=lessons.find(x=>x.id===id),pal=artPalettes[l.category],mode=visualMode(id);
 return '<div class="scene illustrated scene-'+mode+(compact?' scene-compact':'')+'" role="img" aria-label="'+(hideAnswer?'Animated visual clue':((kind==='conversation'?'Animated everyday conversation for ':'Animated visual metaphor for ')+esc(l.title)))+'" data-scene-id="'+id+'" style="--art-bg:'+pal[0]+'"><canvas class="illustration-canvas" data-art="'+id+'" data-kind="'+kind+'" width="'+(compact?480:640)+'" height="'+(compact?300:400)+'" aria-hidden="true"></canvas></div>'
}
const storyNotes={1:'A careless word travels from the dock toward the ship. As the message reaches it, the ship lists: private information can cause damage beyond the speaker.',2:'The barber offers a haircut and receives payment. Think about who benefits from the advice, then compare independent evidence.',3:'A traveler leaves a busy circus rather than becoming part of it. Caring about others does not require joining their conflict.',4:'Two neighbors greet each other across a shared fence: agreement on limits can preserve warmth and privacy.',5:'The storm remains over one side as someone walks toward clearer weather. Help when you can, without assuming every crisis belongs to you.',9:'The empty jug tilts, but no water comes out. Without replenishing our resources, giving becomes unsustainable.',101:'The rabbit rushes and pauses while the turtle continues steadily toward the finish.',251:'Eggs move from one concentrated basket into another, reducing dependence on a single outcome.',451:'The idea emerges outside the box instead of being confined to it.'};
function visualNarrative(id){const l=lessons.find(x=>x.id===id),s=storyboards.find(x=>x.id===id);return storyNotes[id]||('The scene emphasizes '+s.action.replace(/-/g,' ')+' through '+(s.subjects.filter(k=>!humans.has(k)).map(x=>x.replace(/-/g,' ')).join(', ')||'the people in the scene')+'. In everyday life: '+l.meaning)}
let sceneObserver,sceneMutation,sceneFrames=new Map(),sceneRAF=0,sceneLast=0;
function sceneMotionAllowed(){return !document.documentElement.classList.contains('motion-paused')&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches}
function scanScenes(){if(typeof window==='undefined'||!window.requestAnimationFrame)return;for(const [canvas] of sceneFrames){if(!canvas.isConnected){sceneObserver?.unobserve(canvas);sceneFrames.delete(canvas)}}
 for(const canvas of document.querySelectorAll('canvas[data-art]'))if(!sceneFrames.has(canvas)){const o={id:Number(canvas.dataset.art),kind:canvas.dataset.kind||'metaphor',visible:!sceneObserver,phase:0,paused:false};sceneFrames.set(canvas,o);paintScene(canvas,o.id,0);canvas.dataset.rendered='true';sceneObserver?.observe(canvas)}
}
function sceneTick(ts){sceneRAF=requestAnimationFrame(sceneTick);if(ts-sceneLast<42)return;const dt=Math.min((ts-sceneLast||42)/1000,.1);sceneLast=ts;if(document.hidden||!sceneMotionAllowed())return;
 for(const [canvas,o] of sceneFrames){if(!o.visible||o.paused||!canvas.isConnected)continue;if(o.kind==='conversation'){o.phase=Math.min(.999,o.phase+dt/14);if(o.phase>=.999){o.paused=true;syncSceneControls(o)}}else o.phase=(o.phase+dt/6)%1;paintScene(canvas,o.id,o.phase,o.kind);if(canvas.closest('dialog .photo-action')){const range=document.querySelector('#scene-scrub');if(range&&document.activeElement!==range){range.value=Math.round(o.phase*100)}if(o.kind==='conversation')syncDialogue(o)}}}
function initIllustrations(){if(typeof window==='undefined'||!window.requestAnimationFrame||!document.querySelectorAll)return;sceneObserver=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{for(const e of entries){const s=sceneFrames.get(e.target);if(s)s.visible=e.isIntersecting}},{rootMargin:'80px'});
 sceneMutation=new MutationObserver(scanScenes);sceneMutation.observe(document.body,{childList:true,subtree:true});scanScenes();if(!sceneRAF)sceneRAF=requestAnimationFrame(sceneTick)}
function activeIllustration(){const canvas=document.querySelector('dialog canvas[data-art]');return canvas?{canvas,o:sceneFrames.get(canvas)}:null}
function replayIllustration(){scanScenes();const a=activeIllustration();if(!a?.o)return;a.o.phase=0;a.o.paused=false;paintScene(a.canvas,a.o.id,0);syncSceneControls(a.o)}
function toggleIllustration(){scanScenes();const a=activeIllustration();if(!a?.o)return;if(a.o.kind==='conversation'&&a.o.phase>=.999){a.o.phase=0;a.o.paused=false;}else a.o.paused=!a.o.paused;syncSceneControls(a.o)}
function seekIllustration(value){scanScenes();const a=activeIllustration();if(!a?.o)return;a.o.phase=Math.max(0,Math.min(.999,Number(value)/100));a.o.paused=true;paintScene(a.canvas,a.o.id,a.o.phase);syncSceneControls(a.o)}
function syncDialogue(o){if(o.kind!=='conversation')return;const turn=o.phase<.5?0:1;for(const item of document.querySelectorAll('[data-dialogue-turn]')){const active=Number(item.dataset.dialogueTurn)===turn;item.classList.toggle('speaking',active);item.setAttribute('aria-current',active?'step':'false')}const next=document.querySelector('[data-next-line]');if(next)next.textContent=turn===0?'Show reply':'Back to first line'}
function syncSceneControls(o){syncDialogue(o);const b=document.querySelector('[data-scene-play]'),r=document.querySelector('#scene-scrub');if(b){b.textContent=o.paused?'Play illustration':'Pause illustration';b.setAttribute('aria-pressed',String(o.paused))}if(r)r.value=Math.round(o.phase*100)}
