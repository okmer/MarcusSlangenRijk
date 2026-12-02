// basis: ronde -> baas -> resultaat, eiland bouwen
startRound();
step(60*30);
assert(G.mode==='round','round mode');
step(60*40);
assert(G.mode==='boss','boss mode after round, got '+G.mode);
step(60*130);
assert(G.mode==='result','result after boss, got '+G.mode);
save.blocks=5000;drawIsland();
print('base ok, blocks',save.blocks);
