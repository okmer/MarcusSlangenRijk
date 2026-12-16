for(const land of [1,2,3,4,5,7]){save.land=land;save.boss=1;startRound();G.pipeAt=Infinity;step(60*64);const b=G.boss;let t=0;
 while(G.mode==='boss'&&t<60*120){const tgt=b.segs[Math.floor(b.segs.length*.75)];player.want=Math.atan2(tgt.y-player.y,tgt.x-player.x);step(1);t++}
 print('land',land,G.land.deco,'win',!b.alive,'tijd',(t/60).toFixed(1),'bites',G.bites,'hits',G.hits)}
