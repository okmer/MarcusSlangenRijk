save.land=0;save.tiles=[2,2,3,4,5,6,6,2,5,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];startRound();G.pipeAt=Infinity;player.invuln=999;step(60*66);print(G.mode);assert(G.mode==='boss','boss');step(60*5);
G.combo=30;player.fast=3;player.shield=true;step(30);
for(let i=0;i<8;i++){startVictory&&0}
const b=G.boss;b.len=b.maxHp*.05;bossCheck(b);step(60*6);print('mode',G.mode);
openIsland();drawIsland();openTut();buildMenu();
for(const sk of SK){drawSkinCard(document.createElement('canvas').getContext('2d'),sk)}
const s0=mkSnake(10,10,20,SK[3],{ai:true});const n=nameOf(s0);print('naam',n);assert(n===nameOf(s0)&&/Spookje/.test(n),'stable name');
const field=els.playerName;assert(field.value==='Marcus','default player name');
field.value='  Zoë  ';field.fire('input');field.fire('blur');
assert(field.value==='Zoë'&&nameOf(player)==='Zoë'&&JSON.parse(localStorage.getItem('slangenrijk')).playerName==='Zoë','saved display name');
field.value=' ';field.fire('input');field.fire('blur');assert(field.value==='Marcus'&&nameOf(player)==='Marcus','reset name');
for(const L of [...LANDS,...secondLap,GAME_LAND]){assert(WEATHER[L.deco],'weather for '+L.deco);drawWeather(L)}
startRound();popCubes(player.x,player.y,['#ffe14d','#ff6139'],10,1);assert(G.debris.length===10,'3D debris spawned');
step(20);assert(G.debris.some(p=>p.z>=0),'debris bounces above ground');
const ab=[];angerVoxels((...x)=>ab.push(x),player,rad(player),1);assert(ab.length===5,'3D anger voxels');
const looper=mkSnake(600,600,80,SK[0]);looper.a=0;looper.want=0;
for(let i=0;i<looper.segs.length;i++){const t=i/looper.segs.length;looper.segs[i]={x:600+Math.sin(t*TAU)*48,y:600+Math.sin(t*TAU*2)*48,z:0}}
looper.segs[0].x=looper.segs[40].x;looper.segs[0].y=looper.segs[40].y;looper.x=looper.segs[0].x;looper.y=looper.segs[0].y;
archBody(looper);
assert(looper.segs[0].z>rad(looper),'crossing head arches over own body');
assert(looper.segs[looper.segs.length-1].z===0,'older tail stays grounded');
const ow=W,oh=H;W=1024;H=768;assert(showRadar(),'radar shown on iPad/Chromebook size');drawRadar();
W=390;H=844;assert(!showRadar(),'radar hidden on narrow mobile screen');
W=667;H=375;assert(!showRadar(),'radar hidden on short mobile landscape');
W=ow;H=oh;
for(const h of HATS){const boxes=[];voxelHat((...x)=>boxes.push(x),100,100,0,12,h.id,0,1);assert(h.id==='none'?boxes.length===0:boxes.length>0,'3D hat '+h.id)}
assert(hatMount(SK.find(s=>s.h==='pet'),'crown').z>2.4,'Pet-held hat mounts above cap');
assert(hatMount(SK.find(s=>s.h==='eenhoorn'),'crown').f<-.4,'Eenhoorn hat mounts behind horn');
assert(hatMount(SK.find(s=>s.h==='konijn'),'crown').f>.2,'Konijn hat mounts ahead of ears');
assert(hatMount(SK.find(s=>s.h==='kikker'),'head').wide>1.2,'Kikker headset clears wide head');
const cg=[];voxelHat((...x)=>cg.push(x),100,100,0,12,'crown',0,1,SK[0],true);
assert(cg.some(b=>b[6]==='#73fff2'),'Crowned 3D royal crown shows turquoise pixel gem');
// punt 6: ronde-events, AI-karakters (Schatslang) en epische baas-intro
startRound();G.t=27;stepRoundEvent(.1);assert(G.event&&G.evDone,'round mini-event fires');
const b0=save.blocks,loot=mkSnake(player.x+40,player.y,10,roleSkin('loot',SK[0]),{ai:true,role:'loot'});
assert(nameOf(loot)==='Schatslang'&&nameIcon(loot)==='gem','loot snake name and voxel icon');
eatSnake(loot,player);assert(save.blocks===b0+30,'loot snake awards +30 blocks');
startBossIntro();const head=G.nextBossSkin.h;assert(G.mode==='intro'&&G.intro===3,'boss intro starts');
drawBossIntro();setupBoss();assert(G.boss.skin.h===head,'boss keeps intro portrait');
// punt 7: 2-spelermodus (uitlegscherm + Samen + Duel)
els.playCoop.onclick();assert(els.tut2p.classList.contains('on')&&els.cards2p.children.length===3,'2P uitlegscherm opent met 3 kaarten');
const s2Before=save.skin2;els.tut2pSwap.onclick();assert(save.skin2!==s2Before&&els.tut2p.classList.contains('on'),'2P uitlegscherm wisselt P2-skin');
els.tut2pGo.onclick();assert(player2&&G.p2Mode==='coop'&&snakes.includes(player2)&&!els.tut2p.classList.contains('on'),'2P coop start vanaf uitleg');
player.invuln=player2.invuln=0;player.len=60;player2.len=12;place(player,500,500);place(player2,500,500);
collisions();assert(player.alive&&player2.alive,'2P coop has no friendly fire');
setupBoss();assert(player2&&snakes.includes(player2),'2P coop carries both players into boss');
player.invuln=0;hurtPlayer(true,player);assert(!player.alive&&G.mode==='boss','coop stays alive while P2 survives');
els.playDuel.onclick();assert(els.tut2p.classList.contains('on')&&els.tut2pTitle.textContent.includes('Duel'),'2P duel uitlegscherm');
els.tut2pBack.onclick();assert(els.menu.classList.contains('on'),'2P uitleg terug naar menu');
startRound(null,'duel');assert(player2&&G.p2Mode==='duel','2P duel starts');
player.invuln=player2.invuln=0;player.len=80;player2.len=14;place(player,500,500);place(player2,500,500);
collisions();assert(!player2.alive&&G.duel[0]===1,'2P duel KO counted');
G.time=0;step(1);assert(G.mode==='result'&&/wint|Gelijkspel/.test(els.resTitle.textContent),'2P duel ends with winner');
quitGame();assert(!player2,'solo restored on quit');
// menupodium: Marcus wacht naast de slang, kijkt naar de slang, knippert en zwaait af en toe
const heroLoop=[...Array(100)].map((_,i)=>heroKid(i/10));
assert(heroLoop.some(k=>k.pose==='wave'&&k.raise===1)&&heroLoop.some(k=>k.a<.5)&&heroLoop.some(k=>k.blink),'menu Marcus idles and waves');
const heroT0=heroT;stepHeroStage(.5);assert(heroT>heroT0,'menu podium animates');
