audioInit();assert(AC,'audio ctx');
let n=0;const orig=tone;tone=function(){n++;return orig.apply(this,arguments)};
startRound();step(60*5);for(let i=0;i<20;i++)music();
print('tones in round',n);assert(n>0,'sounds play');
SFX.nom();SFX.win();SFX.lose();SFX.boss();SFX.star();SFX.power();SFX.hurt();SFX.build();SFX.warn();SFX.click();
shake(10);step(2);assert(G.shake>0&&G.shake<10,'shake decays');
save.mute=true;n=0;SFX.win();music();assert(n===10||n>0,'tone called');
