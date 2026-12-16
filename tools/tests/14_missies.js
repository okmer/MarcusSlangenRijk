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
// punt 8: roterend 3-missiebord + records + prijzenkast
const board=ensureBoard();assert(board.length===3,'3 actieve bordmissies');
const bBefore=save.blocks;save.board=[{id:'bugs',p:3,g:4},{id:'orbs',p:0,g:120},{id:'gold',p:0,g:3}];
const mDoneBefore=ensureRecords().missionsDone;
boardProgress('bugs',1);
assert(boardReadyCount()===1&&save.blocks===bBefore,'voltooide bordmissie wacht op claim');
assert(claimBoardMission(0)&&save.blocks===bBefore+150&&ensureRecords().missionsDone===mDoneBefore+1,'claim geeft blokjes');
assert(save.board.length===3&&save.board[0].id!=='bugs','geclaimde bordmissie roteert door');
els.mission.value='gold';els.mission.onchange();startRound();
assert(run.mission==='gold'&&run.goal===2,'nieuwe rondemissie gouden bollen');
player.len=650;run.maxLen=650;addCombo(32);G.time=90;finish(true);
assert(ensureRecords().maxLen>=650&&ensureRecords().maxCombo>=32&&ensureRecords().fastBoss===30&&ensureRecords().bossWins>=1,'records opgeslagen');
const got=earnedTrophies().map(t=>t.id);
assert(got.includes('boss1')&&got.includes('fast')&&got.includes('giant')&&got.includes('combo'),'trofeeën vrijgespeeld');
openTrophies();assert(els.trophyBox.classList.contains('on')&&els.trophyBody.innerHTML.includes('Prijzenkast'),'prijzenkast opent');
els.trophyClose.onclick();assert(!els.trophyBox.classList.contains('on'),'prijzenkast sluit');
openIsland();drawIsland();
