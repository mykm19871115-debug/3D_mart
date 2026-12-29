// 설치용 앱 전용: 설치 버튼, 자동 업데이트, 운영자 버튼 숨김
(()=>{const $=i=>document.getElementById(i),B=document.body,OP='portal12-op',title=()=>!$('title').hidden;
let op=false;try{op=localStorage.getItem(OP)=='1'}catch(e){}B.classList.toggle('pub',!op);
let n=0,t0=0;$('me').addEventListener('pointerdown',()=>{const t=Date.now();n=t-t0<700?n+1:1;t0=t;if(n<7)return;n=0;op=!op;B.classList.toggle('pub',!op);try{op?localStorage.setItem(OP,'1'):localStorage.removeItem(OP)}catch(e){}const s=$('toast');s.textContent=op?'운영자 버튼이 나타났어요':'운영자 버튼을 숨겼어요';s.classList.add('on');setTimeout(()=>s.classList.remove('on'),1600)});
const alone=()=>matchMedia('(display-mode:fullscreen),(display-mode:standalone)').matches||navigator.standalone;let ev=null;
$('xa').hidden=true;$('ib').hidden=alone();addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;$('ib').hidden=false});addEventListener('appinstalled',()=>$('ib').hidden=true);
// 기기에 맞는 설치 방법
const UA=navigator.userAgent,ios=/iP(hone|ad|od)/.test(UA)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1,inapp=/KAKAOTALK|Instagram|FBAN|FBAV|NAVER|Line\/|BAND/i.test(UA),SH='<svg viewBox="0 0 20 24" fill="none" stroke="#1c6fd8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="공유"><path d="M6 9H3v13h14V9h-3M10 15V2M6 6l4-4 4 4"/></svg>';
$('hw').innerHTML=(inapp?`<p><b>지금은 다른 앱 안에서 열려 있어요.</b> 아래에서 주소를 복사해 ${ios?'사파리':'크롬'}에 붙여 넣은 뒤 설치하세요.</p>`:'')+(ios?`<ol><li><b>사파리</b>로 이 주소를 여세요.</li><li><b>공유</b>${SH}를 누르세요. 안 보이면 <b>⋯</b> 버튼 안에 있어요.</li><li>목록을 내려 <b>홈 화면에 추가</b>를 누르세요.</li><li>오른쪽 위 <b>추가</b>를 누르면 끝이에요.</li></ol><p>사파리에서 하던 기록은 앱으로 저절로 옮겨지지 않아요. 먼저 <b>저장 옮기기</b>에서 코드를 복사해 두고, 설치한 앱에 붙여 넣으세요.</p>`:`<ol><li><b>크롬</b>으로 이 주소를 여세요.</li><li>오른쪽 위 <b>⋮</b> 메뉴를 누르세요.</li><li><b>홈 화면에 추가</b>를 누르고 <b>설치</b>를 고르세요.</li></ol>`);
$('hc').onclick=async()=>{const u=location.href.split('#')[0];let ok=true;try{await navigator.clipboard.writeText(u)}catch(e){const t=document.createElement('textarea');t.value=u;t.readOnly=true;$('how').append(t);t.select();t.setSelectionRange(0,999);try{ok=document.execCommand('copy')}catch(e){ok=false}t.remove()}$('hc').textContent=ok?'복사했어요':u};
if(alone()&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
$('ib').onclick=async()=>{if(ev){const e=ev;ev=null;e.prompt();return}$('how').hidden=false};$('hx').onclick=()=>$('how').hidden=true;
// 새 버전: 캐릭터 선택 화면일 때만 갈아끼운다 (사냥 중에는 끊지 않음)
if(!('serviceWorker'in navigator))return;let had=!!navigator.serviceWorker.controller,rg=null,done=false;
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!done&&title()&&$('xfer').hidden){done=true;location.reload()}had=true});
const go=()=>{if(rg&&rg.waiting&&title()&&$('xfer').hidden)rg.waiting.postMessage('go')};
navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{rg=r;go();r.addEventListener('updatefound',()=>{const w=r.installing;w&&w.addEventListener('statechange',go)})}).catch(()=>{});
let at=Date.now();setInterval(()=>{go();if(rg&&Date.now()-at>6e5&&!document.hidden){at=Date.now();rg.update().catch(()=>{})}},4000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&rg&&Date.now()-at>3e4){at=Date.now();rg.update().catch(()=>{})}})})();
