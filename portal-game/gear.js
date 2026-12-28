// 장비 규칙: 등급, 칸, 옵션, 전설 효과, 세트 (수치는 여기서만 고치면 됨)
// n 이름, c 색, m 기본 능력 배수, a 옵션 수, d 분해하면 나오는 별가루
const RAR=[{n:'일반',c:'#94a3b8',m:1,a:0,d:1},{n:'고급',c:'#4ade80',m:1.5,a:1,d:2},{n:'희귀',c:'#38bdf8',m:2.1,a:2,d:5},{n:'영웅',c:'#a855f7',m:2.9,a:3,d:15},{n:'전설',c:'#f59e0b',m:4,a:4,d:60},{n:'신화',c:'#ef4444',m:5,a:5,d:180}];
const SETC='#3fe07a';
// 떨어질 때 등급 확률(%): 보통 몬스터, 정예, 보스
const DROP={mob:[50,30,15,4.3,.65,.05],el:[0,38,42,17,2.7,.3],boss:[0,0,62,33.4,4.2,.4]},DROPN={mob:.13,el:2,boss:3};
// 장비 칸: [이름, 그림 줄, 기본 능력, 기본값, 사냥터마다 오르는 값]
const GEAR={h:['투구',3,'def',.9,.08],a:['갑옷',4,'hp',4,.55],g:['장갑',5,'atk',2,.28],p:['바지',6,'hp',3,.4],b:['허리띠',7,'mp',4,.5],f:['신발',8,'spd',1,.08],w:['무기',0,'atk',4,.55],n:['목걸이',10,'cdmg',4,.5],e:['귀걸이',11,'cdr',.9,.08],r:['반지',12,'crit',1.4,.12],o:['마도서',9,'mpr',6,.7]};
// 고유·세트 그림 자리 (items3.webp, 가로 10칸)
const UROW=78,gearIx=(g,row)=>g.u?UROW+['h','a','g','p','b','f','w','o','n','e','r'].indexOf(g.k):g.s?90+Object.keys(SETS).indexOf(g.s)*5+SETS[g.s].k.indexOf(g.k):row*6+g.q;
const SLOT=['h','a','g','p','b','f','w','o','n','e','r','r2'],slotK=s=>s=='r2'?'r':s;
// 능력: [이름, 단위, 옵션 기본값, 사냥터마다 오르는 값, 점수, 최대]
const AF={atk:['공격력','%',1.2,.16,1.6],hp:['최대 체력','%',1.5,.18,.7],crit:['치명타 확률','%',.5,.05,1.6],cdmg:['치명타 피해','%',2,.25,.5],def:['받는 피해 감소','%',.4,.04,2,50],spd:['이동 속도','%',.5,.05,.8,35],cdr:['재사용 시간 감소','%',.4,.045,2.2,35],life:['흡혈','%',.12,.012,6,5],mp:['최대 마나','%',2,.25,.3],mpr:['마나 회복','%',3,.3,.15],boss:['정예·보스 피해','%',1.5,.2,.5],gold:['골드 획득','%',4,.45,.1],find:['장비 획득','%',3,.3,.2],exp:['경험치 획득','%',1.2,.13,.4]};
// 전설·신화 고유 효과: 칸마다 하나. 신화는 k 가 1.5배
const UQ={h:['불사조의 볏','쓰러질 피해를 받으면 체력 30%로 되살아나요 (120초마다)'],a:['서리 심장','맞으면 얼음 폭발로 주변에 공격력 {200}% 피해를 줘요'],g:['번개 장인의 손','공격이 맞으면 15% 확률로 번개가 적 3명에게 공격력 {70}% 피해를 줘요'],p:['거인의 각반','정예와 보스에게 주는 피해가 {25}% 늘어요'],b:['탐욕의 고리','떨어지는 골드가 {80}% 늘고 장비 획득이 {30}% 올라요'],f:['질풍 추적자','적을 쓰러뜨리면 3초 동안 이동 속도 25%, 피해 {15}% 증가'],w:['용암의 이빨','공격이 맞으면 12% 확률로 폭발해 공격력 {130}% 피해를 줘요'],n:['붉은 갈증','치명타가 터지면 최대 체력의 {1}%를 회복해요'],e:['시간의 메아리','스킬을 쓰면 {18}% 확률로 재사용 시간이 바로 사라져요'],r:['쌍둥이 별','8초마다 별똥별이 주변 적에게 공격력 {260}% 피해를 줘요'],o:['금지된 기록','스킬 마나 소모가 {30}% 줄고 마나 회복이 50% 빨라져요']};
const uqN=(k,q)=>{const m=/\{([\d.]+)\}/.exec(UQ[k][1]);return(m?+m[1]:0)*(q>4?1.5:1)},uqD=(k,q)=>UQ[k][1].replace(/\{([\d.]+)\}/g,(_,v)=>String(+(v*(q>4?1.5:1)).toFixed(1)));
// 세트: 부위 5개, [개수, 능력, 값]
const SETS={sun:{n:'태양 사냥꾼',k:'hagpf',b:[[2,'atk',15],[3,'cdmg',40],[5,'boss',30]]},frost:{n:'서리 파수꾼',k:'hagbf',b:[[2,'hp',20],[3,'def',10],[5,'life',2]]},star:{n:'별빛 도굴꾼',k:'nerob',b:[[2,'gold',60],[3,'find',40],[5,'exp',25]]}};
const PRE=['새싹','장승','파도','수정','사막','고대','서리','화염','망령','천공'];
const STAT={str:{n:'힘',d:'공격력 +1%',v:1},vit:{n:'체력',d:'최대 체력 +1.5%',v:1.5},luk:{n:'행운',d:'치명타 +0.3%, 장비 획득 +1%',v:.3}};
const BAGMAX=60,EMAX=10,r1=v=>Math.round(v*10)/10,r2=v=>Math.round(v*100)/100;
function rollAf(k,q,z,n){const o=[],P=Object.keys(AF).filter(a=>a!=GEAR[k][2]);for(let i=0;i<n;i++){const a=P.splice(Math.random()*P.length|0,1)[0],f=AF[a];o.push([a,(a=='life'?r2:r1)((f[2]+z*f[3])*(1+.13*q)*(.7+Math.random()*.6))])}return o}
// kind: mob, el, boss / find: 장비 획득 % (희귀 이상이 더 잘 나옴)
function rollGear(z,kind='mob',find=0,fq){const T=DROP[kind].map((p,i)=>i>1?p*(1+find*.006):p);let r=Math.random()*T.reduce((a,b)=>a+b),q=0;while(q<5&&(r-=T[q])>=0)q++;if(fq!=null)q=fq;
  const ks=Object.keys(GEAR),g={k:ks[Math.random()*ks.length|0],q,z,v:0};if(q==4&&Math.random()<.4){const s=Object.keys(SETS)[Math.random()*3|0];g.s=s;g.k=SETS[s].k[Math.random()*5|0]}else if(q>3)g.u=1;
  const G=GEAR[g.k];g.v=r1(RAR[q].m*(q>4?1+Math.random()*.15:.85+Math.random()*.3)*(G[3]+z*G[4]));const af=rollAf(g.k,q,z,RAR[q].a);if(af.length)g.f=af;return g}
const gearMain=g=>r1(g.v*(1+.06*(g.e||0))),gearC=g=>g.s?SETC:RAR[g.q].c,gearQ=g=>g.s?'세트':RAR[g.q].n;
const gearSell=g=>Math.round((12+g.z*14)*RAR[g.q].m*(1+.3*(g.e||0))),gearDust=g=>Math.round(RAR[g.q].d*(1+g.z*.08))+(g.e||0)*2;
const upDust=g=>Math.round((3+(g.e||0)*2.5)*(g.q+1)*(1+g.z*.05)),upGold=g=>Math.round((40+g.z*45)*(1+(g.e||0))*(1+g.q*.4)),reDust=g=>Math.round(9*(g.q+1)*(1+g.z*.05));
const gearPow=g=>g?Math.round((gearMain(g)*AF[GEAR[g.k][2]][4]+(g.f||[]).reduce((a,[k,v])=>a+v*(AF[k]?.[4]||0),0)+(g.u?g.q>4?20:13:0)+(g.s?9:0))*10):0;
