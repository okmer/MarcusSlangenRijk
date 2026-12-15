save.mathGroup=5;save.mission='bug';
startRound();
const start=G.pipeAt;
assert(!G.pipe&&start>=10&&start<=35,'geen bonus bij de start');
G.t=start-.01;findEntrance();assert(!G.pipe,'nog niet aan de beurt');
G.t=start;G.zones=[{x:player.x,y:player.y,r:600}];findEntrance();
assert(!G.pipe&&G.pipeAt>G.t,'wacht als het speelveld vol is');
G.zones=[];orbs=[];fruits=[];G.bugs=[];snakes=[player];
const x=player.x+250,y=player.y;
assert(freeEntrance(x,y)&&!freeEntrance(player.x,player.y),'geen ingang onder een slang');
for(const list of [G.trees,G.houses,holes,G.bugs,fruits,orbs,G.flowers]){
 list.push({x,y,r:60});assert(!freeEntrance(x,y),'plek bezet');list.pop()}
G.mathPickup={x,y};assert(!freeEntrance(x,y),'geen ingang boven een rekenplus');
function visitNest(){
 startRound();G.aiCount=G.orbCount=G.fruitCount=0;orbs=[];fruits=[];holes=[];G.bugs=[];
 G.t=G.pipeAt;findEntrance();
 assert(G.pipe&&bugGround(G.pipe.x,G.pipe.y),'veilige buis');
 player.len=100;player.fast=4;place(player,G.pipe.x,G.pipe.y);
 update(.01);assert(G.mode==='round','niet naar binnen tijdens opkomen');
 G.t=G.pipe.ready;G.fieldQuestion={until:G.t+11};const old=G;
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
G.t+=1;update(.01);assert(G.mode==='round'&&!G.pipe,'geen herhaling');
const next=visitNest();G.time=.01;update(.02);
assert(G===next&&player.len===100,'ook zonder vangst op tijd terug');
setupBoss();assert(!G.pipe&&!G.bugs,'geen bonusbuis bij de baas');
