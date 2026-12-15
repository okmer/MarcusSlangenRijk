save.mathGroup=5;save.mission='bug';
function visitNest(){
 startRound();G.aiCount=G.orbCount=G.fruitCount=0;orbs=[];fruits=[];holes=[];G.bugs=[];
 assert(G.pipe&&bugGround(G.pipe.x,G.pipe.y),'veilige buis');
 player.len=100;player.fast=4;place(player,G.pipe.x,G.pipe.y);
 G.fieldQuestion={until:11};const old=G;
 update(.01);
 assert(playing()&&G.mode==='nest'&&G.bugs.length===6&&snakes.length===1,'zes kevers, geen vijanden');
 assert(els.fieldMath.hidden&&!G.pipe,'geen kaart of tweede buis in het nest');
 return old}
const old=visitNest(),time=old.time,original=G.outside.player,speed=original.fast;
setPause(true);__now+=500;frame(__now);assert(G.time===8,'nest pauzeert');setPause(false);
keys.Space=true;update(.01);keys.Space=false;assert(player.len===100,'gratis boost');
for(let i=0;i<6;i++){
 const b=G.bugs[0];place(player,b.x,b.y);update(.001)}
assert(G===old&&player===original&&!G.pipe&&G.time===time,'na laatste kever terug zonder tijdverlies');
assert(Math.abs(player.len-100*1.1**6)<1e-6&&player.fast===speed&&player.invuln>=2,'groei en veilige terugkomst');
assert(run.progress===2&&save.flags===1&&!els.fieldMath.hidden,'missie en rekenkaart behouden');
update(.01);assert(G.mode==='round'&&!G.pipe,'geen herhaling');
const next=visitNest();G.time=.01;update(.02);
assert(G===next&&player.len===100,'ook zonder vangst op tijd terug');
setupBoss();assert(!G.pipe&&!G.bugs,'geen bonusbuis bij de baas');
