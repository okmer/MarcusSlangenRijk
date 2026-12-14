assert(els.sumMission.disabled,'geen rekenmissie bij vrij spelen');
els.mission.value='bug';els.mission.onchange();startRound();
function catchBug(s){
 snakes=[s];G.bugs=[{x:s.x,y:s.y,a:0,ph:0}];G.bugWait=10;stepBugs(0)}
catchBug(mkSnake(500,500,40,SK[0],{ai:true}));
catchBug(player);assert(run.progress===1&&!save.flags,'alleen eigen vangst');
catchBug(player);catchBug(player);
assert(save.flags===1&&JSON.parse(__ls.slangenrijk).flags===1,'één vlag per ronde');
els.mathGroup.value='7';els.mathGroup.onchange();
assert(!els.sumMission.disabled,'rekenmissie beschikbaar');
els.mission.value='sum';els.mission.onchange();startRound();
function solve(correct){
 const q=G.fieldQuestion=mathQuestion(7);
 answerField(q,correct?q.value:-1);answerField(q,q.value)}
solve(false);solve(true);solve(true);
assert(run.progress===2&&save.flags===1,'fout en dubbel antwoord tellen niet');
setupBoss();solve(true);solve(true);finish(false);
assert(save.flags===2&&G.rewardText.includes('🚩'),'missie loopt door bij baas en blijft bij verlies');
openIsland();drawIsland();
els.mathGroup.value='0';els.mathGroup.onchange();startRound();
assert(!run.mission&&!save.mission&&save.flags===2,'vrij spelen behoudt vlaggen');
