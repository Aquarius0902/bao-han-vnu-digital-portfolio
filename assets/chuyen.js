// Chuyển trang: số và tên bài lướt về chỗ mới, trang cũ mờ đi, trang mới dâng nhẹ lên. Trình duyệt cũ thì chuyển trang như thường.
(()=>{const NHE=matchMedia('(prefers-reduced-motion:reduce)').matches,D=document,H=D.documentElement,ten=u=>{const p=new URL(u,location.href).pathname.split('/').pop()||'index.html';return p.includes('.')?p:p+'.html'},laBai=p=>/^bai-\d/.test(p),kho=(k,v)=>{try{if(v===undefined)return JSON.parse(sessionStorage.getItem(k));sessionStorage.setItem(k,JSON.stringify(v))}catch{}},THU=['index.html','gioi-thieu.html','du-an.html','tong-ket.html'];
// số bài mà một địa chỉ đang chỉ tới: bai-3.html và du-an.html#bai-3 đều là 3
const soBai=u=>{const p=ten(u);return laBai(p)?+p.slice(4,5):p==='du-an.html'?+(/#bai-(\d)/.exec(u)?.[1]||1):0};
let P=Promise.resolve(),toi='';window.choVao=()=>P;
const panel=()=>[...D.querySelectorAll('.san-bai>.b')].find(b=>Math.abs(b.getBoundingClientRect().left)<innerWidth*.3);
const cap=()=>{const g=laBai(ten(location.href))?D.querySelector('.mb,.kd'):panel();return g?[[g.querySelector('i'),'so'],[g.querySelector('h1,h2'),'ten']]:[]};
D.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(a&&!a.target&&!a.download&&a.origin===location.origin)toi=a.href},true);
addEventListener('pageswap',e=>{const day=ten(location.href);kho('tu',location.href);if(!e.viewTransition||NHE)return;const u=e.activation?.entry?.url||toi,t=u?ten(u):'';
 if(!t&&laBai(day)||(day==='du-an.html'&&laBai(t)||laBai(day)&&t==='du-an.html')&&soBai(u)===soBai(location.href)){const C=cap();C.forEach(([x,n])=>x&&(x.style.viewTransitionName=n));e.viewTransition.finished.finally(()=>C.forEach(([x])=>x&&(x.style.viewTransitionName='')))}toi=''});
addEventListener('pagereveal',e=>{const v=e.viewTransition;if(!v)return;const day=ten(location.href),tuU=kho('tu')||'',tu=tuU?ten(tuU):'',cung=soBai(tuU)===soBai(location.href);if(NHE){v.skipTransition();return}
 const vao=tu==='du-an.html'&&laBai(day)&&cung||tu==='index.html'&&day==='gioi-thieu.html',ra=laBai(tu)&&day==='du-an.html'&&cung;let kieu=vao?'vao':ra?'ra':'';
 if(!kieu){const so=p=>laBai(p)?2+(parseInt(p.slice(4))/10):THU.indexOf(p);const a=soBai(tuU),b=soBai(location.href);kieu=(a&&b&&a!==b?b>a:so(day)>=so(tu))?'toi':'lui'}
 H.dataset.chuyen=kieu;const C=(laBai(day)||ra)?cap():[];if(vao||ra)C.forEach(([x,n])=>x&&(x.style.viewTransitionName=n));
 P=v.finished.catch(()=>{}).then(()=>{delete H.dataset.chuyen;C.forEach(([x])=>x&&(x.style.viewTransitionName=''));});
});
// tải sẵn trang sắp mở, để bấm là có ngay
const da=new Set,san=u=>{const x=u&&u.split('#')[0];if(!x||da.has(x)||navigator.connection?.saveData)return;da.add(x);fetch(x,{priority:'low'}).then(r=>r.ok?r.text():'').then(t=>{for(const m of t.matchAll(/<script src="([^"]+)"/g))if(!da.has(m[1])){da.add(m[1]);fetch(m[1],{priority:'low'}).catch(()=>{})}}).catch(()=>{})};
window.taiSan=san;for(const n of['pointerover','touchstart','focusin'])D.addEventListener(n,e=>{const a=e.target.closest?.('a[href]');if(a&&!a.download&&a.origin===location.origin&&/\.html$/.test(ten(a.href))&&ten(a.href)!==ten(location.href))san(a.href)},{passive:true})})();
