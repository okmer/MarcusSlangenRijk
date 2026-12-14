function result(win){startRound();setupBoss();finish(win)}
result(false);assert(els.mathOffer.hidden&&save.blocks===200,'vrij spelen: gewone beloning');
els.mathGroup.value='5';els.mathGroup.onchange();
assert(JSON.parse(__ls.slangenrijk).mathGroup===5,'groep bewaard');
for(const win of [false,true]){
 result(win);const base=save.blocks;assert(!els.mathOffer.hidden,'keuze na elke baas');
 els.mathOffer.onclick();const q=G.question,btn=els.resultMath.children.find(b=>b.textContent===String(win?q.value:q.options.find(v=>v!==q.value)));
 btn.onclick();btn.onclick();els.mathOffer.onclick();assert(save.blocks===base+(win?100:0),'eenmalige bonus, geen straf');
 if(!win){assert(G.question===q&&els.resultMath.children[4].children.length,'hint na fout');
  els.resultMath.children.find(b=>b.textContent===String(q.value)).onclick();assert(save.blocks===base+100,'herkansen')}
 assert(!G.question&&els.mathOffer.hidden,'puzzel afgerond');
}
for(const g of [4,5,6,7])for(let i=0;i<500;i++){const q=mathQuestion(g);
 assert(q.options.length===3&&new Set(q.options).size===3&&q.options.includes(q.value),'drie verschillende antwoorden');
 assert(q.options.every(v=>Number.isInteger(v)&&v>0),'hele positieve keuzes');
 if(g>=5&&(/[+−]/.test(q.text)||/× \d+ =/.test(q.text)&&q.value>=10))assert(q.options.some(v=>v!==q.value&&v%10===q.value%10),'eenheden verklappen het antwoord niet');
 const [a,op,b,,c]=q.text.split(' ');
 const fraction={'½':1/2,'¼':1/4,'¾':3/4,'⅓':1/3,'⅔':2/3};
 const expected=op==='van'?(fraction[a]||parseInt(a)/100)*Number(b):op==='='?Number(a.replace(',','.'))*100:
  op==='+'?Number(a)+Number(b):op==='−'?a-b:op===':'?a/b:b==='?'?c/a:a*b;
 assert(Math.abs(expected-q.value)<1e-6,'juiste uitkomst '+q.text)}
function pickup(){const f=G.mathPickup;player.x=f.x;player.y=f.y;fieldMathStep();return G.fieldQuestion}
function field(){startRound();G.zones=[];G.walls=[];G.t=4;fieldMathStep()}
field();assert(!G.mathPickup.chest,'eerste bol');const orb=pickup(),len=player.len;
setPause(true);answerField(orb,orb.value);assert(player.len===len&&els.fieldMath.hidden,'pauze beschermt');
setPause(false);assert(!els.fieldMath.hidden,'kaart terug');answerField(orb,orb.value);assert(Math.abs(player.len-14.4)<1e-8,'20% groei voor een korte slang');
G.t=36;fieldMathStep();assert(G.mathPickup.chest,'tweede vondst is een kist');const chest=pickup(),before=save.blocks;
assert(!chest&&run.chests===1&&save.blocks===before,'kist gaat ongeopend mee');
fieldMathStep();assert(!G.mathPickup,'geen dubbele vondst in hetzelfde tijdvak');
setupBoss();finish(false);assert(G.puzzles===2,'kist plus baaspuzzel bij verlies');
els.mathOffer.onclick();const skipPuzzle=els.resultMath.children.find(b=>b.textContent==='Overslaan');
skipPuzzle.onclick();skipPuzzle.onclick();assert(G.puzzles===1&&save.blocks===before+200,'overslaan kost geen blokjes');
save.mathGroup=6;result(true);const tiles=save.tiles.join(),balance=save.blocks;els.mathOffer.onclick();
const grid=els.resultMath.children[1],check=els.resultMath.children[2];
grid.children[0].onclick();grid.children[0].onclick();check.onclick();
assert(G.question&&balance===save.blocks,'water ongedaan maken en opnieuw proberen');
for(let i=0;i<parseInt(G.question.text.split(' ')[2])*5;i++)grid.children[i].onclick();
check.onclick();check.onclick();assert(!G.question&&save.blocks===balance+100&&tiles===save.tiles.join(),'waterrooster is los van bouweiland');
for(const g of [4,5,7])for(let i=0;i<100;i++){
 const q=islandPuzzle(g),n=q.text.match(/\d+/g).map(Number);
 const expected=g===4?20-n[0]:g===5?n[0]*100-n[2]:n[0]+n[0]*n[1]/100;
 assert(q.value===expected&&new Set(q.options).size===3&&q.options.includes(expected),'eilandpuzzel '+q.text)}
field();let balls=0,chests=0;for(let t=4;t<60;t+=7){G.t=t;fieldMathStep();assert(G.mathPickup,'nieuwe vondst bij speler');if(G.mathPickup.chest)chests++;else balls++}
assert(balls===5&&chests===3,'vijf bollen en drie kisten, ook als je ze voorbij rijdt');
field();const expiry=pickup(),oldBlocks=save.blocks;G.t+=11.9;fieldMathStep();assert(!els.fieldMath.hidden,'tijd om te antwoorden');
G.t+=.11;fieldMathStep();answerField(expiry,expiry.value);assert(els.fieldMath.hidden&&player.len===12&&save.blocks===oldBlocks,'na 12 speelseconden stil weg zonder straf');
field();const skip=pickup();els.skipMath.onclick();answerField(skip,skip.value);assert(els.fieldMath.hidden&&player.len===12&&!run.practice,'overslaan');
field();const missed=pickup();answerField(missed,-1);
G.t=18;fieldMathStep();pickup();els.skipMath.onclick();
setupBoss();G.walls=[];G.zones=[];G.t=4;fieldMathStep();
const retry=pickup();assert(retry.kind===missed.kind&&!run.practice,'zelfde soort na tussenkaart en baasovergang');
field();
pickup();G.time=.001;update(.01);assert(G.mode==='intro'&&els.fieldMath.hidden&&!G.fieldQuestion,'geen som tijdens baasintro');
save.mathGroup=0;field();assert(!G.mathPickup&&!G.fieldQuestion,'geen vondsten tijdens vrij spelen');
setupBoss();G.t=4;fieldMathStep();assert(!G.mathPickup,'vrij baasgevecht zonder sommen');
save.mathGroup=4;G.walls=[];G.zones=[];G.t=4;update(.01);assert(G.mathPickup&&!G.mathPickup.chest,'rekenbol in baasgevecht');
const bossQ=pickup();setPause(true);setPause(false);assert(!els.fieldMath.hidden,'baassom hervat');
player.len=500;player.big=8;answerField(bossQ,bossQ.value);assert(player.len===600,'20% van echte lengte bij antwoord, niet van de watermeloenlengte');
G.t+=8;fieldMathStep();pickup();startVictory();assert(els.fieldMath.hidden&&!G.fieldQuestion,'geen veldsom tijdens overwinningsfeest');
