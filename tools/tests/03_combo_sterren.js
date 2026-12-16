startRound();G.pipeAt=Infinity;
// leg een rij bolletjes voor de slang en check combo + multiplier
player.a=0;player.want=0;player.invuln=99;
for(let i=0;i<40;i++)addOrb(player.x+20+i*12,player.y,3);
const l0=player.len;step(60*4);
print('combo',G.combo,'best',run.best,'len gain',(player.len-l0).toFixed(1),'pops',pops.length);
assert(run.best>=30,'combo built up');assert(player.len-l0>40*3*1.2,'multiplier gave bonus');
orbs.length=0;G.orbCount=0;step(60*2);assert(!G.combo,'combo resets');G.orbCount=450;
// sterren: winst met 3 sterren
step(60*60);assert(G.mode==='boss','boss');G.hits=0;G.time=100;const b0=save.blocks;finish(true);
print('stars',JSON.stringify(save.stars),'blocks +',save.blocks-b0);
assert(save.stars[0]===3&&save.blocks-b0===1300,'3 stars + bonus');
assert(els.resStars.innerHTML.split('class="star"').length-1===3,'3 lit stars shown');
// verlies: 0 sterren, beste blijft bewaard
startRound();G.pipeAt=Infinity;step(60*64);G.hits=3;const b1=save.blocks;finish(false);
assert(save.stars[1]===0&&save.blocks-b1===200,'loss 0 stars');
buildMenu();print(els.info.textContent);
