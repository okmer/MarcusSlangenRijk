function result(win){startRound();setupBoss();finish(win)}
result(false);assert(els.mathOffer.hidden&&save.blocks===200,'vrij spelen: gewone beloning');
els.mathGroup.value='5';els.mathGroup.onchange();
assert(JSON.parse(__ls.slangenrijk).mathGroup===5,'groep bewaard');
for(const win of [false,true]){
 result(win);const base=save.blocks;assert(!els.mathOffer.hidden,'keuze na elke baas');
 els.mathOffer.onclick();const q=G.question,btn=els.resultMath.children.find(b=>b.textContent===String(win?q.value:q.options.find(v=>v!==q.value)));
 btn.onclick();btn.onclick();els.mathOffer.onclick();assert(save.blocks===base+(win?100:0)&&!G.question,'eenmalige bonus, geen straf');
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
answerField(chest,chest.value);answerField(chest,chest.value);assert(JSON.parse(__ls.slangenrijk).blocks===before+100,'kist eenmalig opgeslagen');
fieldMathStep();assert(!G.mathPickup,'geen dubbele vondst in hetzelfde tijdvak');
field();let balls=0,chests=0;for(let t=4;t<60;t+=7){G.t=t;fieldMathStep();assert(G.mathPickup,'nieuwe vondst bij speler');if(G.mathPickup.chest)chests++;else balls++}
assert(balls===5&&chests===3,'vijf bollen en drie kisten, ook als je ze voorbij rijdt');
field();const expiry=pickup(),oldBlocks=save.blocks;G.t+=11.9;fieldMathStep();assert(!els.fieldMath.hidden,'tijd om te antwoorden');
G.t+=.11;fieldMathStep();answerField(expiry,expiry.value);assert(els.fieldMath.hidden&&player.len===12&&save.blocks===oldBlocks,'na 12 speelseconden stil weg zonder straf');
field();const skip=pickup();els.skipMath.onclick();answerField(skip,skip.value);assert(els.fieldMath.hidden&&player.len===12,'overslaan');
G.t=36;fieldMathStep();pickup();G.time=.001;update(.01);assert(G.mode==='intro'&&els.fieldMath.hidden&&!G.fieldQuestion,'geen som tijdens baasintro');
save.mathGroup=0;field();assert(!G.mathPickup&&!G.fieldQuestion,'geen vondsten tijdens vrij spelen');
setupBoss();G.t=4;fieldMathStep();assert(!G.mathPickup,'vrij baasgevecht zonder sommen');
save.mathGroup=4;G.walls=[];G.zones=[];G.t=4;update(.01);assert(G.mathPickup&&!G.mathPickup.chest,'rekenbol in baasgevecht');
const bossQ=pickup();setPause(true);setPause(false);assert(!els.fieldMath.hidden,'baassom hervat');
player.len=500;player.big=8;answerField(bossQ,bossQ.value);assert(player.len===600,'20% van echte lengte bij antwoord, niet van de watermeloenlengte');
G.t+=8;fieldMathStep();pickup();startVictory();assert(els.fieldMath.hidden&&!G.fieldQuestion,'geen veldsom tijdens overwinningsfeest');
