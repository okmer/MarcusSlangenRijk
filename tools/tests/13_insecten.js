for(let land=0;land<=24;land++){
 save.land=land;startRound();
 assert(G.bugs.length>0&&G.bugs.length<=3,'insecten in '+G.land.name);
 const b=G.bugs[0],x=b.x,y=b.y;snakes=[];stepBugs(.05);
 assert((b.x!==x||b.y!==y)&&bugGround(b.x,b.y),'veilige beweging');
 cam.x=b.x;cam.y=b.y;render();
}
const ai=mkSnake(500,500,40,SK[0],{ai:true});
G.walls=[];G.zones=[];snakes=[ai];ai.a=0;place(ai,900,500);
const walker={x:780,y:550,a:-Math.PI/2,ph:0};G.bugs=[walker];G.bugWait=10;
for(let n=0;n<100;n++){stepBugs(.03);assert(walker.y>500+BUG_RADIUS+rad(ai)-.001,'loopt niet door de slang')}
assert(Math.hypot(walker.x-780,walker.y-550)>20,'loopt om, blijft niet steken');
for(const eater of [player,ai]){
 snakes=[eater];G.bugs=[{x:eater.x,y:eater.y,a:0,ph:0}];G.bugWait=10;
 eater.big=4;eater.len=eater===player?123.5:40;
 const len=eater.len;stepBugs(0);stepBugs(0);
 assert(Math.abs(eater.len-len*1.1)<1e-8&&!G.bugs.length,'eenmalig +10% van echte lengte');
 G.t+=.1;assert(mouthOpen(eater)>.8,'eter opent zijn bek');
 startChomp(eater);G.t+=.2;assert(mouthOpen(eater)===0,'hap sluit ook bij meerdere hapjes tegelijk');
 stepBugs(9);assert(!G.bugs.length,'geen snelle aanvulling');
 stepBugs(1);assert(G.bugs.length===1,'nieuw insect na wachttijd');
}
setupBoss();assert(!G.bugs,'geen insecten in baasgevecht');
