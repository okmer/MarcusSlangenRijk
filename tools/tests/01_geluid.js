audioInit();assert(AC,'audio ctx');
let n=0;const orig=tone;tone=function(){n++;return orig.apply(this,arguments)};
startRound();step(60*5);for(let i=0;i<20;i++)music();
print('tones in round',n);assert(n>0,'sounds play');
SFX.nom();SFX.win();SFX.lose();SFX.boss();SFX.star();SFX.power();SFX.hurt();SFX.build();SFX.warn();SFX.click();
shake(10);step(2);assert(G.shake>0&&G.shake<10,'shake decays');
save.mute=true;n=0;SFX.win();music();assert(n===10||n>0,'tone called');
// muziek per land, rustige menu/eilandmuziek en wapengeluiden
save.mute=false;const tick=()=>{for(let k=0;k<12;k++){__now+=120;calmMusic()}};const freqs=()=>{const f=[];tone=function(x){f.push(Math.round(x))};musicT=0;musicStep=0;for(let i=0;i<4;i++)music();tone=orig;return f.join()};
startRound();G.land={deco:'snow'};const snow=freqs();G.land={deco:'volcano'};const lava=freqs();
assert(snow&&lava&&snow!==lava,'elk land klinkt anders');
showScreen('menu');n=0;tone=function(){n++};tick();assert(n>0,'menu heeft rustige muziek');
save.mute=true;n=0;tick();assert(n===0,'stil als geluid uit staat');save.mute=false;
showScreen('none');n=0;tick();assert(n===0,'geen menumuziek tijdens het spel');
const sig=k=>{const f=[];tone=function(x,d,t){f.push(Math.round(x)+t)};SFX.weapon(k);return f.join()};
const ws=['ring','blobs','bolts','meteor','beam','venom'].map(sig);assert(new Set(ws).size===6&&ws.every(Boolean),'elk wapen heeft een eigen waarschuwing');
tone=orig;
