save.land=0;save.tiles=[2,2,2,2,2, 6,6,6,6,0, 4,4,4,0,0, 5,5,5,0,0, 3,3,3,3,0];
startRound();print('trees',G.trees.length,'walls',G.walls.length,'ponds',G.zones.filter(z=>z.pond).length,'flowers',G.flowers.length,'houses',G.houses.length,'ai',G.aiCount);
assert(G.trees.length===5&&G.walls.length===4&&G.zones.filter(z=>z.pond).length===3&&G.flowers.length===3&&G.houses.length===4&&G.aiCount===9,'counts');
// lege eiland = leeg veld
save.tiles=[...Array(16).fill(1),...Array(6).fill(4),5,5,0];
startRound();assert(!G.trees.length,'gewone grastegels zijn geen fruitbomen');
setupBoss();assert(!G.trees.length,'ook geen automatische grasbomen in het baasveld');
save.land=1;startRound();assert(!G.trees.length,'gewone strandtegels blijven land');save.land=0;
save.tiles=Array(25).fill(0);startRound();assert(!G.trees.length&&!G.walls.length&&!G.zones.length,'empty');
save.tiles=[2,2,2,2,2, 6,6,6,6,0, 4,4,4,0,0, 5,5,5,0,0, 3,3,3,3,0];
// speler kan niet door een muur
startRound();snakes=[player];holes=[];G.aiCount=0;{const w=G.walls[0],hor=w.x1-w.x0>w.y1-w.y0,cx=(w.x0+w.x1)/2,cy=(w.y0+w.y1)/2;player.invuln=99;
 const a=hor?Math.PI/2:0;place(player,hor?cx:cx-120,hor?cy-120:cy);player.a=a;player.want=a;let through=false;
 for(let i=0;i<180;i++){player.want=a;step(1);if(hor?player.y>w.y1+5&&Math.abs(player.x-cx)<(w.x1-w.x0)/2-30:player.x>w.x1+5&&Math.abs(player.y-cy)<(w.y1-w.y0)/2-30)through=true}
 print('na muur',player.x|0,player.y|0,'wall',w.x0|0,w.y0|0,w.x1|0,w.y1|0);assert(!through,'not through wall')}
// AI zit niet vast in muren, fruit uit bomen, bolletjes uit bloemen, slangetjes uit huisjes
startRound();G.pipeAt=Infinity;let stuck=0,tot=0,tiny=0;const f0=G.trees.map(t=>t.x);let treeFruit=0;
const near=(o,arr,d)=>arr.some(t=>Math.hypot(o.x-t.x,o.y-t.y)<d);
for(let k=0;k<60*40;k++){step(1);if(G.mode!=='round')break;for(const s of snakes)if(s.ai&&s.alive){tot++;if(wallHit(s.x,s.y,0))stuck++}
 for(const s of snakes)if(s.ai&&!s.seen){s.seen=1;if(near(s,G.houses.map(h=>({x:h.x,y:h.y+40})),40))tiny++}}
treeFruit=fruits.filter(f=>near(f,G.trees,100)).length;const flowerOrbs=orbs.filter(o=>near(o,G.flowers,110)).length;
print('AI in muur',stuck,'/',tot,'boomfruit',treeFruit,'bloem-orbs',flowerOrbs,'huis-slangetjes',tiny);
assert(stuck/tot<.002,'AI not in walls');assert(treeFruit>=2,'trees drop fruit');assert(flowerOrbs>=15,'flowers grow orbs');assert(tiny>=1,'snakes from houses');
// baas te verslaan met muren
for(let r=0;r<2;r++){save.boss=1;startRound();G.pipeAt=Infinity;step(60*64);const b=G.boss;assert(G.walls.length===4,'walls in boss arena');let t=0;
 while(G.mode==='boss'&&t<60*120){const tgt=b.segs[Math.floor(b.segs.length*.75)];player.want=clearDir(player,Math.atan2(tgt.y-player.y,tgt.x-player.x));step(1);t++}
 print('baas met muren: win',!b.alive,'tijd',(t/60).toFixed(1),'hits',G.hits)}
