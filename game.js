function toggleFS(){const d=document.documentElement;if(!document.fullscreenElement)d.requestFullscreen?.();else document.exitFullscreen?.();}
fsBtn.onclick=toggleFS;document.onfullscreenchange=()=>fsBtn.textContent=document.fullscreenElement?'✕ Свернуть':'⛶ Полный экран';
function makeFace(m){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#ffeb3b';g.fillRect(0,0,64,64);g.fillStyle='#111';g.beginPath();g.arc(21,24,4,0,7);g.arc(43,24,4,0,7);g.fill();g.lineWidth=4;g.strokeStyle='#111';g.beginPath();if(m===1){g.moveTo(14,16);g.lineTo(27,21);g.moveTo(50,16);g.lineTo(37,21);g.moveTo(21,46);g.quadraticCurveTo(32,37,43,46);}else if(m===2)g.arc(32,43,7,0,7);else g.arc(32,33,12,.6,2.5);g.stroke();return new THREE.CanvasTexture(c);}
function showNote(t){note.textContent=t;note.style.opacity=1;clearTimeout(note.t);note.t=setTimeout(()=>note.style.opacity=0,2500);}

const sc=new THREE.Scene();sc.background=new THREE.Color(0x87ceeb);sc.fog=new THREE.Fog(0x87ceeb,70,185);
const cam=new THREE.PerspectiveCamera(75,innerWidth/innerHeight,.1,1000);cam.rotation.order='YXZ';sc.add(cam);
const ren=new THREE.WebGLRenderer({antialialias:true});ren.setSize(innerWidth,innerHeight);document.body.appendChild(ren.domElement);
onresize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();ren.setSize(innerWidth,innerHeight);};
sc.add(new THREE.AmbientLight(0xffffff,.75));const dl=new THREE.DirectionalLight(0xffffff,.8);dl.position.set(40,65,40);sc.add(dl);
const bx=(w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);return m;};

sc.add(bx(150,1,150,0x4caf50,0,-.5,0),bx(9,.05,140,0x616161,0,.02,0),bx(140,.05,9,0x616161,0,.02,0),bx(140,.05,7,0x616161,0,.02,-32),bx(140,.05,7,0x616161,0,.02,32));
const cols=[];
function house(x,z,c1,c2){sc.add(bx(9,.15,9,0xd7ccc8,x,.08,z),bx(10,1.1,10,c2,x,6.05,z),bx(9,5.5,.6,c1,x,2.75,z-4.2),bx(.6,5.5,9,c1,x-4.2,2.75,z),bx(.6,5.5,9,c1,x+4.2,2.75,z),bx(3.1,5.5,.6,c1,x-2.95,2.75,z+4.2),bx(3.1,5.5,.6,c1,x+2.95,2.75,z+4.2),bx(2.8,2,.6,c1,x,4.5,z+4.2),bx(2,.8,1.2,0x8d6e63,x-2,.4,z-2));cols.push({x,z:z-4.2,rx:4.9,rz:.7},{x:x-4.2,z,rx:.7,rz:4.9},{x:x+4.2,z,rx:.7,rz:4.9},{x:x-2.95,z:z+4.2,rx:1.9,rz:.7},{x:x+2.95,z:z+4.2,rx:1.9,rz:.7});}
[[-22,-16],[22,-16],[-22,16],[22,16],[-46,-16],[46,-16],[-46,16],[46,16],[-24,-50],[24,-50]].forEach((p,i)=>house(p.at(0),p.at(1),i%2?0xffe0b2:0xa1887f,i%2?0x1565c0:0xc62828));

const shopPos=new THREE.Vector3(-12,0,0);
sc.add(bx(8,.2,8,0xeeeeee,-12,.1,0),bx(8,5.5,.6,0x2e7d32,-12,2.75,-3.7),bx(8,5.5,.6,0x2e7d32,-12,2.75,3.7),bx(.6,5.5,8,0x2e7d32,-15.7,2.75,0),bx(8.6,.9,8.6,0x1b5e20,-12,5.9,0),bx(.8,1.3,5.5,0x8d6e63,-13.2,.65,0));
cols.push({x:-12,z:-3.7,rx:4.3,rz:.7},{x:-12,z:3.7,rx:4.3,rz:.7},{x:-15.7,z:0,rx:.7,rz:4.3},{x:-13.2,z:0,rx:.8,rz:3.1});

sc.add(bx(18,8,11,0xffffff,0,4,-56),bx(19,.8,12,0xe53935,0,8.4,-56),bx(3.4,.9,.3,0xf44336,0,5.5,-50.4),bx(.9,3.4,.3,0xf44336,0,5.5,-50.4));
cols.push({x:0,z:-56,rx:9.6,rz:6.1});

const safePos=new THREE.Vector3(-5.5,0,58),jailPos=new THREE.Vector3(0,0,52);
sc.add(bx(18,.2,14,0xcfd8dc,0,.1,54),bx(18,.8,14,0x0d47a1,0,7.4,54),bx(18,7,.8,0x1565c0,0,3.5,60.6),bx(.8,7,14,0x1565c0,-8.6,3.5,54),bx(.8,7,14,0x1565c0,8.6,3.5,54),bx(6.8,7,.8,0x1565c0,-5.6,3.5,47.4),bx(6.8,7,.8,0x1565c0,5.6,3.5,47.4),bx(4.4,2.5,.8,0x1565c0,0,5.75,47.4),bx(4,1.3,1.8,0x5d4037,0,.65,56));
const safeDoor=bx(1.8,2.2,.2,0x90a4ae,-5.5,1.2,57.1);sc.add(bx(2.2,2.6,1.8,0x37474f,-5.5,1.3,58),safeDoor);
cols.push({x:0,z:60.6,rx:9.4,rz:.9},{x:-8.6,z:54,rx:.9,rz:7.4},{x:8.6,z:54,rx:.9,rz:7.4},{x:-5.6,z:47.4,rx:3.8,rz:.9},{x:5.6,z:47.4,rx:3.8,rz:.9},{x:0,z:56,rx:2.3,rz:1.2},{x:-5.5,z:58,rx:1.5,rz:1.3});

[[-60,-20],[60,-20],[-60,20],[60,20],[0,-66],[0,66]].forEach(t=>{sc.add(bx(1.2,4,1.2,0x5d4037,t.at(0),2,t.at(1)),bx(4.5,3.8,4.5,0x2e7d32,t.at(0),5.5,t.at(1)));cols.push({x:t.at(0),z:t.at(1),rx:1.2,rz:1.2});});

const amb=new THREE.Group();amb.position.set(14,0,-49);amb.add(bx(2.8,2.2,5.2,0xffffff,0,1.3,0),bx(2.9,.3,5.3,0xf44336,0,1.1,0),bx(.8,.4,.8,0x29b6f6,0,2.6,1.2));sc.add(amb);
const ambS={act:false,trg:null,car:null,home:new THREE.Vector3(14,0,-49)};

const hTex=makeFace(0),aTex=makeFace(1),sTex=makeFace(2);
const req=[0,0,2,5,9,14],nm=['1.Кулаки','2.Меч','3.Пистолет','4.Узи','5.Дробовик','6.Бластер'];
const wp=new THREE.Group();wp.position.set(.55,-.45,-.7);cam.add(wp);
const wm=[new THREE.Group(),new THREE.Group(),new THREE.Group(),new THREE.Group(),new THREE.Group(),new THREE.Group()];
wm.at(0).add(bx(.3,.3,.75,0xffeb3b,0,0,.05));wm.at(1).add(bx(.28,.28,.8,0xffeb3b,0,0,.1),bx(.14,1.35,.05,0xe0e0e0,0,.95,-.25));
wm.at(2).add(bx(.28,.28,.8,0xffeb3b,0,0,.1),bx(.14,.16,.55,0x616161,0,.2,-.35));wm.at(3).add(bx(.28,.28,.8,0xffeb3b,0,0,.1),bx(.18,.22,.65,0x37474f,0,.2,-.35));
wm.at(4).add(bx(.28,.28,.8,0xffeb3b,0,0,.1),bx(.18,.22,.95,0x5d4037,0,.18,-.45));wm.at(5).add(bx(.28,.28,.8,0xffeb3b,0,0,.1),bx(.24,.3,.75,0x1565c0,0,.15,-.25));
wm.forEach((m,i)=>{m.visible=i===0;wp.add(m);});

let cw=0,scr=0,money=0,bSht=false,civK=0,wnt=false,copK=0,lostT=0,robP=0,safeR=false,chDown=0;
const unl=i=>scr>=req.at(i)||(i===4&&bSht);
function setW(i){if(i<0||i>5||!unl(i))return;cw=i;wm.forEach((m,x)=>m.visible=x===i);req.forEach((v,x)=>document.getElementById('w'+x).className='slot'+(!unl(x)?' lock':'')+(x===i?' act':''));}
req.forEach((v,i)=>document.getElementById('w'+i).onclick=()=>setW(i));
const addM=v=>{money+=v;moneyTxt.textContent='$'+money.toLocaleString('ru-RU');};

buyMed.onclick=()=>{if(money<1000)return showNote('Нужно $1 000!');addM(-1000);setHp(100);showNote('Куплена аптечка!');};
buySht.onclick=()=>{if(bSht)return showNote('Уже куплено!');if(money<25000)return showNote('Нужно $25 000!');addM(-25000);bSht=true;w4.textContent=nm.at(4);w4.classList.remove('lock');setW(4);showNote('Куплен Дробовик!');};
closeShop.onclick=()=>shopModal.style.display='none';

function alertCops(n){bots.filter(b=>b.role==='cop'&&!b.dead&&!b.ang&&!b.esc).sort((a,b)=>a.g.position.distanceTo(pP)-b.g.position.distanceTo(pP)).slice(0,n).forEach(b=>{b.ang=true;b.fMat.map=aTex;b.fMat.needsUpdate=true;});}
function setWnt(st){if(st&&!wnt){wnt=true;copK=0;lostT=0;star.style.display='block';for(let i=bots.filter(b=>b.role==='cop'&&!b.dead).length;i<5;i++)spw(pP.x+(Math.random()-.5)*50,pP.z+(Math.random()-.5)*50,'cop');alertCops(2);}else if(!st&&wnt){wnt=false;copK=civK=lostT=0;star.style.display='none';bots.forEach(b=>{if(b.role==='cop'&&!b.dead){b.ang=false;b.fMat.map=hTex;b.fMat.needsUpdate=true;}});}}
function addK(role,bully){scr++;score.textContent=scr;req.forEach((r,i)=>{if(scr===r&&r>0){const e=document.getElementById('w'+i);e.textContent=nm.at(i);e.classList.remove('lock');setW(i);showNote('Открыто: '+nm.at(i));}});if(role==='cop'||role==='chief'){if(!wnt)setWnt(true);if(++copK>=5)setWnt(false);}else if(!bully&&++civK>=3&&!wnt)setWnt(true);}

const pP=new THREE.Vector3(0,0,10);let hp=100,vY=0,vX=0,vZ=0,gr=true,yw=0,pt=0,sw=0,rmb=false,fh=false,dT=null;
function setHp(v){hp=Math.max(0,Math.min(100,v));hpTxt.textContent=hp;hpBar.style.width=hp+'%';hpBar.style.background=hp>50?'#4caf50':hp>25?'#ff9800':'#f44336';if(hp<=0){pP.set(0,3,-46);vX=vY=vZ=0;setHp(100);setW(0);setWnt(false);showNote('Вы очнулись у больницы!');}}

oncontextmenu=e=>e.preventDefault();
onmousedown=e=>{if(e.target.closest('#bar,#joy,#mBtns,#fsBtn,#shopModal'))return;if(e.button===2)rmb=true;if(e.button===0){fh=true;hit();}};
onmouseup=e=>{if(e.button===2)rmb=false;if(e.button===0)fh=false;};
onmousemove=e=>{if(rmb){yw-=e.movementX*.004;pt=Math.max(-1.4,Math.min(1.4,pt-e.movementY*.004));}};

let jX=0,jY=0,jI=null,lI=null,lx=0,ly=0;
joy.ontouchstart=e=>{e.stopPropagation();jI=e.changedTouches.item(0).identifier;};
joy.ontouchmove=e=>{e.stopPropagation();for(const t of e.changedTouches)if(t.identifier===jI){const r=joy.getBoundingClientRect(),dx=t.clientX-(r.left+45),dy=t.clientY-(r.top+45),d=Math.min(25,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);jX=Math.cos(a)*(d/25);jY=Math.sin(a)*(d/25);stick.style.transform=`translate(${jX*25}px,${jY*25}px)`;}};
joy.ontouchend=e=>{for(const t of e.changedTouches)if(t.identifier===jI){jI=null;jX=jY=0;stick.style.transform='';}};
ren.domElement.ontouchstart=e=>{const t=e.changedTouches.item(0);lI=t.identifier;lx=t.clientX;ly=t.clientY;};
ren.domElement.ontouchmove=e=>{for(const t of e.changedTouches)if(t.identifier===lI){yw-=(t.clientX-lx)*.006;pt=Math.max(-1.4,Math.min(1.4,pt-(t.clientY-ly)*.006));lx=t.clientX;ly=t.clientY;}};
bHit.ontouchstart=e=>{e.stopPropagation();fh=true;hit();};bHit.ontouchend=e=>{e.stopPropagation();fh=false;};
bJmp.ontouchstart=e=>{e.stopPropagation();if(gr){vY=12;gr=false;}};bTalk.ontouchstart=e=>{e.stopPropagation();interact();};

const lines=['В дома можно заходить!','Осторожно, хулиганы в красном нападают без причины!','Полиция арестует напавшего хулигана!','В центре есть магазин.'],docLines=['Я врач из северной больницы.'],copLines=['Уберите оружие на 1, если идёте мимо нас.'],chiefLines=['Не направляй на меня ствол!'];
const bots=[],shots=[],cShots=[],beams=[];let chief=null;

function spw(x,z,role){
if(role!=='chief'&&role!=='vendor'){x=Math.max(-68,Math.min(68,x));z=Math.max(-68,Math.min(68,z));}
const g=new THREE.Group();g.position.set(x,0,z);const tc=role==='doc'?0xffffff:(role==='cop'||role==='chief')?0x0d47a1:role==='vendor'?0x00897b:role==='bully'?0xd32f2f:0x2e7d32,lc=role==='doc'?0x90caf9:(role==='cop'||role==='chief')?0x1565c0:0x4e342e,yM=new THREE.MeshLambertMaterial({color:0xffeb3b}),stA=role==='bully',fMat=new THREE.MeshLambertMaterial({map:stA?aTex:hTex});
const head=new THREE.Mesh(new THREE.BoxGeometry(.8,.8,.8),[yM,yM,yM,yM,fMat,yM]);head.position.set(0,3.05,0);
const torso=bx(1.2,1.4,.6,tc,0,1.9,0),lA=bx(.5,1.3,.5,tc,-.9,1.9,0),rA=bx(.5,1.3,.5,tc,.9,1.9,0),lL=bx(.55,1.2,.55,lc,-.32,.6,0),rL=bx(.55,1.2,.55,lc,.32,.6,0),ps=[torso,head,lA,rA,lL,rL];
          
