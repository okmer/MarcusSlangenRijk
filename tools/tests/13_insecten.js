for(let land=0;land<LANDS.length+secondLap.length;land++){
 save.land=land;startRound();
 assert(G.bugs.length>0&&G.bugs.length<=12,'insecten in '+G.land.name);
 const b=G.bugs[0];snakes=[];stepBugs(.25);
 assert((b.x!==b.cx||b.y!==b.cy)&&!wallHit(b.x,b.y,8)&&!zoneAt(b.x,b.y,8),'veilige beweging');
 cam.x=b.x;cam.y=b.y;render();
}
const ai=mkSnake(500,500,40,SK[0],{ai:true});
for(const eater of [player,ai]){
 snakes=[eater];G.bugs=[{cx:eater.x,cy:eater.y,ph:0,pace:1}];G.bugWait=2;
 const len=eater.len;stepBugs(0);stepBugs(0);
 assert(eater.len===len+5&&!G.bugs.length,'eenmalige hap');
 stepBugs(2);assert(G.bugs.length===1,'nieuw insect na wachttijd');
}
setupBoss();assert(!G.bugs,'geen insecten in baasgevecht');
