// 장비: 등급, 이름, 능력, 팔기 값 (수치는 여기서만 고치면 됨)
const RAR=[{n:'일반',c:'#dfe3f2',m:1,p:.60},{n:'고급',c:'#8be86f',m:1.5,p:.26},{n:'희귀',c:'#63b8ff',m:2.1,p:.10},{n:'영웅',c:'#d08bff',m:2.9,p:.035},{n:'전설',c:'#ffb53a',m:4,p:.005}];
const GEAR={w:{n:'무기',s:'공격력'},a:{n:'갑옷',s:'최대 체력'},r:{n:'반지',s:'치명타 확률'}};
const PRE=['새싹','장승','파도','수정','사막','고대','서리','화염','망령','천공'];
const STAT={str:{n:'힘',d:'공격력 +1%',v:1},vit:{n:'체력',d:'최대 체력 +1.5%',v:1.5},luk:{n:'행운',d:'치명타 +0.3%, 장비 획득 +1%',v:.3}};
const BAGMAX=24;
function rollGear(zone,luck=0,boss=0){let r=Math.random()*(boss?.40:1)/(1+luck*.01),q=0,s=0;for(let i=4;i>0;i--){s+=RAR[i].p;if(r<s){q=i;break}}const k='war'[Math.random()*3|0],m=RAR[q].m*(.85+Math.random()*.3);return{k,q,z:zone,v:Math.round((k=='r'?m*(1.4+zone*.12):m*(4+zone*.55))*10)/10}}
const gearName=g=>PRE[g.z]+' '+GEAR[g.k].n, gearVal=g=>`${GEAR[g.k].s} +${g.v}%`, gearSell=g=>Math.round((12+g.z*14)*RAR[g.q].m);
