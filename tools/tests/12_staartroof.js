function encounter(mode='round'){
 startRound();G.mode=mode;const b=mkSnake(1000,900,60,SK[1],{ai:true});
 b.a=0;place(b,1000,900);player.a=0;player.invuln=0;snakes=[player,b];return b}
function biteAt(b,i){const q=b.segs[i];place(player,q.x,q.y);collisions()}
let b=encounter();biteAt(b,59);
assert(player.alive&&b.alive&&b.len===55&&b.segs.length===55&&player.len===17,'staart draagt lengte over');
biteAt(b,54);assert(player.alive&&b.len===55,'geen tweede hap in hetzelfde frame');
aiThink(b,.01);assert(Math.cos(b.want)<0,'beroofde slang keert om naar de speler');
G.t+=1;biteAt(b,54);assert(b.len===50&&player.len===22,'na korte pauze nog een hap');
for(const i of [0,20]){b=encounter();biteAt(b,i);assert(!player.alive,'kop en gewoon lijf blijven gevaarlijk')}
b=encounter('boss');assert(goldTail(b)===Infinity,'geen gouden staart bij baasgevecht');biteAt(b,59);assert(!player.alive,'normale botsing buiten verzamelronde');
