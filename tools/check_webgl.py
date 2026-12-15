"""Exercise the actual WebGL and fallback paths in desktop Chrome, offline."""
import os
from pathlib import Path
import subprocess
import tempfile

root = Path(__file__).resolve().parents[1]
chrome = os.environ.get("CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
probe = """
try {
 const face=document.createElement('canvas');face.width=face.height=96;
 const fc=face.getContext('2d',{willReadFrequently:true});
 for(const {h} of SK){
  const sk=SK.find(s=>s.h===h);
  const paint=b=>{fc.clearRect(0,0,96,96);drawHead(fc,sk,48,48,24,0,b);return face.toDataURL()};
  const resting=paint(0),half=paint(.5),open=paint(1);
  const pixels=fc.getImageData(0,0,96,96).data;
  if(resting===half||half===open)throw Error('missing bite poses: '+h);
  if(ownBite.has(h)&&pixels.some((v,i)=>i%4===0&&v===250&&pixels[i+1]===128&&pixels[i+2]===148))throw Error('standard tongue on '+h);
  if(paint(0)!==resting||(h!=='pacman'&&paint()!==resting))throw Error('incorrect resting face: '+h);
 }
 if(!menuBug.hidden)throw Error('early title visitor');
 if(!calmHud?.matches){
  const portrait=document.querySelector('.sk.sel canvas'),other=document.querySelector('.sk:not(.sel) canvas');
  const still=portrait.toDataURL(),unchanged=other.toDataURL();
  stepSelectedCard(2.7);
  if(portrait.toDataURL()===still||other.toDataURL()!==unchanged)throw Error('wrong menu portrait animation');
  const choice=document.querySelector('.sk:not(.lock):not(.sel)'),atRest=choice.querySelector('canvas').toDataURL();
  choice.click();
  if(document.querySelector('.sk.sel').dataset.head!==choice.dataset.head||document.querySelector('.sk.sel canvas').toDataURL()===atRest)
   throw Error('new selection did not react immediately');
  const chosen=document.querySelector('.sk.sel canvas'),startNod=chosen.toDataURL();
  stepSelectedCard(.14);
  if(chosen.toDataURL()===startNod||lastPeek!==0)throw Error('selection should nod without looking around');
  stepSelectedCard(.4);stepSelectedCard(1);
  if(chosen.toDataURL()!==atRest)throw Error('missing pause after nod');
  stepSelectedCard(1.7);
  if(chosen.toDataURL()===atRest||lastNod!==0)throw Error('idle glance did not resume');
  stepVisitor(visitor.delay);stepVisitor(2.5);
  const bugBox=menuBug.getBoundingClientRect(),playBox=$('play').getBoundingClientRect();
  if(menuBug.hidden||bugBox.bottom>=playBox.top||!menuBug.firstElementChild.getContext('2d').getImageData(0,0,96,96).data.some(Boolean))
   throw Error('missing or misplaced title visitor');
  menuBug.click();if(visitor.phase!=='flip')throw Error('visitor not ticklish');
  stepVisitor(.5);stepVisitor(.7);stepVisitor(3);stepVisitor(30);
  if(!menuBug.hidden||visitor.phase!=='done')throw Error('visitor did not leave once');
 }
 const v=getVoxels();
 if(Boolean(v)!==EXPECT_GL)throw Error('unexpected renderer');
 const model=document.createElement('canvas');model.width=model.height=96;
 const mc=model.getContext('2d',{willReadFrequently:true});
 for(const key of [...Object.keys(FR),'chest']){
  const f={x:7,y:13,ph:.15};
  const at=t=>{const parts=[];fieldPickup((...p)=>parts.push(p),f,key,t);return parts};
  const rest=at(0),later=at(.8);f.drop=.5;const falling=at(0);
  if(rest.length<=3||rest.some(p=>!p.slice(0,6).every(Number.isFinite)||Math.min(...p.slice(3,6))<=0))
   throw Error('missing pickup volume: '+key);
  if(rest.slice(0,3).some((p,i)=>p[0]!==f.x||p[1]!==f.y||String(p)!==String(later[i])||String(p)!==String(falling[i])))
   throw Error('moving collection marker: '+key);
  if(!rest.slice(3).every((p,i)=>Math.abs(falling[i+3][2]-p[2]-80)<.001)||
     (!calmHud?.matches&&(rest[3][7]===later[3][7]||rest[3][2]===later[3][2])))
   throw Error('missing pickup turn, bob or drop: '+key);
 }
 for(const sk of SK){
  const pose=(a,bite)=>{
   if(v){v.begin(96,96,1,0,0,1,.5,'#141422');arenaHead(v.box,0,0,a,13,sk,sk.c,bite);v.finish(mc,96,96)}
   else{mc.clearRect(0,0,96,96);const pieces=[];
    arenaHead((x,y,h,w,d,t,col,a)=>pieces.push({x,y,h,w,d,t,col,a}),0,0,a,13,sk,sk.c,bite);
    paintBoxes(mc,pieces,1,(x,y)=>[48+x,48+y*.5])}
   return model.toDataURL()
  };
  const closed=pose(.95,0),half=pose(.95,.5),open=pose(.95,1),back=pose(.95+Math.PI,0);
  if(new Set([closed,half,open,back]).size!==4)throw Error('indistinct 3D turn or bite: '+sk.h)
 }
 if(v){
  const target=document.createElement('canvas');target.width=target.height=80;
  const ctx=target.getContext('2d');v.begin(80,80,1,0,0,1,.6,'#000');
  v.box(0,0,0,24,24,15,'#ff0000');v.box(0,0,-6,72,72,6,'#00ff00');
  v.finish(ctx,80,80);
  const pixel=x=>ctx.getImageData(x,38,1,1).data;
  if(pixel(40)[0]<140||pixel(65)[1]<140)throw Error('depth or geometry mismatch');
  const segs=Array.from({length:28},(_,i)=>({x:30*Math.sin(i*.15),y:30*Math.cos(i*.15)}));
  segs.push(...Array(12).fill(segs[27]));
  const blocks=[];
  voxelBody((...args)=>blocks.push(args),()=>true,{segs},segs.length,10,['#f00','#0f0'],1);
  if(!blocks.length)throw Error('missing body geometry');
  for(const shift of [0,.37,.81]){
   function sample(order){v.begin(80,80,1,shift,0,1,.5,'#000',BLOX_YAW);
    for(const args of order)v.box(...args);v.finish(ctx,80,80);return ctx.getImageData(0,0,80,80).data}
   const first=sample(blocks),last=sample([...blocks].reverse());
   if(!first.some((n,i)=>i%4!==3&&n>140)||first.some((n,i)=>Math.abs(n-last[i])>4))
    throw Error('unstable body seams');
  }
 }
 save.tiles=[2,3,4,5,6,...Array(20).fill(0)];startRound();
 render();
 const initialCam={...cam},initialSize=[W,H];
 for(const size of [[1600,960],[768,1024]]){
  [W,H]=size;
  for(const [x,y] of [[0,0],[G.w,G.h],[0,G.h],[G.w,0]]){
   cam.x=x;cam.y=y;cam.s=.001;frameArena();
   const corners=[[0,0],[G.w,0],[0,G.h],[G.w,G.h]].map(([u,v])=>proj(u,v));
   const xs=corners.map(p=>p[0]),ys=corners.map(p=>p[1]);
   const left=Math.min(...xs),right=W-Math.max(...xs),top=Math.min(...ys),bottom=H-Math.max(...ys);
   if(Math.min(left,top)<0||Math.abs(left-right)>.01||Math.abs(top-bottom)>.01||
     Math.min(left,top)>48.01)throw Error('arena does not fit tightly and centrally');
   cam.x=x;cam.y=y;cam.s=1.5;frameArena();
   const [px,py]=proj(x,y);
   if(px<1||px>W-1||py<1||py>H-1||Math.hypot(px-W/2,py-H/2)<20)
    throw Error('head not visible off-centre near boundary');
  }
 }
 [W,H]=initialSize;Object.assign(cam,initialCam);
 if(v)for(let i=0;i<16;i++){
  const a=i*Math.PI/8,r=rad(player),[cx,cy]=voxelHeadCenter(player.x,player.y,a,r);
  const [x,y]=proj(cx,cy),[fx,fy]=headScreen(player.x,player.y,a,r);
  const [tx,ty]=proj(cx+Math.cos(a)*r,cy+Math.sin(a)*r);
  const dx=fx-x,dy=fy-y+(1+1.06*r)*cam.s*Math.sqrt(1-TILT*TILT);
  if(dx*(tx-x)+dy*(ty-y)<=0||Math.abs(dx*(ty-y)-dy*(tx-x))>.001)
   throw Error('face does not lead the head block in its projected heading');
 }
 for(const [type,y] of [['pointerdown',100],['pointermove',170]])
  cv.dispatchEvent(new PointerEvent(type,{pointerType:'touch',clientX:100,clientY:y}));
 const yaw=v?Math.PI/30:0;
 playerControl();if(Math.abs(player.want+yaw-Math.PI/2)>.001)throw Error('swipe heading');
 const [sx,sy]=proj(player.x,player.y),[tx,ty]=proj(player.x+100,player.y-100);
 cv.dispatchEvent(new PointerEvent('pointermove',{pointerType:'mouse',clientX:tx,clientY:ty}));
 playerControl();if(Math.abs(player.want+Math.PI/4)>.02||Math.abs((ty-sy)/(tx-sx)-.5*Math.tan(yaw-Math.PI/4))>.001)
  throw Error('angled camera and steering disagree');
 window.dispatchEvent(new KeyboardEvent('keydown',{code:'ArrowLeft'}));playerControl();
 if(Math.abs(player.want+yaw-Math.PI)>.001)throw Error('keyboard heading');
 setPause(true);setPause(false);setupBoss();render();
 G.boss.alive=false;startVictory();victoryUpdate(.5);render();
 openIsland();drawIsland();
 for(let i=1;i<LANDS.length+secondLap.length;i++){
  save.land=i;buildTools();drawIsland();startRound();
  for(const p of [G.houses[0],G.trees[0],G.flowers[0]]){cam.x=p.x;cam.y=p.y;render()}
  if(i===4&&!$('tools').textContent.includes('Iglo'))throw Error('missing snow build choice');
  if(i===8&&(G.land.name!=='Oerwoud'||!$('tools').textContent.includes('Lianenboom')))
   throw Error('jungle progression or build choices');
  if(i===9&&(G.land.name!=='Fabriek'||!$('tools').textContent.includes('Fruitkraan')||
    !G.zones.some(z=>!z.pond&&z.k==='water')))
   throw Error('factory progression, cooling water or build choices');
  if(i===10&&(G.land.name!=='Paddenstoelenbos'||!$('tools').textContent.includes('Kabouterhuis')))
   throw Error('mushroom progression or build choices');
  if(i>=11){const [name,prop]=[['Worstenland','Hotdogkraam'],['Schaduwland','Lantaarnboom'],['Begraafplaats','Grafkapel'],['Discoland','Discobol'],
   ['Snot- en Slijmland','Slijmhut'],['Koekjesland','Koekjesboom'],['Kerstland','Kerstboom'],['Paaseierenland','Eierhuis'],
   ['Muziekland','Pianohuis'],['Piratenland','Schatkist'],['Sterrenhaven','Sterrenkoepel'],['Moddereiland','Molshoop']][i-11];
   if(G.land.name!==name||!$('tools').textContent.includes(prop))throw Error('wrong theme: '+name);
   setupBoss();render();if(G.land.name!==name)throw Error('boss theme: '+name)}
 }
 if(landOf(23).name!=='Regenboog 3')throw Error('later land numbering changed');
 save.land=24;buildTools();drawIsland();startRound();
 if(G.land.name!=='Game-land'||!$('tools').textContent.includes('Arcadekast')||
   !G.zones.some(z=>z.k==='turbo')||landOf(25).name!=='Strand 4')throw Error('Game-land progression');
 cam.x=G.houses[0].x;cam.y=G.houses[0].y;render();
 setupBoss();render();if(G.land.name!=='Game-land')throw Error('arcade boss theme');
 save.mathGroup=4;startRound();G.walls=[];G.zones=[];
 for(const chest of [false,true]){
  G.t=chest?11:4;fieldMathStep();render();
  player.x=G.mathPickup.x;player.y=G.mathPickup.y;fieldMathStep();
  if(chest){
   if(run.chests!==1||!$('fieldMath').hidden)throw Error('chest not collected');
   setupBoss();finish(false);$('mathOffer').click();
   const puzzle=G.question,before=save.blocks;
   $('resultMath').children[1+puzzle.options.indexOf(puzzle.value)].click();
   if(save.blocks!==before+100||G.puzzles!==1)throw Error('chest reward');
   continue
  }
  const q=G.fieldQuestion,i=q.options.indexOf(q.value),len=player.len;
  const buttons=$('fieldAnswers').querySelectorAll('button');
  const icon=$('fieldIcon'),expected=document.createElement('canvas');
  expected.width=icon.width;expected.height=icon.height;paintPickup(expected,'plus');
  if(icon.toDataURL()!==expected.toDataURL()||icon.getBoundingClientRect().width<28||
    !icon.getContext('2d').getImageData(0,0,icon.width,icon.height).data.some(Boolean))
   throw Error('missing pickup illustration on maths card');
  if(buttons.length!==3||!buttons[i].getBoundingClientRect().width)throw Error('missing answer controls');
  window.dispatchEvent(new KeyboardEvent('keydown',{code:'Digit'+(i+1)}));
  if(!$('fieldMath').hidden||Math.abs(player.len-len*1.2)>1e-8)throw Error('field reward');
 }
 save.land=0;save.tiles=Array(25).fill(0);save.stars={};startRound();setupBoss();finish(true);
 $('resIsland').click();
 $('tools').children[1].click();
 const [ix,iy]=tileXY(2,2),balance=save.blocks;
 const tap=()=>{const rect=$('ic').getBoundingClientRect();$('ic').dispatchEvent(new PointerEvent('pointerdown',{clientX:rect.left+ix*rect.width/IW,clientY:rect.top+(iy-BH)*rect.height/IH}))};
 tap();$('tools').children[4].click();tap();
 if(save.tiles[12]!==2||save.blocks!==balance-100)throw Error('double tap changed tree or spent blocks');
 save.land=24;save.done=24;save.past=Array.from({length:24},(_,l)=>({l,t:Array(25).fill(2)}));
 save.tiles=Array(25).fill(3);save.tiles[12]=0;openIsland();pets=[];tap();
 if(!$('arcade').classList.contains('on')||arcade.phase!=='ready'||save.land!==24||
    save.done!==25||!save.tiles[12]||save.past.length!==25)throw Error('final tile or cabinet');
 $('arcStart').click();keys.ArrowUp=true;stepArcade(.2);keys.ArrowUp=false;
 const pong=arcade.pong;
 if(arcade.phase!=='pong'||pong.player>=172)throw Error('pong steering');
 Object.assign(pong,{x:105,y:pong.player,vx:-220,vy:0,wait:0});stepArcade(.04);
 if(pong.vx<=0||pong.wins)throw Error('snake paddle did not return ball');
 for(let i=0;i<10;i++){
  if(i===5){Object.assign(pong,{x:70,y:172,vx:-250,vy:0,wait:0});stepArcade(.05);
   if(pong.wins!==5||pong.misses!==1)throw Error('lost previous points')}
  Object.assign(pong,{x:645,y:172,vx:260,vy:0,wait:0});stepArcade(.05);
  if(pong.wins!==i+1||(i<9&&arcade.phase!=='pong'))throw Error('ten wins required');
 }
 const dance=arcCanvas.toDataURL();stepArcade(.2);
 if(arcade.phase!=='dance'||!JSON.parse(localStorage.getItem('slangenrijk')).pixelCrown||
    arcCanvas.toDataURL()===dance)throw Error('arcade dance or crown');
 const stage=arcCanvas.getBoundingClientRect();
 const tapDance=([x,y])=>arcCanvas.dispatchEvent(new PointerEvent('pointerdown',{clientX:stage.left+x*stage.width/720,clientY:stage.top+y*stage.height/360}));
 const own=arcade.dancers.find(d=>d.crowned),guest=arcade.dancers.find(d=>d.id===24);
 tapDance(own.pts[0]);if(arcade.bursts.length||arcade.pops.length)throw Error('player popped');
 tapDance(guest.pts[3]);if(arcade.bursts[0]?.id!==guest.id||!arcade.bursts[0].bits.length)throw Error('guest body tap missed');
 stepArcade(.02);if(arcade.dancers.some(d=>d.id===guest.id))throw Error('popped guest still dancing');
 tapDance([360,12]);
 if(arcade.pops.length!==1||Math.abs(arcade.pops[0].x-360)>2)throw Error('candy burst from tap');
 stepArcade(.35);stepArcade(1.1);if(arcade.pops.length)throw Error('expired candy burst');
 if(!arcade.dancers.some(d=>d.id===guest.id)||arcade.bursts.length)throw Error('guest did not return');
 $('arcView').click();$('arcPrev').click();stepArcade(.02);
 if(arcade.lands[arcade.index].l!==23)throw Error('realm gallery');
 $('arcFree').click();if(G.mode!=='round'||G.land.name!=='Regenboog 3'||!G.trees.length||G.houses.length)throw Error('selected island and tiles in free play');
 setupBoss();if(G.land.name!=='Regenboog 3'||!G.trees.length||G.houses.length)throw Error('selected boss arena');
 finish(false);$('again').click();if(G.land.name!=='Regenboog 3'||save.land!==24)throw Error('replay changed island or progression');
 startRound();if(G.land.name!=='Game-land'||!G.houses.length)throw Error('normal play did not return to current island');
 orbs=[];G.t=G.pipeAt;findEntrance();
 if(!G.pipe)throw Error('missing bonus entrance');
 G.t+=pipeRise/2;render();G.t=G.pipe.ready;render();
 place(player,G.pipe.x,G.pipe.y);update(.001);render();
 if(G.mode!=='nest'||G.bugs.length!==6)throw Error('bonus pipe entry');
 G.time=.01;update(.02);render();
 if(G.mode!=='round'||G.pipe||!G.houses.length)throw Error('bonus pipe return');
 if(!calmHud?.matches){
  player.len=120;player.boost=true;player.a=player.want=0;G.walls=[];G.zones=[];
  for(let i=0;i<120;i++){G.t+=1/60;moveSnake(player,1/60)}
  cam.x=player.x;cam.y=player.y;
  const paintNeon=()=>{c.clearRect(0,0,W,H);drawNeon();return cv.toDataURL()};
  c.clearRect(0,0,W,H);const blank=cv.toDataURL(),trail=paintNeon();
  if(trail===blank||G.trail.length>24)throw Error('missing or unbounded boost trail');
  for(let i=0;i<4;i++)addCombo(10);
  const spark=paintNeon();
  if(spark===trail||spark!==paintNeon()||G.flashes.length>3)throw Error('combo effects or paused frame');
  G.t+=.5;if(paintNeon()!==blank)throw Error('stale neon effects');
 }
 document.title='probe passed';
}catch(e){document.title='probe failed: '+e.message}
"""
with tempfile.TemporaryDirectory() as tmp:
    page = Path(tmp, "probe.html")
    for enabled in (True, False):
        js = probe.replace("EXPECT_GL", str(enabled).lower())
        page.write_text((root / "index.html").read_text().replace("</script>", js + "</script>"))
        flags = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] if enabled else ["--disable-webgl"]
        result = subprocess.run([chrome, "--headless", "--no-first-run",
                                 f"--user-data-dir={tmp}/profile", *flags, "--dump-dom", page.as_uri()],
                                capture_output=True, text=True, timeout=60, check=True)
        if "<title>probe passed</title>" not in result.stdout:
            raise SystemExit(result.stdout.partition("<title>")[2].partition("</title>")[0] or result.stderr)
        print("OK:", "WebGL depth + game flow" if enabled else "Canvas fallback")
