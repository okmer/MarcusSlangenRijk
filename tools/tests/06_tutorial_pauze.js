assert(!save.tut,'fresh save');
els.play.onclick();assert(els.tut.classList.contains('on')&&G.mode==='menu','tutorial first');
assert(els.cards.children.length===6,'6 cards');
els.tutGo.onclick();assert(save.tut&&G.mode==='round'&&!els.tut.classList.contains('on'),'tut -> round');
assert(els.pauseBtn.style.display==='block','pause btn visible');
step(60*5);const t0=G.time,x0=player.x;
els.pauseBtn.onclick();assert(paused&&els.pause.classList.contains('on')&&els.boostBtn.style.display==='none','paused');
for(let k=0;k<120;k++){__now+=16;frame(__now)}
assert(G.time===t0&&player.x===x0,'frozen while paused');
els.resume.onclick();assert(!paused&&!els.pause.classList.contains('on'),'resumed');
for(let k=0;k<60;k++){__now+=16;frame(__now)}
assert(G.time<t0&&Math.abs(t0-G.time-0.96)<0.1,'runs after resume, no time jump: '+(t0-G.time));
setPause(true);els.quit.onclick();assert(G.mode==='menu'&&els.menu.classList.contains('on')&&!paused,'quit to menu');
els.play.onclick();assert(G.mode==='round','second play skips tutorial');
G.mode='menu';setPause(true);assert(!paused,'no pause in menu');
els.howBtn.onclick();assert(els.tut.classList.contains('on'),'uitleg from menu');els.tutGo.onclick();assert(els.menu.classList.contains('on'),'back to menu');
// Older iPad Safari exposes prefixed methods and reports completion via an event.
document.documentElement=els.menu;
document.documentElement.webkitRequestFullscreen=function(){assert(this===els.menu,'request target');document.webkitFullscreenElement=this};
document.webkitExitFullscreen=function(){assert(this===document,'exit target');document.webkitFullscreenElement=null};
els.fullBtn.onclick();syncFullScreen();assert(inFullScreen()&&els.fullBtn.title==='Volledig scherm verlaten','WebKit enters fullscreen');
els.fullBtn.onclick();syncFullScreen();assert(!inFullScreen()&&els.fullBtn.title==='Volledig scherm','WebKit exits fullscreen');
