// fruitkansen
fruits=[];G={mode:'round',w:2200,h:1800};const cnt={};for(let i=0;i<20000;i++)addFruit();for(const f of fruits)cnt[f.k]=(cnt[f.k]||0)+1;
print('fruit',JSON.stringify(cnt));assert(cnt.m>3500&&cnt.h>2500&&cnt.s>1500&&cnt.a>5500,'fruit mix');
{const s=mkSnake(500,500,40,SK[0]);
 for(const [k,t,d] of [['a','fast',6],['b','big',8],['m','mag',8],['s','star',7]]){
  applyFruit(s,k);assert(s[t]===d,'eerste '+k);s[t]-=1.5;
  applyFruit(s,k);assert(s[t]===2*d-1.5,'resttijd plus nieuwe duur '+k);
  s[t]=-.01;applyFruit(s,k);assert(s[t]===d,'volledige duur na afloop '+k);
 }}
// gras: geen plekken; strand: water
save.land=0;startRound();assert(G.zones.length===0,'gras geen plekken');
save.land=1;startRound();assert(G.zones.length===6&&G.zones.every(z=>z.k==='water'&&Math.hypot(z.x-G.w/2,z.y-G.h/2)>320+z.r),'water zones');
// water vertraagt
function speed(inZone){player.invuln=99;orbs=[];fruits=[];holes=[];G.orbCount=0;G.fruitCount=0;G.aiCount=0;const z=G.zones[0];let fy=200;while(zoneAt(300,fy,60))fy+=100;player.a=0;player.want=0;place(player,inZone?z.x-z.r*.6:200,inZone?z.y:fy);snakes=[player];const x=player.x;step(10);return player.x-x}
const vin=speed(true),vout=speed(false);print('water',vin.toFixed(1),'vs',vout.toFixed(1));assert(vin<vout*.7,'water slows');
// ijs: draaien langzaam
save.land=4;startRound();{const z=G.zones[0];snakes=[player];player.invuln=99;place(player,z.x,z.y);player.a=0;player.want=Math.PI/2;keys.ArrowDown=false;
 const a0=player.a;update(0.1);const ice=player.a-a0;let fx=200;while(zoneAt(fx,900,30))fx+=100;place(player,fx,900);player.a=0;player.want=Math.PI/2;update(0.1);const norm=player.a;print('ijs draai',ice.toFixed(3),'normaal',norm.toFixed(3));assert(ice<norm*.4,'ice turning')}
// lava: korter, minimaal 8; ster beschermt
save.land=3;startRound();{const z=G.zones[0];snakes=[player];holes=[];G.aiCount=0;fruits=[];G.fruitCount=0;orbs=[];G.orbCount=0;G.goldT=99;player.len=100;player.invuln=0;
 for(let i=0;i<120;i++){place(player,z.x,z.y);player.invuln=0;update(1/60)}print("lava len",player.len.toFixed(1),"alive",player.alive,"inv",player.invuln,"z",z.r|0,"snakes",snakes.length);assert(player.len<97&&player.len>90,'lava burns');
 player.len=9;for(let i=0;i<300;i++){place(player,z.x,z.y);player.invuln=0;update(1/60)}assert(player.len>=8,'lava floor');
 player.len=50;player.star=5;for(let i=0;i<60;i++){place(player,z.x,z.y);update(1/60)}assert(player.len===50,'star protects')}
// AI ontwijkt lava (statistisch)
{let inLava=0,tot=0;save.land=3;startRound();for(let k=0;k<60*30;k++){step(1);for(const s of snakes)if(s.ai&&s.alive){tot++;const z=zoneAt(s.x,s.y);if(z)inLava++}}print('AI in lava',(100*inLava/tot).toFixed(2)+'%');assert(inLava/tot<.06,'AI avoids lava')}
// magneet
save.land=0;startRound();snakes=[player];orbs=[];player.invuln=99;place(player,1000,900);player.a=0;player.want=0;G.orbCount=0;G.fruitCount=0;G.goldT=99;addOrb(1000,1150,3);const mo=orbs[0];
step(20);assert(orbs.includes(mo),'geen magneet: blijft liggen');player.mag=8;place(player,1000,900);orbs[0].x=1000;orbs[0].y=1150;step(40);assert(!orbs.includes(mo),'magneet trekt');
// goud
orbs=[];addGold();const g=orbs[0];g.x=player.x+5;g.y=player.y;const l0=player.len;step(1);print('goud +',(player.len-l0).toFixed(1));assert(player.len-l0>=19,'gold +20');
G.goldT=0.01;step(2);assert(orbs.some(o=>o.gold),'gold spawns');
// schild in ronde
startRound();for(const s of snakes)if(s!==player)s.alive=false;snakes=[player];player.invuln=0;player.shield=true;
const big=mkSnake(600,600,200,SK[3],{ai:true});big.invuln=0;snakes.push(big);eatSnake(player,big);assert(player.alive&&!player.shield&&player.invuln>0,'shield saves');
player.invuln=0;eatSnake(player,big);assert(!player.alive,'second time dies');
// schild bij baas
save.land=0;startRound();G.pipeAt=Infinity;step(60*64);assert(G.mode==='boss','boss');player.shield=true;player.invuln=0;const pl=player.len;hurtPlayer();assert(G.hits===0&&player.len===pl&&!player.shield,'boss shield');
// baas in lava
save.land=3;save.boss=1;startRound();G.pipeAt=Infinity;step(60*64);assert(G.mode==='boss'&&G.zones.length===9,'lava boss arena');
{const b=G.boss,z=G.zones[0],l=b.len;for(let i=0;i<60;i++){b.segs[0].x=b.x=z.x;b.segs[0].y=b.y=z.y;update(1/60)}print('baas lava',l|0,'->',b.len|0);assert(b.len<l-b.maxHp*.02,'boss burns')}
// render elk land
for(let L=0;L<8;L++){save.land=L;startRound();step(30);player.shield=true;player.mag=3;addGold();step(5)}
