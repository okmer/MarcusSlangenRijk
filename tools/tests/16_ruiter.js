// Marcus rijdt op de slang, valt eraf, wacht, rent naar de nieuwe slang en springt erop
startRound();G.pipeAt=Infinity;G.aiCount=0;snakes=[player];orbs=[];fruits=[];holes=[];player.invuln=999;
step(30);
assert(riding()&&(!G.rider||G.rider.st==='ride'),'starts riding');
{const s=riderSpot(player),r=rad(player),near=Math.min(...player.segs.map(q=>Math.hypot(q.x-s.x,q.y-s.y)));
 assert(near<r*.6&&s.z>r*1.6,'rider stands on the body');
 const o={steer:1},seen=[];voxelMarcus((x,y,z)=>seen.push(z),s.x,s.y,s.z,riderU(r),s.a,'ride',0,1,o);
 assert(o.hands.length===2&&o.hands.every(h=>h[2]>s.z),'hands hold reins');}
// elke keer dat de slang af gaat: Marcus valt eraf, wacht, en rent naar de nieuwe slang (niet alleen de eerste keer)
for(let round=1;round<=3;round++){
 step(40);
 const dead=[player.x,player.y];player.invuln=0;player.alive=false;G.lastLen=player.len;G.respawn=1.6;
 step(1);assert(G.rider.st==='fall','falls off '+round);
 step(50);assert(G.rider.st==='wait'&&G.rider.z===0,'waits on the ground '+round);
 const wait=[G.rider.x,G.rider.y];assert(Math.hypot(wait[0]-dead[0],wait[1]-dead[1])<200,'stays near the crash '+round);
 step(30);assert(Math.hypot(cam.x-G.rider.x,cam.y-G.rider.y)<60,'camera follows Marcus '+round);
 let k=0;while(!player.alive&&k++<120)step(1);
 assert(player.alive&&Math.hypot(player.x-wait[0],player.y-wait[1])<420,'new snake near Marcus '+round);
 step(2);assert(G.rider.st==='run'&&Math.hypot(G.rider.x-wait[0],G.rider.y-wait[1])<40,'starts running from his spot '+round);
 k=0;while(G.rider.st!=='ride'&&k++<240)step(1);
 print('round',round,'back on after',k,'frames');
 assert(riding()&&k>=12&&k<200,'runs and jumps back on '+round);
}
// ook in de boss: render zonder fouten, en weer op de slang bij een nieuwe ronde
G.rider.st='wait';player.alive=false;startRound();step(5);assert(riding(),'new round rides');
print('ALL OK');
