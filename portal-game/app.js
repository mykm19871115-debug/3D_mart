// 설치용 앱 전용: 설치 버튼, 자동 업데이트, 운영자 버튼 숨김
(()=>{const $=i=>document.getElementById(i),B=document.body,OP='portal12-op',title=()=>!$('title').hidden;
let op=false;try{op=localStorage.getItem(OP)=='1'}catch(e){}B.classList.toggle('pub',!op);
let n=0,t0=0;$('me').addEventListener('pointerdown',()=>{const t=Date.now();n=t-t0<700?n+1:1;t0=t;if(n<7)return;n=0;op=!op;B.classList.toggle('pub',!op);try{op?localStorage.setItem(OP,'1'):localStorage.removeItem(OP)}catch(e){}const s=$('toast');s.textContent=op?'운영자 버튼이 나타났어요':'운영자 버튼을 숨겼어요';s.classList.add('on');setTimeout(()=>s.classList.remove('on'),1600)});
const alone=()=>matchMedia('(display-mode:fullscreen),(display-mode:standalone)').matches||navigator.standalone;let ev=null;
$('xa').hidden=true;$('ib').hidden=alone();addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;$('ib').hidden=false});addEventListener('appinstalled',()=>$('ib').hidden=true);
$('ib').onclick=async()=>{if(ev){const e=ev;ev=null;e.prompt();return}$('how').hidden=false};$('hx').onclick=()=>$('how').hidden=true;
// 새 버전: 캐릭터 선택 화면일 때만 갈아끼운다 (사냥 중에는 끊지 않음)
if(!('serviceWorker'in navigator))return;let had=!!navigator.serviceWorker.controller,rg=null,done=false;
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!done&&title()&&$('xfer').hidden){done=true;location.reload()}had=true});
const go=()=>{if(rg&&rg.waiting&&title()&&$('xfer').hidden)rg.waiting.postMessage('go')};
navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{rg=r;go();r.addEventListener('updatefound',()=>{const w=r.installing;w&&w.addEventListener('statechange',go)})}).catch(()=>{});
let at=Date.now();setInterval(()=>{go();if(rg&&Date.now()-at>6e5&&!document.hidden){at=Date.now();rg.update().catch(()=>{})}},4000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&rg&&Date.now()-at>3e4){at=Date.now();rg.update().catch(()=>{})}})})();
