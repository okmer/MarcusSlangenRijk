assert(JSON.stringify(save.unlocked)==='[0,1,2,4,13]','free skins '+JSON.stringify(save.unlocked));
assert(PRICE.length===SK.length,'price per skin');
buildMenu();let cards=els.skins.children;assert(cards.length===SK.length,'cards');
// te weinig blokjes
save.blocks=100;cards[7].onclick();assert(needI===7&&!isOpen(7),'need msg');
// kopen in twee klikken
save.blocks=1000;buildMenu();els.skins.children[7].onclick();assert(buying===7,'confirm step');
els.skins.children[7].onclick();assert(isOpen(7)&&save.skin===7&&save.blocks===100,'bought');
// winnen geeft gratis slang
const before=save.unlocked.length;startRound();step(60*64);G.hits=1;G.time=10;finish(true);
assert(save.unlocked.length===before+1,'gift on win');print(els.resGift.textContent);
// verliezen niet
const b2=save.unlocked.length;startRound();step(60*64);finish(false);assert(save.unlocked.length===b2,'no gift on loss');
// alles vrij -> geen crash
save.unlocked=SK.map((_,i)=>i);startRound();step(60*64);finish(true);assert(els.resGift.textContent==='','no gift left');
