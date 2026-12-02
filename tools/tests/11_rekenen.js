function result(win){startRound();setupBoss();finish(win)}
result(false);assert(els.mathOffer.hidden&&save.blocks===200,'vrij spelen: gewone beloning');
els.mathGroup.value='5';els.mathGroup.onchange();
assert(JSON.parse(__ls.slangenrijk).mathGroup===5,'groep bewaard');
for(const win of [false,true]){
 result(win);const base=save.blocks;assert(!els.mathOffer.hidden,'keuze na elke baas');
 els.mathOffer.onclick();const q=G.question,btn=els.resultMath.children.find(b=>b.textContent===String(win?q.value:q.options.find(v=>v!==q.value)));
 btn.onclick();btn.onclick();els.mathOffer.onclick();assert(save.blocks===base+(win?100:0)&&!G.question,'eenmalige bonus, geen straf');
}
for(const g of [4,5,6])for(let i=0;i<80;i++){const q=mathQuestion(g);assert(new Set(q.options).size===3&&q.options.includes(q.value),'drie verschillende antwoorden')}
