function toBoss(){save.boss=save.boss||0;startRound();G.pipeAt=Infinity;step(60*64);assert(G.mode==='boss','boss')}
startRound();setupBoss();
{
 const b=G.boss;G.walls=[];G.zones=[];
 function pace(s,x){s.a=s.want=0;s.x=x;s.y=600;moveSnake(s,.05);return s.x-x}
 for(const len of [30,600,1200]){
  player.len=len;b.angry=len>30;
  assert(Math.abs(pace(player,500)-pace(b,900))<1e-8,'gelijke kruissnelheid bij elke lengte');
 }
 G.zones=[{x:500,y:600,r:40,k:'water'},{x:900,y:600,r:40,k:'turbo'}];
 assert(Math.abs(pace(player,500)-pace(b,900))<1e-8,'turbo haalt een vertraagde speler niet in');
 player.boost=true;assert(pace(player,500)>pace(b,900),'met boost bouw je afstand op');
 startRound();setupBoss();
}
{
 const b=G.boss;player.len=30;player.x=100;player.y=100;b.len=b.maxHp=500;
 b.segs=Array.from({length:500},(_,i)=>({x:1000+i,y:100}));
 b.segs[11]={x:100,y:100};b.segs[13]={x:101,y:100};
 const untouched=b.segs[13];orbs=[];bossClash();
 assert(b.len===499&&b.segs.length===499&&b.segs.includes(untouched),'alleen het geraakte aaneengesloten deel');
 assert(orbs.length===1&&Math.hypot(orbs[0].x-100,orbs[0].y-100)<10,'buit op de bijtplek');
 bossClash();assert(b.len===499,'niet elke frame een hap');
 player.x+=5;bossClash();assert(b.len===499,'alleen de kop: vijf eenheden is nog geen heel segment');
 for(let i=4;i<=16;i+=4)player.segs[i]={x:100+i,y:100};
 bossClash();assert(b.len===498&&G.bites===2,'overlap maakt volgende hap al mogelijk zonder timer');
 player.y=400;bossClash();player.y=100;
 b.len=351;b.segs.length=351;for(let i=8;i<100;i++)b.segs[i]={x:100,y:100};
 bossClash();assert(b.len<350&&b.len>=348&&b.angry,'kleine bek bijt geen hele opgerolde baas weg; boze fase blijft');
}
// a) speler die in de staart bijt
{
 startRound();setupBoss();const b=G.boss;player.x=b.x;player.y=b.y;player.invuln=0;player.shield=true;
 bossClash();assert(player.alive&&!player.shield,'schild vangt fatale kopbeet op');
 bossClash();assert(player.alive,'korte bescherming na schild');
 player.invuln=0;player.star=1;bossClash();assert(player.alive,'ster beschermt');
 player.star=0;bossClash();assert(!player.alive&&G.mode==='result'&&G.hits===1,'directe kopbeet eindigt gevecht');
}
for(const lvl of [0,4]){
 save.boss=lvl;toBoss();const b=G.boss;let angry=false,t=0;
 while(G.mode==='boss'&&t<60*120){const tgt=b.segs[Math.floor(b.segs.length*.75)];player.want=Math.atan2(tgt.y-player.y,tgt.x-player.x);step(1);t++;if(b.angry)angry=true}
 print('lvl',lvl,'mode',G.mode,'bites',G.bites,'hits',G.hits,'angry',angry,'tijd',(t/60).toFixed(1),'boss',b.len|0,'player',player.len|0,'alive',b.alive);
 assert(G.bites>0||G.hits>0,'staartaanval leidt tot een hap of een tegenaanval');
}
// b) stilstaande speler wordt gebeten
save.boss=0;toBoss();let t=0;while(G.mode==='boss'&&t<60*120){player.want=player.a;step(1);t++}
print('passief: mode',G.mode,'hits',G.hits,'tijd',(t/60).toFixed(1));
assert(G.mode==='result'||G.mode==='victory','passive ends');
// c) lengtecap en landspecifieke wapens
assert(bossLen(0)===500&&bossLen(1)===800&&bossLen(2)===1000,'eerste drie bazen ongewijzigd');
assert(bossLen(20)===1600&&bossLen(50)===1600,'hoge bazen worden niet oneindig lang');
for(const land of [0,1,3,4,7,8,24]){
 save.land=land;startRound();setupBoss();const b=G.boss;
 assert(b.weapon&&b.weapon.name&&b.weapon.k,'baas heeft landwapen');
 b.wpnT=0;step(1);assert(G.hazards.length>0,'baaswapen start na cooldown');
 const boxes=[];voxelHazards((...x)=>boxes.push(x),()=>true,1);
 assert(boxes.length>0,'baaswapen tekent 3D-voxels: '+b.weapon.k);
 step(100);
}
// Gifspuug: windup -> vliegende klodders -> borrelende plas met veilige sizzle
save.land=8;startRound();setupBoss();
assert(G.boss.weapon.k==='venom','Oerwoud baas heeft Gifspuug');
G.boss.wpnT=0;step(1);assert(G.hazards[0].k==='venomAim','gifspuug start met opbouw');
step(70);assert(G.hazards.some(h=>h.k==='venom'),'gifklodders gelanceerd');
step(50);const pool=G.hazards.find(h=>h.k==='venom'&&h.landed);
assert(pool,'gifplas geland op het veld');
player.x=pool.x;player.y=pool.y;player.invuln=0;player.shield=false;player.star=0;player.len=25;
const beforeVenom=player.len;stepBossWeapons(.4);
assert(player.len<beforeVenom&&player.len>=12,'gifplas sizzlet zonder one-shot');
// schild blokt wapen en wapen doodt nooit direct
save.land=3;startRound();setupBoss();player.invuln=0;player.shield=true;const l0=player.len;
weaponHit(player,G.boss.weapon);assert(!player.shield&&player.len===l0,'schild blokt baaswapen');
player.invuln=0;weaponHit(player,G.boss.weapon);assert(player.alive&&player.len>=12&&player.len<l0,'wapen krimpt zonder one-shot');
