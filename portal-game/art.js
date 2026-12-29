// 그림 도구: 스킬 이펙트와 스킬 아이콘 (배경·몬스터·오브젝트·UI는 assets/ 폴더의 PNG)
const TAU=Math.PI*2, OUT='#2b1d2e';
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
const rng=s=>()=>((s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0,((s^s>>>13)>>>0)/4294967296));
const hx=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
const mix=(a,b,t)=>{a=hx(a);b=hx(b);return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const lt=(c,t=.4)=>mix(c,'#ffffff',t), dk=(c,t=.4)=>mix(c,'#1c1030',t);
const rgba=(c,a)=>`rgba(${hx(c).join()},${a})`;

// ── 붓: 음영 + 외곽선
let G=null;
function E(x,y,rx,ry,c,rot=0,lw=2.6){G.save();G.translate(x,y);G.rotate(rot);G.beginPath();G.ellipse(0,0,rx,ry,0,0,TAU);const m=Math.max(rx,ry),g=G.createRadialGradient(-rx*.3,-ry*.45,m*.05,0,0,m*1.05);g.addColorStop(0,lt(c,lw?.5:.14));g.addColorStop(.45,c);g.addColorStop(1,dk(c,lw?.38:.1));G.fillStyle=g;G.fill();if(lw){G.lineWidth=lw;G.strokeStyle=OUT;G.stroke()}G.restore()}
function P(d,c,y0=-60,y1=0,lw=2.6){const p=new Path2D(d),g=G.createLinearGradient(0,y0,6,y1);g.addColorStop(0,lt(c,.38));g.addColorStop(.45,c);g.addColorStop(1,dk(c,.4));G.fillStyle=g;G.fill(p);if(lw){G.lineWidth=lw;G.lineJoin=G.lineCap='round';G.strokeStyle=OUT;G.stroke(p)}}
function L(d,c,w){G.lineCap=G.lineJoin='round';G.lineWidth=w;G.strokeStyle=c;G.stroke(new Path2D(d))}
function limb(d,c,w){L(d,OUT,w+5);L(d,c,w);}
function eye(x,y,r=4,mad=0){G.fillStyle='#20131f';G.beginPath();G.ellipse(x,y,r*.8,r*1.15,0,0,TAU);G.fill();G.fillStyle='#fff';G.beginPath();G.arc(x+r*.2,y-r*.45,r*.36,0,TAU);G.fill();if(mad)L(`M${x-r*1.3} ${y-r*(mad>0?2:1.3)}L${x+r*1.3} ${y-r*(mad>0?1.2:2)}`,OUT,2.6)}
function geye(x,y,r,c){G.fillStyle=c;G.shadowColor=c;G.shadowBlur=12;G.beginPath();G.arc(x,y,r,0,TAU);G.fill();G.shadowBlur=0;G.fillStyle='#fff';G.beginPath();G.arc(x,y,r*.45,0,TAU);G.fill()}
const S=(t,o=0)=>Math.sin((t+o)*TAU);

// ── 이펙트 그림 (중심 0,0 / 오른쪽 방향)
const glowC={};
function glow(c){if(glowC[c])return glowC[c];const k=cv(128,128),x=k.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,rgba(lt(c,.85),1));g.addColorStop(.22,rgba(c,.75));g.addColorStop(.55,rgba(c,.22));g.addColorStop(1,rgba(c,0));x.fillStyle=g;x.fillRect(0,0,128,128);return glowC[c]=k}
const GL={
 ice(c,d){P('M30 0L4 -11L-20 -6L-26 0L-20 6L4 11Z',c,-12,12,2);L('M-14 -1L20 -1','#fff',2.4)},
 flame(c,d){P('M24 0Q12 -15 -6 -11Q-14 -14 -30 -9Q-20 -4 -34 0Q-20 4 -30 10Q-14 13 -6 11Q12 15 24 0Z',c,-14,14,2);E(5,0,9,6,'#ffffff',0,0)},
 fire(c,d){P('M26 0Q14 -18 -6 -12Q-16 -16 -36 -10Q-22 -4 -42 0Q-22 4 -34 12Q-14 15 -6 12Q14 18 26 0Z','#ff7a22',-16,16,2);P('M20 0Q10 -9 -8 -5L-20 0L-8 6Q10 9 20 0Z','#ffe27a',-9,9,0)},
 star(c,d){let p='';for(let i=0;i<10;i++){const r=i%2?9:21,a=i*TAU/10;p+=(i?'L':'M')+Math.cos(a)*r+' '+Math.sin(a)*r}P(p+'Z',c,-20,20,2);E(0,0,6,6,'#ffffff',0,0)},
 ghost(c,d){P('M22 -2Q18 -17 2 -16Q-14 -14 -36 -4Q-24 0 -34 8Q-16 7 0 13Q20 14 22 -2Z',c,-16,14,2);G.fillStyle='#0d3a44';for(const y of[-5,5]){G.beginPath();G.ellipse(10,y,3.4,2.8,0,0,TAU);G.fill()}},
 sword(c,d){P('M44 0L30 -6L-14 -5L-14 5L30 6Z',lt(c,.3),-6,6,1.8);P('M-12 -12L-17 -12L-17 12L-12 12Z',d,-12,12,1.8);L('M-17 0L-30 0',d,5);L('M-10 0L34 0','#fff',1.8)},
 shadow(c,d){P('M30 0Q6 -20 -24 -15Q-8 -7 -30 0Q-8 7 -24 15Q6 20 30 0Z',d,-18,18,2);P('M22 0Q4 -9 -12 -6L-4 0L-12 6Q4 9 22 0Z',c,-9,9,0)},
 wind(c,d){for(const[r,w]of[[20,5],[13,4],[6,4]]){G.strokeStyle=r==13?d:c;G.lineWidth=w;G.lineCap='round';G.beginPath();G.arc(0,0,r,r,r+4.6);G.stroke()}},
 talisman(c,d){P('M24 -10L-22 -10L-24 10L22 10Z','#ffe9b0',-10,10,2);L('M14 -4L-12 -4M14 3L6 3M0 3L-14 3M4 -7L4 7','#c8322c',2.4)},
 card(c,d){P('M20 -13L-18 -13L-20 13L18 13Z','#ffffff',-13,13,2);P('M0 -8L9 0L0 8L-9 0Z','#e23f8a',-8,8,0)},
 rock(c,d){P('M-24 12L-20 -10L-4 -20L16 -14L25 4L14 18L-10 20Z','#a5784f',-20,20,2.4);L('M-4 -20L2 -2L-10 20M2 -2L25 4','#5d3f2a',2)},
};
const glyC={};
function glyph(g,c,d){const k=g+c;if(glyC[k])return glyC[k];const q=cv(200,120);G=q.getContext('2d');G.translate(100,60);G.scale(2,2);GL[g](c,d);return glyC[k]=q}


// ── 에셋 불러오기 (필요한 지역만, 한 번 받은 것은 보관)
const IMG={};
function img(p){if(IMG[p])return IMG[p];const o=IMG[p]={i:null,ok:0};o.ready=new Promise(res=>{let n=0;const go=()=>{const im=new Image();im.onload=()=>{const go=()=>{o.i=hot(im);o.ok=1;res(o.i)};im.naturalWidth*im.naturalHeight>2e5&&im.decode?im.decode().then(go,go):go()};im.onerror=()=>{if(++n<3)setTimeout(go,400*n);else{o.i=cv(1,1);res(o.i);delete IMG[p]}};im.src='assets/'+p+(p.includes('.')?'':'.png')};go()});return o}
const pic=p=>img(p).i;
const TOWNFILES=['backgrounds/street_far.webp','tiles/street.webp','tiles/town_top','tiles/town_soil','objects/row_left.webp','objects/row_right.webp','objects/street_tree.webp','objects/street_lamp.webp','objects/flower_bed.webp','objects/fountain','objects/portal'];
function zoneFiles(z){if(z.town)return TOWNFILES;const k=z.key;return(SCENE[k]?[`backgrounds/${k}_scene.webp`,`tiles/${k}_ground.webp`]:['far','mid','near','front'].map(n=>`backgrounds/${k}_${n}`)).concat([`tiles/${k}_top`,`tiles/${k}_soil`,'objects/portal'],DECOS[k].map(d=>'objects/'+d),[...z.mobs,z.boss].map(m=>'monsters/'+(MA[m.key]?MA[m.key][0]:m.key)))}
const loadZone=(z,on,more=[])=>{const f=[...zoneFiles(z),...more];let n=0;return Promise.all(f.map(p=>img(p).ready.then(()=>on&&on(++n/f.length))))};
// 몬스터 시트(8칸)를 장면과 피격용 흰색 장면으로 나눔
// ── 큰 그림은 한 번만 풀어 그래픽 메모리에 올려 두고 계속 쓴다 (안드로이드에서 다시 푸느라 끊기는 것 방지)
// 아이폰: 캔버스 메모리 한도가 있어 원본 그림을 그대로 쓴다 (사파리는 푼 그림을 알아서 보관)
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1;
const HOT=new WeakMap(),DRAW0=CanvasRenderingContext2D.prototype.drawImage;
function hotC(src,w,h){if(IOS){const c=cv(w,h),q=src();DRAW0.call(c.getContext('2d'),q,0,0);if(q instanceof HTMLCanvasElement)q.width=q.height=0;return c}const c=cv(w,h),x=c.getContext('2d'),paint=()=>{if(c.width>1){x.globalCompositeOperation='copy';DRAW0.call(x,src(),0,0)}};paint();c.addEventListener('contextrestored',paint);return c}
function hot(im){if(IOS)return im;let c=HOT.get(im);if(!c&&im.complete&&im.naturalWidth){c=im.naturalWidth*im.naturalHeight>2e5?hotC(()=>im,im.naturalWidth,im.naturalHeight):im;HOT.set(im,c)}return c||im}
CanvasRenderingContext2D.prototype.drawImage=function(im,...a){if(!im)return;return DRAW0.call(this,im instanceof HTMLImageElement?hot(im):im,...a)};
// 떠난 지역의 그림은 메모리에서 내린다
function dropZone(z){const keep=new Set(zoneFiles(z));for(const p in IMG){if(!/^(monsters|backgrounds\/(z\d|street)|tiles)\b/.test(p)||keep.has(p)||!IMG[p].ok)continue;const i=IMG[p].i;if(i instanceof HTMLCanvasElement)i.width=i.height=1;delete IMG[p]}for(const k in mobCache)if(!z.mobs||![...z.mobs,z.boss].some(m=>m.key==k))delete mobCache[k]}
const mobCache={};
function mobSprite(m){if(mobCache[m.key])return mobCache[m.key];if(MA[m.key]){const[f,w,h,W,H,foot]=MA[m.key],im=pic('monsters/'+f);if(!im)return null;const c=cv(w,h),q=typeof MF!='undefined'&&MF[m.key];if(q){const[x,y,a,b,ox,oy]=q[0];c.getContext('2d').drawImage(im,x,y,a,b,ox,oy,a,b)}else c.getContext('2d').drawImage(im,0,0,w,h,0,0,w,h);return mobCache[m.key]={anim:1,im,w,h,W,H,foot,fr:[c,c],wh:[c,c]}}const[W,H,foot,w,h]=MOBS[m.key],s=pic('monsters/'+m.key),fr=[],wh=[];if(!s)return null;for(let i=0;i<8;i++){const c=cv(w,h);c.getContext('2d').drawImage(s,i*w,0,w,h,0,0,w,h);fr.push(c);const q=cv(w,h),x=q.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(255,255,255,.78)';x.fillRect(0,0,w,h);wh.push(q)}return mobCache[m.key]={fr,wh,W,H,foot}}
