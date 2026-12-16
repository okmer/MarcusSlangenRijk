assert(JSON.stringify(save.unlocked)==='[0,1,2,4,13]','free skins '+JSON.stringify(save.unlocked));
assert(PRICE.length===SK.length,'price per skin');
buildMenu();let cards=els.skins.children;assert(cards.length===SK.length,'cards');
// te weinig blokjes
save.blocks=100;cards[7].onclick();assert(needI===7&&!isOpen(7),'need msg');
// kopen in twee klikken
save.blocks=1000;buildMenu();els.skins.children[7].onclick();assert(buying===7,'confirm step');
els.skins.children[7].onclick();assert(isOpen(7)&&save.skin===7&&save.blocks===100,'bought');
// winnen geeft gratis slang
const before=save.unlocked.length;startRound();G.pipeAt=Infinity;step(60*64);G.hits=1;G.time=10;finish(true);
assert(save.unlocked.length===before+1,'gift on win');print(els.resGift.textContent);
// verliezen niet
const b2=save.unlocked.length;startRound();G.pipeAt=Infinity;step(60*64);finish(false);assert(save.unlocked.length===b2,'no gift on loss');
// alles vrij -> geen crash
save.unlocked=SK.map((_,i)=>i);startRound();G.pipeAt=Infinity;step(60*64);finish(true);assert(els.resGift.textContent==='','no gift left');
// hoedjes en boost-sporen kopen en kiezen
save.blocks=500;buildMenu();
const rowBtns=r=>els.styleBar.children[r].children.slice(1);
assert(rowBtns(0).length===HATS.length&&rowBtns(1).length===TRAILS.length,'style chips rendered');
assert(rowBtns(0).every(b=>b.children[0]&&typeof b.children[0].getContext==='function'&&b.children[0].width===88),'hats render 3D voxel canvas');
assert(rowBtns(1).every(b=>b.children[0]&&typeof b.children[0].getContext==='function'&&b.children[0].width===92),'trails render 3D voxel canvas');
rowBtns(0)[1].onclick();assert(!hatOpen('prop'),'confirm step for hat');
rowBtns(0)[1].onclick();assert(hatOpen('prop')&&save.hat==='prop'&&save.blocks===350,'bought hat');
rowBtns(1)[1].onclick();rowBtns(1)[1].onclick();assert(trailOpen('fire')&&save.trail==='fire'&&save.blocks===200,'bought trail');
startRound();assert(player.hat==='prop'&&player.trail==='fire','player wears chosen hat and trail');
// Hoeden- & Stijlwinkel modal opent en sluit
els.shopBtn.onclick();assert(els.shopBox.classList.contains('on'),'hat shop opens');
els.shopClose.onclick();assert(!els.shopBox.classList.contains('on'),'hat shop closes');
