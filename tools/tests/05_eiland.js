const click=(i,j)=>{const q=tileXY(i,j);els.ic.fire('pointerdown',{clientX:q[0],clientY:q[1]-BH})};
save.blocks=3000;openIsland();assert(els.island.classList.contains('on'),'island open');
const barText=e=>(e._h||'')+(e.textContent||'')+(e.children||[]).map(barText).join('');
assert(barText(els.islBar).includes('3000')&&barText(els.islBar).includes('Daarna: <em>'+landOf(save.land+1).name)&&barText(els.islBar).includes('+25 bouwen!'),'eilandbalk toont blokjes en volgend land');
tool=4;click(2,2);assert(save.tiles[12]===4&&save.blocks===2900,'pond built');
assert(barText(els.islBar).includes('2900')&&barText(els.islBar).includes('1/25'),'eilandbalk ververst na bouwen');
tool=6;click(2,2);assert(save.tiles[12]===4&&save.blocks===2900,'bezette tegel en saldo blijven intact');
click(0,0);assert(save.tiles[0]===6&&save.blocks===2800,'kasteel op een lege tegel');
tool=3;click(2,3);tool=5;click(1,2);
for(let k=0;k<200;k++){__now+=16;islandLoop(__now)}
assert(pets.length===1&&pets[0].i!==null,'pet placed on island');
const p=pets[0];print('pet at',p.i.toFixed(2),p.j.toFixed(2),'trail',p.trail.length);
assert(save.tiles[Math.round(p.i)*N+Math.round(p.j)],'pet on built tile');
els.ic.fire('pointerdown',{clientX:p.sx,clientY:p.sy});assert(bubble,'bubble on tap');
assert(kid&&save.tiles[Math.round(kid.i)*N+Math.round(kid.j)],'Marcus loopt op een gebouwde tegel');
els.ic.fire('pointerdown',{clientX:kid.sx,clientY:kid.sy-15});assert(kid.pose==='wave'&&bubble&&bubble.x===kid.sx,'tik op Marcus laat hem zwaaien');
tool=1;click(0,1);assert(save.tiles[1]===1&&kid.pose==='cheer','bouwen laat Marcus juichen');
// bazen als huisdieren
startRound();G.pipeAt=Infinity;step(60*64);G.hits=1;G.time=10;finish(true);assert(save.bossHeads.length===1,'boss saved');
openIsland();assert(pets.length===2&&pets[1].boss,'boss pet');
// land vol -> nieuw land + galerij
save.blocks=5000;tool=2;pets=[];for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(!save.tiles[i*N+j])click(i,j);
assert(save.land===1&&save.past.length===1&&save.past[0].t.includes(6)&&save.past[0].t.includes(2)&&save.tiles.every(v=>!v),'land done + past saved');
for(let k=0;k<20;k++){__now+=16;islandLoop(__now)}
// volgende doel in het menu
save.blocks=340;save.tiles=Array(25).fill(0);save.tiles[0]=1;showScreen('menu');buildMenu();
assert(nextGoal().k==='build'&&nextGoal().can===3&&barText(els.toIsland).includes('+3'),'doel: 3 stukjes bouwen, badge op eilandknop');
els.goalBtn.onclick();assert(els.island.classList.contains('on'),'doelknop opent het eiland');
save.blocks=40;assert(nextGoal().k==='blocks'&&nextGoal().text.includes('60'),'doel: blokjes sparen voor een stukje');
save.land=24;save.tiles=Array(25).fill(1);assert(nextGoal().k==='boss'&&nextGoal().text.includes(bossLen(save.boss)),'doel: baas als alles gebouwd is');
