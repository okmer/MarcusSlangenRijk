// info
els.menuHelp.onclick();assert(els.helpBox.classList.contains('on')&&els.helpText.innerHTML.includes('eindbaas')&&els.howBtn.style.display==='','menu help');
{const h=els.helpText.innerHTML;assert((h.match(/class="hCard/g)||[]).length>=12&&h.indexOf('Voor ouders')>h.lastIndexOf('hCard'),'picture cards first, parent text behind Voor ouders');
 assert(!/\p{Extended_Pictographic}/u.test(HELP.menu+HELP.island+HELP_CARDS.menu.concat(HELP_CARDS.island).map(c=>c[1]).join('')),'help has no emoji')}
els.helpClose.onclick();assert(!els.helpBox.classList.contains('on'),'help closed');
els.islHelp.onclick();assert(els.helpText.innerHTML.includes('100 blokjes')&&els.howBtn.style.display==='none','island help');
els.howBtn.onclick();assert(!els.helpBox.classList.contains('on')&&els.tut.classList.contains('on'),'pictures from help');
// overwinning
save.boss=0;startRound();G.pipeAt=Infinity;step(60*64);assert(G.mode==='boss','boss');const b0=save.blocks;
eatSnake(G.boss,player);G.boss.alive=false;step(1);assert(G.mode==='victory','victory mode');
step(60);assert(G.mode==='victory'&&G.dead.popped>10&&!G.dead.boomed,'chain popping '+G.dead.popped);
step(30);assert(G.dead.boomed&&G.crown&&parts.length>150,'big boom '+parts.length);
G.skip=true;step(60);assert(G.mode==='victory','no skip before 3s');
step(60*1.5);assert(G.mode==='result'&&save.blocks>b0&&save.bossHeads.length===1,'skip after 3s -> result');
// zonder overslaan: na 5.5s
save.boss=0;startRound();G.pipeAt=Infinity;step(60*64);G.boss.alive=false;step(1);assert(G.mode==='victory','v2');step(60*5.3);assert(G.mode==='victory','still');step(60*.3);assert(G.mode==='result','auto finish');
