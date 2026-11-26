const LV=[
{t:'Cuerda al cielo',g:'Toca la soga móvil para quedar amarrado; trepa con W o ↑, baja con S o ↓ y suéltate con Espacio. Reúne los orbes.',mp:[],m:[
"##################",
"#...........o....#",
"#...R........AB..#",
"#...R####..####..#",
"#...R............#",
"#...R..o.........#",
"#...R.###........#",
"#.o.R............#",
"#...R............#",
"#ab.R............#",
"##################"]},
{t:'Compuerta láser',g:'Cada láser se apaga mientras alguien pise una placa de su mismo color. Uno sostiene la placa y el otro cruza.',mp:[],m:[
"################################",
"#.......#.....#................#",
"#.......#.....#................#",
"#.......#.....#................#",
"#.......L.....K................#",
"#.......L.....K................#",
"#.......L.....K................#",
"#..o....L...o.K.....o........o.#",
"#..##...L..##.K....###......####",
"#a.b..P.L.P..QK..Q....S.S....BA#",
"###################IIIIIIIII####"]},
{t:'Esclusa',g:'Mantén a alguien sobre la palanca para abrir la puerta. Se cierra al soltarla.',mp:[],m:[
"##################",
"#................#",
"#................#",
"#................#",
"#................#",
"#................#",
"#........D.......#",
"#..o.....D.....o.#",
"#........D.......#",
"#aB..V...D...b..A#",
"##################"]},
{t:'Pendiente helada',g:'El hielo no frena de golpe. Salta las púas y planea tu parada.',mp:[],m:[
"##################",
"#................#",
"#................#",
"#................#",
"#................#",
"#................#",
"#................#",
"#...o.........o..#",
"#.....###....###.#",
"#aB.S..S..S...b.A#",
"IIIIIIIIIIIIIIIIII"]},
{t:'Órbita invertida',g:'Las zonas violetas invierten la gravedad. Cruza el hueco con la plataforma móvil.',mp:[[5,8,3,6,1.5]],m:[
"##################",
"#B..............A#",
"#................#",
"#................#",
"#................#",
"#................#",
"#................#",
"#...o.....o......#",
"#................#",
"#a.G.......G...b.#",
"#######....#######"]},
{t:'Ruta final',g:'Caja, placa, palanca y puerta en una sola ruta. Ambos deben llegar a sus portales.',mp:[],m:[
"##################",
"#................#",
"#................#",
"#................#",
"#.......#........#",
"#.......L....D...#",
"#.......L....D...#",
"#.....o.L....D.o.#",
"#.......L....D...#",
"#bP.Ca..LC.V.D.BA#",
"##################"]},
{t:'Escalera de púas',g:'Sube la escalera de bloques sin tocar las púas. Ari puede saltar dos veces.',mp:[],m:[
"##################",
"#................#",
"#................#",
"#..............AB#",
"#............#####",
"#........o.......#",
"#.......###......#",
"#...o............#",
"#..###...........#",
"#ab...SS...S.....#",
"##################"]},
{t:'Doble gravedad',g:'Las zonas violetas cambian la gravedad, y el techo también tiene púas.',mp:[],m:[
"##################",
"#.G....S....S...G#",
"#................#",
"#................#",
"#................#",
"#................#",
"#................#",
"#..o.......o.o...#",
"#................#",
"#aB.G.....G..b..A#",
"######....########"]},
{t:'Peso y palanca',g:'Empuja la caja hasta la palanca para abrir la puerta. Bo debe saltarla.',mp:[],m:[
"##################",
"#................#",
"#................#",
"#................#",
"#................#",
"#................#",
"#................#",
"#...o.....D..o...#",
"#.........D......#",
"#b.V..C.a.D...SBA#",
"##################"]},
{t:'Cruce móvil',g:'Cruza el hueco montándote en la plataforma móvil y baja en el momento justo.',mp:[[3,8,3,9,1.4]],m:[
"##################",
"#................#",
"#................#",
"#................#",
"#................#",
"#................#",
"#................#",
"#.o....o.......o.#",
"#................#",
"#ab............BA#",
"####..........####"]},
{t:'Torre de púas',g:'Sube la torre por los bloques sin caer sobre las púas del suelo.',mp:[],m:[
"##################",
"#................#",
"#................#",
"#..........AB....#",
"#.........#####..#",
"#......o.........#",
"#.....###........#",
"#.o........o.....#",
"#..##............#",
"#ab..SSSS........#",
"##################"]},
{t:'Gravedad en cadena',g:'El techo y el suelo se turnan. Bo debe terminar en el techo.',mp:[],m:[
"##################",
"#B....G..So...SG.#",
"#................#",
"#................#",
"#................#",
"#................#",
"#................#",
"#.o.....o....o...#",
"#................#",
"#a.SG....S..G.b.A#",
"##################"]},
{t:'Láseres en ola',g:'Cada compuerta pulsa con su propio ritmo. Cruza entre pulsos.',mp:[],m:[
"##################",
"#................#",
"#................#",
"#................#",
"#................#",
"#....T....T...T..#",
"#....T....T...T..#",
"#....T.o..T.o.T..#",
"#....T....T...T..#",
"#ab..T....T...TBA#",
"##################"]},
{t:'Nudo doble',g:'Amárrate a cualquiera de las dos sogas móviles y cambia de ruta soltándote con Espacio. Reúne los orbes y llega a los portales.',mp:[],m:[
"##################",
"#.............oAB#",
"#...R........R...#",
"#...R..###...R...#",
"#...R........R...#",
"#...R..o.....R...#",
"#...R.###....R...#",
"#.o.R........R...#",
"#...R....S...R...#",
"#ab.R.........o..#",
"##################"]},
{t:'Ascenso en equilibrio',g:'Las sogas móviles te llevan al rozarlas. Trepa, suéltate con Espacio y evita las púas de la cornisa.',mp:[],m:[
"##################",
"#..............AB#",
"#................#",
"#...R.......R....#",
"#...R..S....R....#",
"#...R.......R....#",
"#...R...o...R....#",
"#...R.###...R....#",
"#...R.......R....#",
"#ab.R.......R....#",
"##################"]},
{t:'Soga y compuerta',g:'Una persona debe sostener la placa mientras la otra supera el láser y se amarra a la soga móvil.',mp:[],m:[
"##################",
"#..............AB#",
"#................#",
"#....R...L..R....#",
"#....R...L..R....#",
"#....R...L..R....#",
"#....R...L..R....#",
"#..o.R...L..R.o..#",
"#....R...L..R....#",
"#ab.P....L..R....#",
"##################"]},
{t:'Nudo imposible',g:'Reto final: amárrate a las sogas móviles, cambia la gravedad y cruza las púas sin perder los orbes.',mp:[],m:[
"##################",
"#B..............A#",
"#...R....o...R...#",
"#...R..S.....R...#",
"#...R........R...#",
"#...R...G....R...#",
"#...R........R...#",
"#...R..o.....R...#",
"#...R.###....R...#",
"#ab.R..SS....R..o#",
"##################"]}
];

const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const ov=document.getElementById('ov'),ob=document.getElementById('ob');
const G=30,JUMP=12,SPD=6.5,MAXF=16,GLIDEF=3;
const CTRL={ari:{l:'KeyA',r:'KeyD',j:'KeyW',u:'KeyW',d:'KeyS'},bo:{l:'ArrowLeft',r:'ArrowRight',j:'ArrowUp',u:'ArrowUp',d:'ArrowDown'}};
const down={};
let lvl=0,W=1,H=1,grid=[],crates=[],players=[],plats=[],ropes=[],orbs=0,orbsTotal=0;
let state='brief',timer=0,deaths=0,time=0,T=40,OX=0,OY=0,camX=0;
let pressed=false,pressedB=false,laser=true,laserB=true,doorOpen=false,hudKey='';
const stars=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.3+.3,s:Math.random()*2+.5}));
const cxOf=p=>Math.floor(p.x+p.w/2),cyOf=p=>Math.floor(p.y+p.h/2);
const pOn=x=>Math.floor(time*1.3+x*.5)%2===0;

const cell=(x,y)=>(x<0||x>=W||y<0||y>=H)?'#':grid[y][x];
const wall=(x,y)=>x<0||x>=W||y<0||(y<H&&(grid[y][x]==='#'||grid[y][x]==='I'));
const door=(x,y)=>!doorOpen&&x>=0&&x<W&&y>=0&&y<H&&grid[y][x]==='D';
const crateAt=(x,y)=>crates.find(k=>k.x===x&&k.y===y);
const platAt=(x,y)=>plats.some(p=>y===p.cy&&x+1>p.cx&&x<p.cx+p.len);
const solid=(x,y)=>wall(x,y)||door(x,y)||!!crateAt(x,y)||platAt(x,y);

function mkPlayer(name,x,y){
  return{name,x:x+.2,y:y+.15,w:.6,h:.85,vx:0,vy:0,grav:1,grounded:false,ice:false,inG:false,exit:false,
    jumps:0,maxJ:name==='ari'?2:1,glide:name==='bo',jumpBuf:false,rope:null,ropeDist:0,ropeRelease:false,ropeCooldown:0};
}

function setPlats(mp){plats=mp.map(([bx,by,len,rg,sp])=>({bx,by,len,rg,sp,cx:bx,cy:by}));}
const platPos=pl=>pl.bx+pl.rg*(.5-.5*Math.cos(time*pl.sp));
function setRopes(){
  ropes=[];
  for(let x=0;x<W;x++)for(let y=0;y<H;y++){
    if(grid[y][x]!=='R'||(y>0&&grid[y-1][x]==='R'))continue;
    let len=1;
    while(y+len<H&&grid[y+len][x]==='R')len++;
    ropes.push({x,y,len,phase:ropes.length*1.7});
  }
}
const ropeAngle=rope=>Math.sin(time*1.6+rope.phase)*.24;
const ropePoint=(rope,distance)=>({
  x:rope.x+.5+Math.sin(ropeAngle(rope))*distance,
  y:rope.y+Math.cos(ropeAngle(rope))*distance
});
function nearPortal(p){
  const target=p.name==='ari'?'A':'B',px=p.x+p.w/2,py=p.y+p.h/2;
  for(let y=Math.floor(py)-1;y<=Math.floor(py)+1;y++)
    for(let x=Math.floor(px)-1;x<=Math.floor(px)+1;x++)
      if(cell(x,y)===target&&Math.hypot(px-(x+.5),py-(y+.5))<=.9)return true;
  return false;
}

function resize(){
  const dpr=devicePixelRatio||1,w=innerWidth,h=innerHeight;
  cv.width=w*dpr;cv.height=h*dpr;cv.style.width=w+'px';cv.style.height=h+'px';
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const availH=h-60;
  T=Math.max(16,Math.floor(Math.min((w-24)/W,(availH-24)/H,50)));
  OX=Math.round((w-T*W)/2);OY=Math.round(60+(availH-T*H)/2);
}
addEventListener('resize',resize);

function load(i){
  lvl=i;const m=LV[i];
  H=m.m.length;W=Math.max(...m.m.map(r=>r.length));
  grid=m.m.map(r=>r.padEnd(W,'#').split(''));
  crates=[];players=[];orbs=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const c=grid[y][x];
    if(c==='C'){crates.push({x,y});grid[y][x]='.';}
    else if(c==='a'||c==='b'){players.push(mkPlayer(c==='a'?'ari':'bo',x,y));grid[y][x]='.';}
    else if(c==='o')orbs++;
  }
  orbsTotal=orbs;setPlats(m.mp);setRopes();
  state='play';ov.style.display='none';resize();
}

function show(t,x,b,fn){
  document.getElementById('ot').textContent=t;
  document.getElementById('ox').textContent=x;
  ob.textContent=b;ob.onclick=fn;ov.style.display='flex';
}
function brief(i){
  load(i);state='brief';
  show('Misión '+(i+1)+' · '+LV[i].t,LV[i].g,'Comenzar',()=>{state='play';ov.style.display='none';});
}
function win(){
  state='won';
  if(lvl===LV.length-1)show('Campaña completada','Ari y Bo llegaron juntos a todos los portales. Todas las misiones están superadas.','Volver a empezar',()=>{deaths=0;brief(0);});
  else show('Misión completada','Ambos llegaron a sus portales con '+orbsTotal+' orbes recogidos.','Siguiente misión',()=>brief(lvl+1));
}

function resolveX(p){
  const dir=Math.sign(p.vx);if(!dir)return;
  const tx=dir>0?Math.floor(p.x+p.w-1e-6):Math.floor(p.x);
  const y0=Math.floor(p.y+.02),y1=Math.floor(p.y+p.h-.02);
  for(let ty=y0;ty<=y1;ty++){
    if(!solid(tx,ty))continue;
    const k=crateAt(tx,ty);
    if(k){const nx=tx+dir;if(!solid(nx,ty)&&cell(nx,ty)!=='L'&&cell(nx,ty)!=='S'&&cell(nx,ty)!=='K'){k.x=nx;continue;}}
    p.x=dir>0?tx-p.w-1e-4:tx+1+1e-4;p.vx=0;return;
  }
}

function resolveY(p){
  const dir=Math.sign(p.vy);if(!dir)return;
  const ty=dir>0?Math.floor(p.y+p.h-1e-6):Math.floor(p.y);
  const x0=Math.floor(p.x+.02),x1=Math.floor(p.x+p.w-.02);
  for(let tx=x0;tx<=x1;tx++)if(solid(tx,ty)){p.y=dir>0?ty-p.h-1e-4:ty+1+1e-4;p.vy=0;return;}
}

function onGround(p){
  const gy=p.grav>0?Math.floor(p.y+p.h+.05):Math.floor(p.y-.05);
  const x0=Math.floor(p.x+.05),x1=Math.floor(p.x+p.w-.05);
  for(let tx=x0;tx<=x1;tx++)if(solid(tx,gy))return true;
  return false;
}

function overlapsSolid(p){
  const x0=Math.floor(p.x+.02),x1=Math.floor(p.x+p.w-.02);
  const y0=Math.floor(p.y+.02),y1=Math.floor(p.y+p.h-.02);
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(solid(x,y))return true;
  return false;
}

function nearestRope(p){
  let nearest=null;
  const px=p.x+p.w/2,py=p.y+p.h/2;
  for(const rope of ropes){
    const a=ropePoint(rope,0),b=ropePoint(rope,rope.len);
    const dx=b.x-a.x,dy=b.y-a.y;
    const along=Math.max(0,Math.min(1,((px-a.x)*dx+(py-a.y)*dy)/(dx*dx+dy*dy)))*rope.len;
    const point=ropePoint(rope,along);
    const distance=Math.hypot(px-point.x,py-point.y);
    if(!nearest||distance<nearest.distance)nearest={rope,along,distance};
  }
  return nearest;
}

function update(p,dt){
  const c=CTRL[p.name],h=down;
  p.ropeCooldown=Math.max(0,p.ropeCooldown-dt);
  let released=false,justGrabbed=false;
  if(p.rope&&p.ropeRelease){
    p.rope=null;p.ropeRelease=false;p.ropeCooldown=.35;p.vy=-p.grav*JUMP;released=true;
  }
  p.ropeRelease=false;
  if(!p.rope&&!released&&p.ropeCooldown===0){
    const grab=nearestRope(p);
    if(grab&&grab.distance<.82){p.rope=grab.rope;p.ropeDist=grab.along;justGrabbed=true;}
  }
  if(p.rope){
    const oldX=p.x,oldY=p.y;
    if(h[c.u])p.ropeDist=Math.max(0,p.ropeDist-3.4*dt);
    if(h[c.d])p.ropeDist=Math.min(p.rope.len,p.ropeDist+3.4*dt);
    const point=ropePoint(p.rope,p.ropeDist);
    p.x=point.x-p.w/2;p.y=point.y-p.h/2;
    if(overlapsSolid(p)){
      p.x=oldX;p.y=oldY;p.rope=null;p.ropeCooldown=.15;p.vx=0;p.vy=0;
    }else{
      p.vx=justGrabbed?0:dt>0?(p.x-oldX)/dt:0;p.vy=justGrabbed?0:dt>0?(p.y-oldY)/dt:0;
      p.jumpBuf=false;p.grounded=false;p.ice=false;p.jumps=p.maxJ;
      const t=cell(cxOf(p),cyOf(p));
      if(t==='G'){if(!p.inG){p.inG=true;p.grav*=-1;p.vy=0;}}else p.inG=false;
      p.exit=p.exit||nearPortal(p);
      return;
    }
  }
  const target=((h[c.r]?1:0)-(h[c.l]?1:0))*SPD;
  p.vx+=(target-p.vx)*Math.min(1,(p.ice?2.2:14)*dt);
  p.vy+=p.grav*G*dt;if(p.vy*p.grav>0){const cap=p.glide&&h[c.j]?GLIDEF:MAXF;if(p.vy*p.grav>cap)p.vy=p.grav*cap;}
  p.x+=p.vx*dt;resolveX(p);
  p.y+=p.vy*dt;resolveY(p);
  p.grounded=onGround(p);
  if(p.grounded){
    p.jumps=p.maxJ;
    const gy=p.grav>0?Math.floor(p.y+p.h+.05):Math.floor(p.y-.05);
    p.ice=cell(Math.floor(p.x+p.w/2),gy)==='I';
  }else p.ice=false;
  if(p.jumpBuf&&p.jumps>0){p.vy=-p.grav*JUMP;p.jumps--;p.grounded=false;}
  p.jumpBuf=false;
  const t=cell(cxOf(p),cyOf(p));
  if(t==='G'){if(!p.inG){p.inG=true;p.grav*=-1;p.vy=0;}}else p.inG=false;
  p.exit=p.exit||nearPortal(p);
}

function tick(dt){
  for(const pl of plats){
    const ox=pl.cx;pl.cx=platPos(pl);const dx=pl.cx-ox;
    if(dx)for(const p of players)
      if(p.grav>0&&p.grounded&&Math.floor(p.y+p.h+.05)===pl.cy&&p.x+p.w>ox&&p.x<ox+pl.len)p.x+=dx;
  }
  const onT=c=>players.some(p=>cell(cxOf(p),cyOf(p))===c)||crates.some(k=>cell(k.x,k.y)===c);
  pressed=onT('P');pressedB=onT('Q');
  doorOpen=onT('V');
  laser=!pressed;laserB=!pressedB;
  for(const p of players)update(p,dt);
  for(const p of players){
    const x=cxOf(p),y=cyOf(p);
    if(cell(x,y)==='o'){grid[y][x]='.';orbs--;}
  }
  for(const p of players){
    const x0=Math.floor(p.x+.05),x1=Math.floor(p.x+p.w-.05),y0=Math.floor(p.y+.05),y1=Math.floor(p.y+p.h-.05);
    let dead=p.y>H+.5||p.y<-3;
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const c=cell(x,y);if(c==='S'||(c==='L'&&laser)||(c==='K'&&laserB)||(c==='T'&&pOn(x)))dead=true;}
    if(dead){state='dead';timer=.9;deaths++;return;}
  }
  if(orbs===0&&players.every(p=>p.exit))win();
}

function drawTree(x,base,size,leafColor){
  ctx.save();ctx.translate(x,base);ctx.scale(size,size);ctx.globalAlpha=.72;
  const trunk=ctx.createLinearGradient(-.12,0,.12,0);
  trunk.addColorStop(0,'#50342d');trunk.addColorStop(.4,'#a8794d');trunk.addColorStop(1,'#392529');
  ctx.fillStyle=trunk;ctx.beginPath();ctx.moveTo(-.12,0);ctx.lineTo(-.08,-.9);ctx.lineTo(.08,-.9);ctx.lineTo(.15,0);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(245,198,130,.4)';ctx.lineWidth=.025;ctx.beginPath();ctx.moveTo(-.035,-.15);ctx.lineTo(-.01,-.78);ctx.stroke();
  const leaves=ctx.createRadialGradient(-.22,-1.35,.05,.05,-1.05,.75);
  leaves.addColorStop(0,'#b5e78c');leaves.addColorStop(.35,leafColor);leaves.addColorStop(1,'#245344');
  ctx.fillStyle=leaves;ctx.shadowColor='rgba(90,190,120,.35)';ctx.shadowBlur=.12;
  for(const [lx,ly,r] of [[-.35,-1.05,.43],[.28,-1.08,.46],[-.12,-1.42,.5],[.32,-1.46,.36],[-.48,-1.4,.32]]){
    ctx.beginPath();ctx.arc(lx,ly,r,0,6.283);ctx.fill();
  }
  ctx.shadowBlur=0;ctx.fillStyle='rgba(228,255,190,.48)';
  for(const [lx,ly,r] of [[-.3,-1.28,.07],[.08,-1.58,.06],[.35,-1.2,.05],[-.52,-1.48,.045]]){
    ctx.beginPath();ctx.arc(lx,ly,r,0,6.283);ctx.fill();
  }
  ctx.restore();
}

function draw(){
  const w=innerWidth,h=innerHeight,mapW=W*T;
  if(mapW<=w)OX=Math.round((w-mapW)/2);
  else{const fx=players.length?players.reduce((s,p)=>s+p.x+p.w/2,0)/players.length:W/2;camX+=((fx*T-w/2)-camX)*.08;camX=Math.max(0,Math.min(mapW-w,camX));OX=Math.round(-camX);}
  const bg=ctx.createRadialGradient(w/2,h*.4,40,w/2,h/2,Math.max(w,h)*.8);
  bg.addColorStop(0,'#4a2340');bg.addColorStop(1,'#12081a');
  ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
  for(const s of stars){ctx.globalAlpha=.2+.25*Math.sin(time*s.s+s.x*9);ctx.fillStyle='#e8f0ff';ctx.beginPath();ctx.arc(s.x*w,s.y*h,s.r,0,6.283);ctx.fill();}
  ctx.globalAlpha=1;
  const treeBase=Math.min(h-3,OY+H*T+T*.18);
  const treeSize=Math.max(24,T*.9);
  drawTree(Math.max(treeSize*.3,OX-treeSize*.15),treeBase,treeSize,'#4e9a65');
  drawTree(Math.min(w-treeSize*.3,OX+W*T+treeSize*.15),treeBase,treeSize*1.12,'#367b59');
  if(OX>treeSize*1.35)drawTree(OX-treeSize*.85,treeBase,treeSize*.72,'#659b62');
  if(w-(OX+W*T)>treeSize*1.35)drawTree(OX+W*T+treeSize*.85,treeBase,treeSize*.78,'#50865a');
  ctx.strokeStyle='rgba(140,180,240,.08)';ctx.lineWidth=1;ctx.beginPath();
  for(let x=0;x<=W;x++){ctx.moveTo(OX+x*T,OY);ctx.lineTo(OX+x*T,OY+H*T);}
  for(let y=0;y<=H;y++){ctx.moveTo(OX,OY+y*T);ctx.lineTo(OX+W*T,OY+y*T);}
  ctx.stroke();
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const X=OX+x*T,Y=OY+y*T,c=grid[y][x];
    if(c==='#'){
      ctx.fillStyle='#281418';ctx.fillRect(X+4,Y+5,T-2,T-2);
      const stone=ctx.createLinearGradient(X,Y,X+T,Y+T);
      stone.addColorStop(0,'#a85e42');stone.addColorStop(.42,'#6b3428');stone.addColorStop(1,'#321a1b');
      ctx.fillStyle=stone;ctx.fillRect(X+2,Y+2,T-5,T-5);
      ctx.strokeStyle='rgba(255,210,165,.45)';ctx.lineWidth=2;ctx.beginPath();
      ctx.moveTo(X+3,Y+T-3);ctx.lineTo(X+3,Y+3);ctx.lineTo(X+T-3,Y+3);ctx.stroke();
      ctx.strokeStyle='rgba(15,8,18,.65)';ctx.lineWidth=2;ctx.beginPath();
      ctx.moveTo(X+T-3,Y+3);ctx.lineTo(X+T-3,Y+T-3);ctx.lineTo(X+3,Y+T-3);ctx.stroke();
      if(y===0||!(grid[y-1][x]==='#'||grid[y-1][x]==='I')){
        const grass=ctx.createLinearGradient(X,Y,X,Y+T*.2);
        grass.addColorStop(0,'#b5e982');grass.addColorStop(.35,'#61b85c');grass.addColorStop(1,'#28714d');
        ctx.fillStyle=grass;ctx.fillRect(X+2,Y+2,T-5,T*.16);
        ctx.strokeStyle='#c8f08b';ctx.lineWidth=Math.max(1,T*.025);
        for(let blade=0;blade<5;blade++){
          const bx=X+T*(.12+blade*.17),height=T*(.07+((x*3+blade*5+y)%4)*.018);
          ctx.beginPath();ctx.moveTo(bx,Y+T*.17);ctx.quadraticCurveTo(bx+T*.03,Y+T*.1-height,bx+T*.035,Y+T*.17-height);ctx.stroke();
        }
      }
      ctx.fillStyle='#e5a07f';
      for(const [a,b] of [[.2,.2],[.8,.2],[.2,.8],[.8,.8]]){ctx.beginPath();ctx.arc(X+T*a,Y+T*b,1.8,0,6.283);ctx.fill();}
    }else if(c==='I'){
      ctx.fillStyle='rgba(20,50,80,.5)';ctx.fillRect(X+3,Y+5,T-2,T-2);
      const ice=ctx.createLinearGradient(X,Y,X+T,Y+T);
      ice.addColorStop(0,'#e1fbff');ice.addColorStop(.38,'#9bdcf0');ice.addColorStop(1,'#4d91b5');
      ctx.fillStyle=ice;ctx.fillRect(X+2,Y+2,T-5,T-5);
      ctx.fillStyle='rgba(255,255,255,.62)';ctx.beginPath();
      ctx.moveTo(X+5,Y+5);ctx.lineTo(X+T*.72,Y+5);ctx.lineTo(X+T*.52,Y+T*.12);ctx.lineTo(X+5,Y+T*.12);ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1.5;ctx.beginPath();
      ctx.moveTo(X+T*.18,Y+T*.72);ctx.lineTo(X+T*.48,Y+T*.55);ctx.lineTo(X+T*.72,Y+T*.68);ctx.stroke();
    }else if(c==='S'){
      const spike=ctx.createLinearGradient(X,Y,X+T,Y);
      spike.addColorStop(0,'#8e303d');spike.addColorStop(.48,'#ffc0a0');spike.addColorStop(1,'#a92d42');
      ctx.fillStyle='rgba(20,8,18,.5)';ctx.beginPath();ctx.moveTo(X+T*.2,Y+T);ctx.lineTo(X+T*.62,Y+T*.32);ctx.lineTo(X+T-1,Y+T);ctx.fill();
      ctx.fillStyle=spike;ctx.beginPath();ctx.moveTo(X+2,Y+T);ctx.lineTo(X+T/2,Y+T*.25);ctx.lineTo(X+T-2,Y+T);ctx.fill();
      ctx.strokeStyle='rgba(255,230,210,.65)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(X+T/2,Y+T*.28);ctx.lineTo(X+T*.18,Y+T*.88);ctx.stroke();
    }else if(c==='L'||c==='K'||c==='T'){
      const on=c==='L'?laser:c==='K'?laserB:pOn(x),col=c==='L'?'#ff6b57':c==='K'?'#5fe0ff':'#ffd27a';
      ctx.fillStyle='#263049';ctx.fillRect(X+T*.32,Y,T*.36,T);
      const rail=ctx.createLinearGradient(X+T*.32,Y,X+T*.68,Y);
      rail.addColorStop(0,'#3b4662');rail.addColorStop(.35,'#c6d1dc');rail.addColorStop(.6,'#697894');rail.addColorStop(1,'#222b42');
      ctx.fillStyle=rail;ctx.fillRect(X+T*.36,Y,T*.28,T);
      ctx.fillStyle=col;ctx.fillRect(X+T*.37,Y+T*.02,T*.26,T*.045);ctx.fillRect(X+T*.37,Y+T*.935,T*.26,T*.045);
      if(on){ctx.shadowColor=col;ctx.shadowBlur=14;ctx.fillStyle=col;ctx.fillRect(X+T*.45,Y,T*.1,T);ctx.shadowBlur=0;}
      else{ctx.fillStyle=col+'26';ctx.fillRect(X+T*.45,Y,T*.1,T);}
    }else if(c==='P'||c==='Q'){
      const on=c==='P'?pressed:pressedB,col=c==='P'?'#ff6b57':'#5fe0ff';
      ctx.fillStyle=on?'#f2b04c':col;ctx.fillRect(X+T*.08,Y+T*.72,T*.84,T*.2);
    }else if(c==='V'){
      ctx.fillStyle='#7d8fb8';ctx.fillRect(X+T*.3,Y+T*.8,T*.4,T*.1);
      ctx.strokeStyle=doorOpen?'#f2b04c':'#7d8fb8';ctx.lineWidth=3;ctx.beginPath();
      ctx.moveTo(X+T/2,Y+T*.8);ctx.lineTo(X+T*(doorOpen?.75:.25),Y+T*.35);ctx.stroke();
    }else if(c==='D'){
      if(doorOpen){ctx.strokeStyle='rgba(120,160,230,.35)';ctx.lineWidth=1.5;ctx.strokeRect(X+T*.3,Y+2,T*.4,T-4);}
      else{
        ctx.fillStyle='#15182d';ctx.fillRect(X+T*.18,Y+2,T*.7,T-2);
        const gate=ctx.createLinearGradient(X,Y,X+T,Y);
        gate.addColorStop(0,'#9eabc0');gate.addColorStop(.18,'#52668e');gate.addColorStop(.55,'#263653');gate.addColorStop(1,'#111a31');
        ctx.fillStyle=gate;ctx.fillRect(X+T*.22,Y+2,T*.56,T-4);
        ctx.strokeStyle='rgba(210,230,255,.5)';ctx.lineWidth=2;ctx.beginPath();
        ctx.moveTo(X+T*.25,Y+T-3);ctx.lineTo(X+T*.25,Y+3);ctx.lineTo(X+T*.75,Y+3);ctx.stroke();
        ctx.strokeStyle='rgba(8,12,25,.75)';ctx.beginPath();ctx.moveTo(X+T*.75,Y+3);ctx.lineTo(X+T*.75,Y+T-3);ctx.stroke();
        ctx.fillStyle='rgba(12,20,40,.5)';for(let k=0;k<T;k+=7)ctx.fillRect(X+T*.28,Y+k,T*.44,2);
      }
    }else if(c==='G'){
      const a=Math.sin(time*5+x)*3;
      ctx.fillStyle='rgba(169,139,255,.22)';ctx.fillRect(X+2,Y+2,T-4,T-4);
      ctx.fillStyle='#c9b8ff';
      ctx.beginPath();ctx.moveTo(X+T/2,Y+T*.18+a);ctx.lineTo(X+T*.28,Y+T*.44+a);ctx.lineTo(X+T*.72,Y+T*.44+a);ctx.fill();
      ctx.beginPath();ctx.moveTo(X+T/2,Y+T*.82-a);ctx.lineTo(X+T*.28,Y+T*.56-a);ctx.lineTo(X+T*.72,Y+T*.56-a);ctx.fill();
    }else if(c==='R'){}else if(c==='o'){
      const r=T*(.13+.025*Math.sin(time*4+x*.7));
      ctx.shadowColor='#8effc1';ctx.shadowBlur=14;ctx.fillStyle='#8effc1';
      ctx.beginPath();ctx.arc(X+T/2,Y+T/2,r,0,6.283);ctx.fill();ctx.shadowBlur=0;
      ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc(X+T*.44,Y+T*.42,r*.32,0,6.283);ctx.fill();
    }else if(c==='A'||c==='B'){
      const col=c==='A'?'#f2b04c':'#5fd3b8';
      ctx.save();ctx.translate(X+T/2,Y+T/2);
      ctx.shadowColor=col;ctx.shadowBlur=18;
      ctx.fillStyle=c==='A'?'rgba(242,176,76,.17)':'rgba(95,211,184,.17)';
      ctx.beginPath();ctx.ellipse(0,0,T*.32,T*.43,0,0,6.283);ctx.fill();ctx.shadowBlur=0;
      ctx.strokeStyle='rgba(18,12,30,.9)';ctx.lineWidth=T*.14;
      ctx.beginPath();ctx.ellipse(0,0,T*.37,T*.46,0,0,6.283);ctx.stroke();
      const portal=ctx.createLinearGradient(-T*.35,-T*.4,T*.35,T*.4);
      portal.addColorStop(0,'#fff1c4');portal.addColorStop(.22,col);portal.addColorStop(.62,'#44324f');portal.addColorStop(1,col);
      ctx.strokeStyle=portal;ctx.lineWidth=T*.08;
      ctx.beginPath();ctx.ellipse(0,0,T*.36,T*.45,0,0,6.283);ctx.stroke();
      ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=1.5;
      ctx.beginPath();ctx.ellipse(-T*.025,-T*.025,T*.29,T*.38,-.12,-2.5,.1);ctx.stroke();
      ctx.setLineDash([4,5]);ctx.lineDashOffset=-time*12;
      ctx.strokeStyle=col;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(0,0,T*.47,T*.53,0,0,6.283);ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }
  }
  for(const rope of ropes){
    ctx.strokeStyle='#8a6a45';ctx.lineWidth=Math.max(2,T*.07);ctx.lineCap='round';ctx.beginPath();
    const steps=rope.len*6;
    for(let i=0;i<=steps;i++){
      const point=ropePoint(rope,rope.len*i/steps),X=OX+point.x*T,Y=OY+point.y*T;
      if(i===0)ctx.moveTo(X,Y);else ctx.lineTo(X,Y);
    }
    ctx.stroke();ctx.fillStyle='#e8c98f';
    for(let d=0;d<rope.len;d+=.6){
      const point=ropePoint(rope,d+.3);
      ctx.beginPath();ctx.arc(OX+point.x*T,OY+point.y*T,Math.max(1.5,T*.08),0,6.283);ctx.fill();
    }
  }
  for(const pl of plats){
    const X=OX+pl.cx*T,Y=OY+pl.cy*T;
    ctx.fillStyle='rgba(5,10,26,.55)';ctx.fillRect(X+4,Y+T*.56,pl.len*T-2,T*.38);
    const platform=ctx.createLinearGradient(X,Y,X,Y+T);
    platform.addColorStop(0,'#e3efff');platform.addColorStop(.22,'#a9b9dc');platform.addColorStop(.7,'#6477a5');platform.addColorStop(1,'#34436e');
    ctx.fillStyle=platform;ctx.fillRect(X+2,Y+2,pl.len*T-4,T*.72);
    ctx.fillStyle='rgba(255,255,255,.75)';ctx.fillRect(X+4,Y+3,pl.len*T-8,2);
    ctx.fillStyle='#34436e';for(let k=6;k<pl.len*T-6;k+=10)ctx.fillRect(X+k,Y+T*.58,4,4);
  }
  for(const k of crates){
    const X=OX+k.x*T+3,Y=OY+k.y*T+3,s=T-6;
    ctx.fillStyle='rgba(5,7,18,.5)';ctx.fillRect(X+4,Y+5,s,s);
    const wood=ctx.createLinearGradient(X,Y,X+s,Y+s);
    wood.addColorStop(0,'#f1d59a');wood.addColorStop(.38,'#c9a46b');wood.addColorStop(1,'#745436');
    ctx.fillStyle=wood;ctx.fillRect(X,Y,s,s);
    ctx.fillStyle='rgba(255,239,190,.34)';ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+s*.78,Y);ctx.lineTo(X+s*.68,Y+s*.12);ctx.lineTo(X,Y+s*.12);ctx.fill();
    ctx.fillStyle='rgba(56,39,28,.38)';ctx.beginPath();ctx.moveTo(X+s*.82,Y);ctx.lineTo(X+s,Y+s*.14);ctx.lineTo(X+s,Y+s);ctx.lineTo(X+s*.82,Y+s*.88);ctx.fill();
    ctx.strokeStyle='#5b4a33';ctx.lineWidth=2;ctx.strokeRect(X,Y,s,s);
    ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+s,Y+s);ctx.moveTo(X+s,Y);ctx.lineTo(X,Y+s);ctx.stroke();
  }
  for(const p of players){
    const pw=p.w*T,ph=p.h*T,cx=OX+(p.x+p.w/2)*T,cy=OY+(p.y+p.h/2)*T,dx=Math.sign(p.vx)*pw*.05;
    const footY=OY+(p.grav>0?p.y+p.h:p.y)*T;
    ctx.fillStyle='rgba(4,7,18,.38)';ctx.beginPath();ctx.ellipse(cx,footY+(p.grav>0?2:-2),pw*.62,T*.1,0,0,6.283);ctx.fill();
    ctx.save();ctx.translate(cx,cy);ctx.scale(1,p.grav);
    const body=ctx.createLinearGradient(-pw/2,-ph/2,pw/2,ph/2);
    if(p.name==='ari'){body.addColorStop(0,'#fff0b0');body.addColorStop(.3,'#f2b04c');body.addColorStop(1,'#a85036');}
    else{body.addColorStop(0,'#c1fff0');body.addColorStop(.32,'#5fd3b8');body.addColorStop(1,'#258b91');}
    ctx.fillStyle=body;ctx.shadowColor=p.name==='ari'?'rgba(242,176,76,.35)':'rgba(95,211,184,.35)';ctx.shadowBlur=8;ctx.shadowOffsetY=3;
    ctx.beginPath();
    ctx.ellipse(-pw*.22,ph*.43,pw*.2,ph*.11,-.12,0,6.283);
    ctx.ellipse(pw*.22,ph*.43,pw*.2,ph*.11,.12,0,6.283);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-pw*.47,ph*.06,pw*.16,ph*.1,-.28,0,6.283);
    ctx.ellipse(pw*.47,ph*.06,pw*.16,ph*.1,.28,0,6.283);
    ctx.fill();
    ctx.beginPath();
    if(p.name==='ari')ctx.roundRect(-pw/2,-ph/2,pw,ph,5);else ctx.ellipse(0,0,pw/2,ph/2,0,0,6.283);
    ctx.fill();ctx.shadowBlur=0;ctx.shadowOffsetY=0;
    ctx.strokeStyle=p.name==='ari'?'#87452f':'#236d70';ctx.lineWidth=Math.max(1.5,T*.035);
    ctx.beginPath();
    if(p.name==='ari')ctx.roundRect(-pw/2,-ph/2,pw,ph,5);else ctx.ellipse(0,0,pw/2,ph/2,0,0,6.283);
    ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=1.5;ctx.beginPath();
    ctx.ellipse(-pw*.12,-ph*.22,pw*.22,ph*.12,-.25,Math.PI,Math.PI*1.85);ctx.stroke();
    ctx.fillStyle='rgba(235,90,105,.62)';ctx.beginPath();
    ctx.ellipse(-pw*.31,ph*.08,pw*.09,ph*.045,0,0,6.283);ctx.ellipse(pw*.31,ph*.08,pw*.09,ph*.045,0,0,6.283);ctx.fill();
    ctx.fillStyle='#fff';ctx.strokeStyle='rgba(55,43,61,.65)';ctx.lineWidth=1;
    ctx.beginPath();ctx.ellipse(-pw*.16,-ph*.1,pw*.15,ph*.18,0,0,6.283);ctx.ellipse(pw*.16,-ph*.1,pw*.15,ph*.18,0,0,6.283);ctx.fill();ctx.stroke();
    ctx.fillStyle=p.name==='ari'?'#7b4338':'#24616d';ctx.beginPath();
    ctx.arc(-pw*.16+dx,-ph*.09,pw*.09,0,6.283);ctx.arc(pw*.16+dx,-ph*.09,pw*.09,0,6.283);ctx.fill();
    ctx.fillStyle='#101629';ctx.beginPath();
    ctx.arc(-pw*.16+dx,-ph*.09,pw*.055,0,6.283);ctx.arc(pw*.16+dx,-ph*.09,pw*.055,0,6.283);ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();
    ctx.arc(-pw*.19+dx,-ph*.15,pw*.035,0,6.283);ctx.arc(pw*.13+dx,-ph*.15,pw*.035,0,6.283);ctx.fill();
    ctx.strokeStyle='#5e302f';ctx.lineWidth=Math.max(1,T*.025);ctx.lineCap='round';ctx.beginPath();
    ctx.moveTo(-pw*.1,ph*.2);ctx.quadraticCurveTo(0,ph*.3,pw*.1,ph*.2);ctx.stroke();
    if(p.name==='ari'){
      ctx.strokeStyle='#8c4a31';ctx.lineWidth=Math.max(2,T*.06);ctx.beginPath();
      ctx.moveTo(-pw*.27,-ph*.37);ctx.quadraticCurveTo(-pw*.1,-ph*.63,pw*.02,-ph*.4);
      ctx.quadraticCurveTo(pw*.16,-ph*.58,pw*.28,-ph*.35);ctx.stroke();
    }else{
      ctx.strokeStyle='#258b91';ctx.lineWidth=Math.max(2,T*.045);ctx.beginPath();
      ctx.moveTo(0,-ph*.45);ctx.quadraticCurveTo(pw*.08,-ph*.7,pw*.22,-ph*.62);ctx.stroke();
      ctx.fillStyle='#d5fff0';ctx.beginPath();ctx.arc(pw*.23,-ph*.62,pw*.07,0,6.283);ctx.fill();
    }
    ctx.restore();
    if(p.rope){
      ctx.strokeStyle='#e8c98f';ctx.lineWidth=Math.max(2,T*.06);ctx.beginPath();
      ctx.ellipse(cx,cy+ph*.12,pw*.58,ph*.24,0,0,6.283);ctx.stroke();
    }
    ctx.fillStyle='#f3ead6';ctx.font='12px Georgia,serif';ctx.textAlign='center';
    ctx.fillText(p.name==='ari'?'Ari':'Bo',cx,p.grav>0?cy-ph/2-7:cy+ph/2+15);
  }
  if(state==='dead'){ctx.fillStyle='rgba(255,60,80,.2)';ctx.fillRect(0,0,w,h);}
}

function updateHud(){
  const exits=players.filter(p=>p.exit).length;
  const k=[lvl,orbs,exits,deaths,state].join('|');
  if(k===hudKey)return;hudKey=k;
  document.getElementById('title').textContent='Misión '+(lvl+1)+' · '+LV[lvl].t;
  document.getElementById('goal').textContent=LV[lvl].g;
  document.getElementById('pips').innerHTML=LV.map((_,i)=>'<span class="pip'+(i<lvl?' on':'')+(i===lvl?' cur':'')+'"></span>').join('');
  document.getElementById('stats').innerHTML='Orbes <b>'+(orbsTotal-orbs)+'/'+orbsTotal+'</b> · Portales <b>'+exits+'/2</b> · Fallos <b>'+deaths+'</b>';
}

addEventListener('keydown',e=>{
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
  if((e.code==='Enter'||e.code==='Space')&&ov.style.display==='flex'){if(!e.repeat)ob.click();return;}
  if(e.code==='KeyR'&&!e.repeat&&state!=='brief'){load(lvl);return;}
  if(e.code==='Space'&&!e.repeat&&state==='play')for(const p of players)if(p.rope)p.ropeRelease=true;
  if(!e.repeat&&state==='play')for(const p of players)if(CTRL[p.name].j===e.code)p.jumpBuf=true;
  down[e.code]=true;
});
addEventListener('keyup',e=>{down[e.code]=false;});
addEventListener('blur',()=>{for(const k in down)down[k]=false;});

let last=performance.now();
function loop(now){
  const dt=Math.min(.033,(now-last)/1000);last=now;time+=dt;
  if(state==='play')tick(dt);
  else if(state==='dead'){timer-=dt;if(timer<=0)load(lvl);}
  draw();updateHud();
  requestAnimationFrame(loop);
}

brief(0);
requestAnimationFrame(loop);
