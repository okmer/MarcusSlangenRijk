// Een eerste nederlaag betaalt de gewone bouwprijs en toont wat de speler echt ving.
save.land=0;startRound();
G.bugs=[{x:player.x,y:player.y,a:0,ph:0}];stepBugs(0);setupBoss();finish(false);
assert(els.storyText.textContent==='Je ving een lieveheersbeestje!'&&G.inviteTree,'vangst onthouden tot na de baas');
const paid=save.blocks;els.resIsland.onclick();
assert(tool===2&&!els.treeHint.hidden&&save.blocks===paid,'boom gekozen, nog niet betaald');
const q=tileXY(1,3),tap=()=>els.ic.fire('pointerdown',{clientX:q[0],clientY:q[1]-BH});
tap();tool=5;tap();
assert(save.tiles[8]===2&&save.blocks===paid-100&&pendingTree()&&!els.seeTree.hidden,'boom opgeslagen, geen dubbele betaling');
els.seeTree.onclick();
const tree=G.trees.find(t=>t.firstApple),n=fruits.length;
const [tx,ty]=proj(tree.x,tree.y);
assert(tx>0&&tx<W&&ty>0&&ty<H,'boom in beeld');
fieldUpdate(.45);
assert(tree.shake>0&&fruits.length===n+1&&fruits[n].k==='a'&&!pendingTree(),'zichtbare eerste appel');
startRound();assert(!G.trees.some(t=>t.firstApple),'eenmalige demonstratie');
setupBoss();finish(true);assert(!G.inviteTree&&!els.storyText.textContent.includes('lieveheersbeestje'),'geen oude uitnodiging of vangst');
