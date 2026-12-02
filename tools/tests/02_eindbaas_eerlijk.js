function toBoss(){save.boss=save.boss||0;startRound();step(60*64);assert(G.mode==='boss','boss')}
// a) speler die in de staart bijt
for(const lvl of [0,4]){
 save.boss=lvl;toBoss();const b=G.boss;let angry=false,t=0;
 while(G.mode==='boss'&&t<60*120){const tgt=b.segs[Math.floor(b.segs.length*.75)];player.want=Math.atan2(tgt.y-player.y,tgt.x-player.x);step(1);t++;if(b.angry)angry=true}
 print('lvl',lvl,'mode',G.mode,'bites',G.bites,'hits',G.hits,'angry',angry,'tijd',(t/60).toFixed(1),'boss',b.len|0,'player',player.len|0,'alive',b.alive);
 assert(G.bites>0,'bites happen');assert(angry,'boss became angry');
}
// b) stilstaande speler wordt gebeten
save.boss=0;toBoss();let t=0;while(G.mode==='boss'&&t<60*120){player.want=player.a;step(1);t++}
print('passief: mode',G.mode,'hits',G.hits,'tijd',(t/60).toFixed(1));
assert(G.mode==='result'||G.mode==='victory','passive ends');
