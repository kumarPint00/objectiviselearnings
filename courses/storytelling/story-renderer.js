/* Life Compass V4: hand-authored stories, grounded staging and human gestures.
   All drawings use original local Canvas paths. No stock icon or emoji artwork. */
const actionGroups={
 approach:'advance arrive cross climb lead meet route race rise',
 retreat:'depart distance withdraw release',
 exchange:'offer care exchange distribute invest save carry connect gather',
 process:'build clean create fit learn measure name practice repair reset sharpen sort study test trim write',
 reveal:'clear conceal draw expand flip hide inspect quiet reveal',
 focus:'incentive align anticipate compare delay focus hesitate listen pause protect prove rest stop',
 transform:'adapt balance bend boundary break bury calm charge chop circle confront dance deal deplete fall fill grow inflate layer load match pour push resist roll rotate shift sink spread steer stir stretch weather'
};
const actionProfile=Object.fromEntries(Object.entries(actionGroups).flatMap(([group,actions])=>actions.split(' ').map(a=>[a,group])));
const humans=new Set('walker person runner dancer climber swimmer kneeler child baby father chef builder thinker confused eye-roll happy calm smile worried sad angry sick hot raisedhand pointing barber-person captain learner'.split(' '));
const atmospherics=new Set('cloud rain storm showers sun sunrise sunset moon darkmoon suncloud stars rainbow lightning fog wind tornado darkmoon'.split(' '));
const airborne=new Set('bird dove airplane rocket wings balloons balloon'.split(' '));
const groundObjects=new Set('house cottage village city fence castle temple bank crane tent camp car truck subway road rail bridge path mountain landscape beach pit tree pine palm horse bull sheep dog duck rabbit turtle monkey pig field stadium goal ship sailboat canoe tunnel'.split(' '));
const phases=[0,.34,.68,1];
const ease=(x)=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const progressOf=(t,start=.12,end=.82)=>ease((t-start)/(end-start));
function softShadow(c,x,y,rx,ry,alpha=.18){c.save();c.translate(x,y);c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(25,36,37,'+alpha+')');g.addColorStop(1,'rgba(25,36,37,0)');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}
function litRect(c,x,y,w,h,light,dark,r=6){rect(c,x,y,w,h,shade(c,x,y,w,h,light,dark),'#46545755',r)}

/* Taller, natural anatomy, articulated hands, faces, garments and directional postures.
   Local pose state changes gaze/hand/weight rather than bobbing the whole person. */
function humanPortrait(c,kind,t=0,shirt='#718c84',opts={}){
 const variant=opts.variant??0, skin=['#c88f64','#a96c47','#e6b38d','#916143','#d0a075','#b47c54'][Math.abs(variant)%6], dark=['#29362e','#302b2a','#4d392e','#25282a'][Math.abs(variant)%4];
 const color=opts.color||shirt, motion=Math.sin(t*Math.PI*2), walk=['walker','runner','climber','dancer','swimmer'].includes(kind);
 const arm=opts.speaking||opts.pose==='gesture'||opts.pose==='carry'||['raisedhand','pointing','barber-person','dancer'].includes(kind), worry=['worried','sad','angry','thinker','confused'].includes(kind);
 const stance=walk?motion*6:Math.sin(t*Math.PI*2)*.8, reach=arm?4+motion*1.8:0;
 c.save();if(opts.flip){c.translate(100,0);c.scale(-1,1)}
 if(kind==='child'||kind==='baby'){c.translate(14,20);c.scale(.72,.8)}
 if(kind==='kneeler'){c.translate(0,18);c.scale(1,.8)}
 softShadow(c,50,97,26,3,.25);
 // feet, trousers and stance
 line(c,[[43,60],[42+stance*.6,78],[38-stance,94]],dark,9.2);
 line(c,[[57,60],[58-stance*.45,78],[61+stance,94]],'#34494b',9.8);
 line(c,[[42,66],[42+stance*.6,79],[38-stance,92]],'#52616a',2.2);
 shape(c,[[33-stance,91],[42-stance,91],[45-stance,95],[43-stance,98],[26-stance,98],[26-stance,95]],dark,null);
 shape(c,[[57+stance,91],[64+stance,91],[71+stance,95],[71+stance,98],[56+stance,98]],dark,null);
 // neck, body and tailoring
 rect(c,45,20,10,11,skin,null,2);
 curve(c,[34,28],[[39,24,44,25],[50,30],[57,25],[66,27],[70,39,66,60],[63,65],[37,65],[32,60,31,39],[34,28]],shade(c,29,25,45,43,color,'#455c5c'),dark,1.1,true);
 line(c,[[50,31],[50,61]],'#ebe3cf55',.7);line(c,[[39,56],[61,56]],'#283c3d44',1);
 shape(c,[[41,26],[49,31],[44,35],[39,29]],'#e6ddc9','#354747',.6);shape(c,[[59,26],[51,31],[56,35],[61,29]],'#e6ddc9','#354747',.6);
 // arms from shoulders, rolled cuffs, realistic hands
 const lElbow=[24,44-stance*.2],lHand=opts.pose==='carry'?[14,50]:[27+(walk?-stance*.25:0),61+stance*.3];
 const rElbow=[76,arm?39-reach:46+stance*.3],rHand=opts.pose==='carry'?[87,49]:[arm?87-reach*.25:73,arm?30+motion*2:62-stance*.3];
 for(const [shoulder,elbow,hand] of [[[35,31],lElbow,lHand],[[65,31],rElbow,rHand]]){
  line(c,[shoulder,elbow,hand],dark,7.8);line(c,[shoulder,elbow,[hand[0],hand[1]-2.8]],color,6.2);
  line(c,[[hand[0]-1,hand[1]-4],[hand[0]+1,hand[1]-1]],'#e8decd',4);
  ellipse(c,hand[0],hand[1],3.2,4.5,skin,'#68452b',.6);
  line(c,[[hand[0]-1.2,hand[1]],[hand[0]+.5,hand[1]+2]],'#75503288',.5);
 }
 // realistic head with jaw and ears, subtle nose and eyes
 ellipse(c,40.5,14.4,2.7,4.1,skin,'#68452b',.6);
 ellipse(c,59.5,14.4,2.7,4.1,skin,'#68452b',.6);
 curve(c,[40,9],[[41,-.5,50,-.5],[60,0,60,10],[62,19,55,24],[50,27],[43,23,40,18],[39,13,40,9]],shade(c,40,4,22,22,skin,'#a57154'),dark,.85,true);
 if(variant%4===1){curve(c,[38,18],[[33,2,46,-3],[64,-2,63,21],[66,27],[59,27],[58,8],[45,8],[41,20],[38,18]],dark,null,0,true)}
 else if(variant%4===2){curve(c,[38,10],[[34,1,44,-2],[54,-3,61,2],[65,4,61,13],[55,6],[45,11],[38,10]],dark,null,0,true)}
 else curve(c,[39,11],[[35,3,42,-1],[53,-3,62,3],[61,12],[54,5],[46,8],[39,11]],dark,null,0,true);
 const ey=worry?12.6:12.3;line(c,[[43,ey-2],[47,ey-2.7]],dark,.75);line(c,[[53,ey-2.7],[57,ey-2]],dark,.75);
 ellipse(c,45.4,ey,1.05,.8,dark,null);ellipse(c,55.2,ey,1.05,.8,dark,null);
 line(c,[[50.5,13.3],[49.3,17.3],[51,17.7]],'#754a39',.65);
 if(opts.speaking){ellipse(c,50.3,20.4,2.3,1.2+Math.abs(motion)*.35,'#824f40',null)}
 else curve(c,[47,20],[[50,21+(worry?-2:1),53.5,20]],null,'#704739',.75);
 if(kind==='barber-person'||kind==='chef'){rect(c,37,40,26,29,'#f2e5ca','#31474a',2);line(c,[[38,41],[43,27]],'#f6ecdb',2);line(c,[[62,41],[57,27]],'#f6ecdb',2)}
 if(kind==='chef'){ellipse(c,50,1,12,5,'#f1ead8',dark,.8);rect(c,40,0,20,4,'#f1ead8',dark,1)}
 if(kind==='builder'||kind==='captain'){curve(c,[38,5],[[40,-5,50,-4],[61,-5,62,5]],kind==='builder'?'#dba655':'#e9e5db',dark,.7,true);rect(c,36,4,29,4,kind==='builder'?'#dba655':'#284c5a',dark,1)}
 c.restore();
}
for(const k of humans)artRegistry[k]=(c,name,t)=>humanPortrait(c,name,t, ['#688a85','#8a6a62','#647995','#b79163'][name.length%4],{variant:name.length%6,speaking:name==='raisedhand'});
// Specific previously missing props are original drawings, not generic placeholders.
Object.assign(artRegistry,{
 soil:c=>{ellipse(c,50,72,44,20,'#8d6e4c','#554737');for(let i=0;i<18;i++)ellipse(c,17+(i*23)%66,62+(i*17)%20,3,1.5,'#b99570',null)},
 wood:c=>{litRect(c,10,37,79,31,'#d0a879','#967048',3);for(let i=0;i<5;i++)curve(c,[12,42+i*5],[[42,39+i*5,88,44+i*5]],null,'#76573977',1)},
 board:c=>artRegistry.wood(c),grain:c=>{for(let i=0;i<20;i++) {c.save();c.translate(16+(i*31)%70,25+(i*19)%53);c.rotate(i*.67);ellipse(c,0,0,5,2.5,'#d5ad5c','#946e32',.7);c.restore()}},
 bin:c=>{shape(c,[[25,25],[75,25],[68,91],[32,91]],'#748f84');ellipse(c,50,25,26,6,'#324a48');for(let i=0;i<4;i++)line(c,[[35+i*10,34],[39+i*7,82]],'#a4b7a0',1.3)},
 desk:c=>{litRect(c,8,43,84,12,'#cda878','#8c6547');for(let x of[14,82])rect(c,x,55,6,36,'#755c47',null,1)},
 table:c=>{ellipse(c,50,43,45,13,'#bf9a72','#775b45');line(c,[[50,55],[50,91]],'#72563d',6);ellipse(c,50,91,22,4,'#856746',null)}, 
 pipe:c=>{curve(c,[12,22],[[12,60,35,60],[64,60],[72,90,91,90]],null,'#667c7e',17);curve(c,[12,22],[[12,60,35,60],[64,60],[72,90,91,90]],null,'#b3c1ba',11)},
 pieces:c=>{artSubject(c,'puzzle',32,35,48,.2,.24);artSubject(c,'puzzle',67,69,49,.3,-.4)},
 tunnel:c=>{curve(c,[7,91],[[7,10,50,10],[93,10,93,91]],'#b7a68d','#665d50',2,true);curve(c,[24,91],[[23,28,50,28],[77,28,76,91]],'#3d5556',null,0,true);shape(c,[[39,91],[61,91],[53,53],[47,53]],'#cfc3a9',null)},
 plant:(c,k,t)=>trees(c,'pottedplant',t),path:(c,k,t)=>transport(c,'road',t),
 kettle:c=>{ellipse(c,49,61,31,25,'#889e9d');strokeArc(c,49,39,19,Math.PI,2*Math.PI,'#394949',4);shape(c,[[72,49],[94,34],[88,58],[78,65]],'#a7b9b5');rect(c,43,32,13,5,'#425958')},
 balloon:(c,k,t)=>{ellipse(c,50,33,26,31,shade(c,25,5,50,60,'#e9a491','#b65f4d'));curve(c,[50,65],[[40,80,53,96]],null,'#5b5350',1.4)},
 pod:c=>{curve(c,[8,52],[[27,20,92,22],[91,63,73,71],[26,89,8,52]],'#83a46c');for(let i=0;i<3;i++)ellipse(c,29+i*22,53,10,11,'#d4d9a4')},
 wallet:c=>{litRect(c,10,28,80,55,'#a67b53','#745037',7);rect(c,58,42,35,20,'#b49168','#634f3e',4);ellipse(c,70,52,3,3,'#eac67a')},
 belt:c=>{rect(c,9,40,80,17,'#855d45');rect(c,63,36,22,25,null,'#c6ac72',3);for(let i=0;i<5;i++)ellipse(c,20+i*8,48,1.5,1.5,'#352e25',null)},
 baton:c=>{c.save();c.translate(48,49);c.rotate(-.65);litRect(c,-7,-40,14,80,'#e4c07f','#9a724f',6);c.restore()},
 crew:(c,k,t)=>personGroup(c,'crowd',t),
 straw:c=>{for(let i=0;i<5;i++)line(c,[[18+i*15,14+(i===2?29:0)],[25+i*13,90]],i===2?'#c38a59':'#c9b16e',4)},
 branch:c=>{line(c,[[8,85],[41,54],[88,13]],'#86674b',11);line(c,[[42,54],[55,16]],'#86674b',6);leaf(c,55,16,31,11,'#8dad79',-.7);leaf(c,75,24,22,9,'#6d946c',.18)},
 pearl:c=>{ellipse(c,50,53,29,29,shade(c,25,30,50,50,'#fff7e7','#c4beb0'),'#9d968a',1);ellipse(c,40,42,10,7,'#fffde9',null)},
 bag:(c,k,t)=>tool(c,'backpack',t),papers:(c,k,t)=>paper(c,'paper',t),
 shelf:c=>{litRect(c,11,12,78,77,'#c59c72','#866348');for(let y of[31,58,85])rect(c,14,y,72,4,'#735941',null,0)},
 nail:c=>{line(c,[[50,18],[50,88]],'#687a7d',5);line(c,[[36,18],[64,18]],'#aebabb',7);shape(c,[[48,88],[52,88],[50,96]],'#64777a',null)},
 trap:c=>{litRect(c,10,32,80,47,'#b48b5a','#8b6f4c');rect(c,25,37,50,37,null,'#4b6062',2);for(let i=0;i<4;i++)line(c,[[28+i*14,39],[28+i*14,72]],'#566969',2);rect(c,46,53,12,12,'#e4bc6f')},
 mold:c=>{rect(c,12,28,76,55,'#b0bab3','#637773',6);curve(c,[29,48],[[50,24,71,48],[68,68,50,72],[32,68,29,48]],'#7b9290','#526b6b',2,true)},
 feet:(c,k,t)=>transport(c,'footprints',t),
 circle:c=>{ellipse(c,50,51,37,37,'#c9d7d0','#426364',2);ellipse(c,50,51,25,25,'#eef0e6','#718e88',1)},
 thorn:c=>{line(c,[[17,86],[77,16]],'#5c845c',5);for(let i=0;i<5;i++)shape(c,[[22+i*10,79-i*12],[13+i*10,61-i*12],[28+i*10,71-i*12]],'#8f775a','#5b684f',1)},
 space:c=>{shape(c,[[9,30],[48,10],[91,30],[91,87],[9,87]],'#e7dcca','#b5ad96');line(c,[[48,10],[48,65],[9,87]],'#c1b49a',1);line(c,[[48,65],[91,87]],'#c1b49a',1)}
});
const visualLocations={office:['#cad7d7','#a4bbbc','#54787f','#d1b396'],study:['#e4decc','#bac3aa','#6c7e70','#c7a681'],home:['#e7d6c5','#c8b3a4','#867769','#d4b18b'],shop:['#d6e3d8','#9fb9ac','#547b70','#d1b48f'],street:['#c6dbe0','#8eacae','#526e76','#c9ad86'],park:['#c5d9d0','#93b49a','#5f8a73','#c9bb8d'],cafe:['#eadbc7','#bca28e','#795f58','#cda77e'],kitchen:['#e7e4d5','#9eb3aa','#547d79','#cead86'],workshop:['#ded3c1','#b9a48a','#6d7770','#c6a074'],gallery:['#eee4d6','#bcbfb0','#6e7d77','#d0b99b']};
function panelWall(c,p,loc,id){
 c.fillStyle=shade(c,0,0,640,400,p[0],p[1]);c.fillRect(0,0,640,400);
 const shift=(id%5)*10;
 // actual room aspect and depth rather than a uniform flat wall.
 shape(c,[[0,0],[126,54],[126,274],[0,325]],p[1],null);shape(c,[[640,0],[516,54],[516,274],[640,325]],'#42595c12',null);
 rect(c,126,54,390,220,p[0],null,0);
 let wx=loc==='kitchen'?150:155+shift;litRect(c,wx,66,176,137,'#a8cbd0','#799d9f',3);
 c.save();c.beginPath();c.rect(wx+3,69,170,130);c.clip();
 c.fillStyle=shade(c,wx,69,170,130,'#dce4d6','#86ada4');c.fillRect(wx+3,69,170,130);
 if(loc==='office'||loc==='study'){for(let i=0;i<7;i++){let h=35+(id*17+i*47)%75;rect(c,wx+8+i*27,198-h,21,h,'#76989d',null,1);for(let j=0;j<Math.floor(h/16);j++)rect(c,wx+12+i*27,193-h+j*16,4,7,'#d9dec9',null,0)}}
 else{for(let i=0;i<4;i++){const y=143+i*8;shape(c,[[wx+2,y+27],[wx+29+i*31,y-13],[wx+66+i*28,y+27]],p[1],null)}}
 c.restore();line(c,[[wx+88,69],[wx+88,200]],'#f4eddb',5);line(c,[[wx+2,133],[wx+174,133]],'#f4eddb',4);
 // Wall details, frames, realistic furnishings
 if(loc==='office'||loc==='study'){litRect(c,370,79,122,78,'#f5edda','#d6d4c5');for(let i=0;i<4;i++)line(c,[[384,94+i*12],[474-(i%3)*14,94+i*12]],'#8ca3a0',2);line(c,[[371,166],[493,166]],'#9a8d72',4);artSubject(c,'books',455,139,48,0)}
 else if(loc==='gallery'){rect(c,365,64,125,110,'#957b5f',null,2);rect(c,373,72,109,94,'#f7ebd6',null,2);shape(c,[[380,148],[411,108],[437,141],[465,91],[478,150]],'#779c8b',null);ellipse(c,443,98,13,13,'#deae6b',null)}
 else if(loc==='kitchen'||loc==='shop'){for(let i=0;i<3;i++){litRect(c,366+i*43,76,39,100,'#ebdfc6','#c4b69d');ellipse(c,395+i*43,131,2,2,'#577371',null)}}
 else {rect(c,370,82,124,92,'#9c7a59',null,3);rect(c,378,90,108,76,'#eadfc5',null,2);artSubject(c,'pottedplant',434,130,68,0)}
 shape(c,[[0,325],[126,274],[516,274],[640,325],[640,400],[0,400]],shade(c,0,270,640,130,p[3],'#8e7664'),null);
 for(let i=-3;i<10;i++)line(c,[[320+i*35,274],[320+i*115,400]],'#6b594b28',1.3);
 for(let y of[298,329,367])line(c,[[0,y],[640,y]],'#6f594b2b',1.3);
 // Window light falls diagonally across the floor.
 shape(c,[[wx-18,277],[wx+164,277],[wx+248,396],[wx+28,396]],'#f5e5b72b',null);
 artSubject(c,'pottedplant',80,258,92,0);artSubject(c,loc==='workshop'?'toolbox':loc==='cafe'?'cup':'chair',561,267,98,0);
}
function outdoorWorld(c,p,loc,id,t){
 c.fillStyle=shade(c,0,0,640,400,'#dae5db',p[1]);c.fillRect(0,0,640,400);
 const sunx=120+(id*47)%430;ellipse(c,sunx,65,39,39,'#f7dfa5',null);
 for(let i=0;i<3;i++)ellipse(c,70+i*230+(t*12)%15,57+i%2*36,53,12,'#f4eee079',null);
 shape(c,[[0,230],[86,136],[170,180],[286,105],[380,185],[483,130],[640,201],[640,400],[0,400]],p[1],null);
 shape(c,[[0,250],[100,207],[245,244],[369,201],[500,227],[640,214],[640,400],[0,400]],p[2],null);
 if(loc==='street'){for(let i=0;i<5;i++){let x=49+i*137;artSubject(c,i%2?'cottage':'house',x,226,113+(i%3)*12,0)}}
 else{for(let i=0;i<5;i++)artSubject(c,i%2?'pine':'tree',i*157-6,206,110+(i%3)*26,t*.25)}
 shape(c,[[0,282],[240,263],[640,285],[640,400],[0,400]],shade(c,0,270,640,130,p[3],p[1]),null);
 if(loc==='street'){shape(c,[[0,307],[640,307],[640,400],[0,400]],'#82908b',null);line(c,[[0,331],[640,331]],'#e0d8c0',2);for(let x=0;x<640;x+=105)line(c,[[x,373],[x+42,373]],'#eee5cc',3)}
 else{curve(c,[290,264],[[335,282,288,313],[235,353,167,400],[474,400],[399,346,374,309],[341,281,327,265]],'#d7bb91',null,0,true)}
}
function finishFrame(c,id){
 // Fine-grain texture highlights illustrations without reducing caption contrast.
 c.save();for(let i=0;i<85;i++){let x=(id*97+i*83)%640,y=(id*41+i*137)%400;c.fillStyle=i%2?'#fdf6df1c':'#253c3511';c.fillRect(x,y,1.2+(i%2),1)}c.restore();
 const g=c.createLinearGradient(0,0,0,400);g.addColorStop(0,'#1e3b3611');g.addColorStop(.45,'#ffffff00');g.addColorStop(1,'#22392d26');c.fillStyle=g;c.fillRect(0,0,640,400)
}
function stageSubject(c,k,x,y,size,t,angle=0,alpha=1){
 const onGround=!atmospherics.has(k)&&!airborne.has(k);if(onGround)softShadow(c,x,y+3,size*.43,size*.09,.23);
 artSubject(c,k,x,y-size*.46,size,t,angle,alpha)
}
function backdrop(c,cfg,story,t,p){
 if(['studio','home','workshop','kitchen'].includes(cfg.setting)){
  const loc=cfg.setting==='studio'&&visualLocations[story.location]&&!['street','park'].includes(story.location)?story.location:cfg.setting==='studio'?'office':cfg.setting;
  panelWall(c,visualLocations[loc]||p,loc,story.id);
 }else if(['neighborhood','meadow','field'].includes(cfg.setting)){
  const loc=cfg.setting==='neighborhood'?'street':'park';outdoorWorld(c,p,loc,story.id,t);
 }else if(cfg.setting==='nightroom'){
 panelWall(c,visualLocations.home,'home',story.id);rect(c,164,70,175,130,'#293f55','#dbd9c9',3);ellipse(c,281,104,20,20,'#e9d9a5',null);line(c,[[251,71],[251,198]],'#d6d8d2',4);
 }else if(cfg.setting==='beachside'){
 c.fillStyle=shade(c,0,0,640,400,'#c0dce1','#eed5a3');c.fillRect(0,0,640,400);ellipse(c,504,82,43,43,'#fff0b7',null);water(c,163,t,['#dceae6','#9ac7c1','#57939d']);curve(c,[0,258],[[190,225,360,264],[640,228],[640,400],[0,400]],'#d8bc90',null,0,true);curve(c,[0,256],[[190,223,360,262],[640,226]],null,'#f5ead5',6);
 }else background(c,cfg.setting,p,story.id,t)
}
function humanSubject(c,k,x,base,size,t,variant=0,flip=false,speak=false,pose=''){
 softShadow(c,x,base,size*.22,11,.26);c.save();c.translate(x-size*.5,base-size*.98);c.scale(size/100,size/100);humanPortrait(c,k,t,['#708d86','#a77967','#667e99','#b18b57','#916e83'][variant%5],{variant,flip,speaking:speak,pose});c.restore()
}
/* Each action has deterministic story beats; static surroundings remain still.
   Subject scale follows physical role (person, building, tabletop object, sky). */
function paintAuthoredAction(c,cfg,story,t,p){
 const s=story.subjects,act=story.action,group=actionProfile[act],q=progressOf(t),sine=Math.sin(Math.PI*q),wave=Math.sin(t*2*Math.PI);
 const pos=[{x:126,y:331,n:149,r:0,a:1},{x:325,y:327,n:170,r:0,a:1},{x:514,y:333,n:149,r:0,a:1}];
 for(let i=0;i<3;i++){let k=s[i],o=pos[i];if(humans.has(k)){o.n=205+(i===1?8:0);o.y=344}
   else if(atmospherics.has(k)){o.n=147;o.y=191;o.x+=i===0?-7:0}
   else if(airborne.has(k)){o.n=125;o.y=276}
   else if(groundObjects.has(k)){o.n=195;o.y=347}
   else if(['turtle','rabbit','dog','sheep','pig','monkey','hen','bird','duck','horse','bull','chick','mouse'].includes(k)){o.n=138;o.y=344}
   else{o.n=i===1?149:130;o.y=320}
 }
 if(s.every(k=>!humans.has(k)&&!groundObjects.has(k)&&!atmospherics.has(k))&&['studio','home','workshop','kitchen'].includes(cfg.setting)){
  // Objects sit on a tangible shared work surface, not in midair.
  shape(c,[[46,274],[594,274],[624,323],[16,323]],shade(c,40,274,554,50,'#d9bc93','#b28d65'),'#987555',1.3);
  rect(c,16,323,608,15,'#9f7a56',null,1);line(c,[[68,339],[63,396]],'#725f49',5);line(c,[[573,339],[581,396]],'#725f49',5);
  for(const o of pos){o.y=315;o.n*=.91}
 }
 const move=(i,x,y=0,r=0)=>{pos[i].x+=x;pos[i].y+=y;pos[i].r+=r};
 function render(order=[0,2,1]){for(const i of order){const o=pos[i],k=s[i];if(humans.has(k))humanSubject(c,k,o.x,Math.min(348,Math.max(330,o.y)),o.n,(act==='quiet'||act==='rest')?0:t,story.id+i*3,i===2,group==='exchange'&&i===0&&t<.5,act==='carry'?'carry':group==='exchange'?'gesture':'');else stageSubject(c,k,o.x,o.y,o.n,t,o.r,o.a)}}
 switch(act){
  case 'sink': render();return;
  case 'race': move(0,q*150);move(2,q*20);break;
  case 'release':case 'depart':case 'withdraw':move(humans.has(s[2])?2:0,(humans.has(s[2])?1:-1)*q*100);pos[1].a=1-q*.25;break;
  case 'distance':move(0,-q*37);move(2,q*37);break;
  case 'meet':move(0,q*90);move(2,-q*90);pos[1].n*=.7+.3*q;break;
  case 'arrive':case 'advance':case 'route':case 'lead':case 'cross':{const i=s.findIndex(k=>humans.has(k)||['car','truck','boat','canoe','footprints'].includes(k));let j=i<0?0:i;move(j,(j===0?1:j===2?-1:1)*q*(act==='cross'?135:62),act==='cross'?-sine*14:0);break}
  case 'climb':case 'rise':{let i=s.findIndex(k=>humans.has(k));if(i<0)i=0;move(i,q*55,humans.has(s[i])?0:-q*55);break}
  case 'boundary':case 'stop':move(0,q*37);move(2,-q*13);pos[1].n*=1+q*.06;break;
  case 'stretch':move(0,-q*38);move(2,q*38);pos[1].n*=1+.12*q;break;
  case 'offer':case 'exchange':case 'invest':case 'save':case 'distribute':case 'care':case 'connect':{let i=1;if(humans.has(s[i]))i=s.findIndex(k=>!humans.has(k));if(i<0)i=1;move(i,-42+q*95,-sine*24);move(0,12*q);move(2,-12*q);break}
  case 'gather':move(0,q*62);move(2,-q*62);break;
  case 'carry':move(0,q*32);move(2,q*32);move(1,q*38,-sine*50);break;
  case 'fit':move(0,q*62,-sine*25);move(2,-q*35);pos[1].n*=.88+.12*q;break;
  case 'align':move(0,q*8,(pos[1].y-pos[0].y)*q);move(2,-q*8,(pos[1].y-pos[2].y)*q);break;
  case 'balance':case 'compare':move(0,0,18*Math.cos(q*Math.PI),-.11*(1-q));move(2,0,-18*Math.cos(q*Math.PI),.1*(1-q));break;
  case 'inspect':{let i=s.indexOf('magnifier');if(i<0)i=1;move(i,-50+q*100,-30+sine*-12,-.16+q*.32);pos[i].n*=.82;break}
  case 'conceal':case 'hide':move(0,q*68);pos[0].a=1-q*.86;break;
  case 'draw':move(0,q*75,-sine*48);break;
  case 'reveal':case 'clear':move(0,-q*54);pos[0].a=1-q*.64;pos[2].a=.2+q*.8;break;
  case 'expand':pos[2].n*=.68+q*.4;move(0,-q*30);move(2,q*16,-q*27);break;
  case 'flip':case 'rotate':case 'roll':{let i=s.findIndex(k=>['rock','wheel','gear','leaf','clock','bulb','table','ball','football','paper','book'].includes(k));if(i<0)i=s.findIndex(k=>!humans.has(k));if(i<0)i=1;move(i,q*52,0,q*6.28);break;}
  case 'circle':move(0,85*Math.sin(t*2*Math.PI),-20*Math.cos(t*2*Math.PI));break;
  case 'deal':move(0,45*q,-sine*36,-.25*q);move(1,34*q,-sine*25,.18*q);break;
   case 'rest':case 'pause':case 'quiet':case 'calm':case 'listen':pos[1].a=.8+.2*q;move(0,0,q*4);break;
  case 'hesitate':case 'anticipate':move(0,q*37,-sine*4);pos[2].a=.6+.4*q;break;
  case 'delay':pos[0].r=.1*wave;move(2,-q*45);break;
  case 'focus':for(let i=0;i<3;i++)if(i!==1)pos[i].a=.75+.25*(1-q);pos[1].n*=.94+.1*q;break;
  case 'protect':move(1,-q*55);pos[2].a=.65+.35*q;break;
  case 'prove':case 'name':pos[2].a=.25+.75*q;move(0,q*25);break;
  case 'chop':case 'sharpen':case 'trim':{let i=s.findIndex(k=>['hammer','axe','scissors','tools','pickaxe'].includes(k));if(i<0)i=1;move(i,20*q,-Math.sin(q*Math.PI)*65,-.5+.9*q);break}
  case 'build':move(0,q*60,-sine*55);pos[2].n*=.65+.35*q;break;
  case 'repair':move(1,-q*65,-sine*28,.15*wave);pos[2].a=.55+.45*q;break;
  case 'break':case 'bury':move(0,-q*30,act==='bury'?q*36:0,-.27*q);move(2,q*23,0,.2*q);if(act==='bury')pos[0].a=1-q*.8;break;
  case 'fall':move(0,q*44,q*70,.55*q);break;
  case 'grow':pos[0].n*=.7+.25*q;pos[1].n*=.74+.26*q;pos[2].n*=.7+.3*q;break;
  case 'inflate':pos[1].n*=.72+.47*q;pos[2].n*=.66+.46*q;break;
   case 'pour':case 'fill':move(0,q*32,0,-.65*sine);pos[2].a=.6+.4*q;break;
  case 'deplete':pos[0].a=1-.55*q;pos[2].n*=1-q*.2;break;
  case 'load':move(1,0,-sine*35);pos[0].r=-.1*q;break;
  case 'push':move(0,q*40);move(1,q*48,0,q*.6);break;
  case 'charge':move(1,-q*40);pos[0].n*=.95+.05*q;break;
  case 'bend':pos[0].r=.23*sine;pos[2].r=-.16*sine;break;
  case 'weather':case 'steer':case 'adapt':move(1,q*42,Math.sin(t*2*Math.PI)*8,.12*wave);move(0,-q*16);break;
  case 'dance':move(0,sine*55,-Math.abs(wave)*8);move(2,-sine*45,-Math.abs(wave)*7);break;
  case 'stir':move(0,sine*28);move(2,-sine*28);pos[1].r=.055*wave;break;
  case 'shift':move(2,q*31);move(1,q*63);break;
  case 'spread':move(1,-50+q*100,-sine*9);pos[2].a=.65+.35*q;break;
  case 'measure':move(0,q*70,-10,-.05*q);break;
  case 'test':case 'practice':case 'learn':case 'study':case 'write':case 'create':move(1,q*40,-sine*18,.13*sine);break;
  case 'clean':move(0,q*74,-sine*8,.2*wave);pos[1].a=1-q*.5;break;
  case 'sort':move(0,q*50,-sine*21);move(2,-q*32,-sine*13);break;
  case 'reset':move(1,0,-sine*44);pos[2].a=1-.5*sine;break;
  case 'layer':move(1,-q*58,q*40);break;
  case 'match':move(0,q*24);move(2,-q*24);break;
  case 'resist':case 'confront':move(0,q*30);move(2,-q*30);break;
  case 'incentive':break;
  default: throw new Error('Unimplemented action: '+act);
 }
 render();
 // Purposeful secondary action, not an indiscriminate decorative icon.
 if(act==='pour'||act==='fill'){for(let i=0;i<5;i++){const f=(t*1.5+i*.15)%1;ellipse(c,202+f*76,235+f*72,3+f*1.5,4,'#a3c9c2',null)}}
 if(act==='build'){for(let i=0;i<Math.floor(1+q*4);i++)rect(c,277+i*20,337-i*8,30,12,'#b78d67','#795f4b',1)}
 if(act==='clean'){for(let i=0;i<8;i++)ellipse(c,215+i*30,340,2.5,1.4,'#6a5a44'+(i/8>q?'88':'00'),null)}
 if(act==='grow'){for(let i=0;i<4;i++)leaf(c,311+i*7,270-i*12,16+q*8,5,'#a5bf88',-.65)}
 if(act==='pause'||act==='calm'||act==='rest'){ellipse(c,325,351,40+q*40,5,null,'#d6d9bb66',1)}
 if(act==='reveal'||act==='expand'){c.save();c.globalAlpha=q*.36;ellipse(c,515,155,65,65,'#f4dea3',null);c.restore()}
}
/* A full real-life scene uses the actual environment and a specific concrete prop.
   Two people speak in turn; this shares the same canvas and controls as the metaphor. */
function paintDialogue(canvas,id,phase=0){
 const story=storyboards.find(x=>x.id===id);if(!story)return;const c=canvas.getContext('2d');if(!c)return;
 const t=Math.min(.999,Math.max(0,phase)),speaker=t<.5?0:1,local=(t*2)%1,p=visualLocations[story.location]||visualLocations.office;
 c.save();c.setTransform(canvas.width/640,0,0,canvas.height/400,0,0);c.clearRect(0,0,640,400);
 const outside=['street','park'].includes(story.location);
 if(outside)outdoorWorld(c,p,story.location,id,t);else panelWall(c,p,story.location,id);
 // Mid-shot shows full person, purposeful gestures, physical props and readable speaker focus.
 const x1=174,x2=466,base=374,size=222;
 humanSubject(c,'person',x1,base,size,speaker===0?local:0,id%6,false,speaker===0);
 humanSubject(c,'person',x2,base,size,speaker===1?local:0,(id+3)%6,true,speaker===1);
 if(outside){stageSubject(c,story.prop,319,350,86,t,0)}
 else{
  ellipse(c,321,308,105,20,'#68564025',null);
  litRect(c,254,273,137,17,'#d9bf98','#ad8a64',3);
  line(c,[[268,290],[263,354]],'#715848',6);line(c,[[377,290],[381,354]],'#715848',6);
  stageSubject(c,story.prop,321,281,83,t,0);
 }
 // Subtle warm focus above the speaker; focus indicator conveys the same state textually below.
 const fx=speaker===0?x1:x2;
 c.save();c.globalAlpha=.85;rect(c,fx-31,62,62,6,'#f1ca7b',null,3);c.restore();
 finishFrame(c,id);
 const lineInfo=story.dialogue[speaker], words=lineInfo.text.split(/\s+/), rows=[];let row='';
 for(const word of words){if(row&&(row+' '+word).length>42){rows.push(row);row=word}else row+=(row?' ':'')+word}if(row)rows.push(row);
 const bx=speaker===0?18:206, by=12,bw=416,bh=42+rows.length*20;
 c.save();c.shadowColor='#2739373b';c.shadowBlur=10;c.shadowOffsetY=3;
 rect(c,bx,by,bw,bh,'#fff9e9','#6f847e',10);c.restore();
 shape(c,[[fx-12,by+bh-2],[fx+12,by+bh-2],[fx,by+bh+15]],'#fff9e9',null);
 c.fillStyle='#2c6259';c.font='bold 14px system-ui, sans-serif';c.fillText(lineInfo.speaker,bx+15,by+21);
 c.fillStyle='#243c38';c.font='17px system-ui, sans-serif';rows.forEach((line,i)=>c.fillText(line,bx+15,by+43+i*20,bw-30));
 c.restore()
}
// Individually staged literal metaphors where physical interaction matters.
const directedScenes={
 6(c,t){stageSubject(c,'flame',122,340,127,t);humanSubject(c,'person',307,343,229,t,0);stageSubject(c,'scarf',463,306,132,t);ellipse(c,296,355,94,11,'#ab805b32',null)},
 7(c,t){stageSubject(c,'ruler',319,316,293,t);stageSubject(c,'hand',122+progressOf(t)*326,260,95,t,0);line(c,[[117,341],[118+progressOf(t)*380,341]],'#b1764e',4)},
 8(c,t){humanSubject(c,'person',117,344,206,t,1);stageSubject(c,'pig',472,339,172,t);for(let i=0;i<7;i++){const f=(t+i*.11)%1;ellipse(c,202+f*160,248+f*f*88,5,5,'#f2dfbb','#766a50',.7)}},
 9(c,t){stageSubject(c,'jug',194,312,184,t,-.28-progressOf(t)*.52);stageSubject(c,'cup',442,329,164,t);ellipse(c,442,260,34,8,'#b6a184',null);humanSubject(c,'person',78,350,184,0,2)},
 12(c,t){stageSubject(c,'beach',319,350,278,t);line(c,[[81,332],[81+progressOf(t)*470,332]],'#6e6853',4);humanSubject(c,'person',520,342,194,t,3);stageSubject(c,'ruler',184+progressOf(t)*220,306,98,t,.23)},
 17(c,t){stageSubject(c,'bed',306,363,278,0);stageSubject(c,'dog',303,285,168+Math.sin(t*6.28)*5,0,-.12);c.save();c.font='bold 23px system-ui';c.fillStyle='#637e7a';for(let i=0;i<3;i++){const f=(t+i*.28)%1;c.globalAlpha=1-f*.7;c.fillText('z',336+f*48,195-f*56)}c.restore();humanSubject(c,'person',102,344,180,0,1);humanSubject(c,'person',522,344,180,0,4)},
 20(c,t){shape(c,[[192,200],[345,200],[583,400],[44,400]],'#687a7a',null);line(c,[[270,203],[320,400]],'#eee3bb',3);for(let i=0;i<6;i++)line(c,[[277+i*8,209+i*32],[280+i*8,223+i*32]],'#eee3bb',3);stageSubject(c,'car',183+Math.sin(t*Math.PI)*22,350-progressOf(t)*68,150,t);stageSubject(c,'car',423-progressOf(t)*60,322+progressOf(t)*29,150,t)},
 32(c,t){stageSubject(c,'tree',316,342,240,t);let a=t*2*Math.PI;humanSubject(c,'walker',318+Math.cos(a)*165,337+Math.sin(a)*14,172,t,3,Math.cos(a)>0)},
 43(c,t){stageSubject(c,'pit',325,349,215,t);stageSubject(c,'axe',315,280+progressOf(t)*84,130,t,-.2,1-progressOf(t)*.67);humanSubject(c,'person',121,344,195,t,1);humanSubject(c,'person',504,344,195,t,4,true)},
 51(c,t){stageSubject(c,'target',459,335,225,t);humanSubject(c,'person',132,345,206,t,1,true,true);for(let i=0;i<3;i++){let f=(t+i*.24)%1;line(c,[[232+f*200,216-i*16],[252+f*200,216-i*16]],'#6c7e6c',3)}},
 64(c,t){stageSubject(c,'tree',414,346,269,t,progressOf(t)*.23);stageSubject(c,'axe',233,283-Math.sin(t*Math.PI)*45,144,t,.6-progressOf(t)*1.2);humanSubject(c,'person',132,344,200,t,0)},
 69(c,t){stageSubject(c,'pudding',315,322,220,t);stageSubject(c,'spoon',430-progressOf(t)*90,260-progressOf(t)*50,130,t,-.5+progressOf(t)*.6);humanSubject(c,'person',88,343,186,t,1)},
 76(c,t){stageSubject(c,'pit',416,351,227,t);humanSubject(c,'walker',152+progressOf(t)*68,345,209,t,2);stageSubject(c,'bridge',472,309,135,t,0,.7)},
 79(c,t){stageSubject(c,'wood',328,316,245,0);stageSubject(c,'ruler',295+progressOf(t)*40,269,225,t);stageSubject(c,'scissors',512-progressOf(t)*65,296,105,t,-.22)},
 85(c,t){stageSubject(c,'fence',320,348,245,t);humanSubject(c,'person',320+Math.sin(t*Math.PI)*12,303,184,0,4);},
 89(c,t){stageSubject(c,'coin',320,318,247,t,0);const scale=Math.abs(Math.cos(t*Math.PI));c.save();c.translate(320,205);c.scale(Math.max(.05,scale),1);ellipse(c,0,0,76,76,'#d8b16c','#765b3f',3);ellipse(c,0,0,65,65,null,'#f1d7a1',2);line(c,[[-20,0],[20,0]],'#987146',5);if(t>.5)line(c,[[0,-20],[0,20]],'#987146',5);c.restore()},
 97(c,t){stageSubject(c,'wheat',105,336,153,t);stageSubject(c,'basket',466,344,198,t);for(let i=0;i<20;i++){const f=(t+i*.061)%1;ellipse(c,164+f*280,203+f*f*115+(i%3)*6,3.5,1.8,i%2?'#cfa768':'#9e8a64',null)}},
 101(c,t){stageSubject(c,'flag',553,339,135,t);stageSubject(c,'turtle',116+progressOf(t)*352,347,135,t);stageSubject(c,'rabbit',150+Math.min(progressOf(t)*2,1)*260,295,135,t);},
 115(c,t){stageSubject(c,'jar',328,344,245,t);for(let i=0;i<5;i++){let q=(t+i*.21)%1;ellipse(c,321,113+q*150,5,8,'#8ebcbc',null)}ellipse(c,328,324,61,7+progressOf(t)*13,'#7db3af8a',null)},
 129(c,t){stageSubject(c,'shirt',324,324,208,t);stageSubject(c,'needle',357-progressOf(t)*66,249-progressOf(t)*34,87,t,-.35);curve(c,[348,249],[[345,288,310,272],[290,280,288,301]],null,'#b65e4d',2)},
 131(c,t){stageSubject(c,'bird',114,321,151,t);stageSubject(c,'bird',511,317,151,t);stageSubject(c,'rock',235+progressOf(t)*170,295-Math.sin(t*Math.PI)*97,70,t)},
 133(c,t){for(let i=0;i<3;i++){stageSubject(c,'duck',90+i*156+progressOf(t)*55,337-(i%2)*12*(1-t),132,t)}},
 145(c,t){stageSubject(c,'pipe',321,325,280,t);stageSubject(c,'box',130+progressOf(t)*325,309-Math.sin(t*Math.PI)*36,93,t)},
 146(c,t){stageSubject(c,'pan',183,315,171,t);stageSubject(c,'pot',435,289,160,t);stageSubject(c,'flame',187,341,58,t);stageSubject(c,'flame',435,309,32+Math.sin(t*Math.PI*2)*4,t,0,.5)},
 158(c,t){stageSubject(c,'lemon',132,325,158,t);stageSubject(c,'jug',306,306,170,t,-.16-progressOf(t)*.42);stageSubject(c,'glass',487,332,163,t);for(let i=0;i<4;i++){let f=(t+i*.2)%1;ellipse(c,363+f*61,221+f*65,3,6,'#d4b66c',null)}},
 162(c,t){stageSubject(c,'tree',320,344,264,t,.13*Math.sin(t*6.28));for(let i=0;i<4;i++)curve(c,[65+t*109,137+i*25],[[168+t*84,135+i*25,262+t*90,143+i*25]],null,'#b6c9bc',2)},
 167(c,t){stageSubject(c,'tunnel',320,350,305,t);ellipse(c,320,231,22+progressOf(t)*27,29+progressOf(t)*22,'#f8df9c',null);humanSubject(c,'walker',143+progressOf(t)*139,345,174-progressOf(t)*45,t,3)},
 181(c,t){humanSubject(c,'person',322,348,250,t,2,true,true);stageSubject(c,'heart',395,246,83,t,0);},
 184(c,t){stageSubject(c,'jar',322,339,230,t);stageSubject(c,'speech',322,269-progressOf(t)*40,86,t,0,1-progressOf(t)*.4);humanSubject(c,'person',106,344,188,0,1)},
 185(c,t){stageSubject(c,'balloon',325,318,146+progressOf(t)*87,t);humanSubject(c,'person',101,345,185,t,0);humanSubject(c,'person',538,345,186,0,2,true)},
 198(c,t){stageSubject(c,'duck',321,332,233,t);for(let i=0;i<7;i++){let f=(t+i*.13)%1;ellipse(c,270+f*140,216+f*f*81,3,5,'#a2cbd0',null)}},
 217(c,t){stageSubject(c,'pod',319,325,273,t);stageSubject(c,'peas',125+progressOf(t)*100,290,80,t);stageSubject(c,'peas',507-progressOf(t)*100,290,80,t)},
 222(c,t){stageSubject(c,'ice',318,330,201,t);stageSubject(c,'hammer',320,259-Math.sin(t*Math.PI)*56,124,t,-.5+progressOf(t)*.8);humanSubject(c,'person',103,344,184,t,1);humanSubject(c,'person',534,344,184,t,2,true)},
 226(c,t){humanSubject(c,'dancer',204+Math.sin(t*Math.PI)*85,344,235,t,2,true);humanSubject(c,'dancer',436-Math.sin(t*Math.PI)*85,344,235,t+.5,5,true,true);},
 236(c,t){stageSubject(c,'rug',337,358,285,t);stageSubject(c,'paper',152+progressOf(t)*178,303,81,t,0,1-progressOf(t)*.9);stageSubject(c,'broom',221+progressOf(t)*174,336,155,t,.3)},
 237(c,t){for(let i=0;i<4;i++)stageSubject(c,'egg',125+i*135,342,58,t);humanSubject(c,'walker',136+progressOf(t)*370,330,210,t,4)},
 254(c,t){stageSubject(c,'egg',176,331,166,t);stageSubject(c,'chick',329,333,145*progressOf(t)+1,t,0,progressOf(t));stageSubject(c,'hen',498,338,170,t)},
 265(c,t){stageSubject(c,'faucet',319,258,172,t);stageSubject(c,'pit',317,352,204,t);for(let i=0;i<3;i++){let f=(t+i*.29)%1;stageSubject(c,'coin',293+f*23,240+f*119,45,t,f*.3,1-f*.9)}},
 268(c,t){humanSubject(c,'person',318,343,251,t,4);stageSubject(c,'belt',318,260,146*(1-progressOf(t)*.12),t);stageSubject(c,'receipt',527,330,116,t)},
 292(c,t){humanSubject(c,'runner',140+progressOf(t)*143,345,204,t,1);humanSubject(c,'runner',427+progressOf(t)*78,345,204,t,2,true);stageSubject(c,'baton',260+progressOf(t)*121,244,83,t,.5)},
 301(c,t){for(let i=0;i<5;i++){stageSubject(c,'chain',62+i*127+(i>2?progressOf(t)*16:0),275+(i===2?progressOf(t)*42:0),144,t,i%2?.1:-.1)}},
 306(c,t){stageSubject(c,'pot',321,326,174,t);humanSubject(c,'chef',150+progressOf(t)*42,346,229,t,1,false,true);humanSubject(c,'chef',493-progressOf(t)*42,346,229,t,4,true,true);stageSubject(c,'spoon',310+Math.sin(t*6.28)*37,262,93,t,.5)},
 330(c,t){stageSubject(c,'sprout',319,342,232,t);stageSubject(c,'scissors',473-progressOf(t)*130,230,120,t,-.22)},
 340(c,t){stageSubject(c,'goal',468-progressOf(t)*140,341,230,t);stageSubject(c,'football',180+progressOf(t)*100,343,95,t,progressOf(t)*2);humanSubject(c,'person',104,345,172,t,0)},
 353(c,t){stageSubject(c,'house',320,348,278,t);rect(c,273,218,95,82,'#d9e9e48a','#81a5a6',1);line(c,[[321,220],[321,300]],'#789d9b',2);stageSubject(c,'rock',106+progressOf(t)*181,310-Math.sin(t*Math.PI)*109,72,t)},
 354(c,t){stageSubject(c,'pot',181,330,222,t);stageSubject(c,'teapot',441,330,215,t);for(let i=0;i<3;i++){let f=(t+i*.31)%1;ellipse(c,177+f*23,192-f*63,11+f*9,5+f*3,'#7f858071',null)}},
 365(c,t){humanSubject(c,'person',125,345,202,t,0);stageSubject(c,'straw',327,318,196,t);stageSubject(c,'hand',492-progressOf(t)*108,265-progressOf(t)*34,111,t,-.23)},
 380(c,t){stageSubject(c,'battery',319,313,270,t);rect(c,245,205,148*progressOf(t),61,'#5d977e',null,3);stageSubject(c,'plug',128+progressOf(t)*65,328,98,t)},
 394(c,t){stageSubject(c,'candle',320,336,232,t);ellipse(c,320,289,14,22,'#e7ad64',null);stageSubject(c,'clock',504,326,122,t);humanSubject(c,'person',102,344,180,0,3)},
 415(c,t){stageSubject(c,'oyster',320,335,260,t);stageSubject(c,'pearl',320,278-progressOf(t)*78,89,t);stageSubject(c,'globe',515,322,124,t)},
 430(c,t){humanSubject(c,'person',117,344,221,t,3);humanSubject(c,'person',521,344,221,t,0,true);stageSubject(c,'plate',319,336,219,t);stageSubject(c,'bread',285+progressOf(t)*50,286,140,t)},
 435(c,t){stageSubject(c,'cake',321,335,248,t);stageSubject(c,'cherries',321,167+progressOf(t)*81,84,t);},
 451(c,t){stageSubject(c,'box',265,340,237,t);stageSubject(c,'bulb',266+progressOf(t)*184,256-progressOf(t)*106,153,t);},
 454(c,t){stageSubject(c,'board',322,335,229,t);stageSubject(c,'nail',325,278+progressOf(t)*38,92,t);stageSubject(c,'hammer',327,207-Math.sin(t*Math.PI)*65+progressOf(t)*28,145,t,-.35)},
 462(c,t){stageSubject(c,'trap',316,342,245,t);stageSubject(c,'mouse',122+progressOf(t)*118,344,114,t);stageSubject(c,'tools',508,327,116,t)},
 463(c,t){stageSubject(c,'wheel',324,341,260,t,progressOf(t)*6.28);humanSubject(c,'person',109,344,191,0,0);stageSubject(c,'tools',525,326,112,t)},
 464(c,t){stageSubject(c,'nut',321,332,204,t);stageSubject(c,'hammer',321,219-Math.sin(t*Math.PI)*60,145,t,-.25+progressOf(t)*.35)},
 470(c,t){humanSubject(c,'thinker',180,345,225,t,3);stageSubject(c,'coin',325,169+progressOf(t)*128,89,t,progressOf(t)*.23);stageSubject(c,'bulb',480,303,153,t,0,.35+progressOf(t)*.65)},
 472(c,t){stageSubject(c,'circle',422,329,225,t);stageSubject(c,'bluesquare',146+progressOf(t)*193,295,137,t,.12);},
 483(c,t){stageSubject(c,'rose',320,344,236,t);stageSubject(c,'thorn',454,339,165,t);humanSubject(c,'person',111,344,192,t,2)},
 500(c,t){humanSubject(c,'person',152,344,234,t,3);stageSubject(c,'smartphone',326,329,191,t,0,1-progressOf(t)*.35);stageSubject(c,'mirror',503,334,184,t,0,.6+progressOf(t)*.4)}
};

// Visual review corrections: render physical objects, not their homonyms.
Object.assign(artRegistry,{
 rope(c){curve(c,[10,67],[[25,91,85,95],[91,59,50,47],[12,33,20,15],[43,4,77,20],[78,33,52,36],[39,21,23,37],[34,55,67,64],[87,76,67,88]],null,'#775439',9);curve(c,[10,67],[[25,91,85,95],[91,59,50,47],[12,33,20,15],[43,4,77,20],[78,33,52,36],[39,21,23,37],[34,55,67,64],[87,76,67,88]],null,'#c5a16c',6)},
 spade(c){line(c,[[49,16],[49,67]],'#886b4a',8);curve(c,[38,18],[[35,4,50,5],[67,5,62,18],[38,18]],null,'#3f5d60',5);curve(c,[31,58],[[31,85,50,95],[69,85,69,58],[31,58]],shade(c,30,58,38,37,'#b2c2c1','#587579'),'#42575c',2,true)},
 pepper(c){curve(c,[48,17],[[66,2,76,27],[84,54,57,79],[19,94,14,88],[35,67,32,42],[28,21,48,17]],shade(c,15,15,70,75,'#da856c','#a83b32'),'#6e4338',1,true);curve(c,[49,20],[[45,5,59,3]],null,'#708850',6)},
 pin(c){ellipse(c,50,20,13,13,'#c77d68','#825246',1);line(c,[[50,32],[50,89]],'#a9b9bb',4);shape(c,[[48,87],[52,87],[50,97]],'#65767b',null)}
});
function sharedRope(c,t,mode=0){const q=progressOf(t),a=140+q*48,b=493-q*48;humanSubject(c,'person',a,352,225,t,2,false,true,'carry');humanSubject(c,'person',b,352,225,t,4,true,true,'carry');curve(c,[a+54,241],[[320,mode===1?280-40*q:247+25*Math.sin(t*6.28),b-54,241]],null,'#93673e',12);curve(c,[a+54,241],[[320,mode===1?280-40*q:247+25*Math.sin(t*6.28),b-54,241]],null,'#d0ab74',7)}
function sharedBox(c,t){const q=progressOf(t);humanSubject(c,'person',150+q*55,350,222,t,2,false,true,'carry');humanSubject(c,'person',475+q*55,350,222,t,5,true,true,'carry');stageSubject(c,'box',313+q*55,288,140,t)}
function bedside(c,t,night=false){stageSubject(c,'bed',318,367,291,0);humanSubject(c,'person',460+progressOf(t)*45,345,200,t,2);if(night)stageSubject(c,'lamp',119,318,125,t)}
Object.assign(directedScenes,{
 12(c,t){humanSubject(c,'person',502,346,204,t,3);line(c,[[72,345],[72+progressOf(t)*404,345]],'#7d6142',5);stageSubject(c,'spade',125+progressOf(t)*348,326,116,t,.36)},
 44(c,t){stageSubject(c,'spade',300,349,260,t);humanSubject(c,'pointing',493,350,200,t,2,true,true)},
 54(c,t){line(c,[[322,51],[322,348]],'#94754c',13);line(c,[[322,51],[322,348]],'#dbc295',8);for(let i=0;i<12;i++)line(c,[[317,61+i*24],[327,68+i*24]],'#896d4b',1);humanSubject(c,'climber',284,347-progressOf(t)*96,200,t,2,false,true,'carry')},
 63(c,t){curve(c,[60,336],[[202,331,269,299],[341,263,420,115],[565,89]],null,'#557f77',8);for(let x=60;x<570;x+=100)line(c,[[x,340],[x,348]],'#526663',2);humanSubject(c,'walker',90+progressOf(t)*365,339-progressOf(t)*progressOf(t)*215,145,t,3)},
 65(c,t){stageSubject(c,'laptop',333,329,208,t);humanSubject(c,'person',122,345,212,t,3,false,true);stageSubject(c,'book',510,326,128,t);stageSubject(c,'chart',331,214,98,t,0,progressOf(t))},
 85(c,t){stageSubject(c,'fence',320,348,340,t);c.save();c.translate(0,26);humanSubject(c,'kneeler',320,268+8*Math.sin(t*6.28),222,t,2);c.restore()},
 92(c,t){stageSubject(c,'lifebuoy',483,329,109,t);humanSubject(c,'swimmer',226+progressOf(t)*120,300,185,t,3,false,true);water(c,305+Math.sin(t*6.28)*4,t,['#e6e8cb','#8db5bd','#537f90'])},
 119(c,t){stageSubject(c,'desk',321,361,318,t);stageSubject(c,'book',330,286,140,t);stageSubject(c,'lamp',169,281,167,t);ellipse(c,178,154,55+Math.sin(t*6.28)*3,55,'#ffe0a22a',null);humanSubject(c,'thinker',480,354,210,t,1,true,true)},
 140(c,t){stageSubject(c,'wings',319,248,226,t,.08*Math.sin(t*6.28));stageSubject(c,'clock',320+Math.sin(t*6.28)*78,286-progressOf(t)*105,180,t,.08*Math.sin(t*6.28))},
 142(c,t){stageSubject(c,'envelope',310+progressOf(t)*80,302,222,t);humanSubject(c,'pointing',111,344,220,t,2,false,true);line(c,[[260,345],[560,345]],'#b79461',3)},
 153(c,t){stageSubject(c,'door',168,353,252,t);stageSubject(c,'door',471,353,252,t);shape(c,[[414,150],[483,172],[483,339],[414,351]],'#d9b98c','#6b6252',2);humanSubject(c,'walker',243+progressOf(t)*158,349,170,t,1)},
 189(c,t){bedside(c,t,true)},
 201(c,t){humanSubject(c,'person',234,349,225,t,3,false,true);humanSubject(c,'person',423-progressOf(t)*76,349,225,t,4,true);stageSubject(c,'umbrella',323,229,250,t)},
 209(c,t){humanSubject(c,'walker',231+progressOf(t)*40,349,215,t,2);humanSubject(c,'walker',389+progressOf(t)*40,349,215,t,1,true);stageSubject(c,'umbrella',310+progressOf(t)*40,229,250,t)},
 216(c,t){stageSubject(c,'sheep',132,340,170,t);stageSubject(c,'sheep',511,340,170,t);const x=317+Math.sin(t*6.28)*22;for(let i=0;i<7;i++)ellipse(c,x-47+(i%4)*28,252+Math.floor(i/4)*25,29,27,'#39494c','#28373a',2);ellipse(c,x+65,267,22,29,'#332e31','#23393b',2);ellipse(c,x+73,262,3,3,'#eee2c3',null);line(c,[[x-36,285],[x-36,333]],'#303d3f',10);line(c,[[x+37,287],[x+37,333]],'#303d3f',10)},
 223:sharedBox,286:sharedBox,311:sharedBox,
 260(c,t){stageSubject(c,'hand',312,331,186,t);stageSubject(c,'bird',316,226,138,t);stageSubject(c,'tree',506,347,210,t);stageSubject(c,'bird',472+Math.sin(t*6.28)*12,190,80,t);stageSubject(c,'bird',558,240,80,t)},
 283(c,t){stageSubject(c,'ladder',321,355,280,t);humanSubject(c,'climber',301,346-progressOf(t)*116,182,t,2,false,true,'carry');stageSubject(c,'briefcase',505,345,123,t)},
 296(c,t){stageSubject(c,'ladder',321,355,280,t);humanSubject(c,'climber',298,345-progressOf(t)*116,181,t,3,false,true,'carry');stageSubject(c,'globe',516,332,135,t)},
 297(c,t){humanSubject(c,'swimmer',320+Math.sin(t*6.28)*29,360,224,t,3,true,true);water(c,222+Math.sin(t*6.28)*6,t,['#dce1d7','#8db1b6','#4f8290']);stageSubject(c,'lifebuoy',320,275,202,t)},
 304(c,t){sharedRope(c,t)},318(c,t){sharedRope(c,t,1)},323(c,t){sharedRope(c,t)},
 303(c,t){stageSubject(c,'sailboat',414,352,327,t);rect(c,0,301,260,54,'#b19069','#886e50',2);humanSubject(c,'walker',120+progressOf(t)*125,304,160,t,2);humanSubject(c,'person',419,267,118,t,4,true,true)},
 308(c,t){stageSubject(c,'ship',326,354,340,t);humanSubject(c,'captain',329,223,120,t,2,true,true);stageSubject(c,'compass',531,248,106,t)},
 309(c,t){stageSubject(c,'ship',329,354,343,t);humanSubject(c,'person',297,257,104,t,1,false,true);humanSubject(c,'person',382,257,104,t,4,true,true);stageSubject(c,'tools',471,288,74,t)},
 320(c,t){stageSubject(c,'ship',325,353,345,t);humanSubject(c,'captain',337,250,129,t,3,false,true);stageSubject(c,'wheel',387,249,93,t,progressOf(t)*.7)},
 354(c,t){stageSubject(c,'pot',182,342,215,t);c.save();c.globalAlpha=.75;ellipse(c,182,272,66,53,'#343838',null);c.restore();stageSubject(c,'kettle',448,341,219,t);ellipse(c,445,270,66,51,'#3f4748',null);for(let i=0;i<4;i++)ellipse(c,192+i*12,140-i*13-Math.sin(t*6.28)*9,12,5,'#7d938a77',null)},
 379(c,t){bedside(c,t,true);stageSubject(c,'clock',524,303,123,t)},
 388(c,t){bedside(c,t,false);stageSubject(c,'testtube',119,315,100,t)},
 391(c,t){bedside(c,t,false)},
 394(c,t){c.save();c.translate(322,266);c.rotate(.08);litRect(c,-145,-22,290,44,'#f0d8a7','#c8a579',9);for(const sign of [-1,1]){line(c,[[sign*145,0],[sign*164,0]],'#66523e',4);ellipse(c,sign*177,0,21+Math.sin(t*6.28)*4,12,'#e7a756',null);ellipse(c,sign*177,0,8,7,'#fff2aa',null)}c.restore();stageSubject(c,'clock',324,359,110,t)},
 405(c,t){humanSubject(c,'person',159,329,208,t,3,false,true);stageSubject(c,'testtube',256+progressOf(t)*41,304,95,t,.2);ellipse(c,304,328,21+progressOf(t)*33,7,null,'#b3d5d0',2)},
 414(c,t){humanSubject(c,'person',155,347,217,t,3,false,true);stageSubject(c,'speech',250,216,90,t);for(let i=0;i<4;i++)strokeArc(c,430,310,40+i*31+progressOf(t)*18,Math.PI,2*Math.PI,'#e3f2e7',3)},
 441(c,t){stageSubject(c,'pin',320,329,208,t);stageSubject(c,'broom',186+progressOf(t)*48,342,161,t,.2);stageSubject(c,'toolbox',510,342,137,t)},
 497(c,t){stageSubject(c,'bridge',322,359,350,t);humanSubject(c,'walker',101+progressOf(t)*251,329,176,t,3);stageSubject(c,'lamp',132+progressOf(t)*251,246,83,t)}
});
