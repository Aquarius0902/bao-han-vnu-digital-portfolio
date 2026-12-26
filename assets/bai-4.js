// xong hiệu ứng chuyển trang rồi mới cho cảnh chạy
const VAO={then:(a,b)=>(window.choVao?.()??Promise.resolve()).then(a,b)};
const thayRo=e=>e.intersectionRatio>=.6||e.intersectionRect.width>=.9*e.boundingClientRect.width&&e.intersectionRect.height>=.4*innerHeight,NGUONG=[0,.2,.3,.4,.5,.6,.8];
const xongCanh=b=>{if(!b.daXong){b.daXong=1;b.dispatchEvent(new Event('canhxong',{bubbles:true}))}};
let sd=11;const rd=()=>(sd=(sd*16807)%2147483647)/2147483647,$=q=>document.querySelector(q),f1=n=>+n.toFixed(1);
const vom=(x,s,w)=>`M${f1(x)} ${f1(s)}A${f1(w)} ${f1(w)} 0 0 1 ${f1(x+w/2)} ${f1(s-.866*w)}A${f1(w)} ${f1(w)} 0 0 1 ${f1(x+w)} ${f1(s)}`;
const net=(d,w,o=.7)=>`<path d="${d}" fill="none" stroke="#0F1216" stroke-width="${w}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#C5B5B6" stroke-opacity="${o}" stroke-width="1.2" transform="translate(${-w*.32} ${-w*.2})"/>`;
// nan cửa kiểu nhà thờ: 4 ô nhọn, 2 vòm, 1 hoa tròn
function nan(x,s,w,b,mau=1){const k=w/360,cx=x+w/2,cy=s-172*k;let o='',d='';
 for(let i=0;i<8;i++){const p=`<path transform="translate(${cx} ${cy}) rotate(${i*45}) scale(${k})" d="M0 -26C-17 -40 -25 -60 -17 -76Q0 -90 17 -76C25 -60 17 -40 0 -26Z"`;if(mau)o+=p+` fill="${i%2?'#402533':'#22040d'}" fill-opacity=".72"/>`;o+=p+` fill="none" stroke="#0F1216" stroke-width="5"/>`+p+` fill="none" stroke="#C5B5B6" stroke-opacity=".6" stroke-width="1"/>`}
 if(mau)o+=`<circle cx="${cx}" cy="${cy}" r="${17*k}" fill="#C5B5B6" fill-opacity=".3"/>`;
 for(const q of[0,1]){const sx=x+q*w/2,c=sx+w/4,y=s-32*k;for(let i=0;i<4;i++){const a=i*Math.PI/2;o+=`<circle cx="${f1(c+Math.cos(a)*19*k)}" cy="${f1(y+Math.sin(a)*19*k)}" r="${f1(17*k)}" fill="${mau?(i%2?'#071900':'#402533'):'none'}" fill-opacity=".6" stroke="#0F1216" stroke-width="4"/><circle cx="${f1(c+Math.cos(a)*19*k)}" cy="${f1(y+Math.sin(a)*19*k)}" r="${f1(15*k)}" fill="none" stroke="#C5B5B6" stroke-opacity=".5"/>`}
  o+=net(`M${c-46*k} ${y}a${46*k} ${46*k} 0 1 1 ${92*k} 0a${46*k} ${46*k} 0 1 1 ${-92*k} 0`,4,.45)}
 const L=w/4,sy=s+90*k;for(let i=0;i<4;i++){const lx=x+i*L;d+=vom(lx,sy,L)+`M${f1(lx)} ${f1(sy+4*k)}Q${f1(lx+.52*L)} ${f1(sy-.12*L)} ${f1(lx+.16*L)} ${f1(sy-.54*L)}M${f1(lx+L)} ${f1(sy+4*k)}Q${f1(lx+.48*L)} ${f1(sy-.12*L)} ${f1(lx+.84*L)} ${f1(sy-.54*L)}`}
 for(const i of[1,3])d+=`M${x+i*L} ${sy}V${b}`;
 return o+net(d,4,.5)+net(vom(x,s+40*k,w/2)+vom(cx,s+40*k,w/2)+`M${cx} ${s+40*k}V${b}`,7,.65)+net(`M${cx-91*k} ${cy}a${91*k} ${91*k} 0 1 1 ${182*k} 0a${91*k} ${91*k} 0 1 1 ${-182*k} 0`,6,.7)}
// hoa hồng, dây gai
// hoa hồng 3D dựng sẵn (build/hoa-hong.mjs); không xoay nhiều để hướng trăng luôn đúng
const hoa=(x,y,r,g=0)=>`<image href="assets/hong-${1+Math.floor(Math.abs(x*7+y*3+r))%3}.webp" x="${f1(x-r*1.14)}" y="${f1(y-r*1.14)}" width="${f1(r*2.28)}" height="${f1(r*2.28)}"/>`;
const la=(x,y,l,g)=>{const s=Math.sin(g/57.3+.6)<0?1:-1,m=rd()<.5?'#171e0e':'#071900';return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(g)})"><path d="M0 0C${l*.2} ${-l*.36} ${l*.66} ${-l*.34} ${l} 0C${l*.66} ${l*.34} ${l*.2} ${l*.36} 0 0Z" fill="${m}"/><path d="M0 0C${l*.2} ${s*l*.36} ${l*.66} ${s*l*.34} ${l} 0Q${l*.5} ${s*l*.05} 0 0Z" fill="#C5B5B6" fill-opacity=".17"/><path d="M0 0C${l*.2} ${s*l*.36} ${l*.66} ${s*l*.34} ${l} 0" fill="none" stroke="#C5B5B6" stroke-opacity=".5" stroke-width=".9"/><path d="M0 0H${l}M${l*.3} 0l${l*.16} ${-l*.15}M${l*.3} 0l${l*.16} ${l*.15}M${l*.55} 0l${l*.13} ${-l*.12}M${l*.55} 0l${l*.13} ${l*.12}" stroke="#C5B5B6" stroke-opacity=".2" stroke-width=".7" fill="none"/></g>`};
function day(svg,d,hs,L=26){const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);const n=p.getTotalLength();let o='',g='';for(let t=14;t<n;t+=17){const a=p.getPointAtLength(t),b=p.getPointAtLength(t+1),an=Math.atan2(b.y-a.y,b.x-a.x)*57.3,m=(t/17|0)%2?1:-1;g+=`<path transform="translate(${f1(a.x)} ${f1(a.y)}) rotate(${f1(an)})" d="M-3 0L2 ${m*8}L4 0Z" fill="#1b1211" stroke="#C5B5B6" stroke-opacity=".5" stroke-width=".7"/>`;if(rd()<.62)o+=la(a.x,a.y,L*(.7+rd()*.6),an+m*(48+rd()*30))}
 for(const[t,r]of hs){const a=p.getPointAtLength(n*t);g+=hoa(a.x,a.y,r,rd()*90)}return `<path d="${d}" fill="none" stroke="#1b1211" stroke-width="5"/><path d="${d}" fill="none" stroke="#C5B5B6" stroke-opacity=".45" stroke-width="1"/>`+o+g}
// ren
const REN=`<clipPath id="cr"><path d="M-22 0C-22 26 -12 40 0 43C12 40 22 26 22 0Z"/></clipPath><g id="ren"><g clip-path="url(#cr)" stroke="#C5B5B6" stroke-opacity=".28" stroke-width=".6">${[...Array(16)].map((_,i)=>`<path d="M${-60+i*7} 0l44 44M${60-i*7} 0l-44 44"/>`).join('')}</g><path d="M-22 0C-22 26 -12 40 0 43C12 40 22 26 22 0" fill="none" stroke="#C5B5B6" stroke-opacity=".8"/><path d="M-17 0C-17 21 -10 33 0 36C10 33 17 21 17 0" fill="none" stroke="#C5B5B6" stroke-opacity=".4" stroke-width=".8"/>${[...Array(6)].map((_,i)=>`<path transform="translate(0 18) rotate(${i*60})" d="M0 0C-6 -4 -5 -11 0 -12C5 -11 6 -4 0 0Z" fill="#C5B5B6" fill-opacity=".5"/>`).join('')}<circle cy="18" r="2.4" fill="#22040d"/><path d="M-21 4C-14 2 -13 9 -18 10M21 4C14 2 13 9 18 10" fill="none" stroke="#C5B5B6" stroke-opacity=".7"/>${[[-22,10],[-19,24],[-11,36],[0,43],[11,36],[19,24],[22,10]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="1.7" fill="#C5B5B6" fill-opacity=".8"/>`).join('')}</g>`;
const dai=(x0,x1,y)=>{let o='';for(let x=x0+22;x<x1;x+=44)o+=`<use href="#ren" x="${x}" y="${y}"/>`;return o};
$('#kho').innerHTML=REN;
// ===== cửa sổ vòm nhọn dưới trăng, dùng chung cho mọi bài =====
// kính chì ô thoi, hai cánh nhọn và một hoa bốn cánh trên đỉnh; sg là độ sáng của kính, m=[x,y,r] là mặt trăng nằm trong ô này
const cuaTrang=(id,x,s,w,b,{sg=.5,m=null,vien=7,o=.85,hoa4=!m}={})=>{const d=vom(x,s,w)+`V${f1(b)}H${f1(x)}Z`,cx=x+w/2,q=w*.17,R=w*.15,y0=s-.44*w,t=s-.866*w;let l='';for(let a=-(b-t);a<w+(b-t);a+=q)l+=`M${f1(x+a)} ${f1(t)}l${f1((b-t)*.62)} ${f1(b-t)}M${f1(x+a)} ${f1(t)}l${f1(-(b-t)*.62)} ${f1(b-t)}`;
 return `<defs><clipPath id="${id}c"><path d="${d}"/></clipPath><linearGradient id="${id}g" x2=".25" y2="1"><stop stop-color="#C5B5B6" stop-opacity="${sg}"/><stop offset=".5" stop-color="#402533"/><stop offset="1" stop-color="#22040D"/></linearGradient>${m?`<radialGradient id="${id}m"><stop stop-color="#F2EDEE" stop-opacity=".6"/><stop offset=".3" stop-color="#C5B5B6" stop-opacity=".3"/><stop offset="1" stop-color="#C5B5B6" stop-opacity="0"/></radialGradient>`:''}</defs><path d="${d}" fill="url(#${id}g)"/><g clip-path="url(#${id}c)">${m?`<circle cx="${m[0]}" cy="${m[1]}" r="${f1(m[2]*4.6)}" fill="url(#${id}m)"/><circle cx="${m[0]}" cy="${m[1]}" r="${m[2]}" fill="#F2EDEE" fill-opacity=".86"/><circle cx="${f1(m[0]-m[2]*.28)}" cy="${f1(m[1]+m[2]*.2)}" r="${f1(m[2]*.3)}" fill="#C5B5B6" fill-opacity=".6"/><circle cx="${f1(m[0]+m[2]*.34)}" cy="${f1(m[1]-m[2]*.3)}" r="${f1(m[2]*.2)}" fill="#C5B5B6" fill-opacity=".6"/>`:''}<path d="${l}" fill="none" stroke="#0F1216" stroke-opacity=".6" stroke-width="${f1(Math.max(1,w*.008))}"/>${net(vom(x,s+w*.1,w/2)+vom(cx,s+w*.1,w/2)+`M${f1(cx)} ${f1(s+w*.1)}V${f1(b)}`,vien*.6,.6)}${hoa4?net([0,1,2,3].map(i=>`M${f1(cx+[0,1,0,-1][i]*R*.62-R*.55)} ${f1(y0+[-1,0,1,0][i]*R*.62)}a${f1(R*.55)} ${f1(R*.55)} 0 1 1 ${f1(R*1.1)} 0a${f1(R*.55)} ${f1(R*.55)} 0 1 1 ${f1(-R*1.1)} 0`).join(''),vien*.35,.6):''}</g>${net(d,vien,o)}`};
// luồng trăng: dải sáng từ khung cửa đổ chéo xuống, tan dần
const tiaTrang=(id,P,a=.3,mo=10)=>{const[p,q,r,s]=P;return `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${f1((p[0]+q[0])/2)}" y1="${f1((p[1]+q[1])/2)}" x2="${f1((r[0]+s[0])/2)}" y2="${f1((r[1]+s[1])/2)}"><stop stop-color="#C5B5B6" stop-opacity="${a}"/><stop offset="1" stop-color="#C5B5B6" stop-opacity="0"/></linearGradient><filter id="${id}f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${mo}"/></filter></defs><path d="M${P.map(v=>v.join(' ')).join('L')}Z" fill="url(#${id})" filter="url(#${id}f)"/>`};
// ===== bộ khung chung cho mọi cảnh: chạy một lần khi cuộn tới, chạm để xem lại =====
const C={s:'#C5B5B6',w:'#F2EDEE',m:'#402533',r:'#22040D',d:'#1B1211',n:'#0F1216',x:'#171E0E',y:'#071900'},HEP=innerWidth<821,NHE=matchMedia('(prefers-reduced-motion:reduce)').matches;
const em=x=>x<=0?0:x>=1?1:x*x*(3-2*x),kep=(t,a,b)=>em((t-a)/(b-a)),tr=(a,b,k)=>a+(b-a)*k,nay=x=>x<=0?0:x>=1?1:1-Math.pow(1-x,3),TAU=Math.PI*2;
const hat=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const F1=(n,w=300)=>`${w} ${n}px 'Noto Serif Display',serif`,F2=(n,w=400)=>`${w} ${n}px 'Be Vietnam Pro','Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif`;
const chu=(g,s,x,y,f,m=C.s,a=1,can='center')=>{if(a<=.004)return;g.globalAlpha=a;g.font=f;g.fillStyle=m;g.textAlign=can;g.textBaseline='alphabetic';g.fillText(s,x,y);g.globalAlpha=1};
const xuong=(g,s,f,w)=>{g.font=f;const o=[];let l='';for(const k of s.split(' ')){const n=l?l+' '+k:k;if(g.measureText(n).width>w&&l){o.push(l);l=k}else l=n}o.push(l);return o};
// quầng sáng mềm vẽ sẵn
const QS=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),m=g.createRadialGradient(128,128,0,128,128,128);for(let i=0;i<=16;i++){const k=i/16;m.addColorStop(k,`rgba(197,181,182,${(Math.pow(1-k,2.4)).toFixed(3)})`)}g.fillStyle=m;g.fillRect(0,0,256,256);return c})();
const quang=(g,x,y,r,a,ry=r)=>{if(a<=.004)return;g.globalAlpha=Math.min(1,a);g.drawImage(QS,x-r,y-ry,r*2,ry*2);g.globalAlpha=1};
const thoiH=(g,m,y,s,day,a)=>{g.beginPath();g.moveTo(m,y-9*s);g.lineTo(m+7*s,y);g.lineTo(m,y+9*s);g.lineTo(m-7*s,y);g.closePath();if(day>0){g.globalAlpha=day;g.fillStyle=C.s;g.fill()}g.globalAlpha=a;g.strokeStyle=C.s;g.lineWidth=1.2;g.stroke();g.globalAlpha=1};
// ren chạy theo một đường
const renTheo=(d,b=44)=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);const n=p.getTotalLength(),N=Math.round(n/b),q=n/N;let o='';for(let i=0;i<N;i++){const t=(i+.5)*q,a=p.getPointAtLength(t-1),e=p.getPointAtLength(t+1);o+=`<use href="#ren" transform="translate(${f1((a.x+e.x)/2)} ${f1((a.y+e.y)/2)}) rotate(${f1(Math.atan2(e.y-a.y,e.x-a.x)*57.3+180)})"/>`}return o};
function canh(id,{vb,dai:D,nen='',truoc='',ve,tinh,mai,toc=1}){const box=document.getElementById(id);box.className='tuw';if(!HEP){box.style.cssText=`width:100%;max-width:calc(var(--cao,62svh)*${(vb[2]/vb[3]).toFixed(4)});margin:0 auto`}box.tabIndex=0;box.setAttribute('role','button');
 box.innerHTML=`<svg viewBox="${vb.join(' ')}" aria-hidden="true">${nen}</svg><canvas aria-hidden="true"></canvas>${truoc?`<svg class="tr" viewBox="${vb.join(' ')}" aria-hidden="true">${truoc}</svg>`:''}`;
 const cv=box.querySelector('canvas'),g=cv.getContext('2d');let t0=0,chay=false,thay=false,khoa=false,luc=NHE?(tinh??D):0,them=0;
 const hien=()=>{const w=cv.width/vb[2];g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(w,0,0,w,-vb[0]*w,-vb[1]*w);g.save();ve(g,luc,them);g.restore()};
 const co=()=>{const r=cv.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,2),w=Math.round(r.width*k),h=Math.round(r.height*k);if(w&&(w!==cv.width||h!==cv.height)){cv.width=w;cv.height=h}hien()};
 const nhip=m=>{t0||=m;them=(m-t0)/1000;if(khoa){chay=false;return}luc=Math.min(them*toc,D);hien();if(luc>=D)xongCanh(box);if(thay&&!khoa&&(luc<D||mai))requestAnimationFrame(nhip);else chay=false};
 const phat=()=>{t0=0;if(!chay){chay=true;requestAnimationFrame(nhip)}};
 box.veLuc=t=>{khoa=true;luc=t;them=t;hien()};co();new ResizeObserver(co).observe(cv);document.fonts?.ready.then(co);
 if(NHE)return;new IntersectionObserver(async e=>{thay=thayRo(e[e.length-1]);await VAO;if(thay&&!khoa&&(luc<D||mai)&&!chay){if(luc>=D){chay=true;requestAnimationFrame(nhip)}else phat()}},{threshold:NGUONG}).observe(box);
 const lai=()=>{if(luc>=D||!chay)phat()};box.addEventListener('click',lai);box.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();lai()}})};
// ===== bàn họp của bài 4, dùng chung cho cảnh ở trang Dự án và đầu trang Bài 4 =====
// Xa tới gần: giá sách, tường và vòm, cửa hoa hồng, ghế, bàn gỗ, đèn đọc sách, laptop. Người xem ngồi đúng chỗ của Hân.
const phongHop=({vb,cx,cy,rx,ry,R=165,wy=250,SAN=508,to=1,chuTo=18,nhan=true,ten=['Bảo Hân','Thư ký','Nội dung','Thảo luận','Kỹ thuật']})=>{const O=wy-250;
const N=[[.36,.72],[-.76,.06],[-.42,-.6],[.42,-.6],[.76,.06]].map(([a,b],i)=>({a:ten[i],x:cx+a*rx,y:cy+b*ry,k:to*(1+b*.2)}));
const GOC=[180,252,324,36,108],cs=(a,r)=>`${f1(cx+Math.cos(a)*r)} ${f1(wy+Math.sin(a)*r)}`;
let nen=`<defs><radialGradient id="n4a" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${wy}" r="${R}"><stop stop-color="#402533"/><stop offset=".62" stop-color="#22040D"/><stop offset="1" stop-color="#1B1211"/></radialGradient><radialGradient id="n4b"><stop stop-color="#402533"/><stop offset=".7" stop-color="#22040D"/><stop offset="1" stop-color="#1B1211"/></radialGradient><linearGradient id="n4c"><stop stop-color="#0F1216"/><stop offset=".38" stop-color="#402533"/><stop offset=".55" stop-color="#5a3f4b"/><stop offset="1" stop-color="#0F1216"/></linearGradient><linearGradient id="n4d" x2="0" y2="1"><stop stop-color="#1B1211"/><stop offset="1" stop-color="#0F1216"/></linearGradient><linearGradient id="n4e" x2="0" y2="1"><stop stop-color="#402533"/><stop offset="1" stop-color="#22040D"/></linearGradient><radialGradient id="n4f" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${wy+80}" r="${vb[2]<700?400:490}"><stop offset=".55" stop-color="#fff"/><stop offset=".82" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="n4m" maskUnits="userSpaceOnUse" x="0" y="0" width="${vb[2]}" height="${vb[3]}"><rect width="${vb[2]}" height="${vb[3]}" fill="url(#n4f)"/></mask><radialGradient id="n4g"><stop stop-color="#0F1216" stop-opacity=".95"/><stop offset=".6" stop-color="#0F1216" stop-opacity=".7"/><stop offset="1" stop-color="#0F1216" stop-opacity="0"/></radialGradient></defs><g mask="url(#n4m)"><g transform="translate(0 ${O})">`;
// xa nhất: hai gian giá sách hai bên
const r4=hat(41);for(const q of[-1,1]){const w=196,x0=q<0?cx-288-w:cx+288,cl='s4'+(q+1),d=vom(x0,300,w)+`V${508}H${x0}Z`;
 nen+=`<clipPath id="${cl}"><path d="${d}"/></clipPath><path d="${d}" fill="#14100f"/><g clip-path="url(#${cl})">`;
 for(let i=0;i<7;i++){const y=172+i*56;let x=x0+6;while(x<x0+w-8){const b=7+r4()*9,h=30+r4()*15;if(r4()<.9)nen+=`<rect x="${f1(x)}" y="${f1(y-h)}" width="${f1(b)}" height="${f1(h)}" fill="${['#402533','#22040D','#171E0E','#2d1722','#071900'][r4()*5|0]}" fill-opacity=".9"/><path d="M${f1(x+1)} ${f1(y-h+6)}h${f1(b-2)}M${f1(x+1)} ${f1(y-7)}h${f1(b-2)}" stroke="#C5B5B6" stroke-opacity=".2"/>`;x+=b+1.5}nen+=`<path d="M${x0} ${y+3}h${w}" stroke="#1B1211" stroke-width="7"/><path d="M${x0} ${y}h${w}" stroke="#C5B5B6" stroke-opacity=".28"/>`}
 nen+=`<rect x="${x0}" y="100" width="${w}" height="420" fill="#0F1216" fill-opacity=".34"/></g>`+net(d,9,.5)+net(vom(x0-13,300,w+26)+`V${508}M${x0-13} 300V${508}`,5,.28)}
// vòm giữa: năm lớp gờ lùi dần vào trong
for(let i=0;i<5;i++){const w=580-i*27,x=cx-w/2,d=vom(x,424,w)+`V${508}H${x}Z`;nen+=`<path d="${d}" fill="${['#2a1a20','#211519','#1a1214','#151113','#121216'][i]}"/><path d="${d}" fill="none" stroke="#0F1216" stroke-width="4"/><path d="${vom(x+2,424,w-4)}" fill="none" stroke="#C5B5B6" stroke-opacity="${f1(.62-i*.09)}" stroke-width="${i?1:1.5}"/><path d="M${x+2} 424V${508}M${x+w-2} 424V${508}" stroke="#C5B5B6" stroke-opacity="${.34-i*.05}"/>`}
// dãy vòm nhỏ dưới cửa
for(let i=0;i<10;i++){const x=cx-225+i*45;nen+=`<path d="${vom(x+4,468,37)}V${508}H${x+4}Z" fill="#0F1216" stroke="#C5B5B6" stroke-opacity=".3"/><path d="${vom(x+9,470,27)}V${508}" fill="none" stroke="#C5B5B6" stroke-opacity=".15"/>`}
// cột bó hai bên vòm, gân vòm vươn về phía người xem
for(const q of[-1,1]){const x=cx+q*282;nen+=`<path d="M${x} 300C${x+q*8} 170 ${x+q*70} 60 ${x+q*190} -30M${x} 300C${x-q*2} 180 ${x-q*30} 70 ${x-q*110} -30" fill="none" stroke="#0F1216" stroke-width="17"/><path d="M${x} 300C${x+q*8} 170 ${x+q*70} 60 ${x+q*190} -30M${x} 300C${x-q*2} 180 ${x-q*30} 70 ${x-q*110} -30" fill="none" stroke="#2a1a20" stroke-width="12"/><path d="M${x-3} 300C${x+q*8-3} 170 ${x+q*70-3} 60 ${x+q*190-3} -30M${x-3} 300C${x-q*2-3} 180 ${x-q*30-3} 70 ${x-q*110-3} -30" fill="none" stroke="#C5B5B6" stroke-opacity=".4"/>`;
 for(const[o,w]of[[-15,13],[15,13],[0,21]])nen+=`<rect x="${x+o-w/2}" y="306" width="${w}" height="${508-300}" fill="url(#n4c)" stroke="#0F1216" stroke-width="1.5"/>`;
 nen+=`<path d="M${x-31} 290H${x+31}L${x+24} 303Q${x+20} 314 ${x+22} 320H${x-22}Q${x-20} 314 ${x-24} 303Z" fill="#2a1a20" stroke="#C5B5B6" stroke-opacity=".55"/><path d="M${x-28} ${508+6}h56l5 14h-66Z" fill="#2a1a20" stroke="#C5B5B6" stroke-opacity=".45"/>`}
// sàn đá chạy về điểm tụ
nen+=`<path d="M-200 ${508+4}H${vb[2]+200}V${vb[3]}H-200Z" fill="#141114"/>`;for(let i=-16;i<=16;i++)nen+=`<path d="M${cx+i*44} ${508+4}L${cx+i*190} ${vb[3]}" stroke="#C5B5B6" stroke-opacity=".13"/>`;for(let i=0;i<8;i++)nen+=`<path d="M-200 ${f1(508+4+6*Math.pow(1.62,i))}H${vb[2]+200}" stroke="#C5B5B6" stroke-opacity=".13"/>`;
nen+=`<path d="M-200 ${508+4}H${vb[2]+200}" stroke="#C5B5B6" stroke-opacity=".3"/></g></g>`;
// cửa hoa hồng năm cánh, mỗi người một cánh
nen+=`<circle cx="${cx}" cy="${wy}" r="${R+13}" fill="#1b1211" stroke="#0F1216" stroke-width="5"/><circle cx="${cx}" cy="${wy}" r="${R+12}" fill="none" stroke="#C5B5B6" stroke-opacity=".8" stroke-width="1.3"/><circle cx="${cx}" cy="${wy}" r="${R}" fill="url(#n4a)" stroke="#C5B5B6" stroke-opacity=".45"/>`;
for(let i=0;i<40;i++){const a=TAU*i/40,b=TAU*(i+1)/40;nen+=`<path d="M${cs(a,R-2)}Q${cs(a,R-14)} ${cs((a+b)/2,R-18)}Q${cs(b,R-14)} ${cs(b,R-2)}" fill="#0F1216" fill-opacity=".55" stroke="#C5B5B6" stroke-opacity=".4" stroke-width=".9"/>`}
const DV='M0 -46C-46 -72 -66 -112 0 -160C66 -112 46 -72 0 -46Z',DT='M0 -62C-30 -82 -42 -110 0 -141C42 -110 30 -82 0 -62ZM0 -62V-92M13 -106A13 13 0 1 1 -13 -106A13 13 0 1 1 13 -106M-13 -106H-36M13 -106H36M0 -119V-141M0 -46V-62M0 -141V-160',MM=i=>new DOMMatrix().translate(cx,wy).rotate(GOC[i]).scale(R/186);
const P5=N.map((_,i)=>{const p=new Path2D();p.addPath(new Path2D(DV),MM(i));return p}),V5=N.map((_,i)=>{const p=new Path2D();p.addPath(new Path2D(DT),MM(i));return p});
GOC.forEach(g=>{nen+=`<g transform="translate(${cx} ${wy}) scale(${R/186}) rotate(${g+36})"><circle cy="-134" r="21" fill="#171E0E" stroke="#0F1216" stroke-width="5"/><circle cy="-134" r="21" fill="none" stroke="#C5B5B6" stroke-opacity=".55"/>${[0,1,2,3].map(q=>`<circle cx="${f1(Math.cos(q*Math.PI/2)*7.5)}" cy="${f1(-134+Math.sin(q*Math.PI/2)*7.5)}" r="7" fill="#402533" stroke="#C5B5B6" stroke-opacity=".4" stroke-width=".8"/>`).join('')}</g>`});
// ghế: hai trụ có chóp, lưng vòm nhọn, nan và mặt ghế. Gốc (0,0) là mặt ghế
const LG=vom(-36,-92,72)+'V-34H-36Z',GHE=[1,2,3,4].map(i=>{const sau=i===2||i===3,q=i<3?-1:1;return sau?{x:cx+q*rx*.5,y:cy-ry*.62,sx:1,sk:q*3,k:to*.98}:{x:cx+q*(rx+20*to),y:cy+ry*.36,sx:.62,sk:-q*14,k:to*1.12}});
const MG=h=>new DOMMatrix().translate(h.x,h.y).skewY(h.sk).scale(h.sx*h.k,h.k);
nen+=`<ellipse cx="${cx}" cy="${cy+ry+36}" rx="${rx*1.35}" ry="${ry*.7}" fill="url(#n4g)"/>`;
for(const h of GHE){const m=MG(h),t=`matrix(${[m.a,m.b,m.c,m.d,m.e,m.f].map(v=>+v.toFixed(4)).join(' ')})`;let o='';for(const x of[-41,41])o+=`<path d="M${x} 96V-112" stroke="#0F1216" stroke-width="13"/><path d="M${x} 96V-112" stroke="#402533" stroke-width="9"/><path d="M${x-3} 96V-112" stroke="#C5B5B6" stroke-opacity=".5"/><path d="M${x-6} -112H${x+6}L${x} -134Z" fill="#402533" stroke="#C5B5B6" stroke-opacity=".6"/>`;
 o+=`<path d="M-41 58H41" stroke="#402533" stroke-width="5"/>`;for(let i=-2;i<=2;i++)o+=`<path d="M${i*13} -36V0" stroke="#402533" stroke-width="4"/>`;
 o+=`<path d="${LG}" fill="url(#n4e)" stroke="#0F1216" stroke-width="6"/><path d="${LG}" fill="none" stroke="#C5B5B6" stroke-opacity=".6" stroke-width="1.4"/><path d="${vom(-27,-88,54)}V-42H-27Z" fill="#22040D" stroke="#C5B5B6" stroke-opacity=".35"/><path d="M0 -128V-42M-27 -65H27" stroke="#C5B5B6" stroke-opacity=".22"/><path d="M-48 -4H48L54 12H-54Z" fill="#402533" stroke="#C5B5B6" stroke-opacity=".55"/>`;nen+=`<g transform="${t}">${o}</g>`}
// bàn gỗ: bốn chân tiện, thành bàn, mặt ván chạy về điểm tụ
const yb=cy+ry,D4=17*to,chan=(x,y,h,k)=>`<path d="M${f1(x-9*k)} ${f1(y)}h${f1(18*k)}v${f1(h*.16)}q${f1(-6*k)} ${f1(h*.06)} ${f1(-3*k)} ${f1(h*.16)}q${f1(6*k)} ${f1(h*.24)} ${f1(-3*k)} ${f1(h*.5)}l${f1(1*k)} ${f1(h*.12)}h${f1(-8*k)}l${f1(1*k)} ${f1(-h*.12)}q${f1(-9*k)} ${f1(-h*.26)} ${f1(-3*k)} ${f1(-h*.5)}q${f1(3*k)} ${f1(-h*.1)} ${f1(-3*k)} ${f1(-h*.16)}Z" fill="url(#n4h)" stroke="#C5B5B6" stroke-opacity=".5"/>`;
nen+=`<defs><linearGradient id="n4h"><stop stop-color="#1B1211"/><stop offset=".45" stop-color="#5a3f4b"/><stop offset="1" stop-color="#1B1211"/></linearGradient><linearGradient id="n4i" x2="0" y2="1"><stop stop-color="#5d434e"/><stop offset=".45" stop-color="#402533"/><stop offset="1" stop-color="#2c1a22"/></linearGradient><clipPath id="n4k"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath></defs><g opacity=".6">${chan(cx-rx*.42,cy+ry*.6,ry*.78,.9*to)}${chan(cx+rx*.42,cy+ry*.6,ry*.78,.9*to)}</g>${chan(cx-rx*.66,cy+ry*.7,ry*.82,1.25*to)}${chan(cx+rx*.66,cy+ry*.7,ry*.82,1.25*to)}`;
nen+=`<path d="M${cx-rx*.93} ${cy+D4}A${rx*.93} ${ry*.93} 0 0 0 ${cx+rx*.93} ${cy+D4}V${cy+D4*2}A${rx*.93} ${ry*.93} 0 0 1 ${cx-rx*.93} ${cy+D4*2}Z" fill="#1B1211" stroke="#C5B5B6" stroke-opacity=".25"/><path d="M${cx-rx} ${cy}V${cy+D4}A${rx} ${ry} 0 0 0 ${cx+rx} ${cy+D4}V${cy}" fill="url(#n4h)" stroke="#C5B5B6" stroke-opacity=".6"/><path d="M${cx-rx} ${cy+D4*.55}A${rx} ${ry} 0 0 0 ${cx+rx} ${cy+D4*.55}" fill="none" stroke="#0F1216" stroke-opacity=".7" stroke-width="2"/><g clip-path="url(#n4k)"><rect x="${cx-rx}" y="${cy-ry}" width="${2*rx}" height="${2*ry}" fill="url(#n4i)"/>`;
{const h=hat(17),yv=cy-ry*4.2,X=(i,y)=>cx+i*rx*.17*(y-yv)/(cy-yv),a=cy-ry,b=cy+ry;for(let i=-8;i<8;i++){nen+=`<path d="M${f1(X(i,a))} ${a}L${f1(X(i,b))} ${b}H${f1(X(i+1,b))}L${f1(X(i+1,a))} ${a}Z" fill="${h()<.5?'#1B1211':'#C5B5B6'}" fill-opacity="${f1(h()<.5?.1:.04)||.05}"/><path d="M${f1(X(i,a))} ${a}L${f1(X(i,b))} ${b}" stroke="#1B1211" stroke-width="2"/><path d="M${f1(X(i,a)+1.6)} ${a}L${f1(X(i,b)+1.8)} ${b}" stroke="#C5B5B6" stroke-opacity=".12"/>`;for(let j=0;j<3;j++){const u=i+.2+h()*.6,y=a+h()*ry*1.4,l=ry*(.2+h()*.5);nen+=`<path d="M${f1(X(u,y))} ${f1(y)}Q${f1(X(u+.06,y+l/2))} ${f1(y+l/2)} ${f1(X(u,y+l))} ${f1(y+l)}" fill="none" stroke="#1B1211" stroke-opacity=".5"/>`}}}
nen+=`</g><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#C5B5B6" stroke-opacity=".9" stroke-width="1.5"/><ellipse cx="${cx}" cy="${cy}" rx="${f1(rx*.965)}" ry="${f1(ry*.95)}" fill="none" stroke="#1B1211" stroke-width="1.6"/>`;
// sổ và cốc ở từng chỗ
const so=(a,b,q)=>{const x=cx+a*rx,y=cy+b*ry,w=27*to,h=12*to,s=q*7*to;return `<ellipse cx="${f1(x+4)}" cy="${f1(y+h)}" rx="${f1(w*1.1)}" ry="${f1(5*to)}" fill="#0F1216" fill-opacity=".45"/><path d="M${f1(x-w+s)} ${f1(y-h)}H${f1(x+w+s)}L${f1(x+w-s)} ${f1(y+h)}H${f1(x-w-s)}Z" fill="#b3a3a5" stroke="#1B1211"/><path d="M${f1(x+s)} ${f1(y-h)}L${f1(x-s)} ${f1(y+h)}" stroke="#402533" stroke-width="1.5"/>${[-.4,.1,.6].map(v=>`<path d="M${f1(x-w*.8-s*v)} ${f1(y+h*v)}h${f1(w*.6)}M${f1(x+w*.2-s*v)} ${f1(y+h*v)}h${f1(w*.5)}" stroke="#402533" stroke-opacity=".7"/>`).join('')}`},
coc=(a,b)=>{const x=cx+a*rx,y=cy+b*ry,w=9*to,h=16*to;return `<ellipse cx="${f1(x+3)}" cy="${f1(y+2)}" rx="${f1(w*1.7)}" ry="${f1(w*.6)}" fill="#0F1216" fill-opacity=".5"/><path d="M${f1(x+w)} ${f1(y-h*.8)}q${f1(w*.9)} 0 ${f1(w*.8)} ${f1(h*.35)}t${f1(-w)} ${f1(h*.3)}" fill="none" stroke="#C5B5B6" stroke-width="2.4"/><path d="M${f1(x-w)} ${f1(y-h)}V${f1(y-3)}Q${f1(x)} ${f1(y+4)} ${f1(x+w)} ${f1(y-3)}V${f1(y-h)}Z" fill="#8d7f82" stroke="#1B1211"/><ellipse cx="${f1(x)}" cy="${f1(y-h)}" rx="${f1(w)}" ry="${f1(w*.36)}" fill="#22040D" stroke="#C5B5B6"/>`};
nen+=so(.6,.52,1)+so(-.1,-.66,-1)+coc(-.2,-.3)+coc(.17,-.44);
// đèn đọc sách: đế, thân, chao; sáng khi người đó nói
const den5=(g,n,s)=>{const k=n.k,x=n.x,y=n.y,h=58*k,w=27*k,b=20*k;if(s>.01){const q=g.createLinearGradient(0,y-h,0,y+4*k);q.addColorStop(0,`rgba(242,237,238,${.62*s})`);q.addColorStop(1,`rgba(197,181,182,${.1*s})`);g.fillStyle=q;g.beginPath();g.moveTo(x-w*.86,y-h);g.lineTo(x+w*.86,y-h);g.lineTo(x+46*k,y+2*k);g.quadraticCurveTo(x,y+17*k,x-46*k,y+2*k);g.closePath();g.fill()}
 g.fillStyle=C.n;g.globalAlpha=.5;g.beginPath();g.ellipse(x+4,y+3*k,22*k,7*k,0,0,TAU);g.fill();g.globalAlpha=1;g.fillStyle=C.d;g.strokeStyle='#C5B5B6c0';g.lineWidth=1.2;g.beginPath();g.ellipse(x,y,17*k,5.5*k,0,0,TAU);g.fill();g.stroke();g.strokeStyle=C.n;g.lineWidth=6*k;g.beginPath();g.moveTo(x,y-1);g.lineTo(x,y-h);g.stroke();g.strokeStyle=C.s;g.lineWidth=2.6*k;g.stroke();
 const c=()=>{g.beginPath();g.moveTo(x-w,y-h);g.bezierCurveTo(x-w,y-h-b*.7,x-w*.42,y-h-b*1.05,x,y-h-b*1.25);g.bezierCurveTo(x+w*.42,y-h-b*1.05,x+w,y-h-b*.7,x+w,y-h);g.quadraticCurveTo(x,y-h+7*k,x-w,y-h);g.closePath()};c();g.fillStyle=C.m;g.fill();if(s>0){const q=g.createLinearGradient(0,y-h-b*1.2,0,y-h+4);q.addColorStop(0,C.s);q.addColorStop(1,C.w);g.globalAlpha=Math.min(1,s);g.fillStyle=q;g.fill();g.globalAlpha=1}g.strokeStyle=C.n;g.lineWidth=4;c();g.stroke();g.strokeStyle=C.s;g.lineWidth=1.3;g.stroke();g.fillStyle=C.s;g.beginPath();g.arc(x,y-h-b*1.25-2*k,2.6*k,0,TAU);g.fill();quang(g,x,y-h,95*k,.5*s)};
// laptop của Hân: cuộc gọi năm ô, ô của ai nói thì sáng
const LX=cx,LY=cy+ry*.5,lw=(vb[2]<700?60:68)*to,lh=lw*1.16,may=(g,den,noi)=>{const y=LY,b=cy+ry*.88;g.fillStyle=C.n;g.globalAlpha=.5;g.beginPath();g.ellipse(LX+4,b,lw*1.3,9*to,0,0,TAU);g.fill();g.globalAlpha=1;const bk=()=>{g.beginPath();g.moveTo(LX-lw,y);g.lineTo(LX+lw,y);g.lineTo(LX+lw*1.16,b);g.lineTo(LX-lw*1.16,b);g.closePath()};bk();g.fillStyle='#8d7f82';g.fill();g.strokeStyle=C.w;g.lineWidth=1;g.stroke();g.fillStyle=C.d;for(let r=0;r<3;r++){const u=.14+r*.2,v=u+.14,q=t=>y+(b-y)*t,z=t=>lw*(1+.16*t)*.86;for(let c=0;c<9;c++){const e=c/4.5-1,f=(c+.8)/4.5-1;g.beginPath();g.moveTo(LX+z(u)*e,q(u));g.lineTo(LX+z(u)*f,q(u));g.lineTo(LX+z(v)*f,q(v));g.lineTo(LX+z(v)*e,q(v));g.fill()}}
 g.fillStyle=C.d;g.strokeStyle=C.s;g.lineWidth=1.4;g.beginPath();g.rect(LX-lw,y-lh,lw*2,lh);g.fill();g.stroke();g.fillStyle=C.n;g.fillRect(LX-lw+4,y-lh+4,lw*2-8,lh-9);const m=lw*.05,w=(lw*2-8-m*4)/3,h=(lh-9-m*3)/2;[1,2,3,4,0].forEach((i,j)=>{const r=j>2,x=LX-lw+4+m+(r?(j-3)*(w+m)+(w+m)/2:j*(w+m)),z=y-lh+4+m+(r?h+m:0),s=den[i],o=s*noi[i];g.fillStyle=C.m;g.globalAlpha=.4+.6*s;g.fillRect(x,z,w,h);g.save();g.beginPath();g.rect(x,z,w,h);g.clip();g.globalAlpha=o;g.fillStyle=C.s;g.fillRect(x,z,w,h);g.globalAlpha=.3+.7*s;g.fillStyle=o>.5?C.m:C.s;g.beginPath();g.arc(x+w/2,z+h*.4,h*.19,0,TAU);g.ellipse(x+w/2,z+h*1.04,h*.4,h*.38,0,0,TAU);g.fill();g.restore();g.globalAlpha=1;if(o>.05){g.globalAlpha=o;g.strokeStyle='#fff';g.lineWidth=1.8;g.strokeRect(x,z,w,h);g.globalAlpha=1}});quang(g,LX,y-lh*.4,lw*2,.16*den[0])};
const G5=GHE.map(h=>{const p=new Path2D();p.addPath(new Path2D(LG),MG(h));return p}),NGOAI=new Path2D();NGOAI.rect(0,0,vb[2],vb[3]);NGOAI.ellipse(cx,cy,rx,ry,0,0,TAU);
const h9=hat(77),BUI=[...Array(vb[2]<700?14:26)].map(()=>[h9(),h9(),.6+h9()*1.3,h9()*TAU,.4+h9()*.6]);
const bang=(g,s,x,y,a,on)=>{if(a<=0)return;const z=chuTo;g.font=F2(z,500);const w=g.measureText(s).width+18,h=z+11;g.globalAlpha=a;g.fillStyle=C.m;g.fillRect(x-w/2,y,w,h);g.globalAlpha=a*on;g.fillStyle=C.s;g.fillRect(x-w/2,y,w,h);g.globalAlpha=a;g.strokeStyle='#C5B5B6b0';g.lineWidth=1;g.strokeRect(x-w/2,y,w,h);chu(g,s,x,y+z*1.13,F2(z,500),on>.5?C.r:C.w,a)};
// chỗ đặt bảng tên: dưới chân đèn, riêng Hân ở mép bàn dưới laptop
const TEN=N.map((n,i)=>i?{x:n.x,y:n.y+9*n.k}:{x:cx,y:cy+ry*.95}),BB={x:cx-rx*.39,y:cy+ry*.5};
const dinh=n=>n.y-86*n.k;
return {N,TEN,nen,yb,dinh,BB,cb:BB.y,ve(g,{den,noi,cuoi=0,tu=0,ph=0,moi=1,Y=0,to4=0,tt=0,giua}){const tong=den.reduce((a,b)=>a+b)/5;
 N.forEach((n,i)=>{const s=den[i]*(.2+.7*noi[i]+.3*cuoi);g.fillStyle=i%2?C.m:'#371425';g.fill(P5[i]);g.globalAlpha=Math.min(.92,s);g.fillStyle=C.s;g.fill(P5[i]);g.globalAlpha=1;g.strokeStyle=C.n;g.lineWidth=2.2;g.stroke(V5[i]);g.lineWidth=6;g.stroke(P5[i]);g.strokeStyle=C.s;g.globalAlpha=.5+.45*den[i];g.lineWidth=1.3;g.stroke(P5[i]);g.globalAlpha=1});
 quang(g,cx,wy,R*2,.16*tong+.2*cuoi);g.fillStyle=C.n;g.beginPath();g.arc(cx,wy,R*.27,0,TAU);g.fill();g.strokeStyle='#C5B5B6c0';g.lineWidth=1.2;g.stroke();if(giua)giua(g);
 // vành cửa là mặt đồng hồ 25 vạch
 for(let i=0;i<25;i++){const a=-Math.PI/2+(i+.5)/25*TAU,on=Math.min(1,Math.max(0,ph-i))*(i>=tu?1:.45),c=Math.cos(a),q=Math.sin(a);g.strokeStyle=on?C.w:C.s;g.globalAlpha=.28+.72*on;g.lineWidth=on>.5?4:1.8;g.beginPath();g.moveTo(cx+c*(R+2),wy+q*(R+2));g.lineTo(cx+c*(R+11),wy+q*(R+11));g.stroke()}g.globalAlpha=1;
 g.fillStyle=C.w;for(const[u,v,r,o,z]of BUI){const y=(v+tt*.012*z)%1;g.globalAlpha=tong*.42*z*Math.sin(y*Math.PI)*(.6+.4*Math.sin(tt*.9+o));g.beginPath();g.arc(cx+(u-.5)*(R*1.7+y*rx*.7)+Math.sin(tt*.3+o)*9,wy+30+y*(cy-wy-20),r,0,TAU);g.fill()}g.globalAlpha=1;
 g.save();g.clip(NGOAI,'evenodd');G5.forEach((q,j)=>{const s=den[j+1]*(.15+.75*noi[j+1]+.2*cuoi);g.globalAlpha=s*.24;g.fillStyle=C.s;g.fill(q);g.globalAlpha=Math.min(1,s);g.strokeStyle=C.w;g.lineWidth=1.8;g.stroke(q)});g.restore();g.globalAlpha=1;
 g.save();g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,TAU);g.clip();N.forEach((n,i)=>quang(g,n.x,n.y+4,125*n.k,den[i]*(.16+.6*noi[i]+.2*cuoi),44*n.k));g.restore();
 // biên bản cạnh thư ký, dày lên theo ý kiến
 if(moi>0){const bw=34*to,bh=15*to,d=Math.round(Y*5),x=BB.x,y0=BB.y,tg=y=>{g.beginPath();g.moveTo(x-bw*.9+5,y-bh);g.lineTo(x+bw*.9+5,y-bh);g.lineTo(x+bw-4,y+bh);g.lineTo(x-bw-4,y+bh);g.closePath()};g.globalAlpha=moi*.5;g.fillStyle=C.n;g.beginPath();g.ellipse(x+3,y0+bh+5,bw*1.15,6,0,0,TAU);g.fill();g.globalAlpha=moi;for(let i=0;i<=d;i++){tg(y0+3-i*2);g.fillStyle=i===d?C.w:'#8d7f82';g.fill();g.strokeStyle=C.m;g.lineWidth=.8;g.stroke()}const y1=y0+3-d*2;for(let i=0;i<5;i++){const l=Math.min(1,Math.max(0,Y*5-i));if(l<=0)break;const y=y1-bh+6*to+i*(bh*2-10*to)/4.2;g.strokeStyle=C.m;g.lineWidth=i?1.4:2.4;g.beginPath();g.moveTo(x-bw*.68,y);g.lineTo(x-bw*.68+bw*1.3*l*[.5,1,.86,.95,.7][i],y);g.stroke()}g.globalAlpha=1}
 const v=i=>{den5(g,N[i],den[i]*Math.min(1.25,.16+.84*noi[i]+.6*cuoi));if(nhan&&i)bang(g,N[i].a,TEN[i].x,TEN[i].y,Math.max(.75,den[i]),noi[i]*den[i])};[2,3,1,4].forEach(v);may(g,den,noi);v(0);if(nhan)bang(g,N[0].a,TEN[0].x,TEN[0].y,Math.max(.75,den[0]),noi[0]*den[0])}}};
$('#vien').innerHTML=dai(0,2640,0);
/* Bài 4: bấm một phần họp thì đèn, ô cửa và ô video của người phụ trách sáng lên, đồng hồ 25 vạch chạy theo; bấm một người thì ra việc của người đó */
{const H=document.querySelector('.k4'),A=s=>[...H.querySelectorAll(s)],B=A('button'),N=A('.den4'),T=A('.tin4'),G=H.querySelector('.gio4 b'),V=H.querySelector('.ve4'),vb=[0,0,640,690],
  P=phongHop({vb,cx:320,cy:510,rx:262,ry:104,R:150,wy:185,to:.98,nhan:false});
  V.innerHTML=`<svg viewBox="${vb.join(' ')}">${P.nen}</svg><canvas></canvas><svg viewBox="${vb.join(' ')}"><g transform="translate(0 -65)">${day(0,'M48 520C2 460 74 400 36 320S58 180 130 92',[[.05,25],[.36,21],[.66,17],[.96,13]],24)}</g></svg>`;
  const cv=V.querySelector('canvas'),g=cv.getContext('2d'),den=[1,1,1,1,1];let noi=[0,0,0,0,0],tu=0,ph=0,Y=0,x0=null,x1=null,t0=0,chay=false;
  const ve=()=>{const k=cv.width/vb[2];g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(k,0,0,k,0,0);P.ve(g,{den,noi,tu,ph,Y,tt:3})};
  const co=()=>{const r=V.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,2),w=Math.round(r.width*k),h=Math.round(r.height*k);if(w&&(w!==cv.width||h!==cv.height)){cv.width=w;cv.height=h}ve()};
  const dat=u=>{const e=nay(u);noi=noi.map((_,i)=>tr(x0.noi[i],x1.noi[i],e));tu=x1.tu;ph=tr(x1.tu,x1.den,em(u));Y=tr(x0.Y,x1.Y,e);ve()};
  const nhip=m=>{t0||=m;const u=Math.min(1,(m-t0)/650);dat(u);if(u<1)requestAnimationFrame(nhip);else chay=false};
  const chon=(b,im)=>{const k=b.dataset.k,ai=b.dataset.noi.split(' ').map(Number),a=+b.dataset.tu||0,d=+b.dataset.den||0;B.forEach(x=>x.setAttribute('aria-pressed',x===b));T.forEach(t=>t.classList.toggle('hien',t.dataset.k===k));N.forEach((n,i)=>n.classList.toggle('sang',ai.includes(i)));G.textContent=d?d-a:25;V.dataset.noi=ai.join(' ');V.dataset.phut=d?a+'-'+d:'';
    // bấm lại nút cũ thì đèn cũng tắt đi rồi bật sáng lại
    x0={noi:noi.map((v,i)=>ai.includes(i)?Math.min(v,.1):v),Y};x1={noi:noi.map((_,i)=>ai.includes(i)?1:0),tu:a,den:d,Y:d?d/25:1};if(im||NHE){dat(1);return}t0=0;if(!chay){chay=true;requestAnimationFrame(nhip)}};
  B.forEach(b=>b.addEventListener('click',()=>chon(b)));
  const phim=(D,cot)=>D.forEach((b,i)=>b.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1,ArrowDown:cot,ArrowUp:-cot}[e.key];if(!d)return;e.preventDefault();const j=(i+d+D.length)%D.length;D[j].focus();chon(D[j])}));phim(A('.phim'),2);phim(N,1);
  chon(B.find(b=>b.dataset.k==='p0'),true);co();new ResizeObserver(co).observe(V)}
/* Mục lục bám mép trên: sáng mục đang đọc, bấm mục là phần gập thì mở luôn. Dùng chung cho các trang. */
{const Q=(s,r=document)=>r.querySelector(s),M=[...document.querySelectorAll('.muc-luc a:not(.nut-chon)')],ml=Q('.muc-luc'),nhe=matchMedia('(prefers-reduced-motion:reduce)').matches,E=M.map(a=>Q(a.getAttribute('href')));let dang=-1,cho=0;
  const sang=()=>{ml.classList.toggle('bam',ml.getBoundingClientRect().top<1);let k=0;E.forEach((e,i)=>{if(i&&e&&e.getBoundingClientRect().top<innerHeight*.4)k=i});if(k===dang)return;dang=k;M.forEach((a,i)=>i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));const a=M[k];if(ml.scrollWidth>ml.clientWidth)ml.scrollTo({left:a.offsetLeft-ml.clientWidth/2+a.offsetWidth/2,behavior:nhe?'auto':'smooth'})};
  addEventListener('scroll',()=>{if(!cho)cho=requestAnimationFrame(()=>{cho=0;sang()})},{passive:true});sang();addEventListener('toggle',sang,true);
  const mo=()=>{const e=location.hash.length>1&&document.getElementById(location.hash.slice(1));if(e&&e.tagName==='DETAILS'&&!e.open){e.open=true;e.scrollIntoView({block:'start',behavior:'instant'})}};addEventListener('hashchange',mo);mo();
  // dừng cú trượt đang dở rồi mới trượt tiếp, nếu không thì lần bấm thứ hai bị trình duyệt bỏ qua
  const di=(h,e)=>{e.preventDefault();const d=Q(h);if(d.tagName==='DETAILS')d.open=true;history.replaceState(history.state,'',h);scrollTo({top:scrollY,behavior:'instant'});requestAnimationFrame(()=>h==='#noi-dung'?scrollTo({top:0,behavior:nhe?'auto':'smooth'}):d.scrollIntoView({block:'start',behavior:nhe?'auto':'smooth'}))};
  document.addEventListener('click',e=>{const a=e.target.closest('.muc-luc a:not(.nut-chon),.dieu a[href^="#"]');if(a&&!(e.metaKey||e.ctrlKey||e.shiftKey))di(a.getAttribute('href'),e)});
}
// phần tương tác của các trang chi tiết
{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],tat=new AbortController;
  /* Exercise 1: two files through twelve steps. */
  const ke = $('.ke');
  if (ke) {
    const D = JSON.parse($('#buoc').textContent), cay = $('.cay'), N = Object.fromEntries($$('.nut-cay').map(n => [n.dataset.k, n])), img = $('.mo img', ke), cap = $('figcaption', ke), th = $$('.buoc li button'), play = $('.chay'), may = $('.may'), dem = $('.dem-buoc');
    const IND = { disk: 0, root: 1, note: 2, sub: 2, copy: 3, move: 3 }, FROM = { copy: [2, 2], move: [2, 5] }, WAIT = [1000, 1000, 1300, 1000, 1300, 1500, 1300, 1700, 1900, 2500, 2500, 1600];
    let cur = 11, t = 0;
    const put = (n, i, y) => { n.style.setProperty('--i', i); n.style.setProperty('--y', y) };
    const set = n => {
      const s = D[n]; cur = n;
      for (const [k, e] of Object.entries(N)) {
        if (k === 'bin') { e.classList.toggle('sang', n === 9); continue }
        const r = s.t.indexOf(k), b = (s.b || []).indexOf(k), here = r >= 0 || b >= 0, was = e.classList.contains('co');
        if (here) {
          if (!was) { const f = FROM[k] || [IND[k], r - .35]; e.style.transition = 'none'; e.classList.remove('het'); put(e, ...f); void e.offsetWidth; e.style.transition = '' }
          put(e, b >= 0 ? 1 : IND[k], b >= 0 ? 7.45 + b : r);
        }
        e.classList.toggle('co', here); e.classList.toggle('het', s.gone === k); e.classList.toggle('sang', s.f === k && s.gone !== k); e.classList.toggle('roi', b >= 0 && s.f !== k);
      }
      cay.classList.toggle('ngan-ten', !!s.short || n < 4);
      if (!img.src.endsWith(`${s.a}.webp`)) { img.src = `assets/ev/${s.a}.webp`; still || img.animate([{ opacity: .15, transform: 'scale(1.035)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'ease-out' }) } img.alt = `Ảnh chụp màn hình bước ${n + 1}: ${s.h}`;
      cap.innerHTML = `<h3>${s.g ? `<time>${s.g}</time>` : ''}${n + 1}. ${s.h}</h3><p>${s.p}</p>`;
      cap.className = n === 9 || n === 10 ? 'xoa' : n === 11 ? 'cuu' : ''; dem.textContent = `${n + 1} / 12`;
      th.forEach((b, i) => { i === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); b.classList.toggle('qua', i < n || (i === n && !chay)) });
    };
    // the film: runs while it is on screen, stops when it leaves, every step is a place on the time bar
    let chay = false, vach = null, thay = false, tay = false;
    const hien = () => { may.classList.toggle('dang-chay', chay); may.classList.toggle('het-phim', !chay && cur === 11); play.setAttribute('aria-label', chay ? 'Dừng' : cur === 11 ? 'Xem lại' : 'Phát') };
    const stop = () => { clearTimeout(t); chay = false; vach?.cancel(); vach = null; hien() };
    const buoc = n => { chay = true; set(n); hien(); vach?.cancel(); vach = $('i', th[n]).animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: WAIT[n], fill: 'forwards' }); t = setTimeout(() => { if (n < 11) buoc(n + 1); else { stop(); set(11) } }, WAIT[n]) };
    const phat = n => { stop(); tay = false; buoc(n) };
    play.addEventListener('click', () => { if (chay) { stop(); set(cur); tay = true } else phat(cur === 11 ? 0 : cur) });
    $('.phat-lon').addEventListener('click', () => phat(cur === 11 ? 0 : cur));
    $('.tua').addEventListener('click', () => { may.scrollIntoView({ block: 'center', behavior: still ? 'instant' : 'smooth' }); phat(8) });
    th.forEach((b, i) => b.addEventListener('click', () => { stop(); tay = true; set(i); hien() }));
    ke.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); stop(); tay = true; set(Math.max(0, Math.min(11, cur + d))); hien() } });
    if (still) { set(11); hien() } else {
      set(0); hien(); let dau = true;
      new IntersectionObserver(x => { const g = x[x.length - 1]; thay = g.intersectionRatio >= .45; if (thay && dau) { dau = false; D.forEach(s => new Image().src = `assets/ev/${s.a}.webp`); if (!tay && !chay) buoc(0) } else if (!thay && chay) { stop() } else if (thay && !chay && !tay && cur < 11 && !dau) buoc(cur) }, { threshold: [0, .45] }).observe(may);
    }
  }

  /* Exercise 2: a dot and its row are the same thing. */
  const troi = $('.troi');
  if (troi) $$('[data-n]').forEach(e => {
    const pair = $$(`[data-n="${e.dataset.n}"]`), go = on => () => { troi.classList.toggle('soi', on); pair.forEach(p => p.classList.toggle('on', on)) };
    e.addEventListener('pointerenter', go(true)); e.addEventListener('pointerleave', go(false));
  });

  /* Exercise 3: the giant title is the word count of the prompt on stage. */
  const pr = $('#pr');
  if (pr) {
    const P = JSON.parse(pr.textContent), out = $('.loi-nhac'), dem = $('.so-to'), ing = $$('.tp li'), nx = $('.nx'); let a = 1, c = 0, id = 0;
    const count = t => t.split(/[\s–]+/).filter(w => /[\p{L}\d]/u.test(w) && !/^\(\d\)$/.test(w)).length;
    // the stored answer that belongs to the prompt on stage
    const TL = $$('[data-tl]'), NX = [['Gộp tất cả vào một đoạn. Đủ ý, nhưng khó tách để ghi nhớ.', 'Đúng ba ý, mỗi ý có tên riêng.', 'Đủ ba bước, có bản tóm tắt và lý do từng luận điểm quan trọng.'], ['Nói cả vật lý lẫn lý thuyết thông tin, có hai công thức chưa giải thích kỹ.', 'Ba ví dụ quen thuộc, không có công thức nào.', 'Đúng ba phần, ba cặp trước và sau, nói bằng giọng thầy giáo.'], ['15 câu, tự đoán là lớp 9 hoặc lớp 11. Đáp án không kèm lý do.', 'Đúng 10 câu, chia ba mức độ, có đáp án.', 'Đúng 12 câu, câu nào cũng có đáp án và giải thích.']];
    const traLoi = () => { const k = a * 3 + c, cuon = $('.tl-cuon'); TL.forEach(x => x.hidden = +x.dataset.tl !== k); cuon.scrollTop = 0; $('.nhan-xet').textContent = NX[a][c]; $('.tl-ten').textContent = P[a].ten + ', ' + ['cơ bản', 'cải tiến', 'nâng cao'][c]; $('.tl-dem').textContent = TL[k].textContent.trim().split(/\s+/).length.toLocaleString('vi') + ' chữ' };
    const draw = () => {
      const v = P[a].cap[c]; let n = 0; out.dataset.cap = c;
      out.innerHTML = v.t.map(([k, t]) => k ? `<span class="them" data-k="${k}" style="--n:${n++}">${t}</span>` : `<span>${t}</span>`).join(' ');
      const to = count(v.t.map(x => x[1]).join(' ')), was = +dem.textContent || 0, t0 = performance.now(), me = ++id;
      const tick = t => { if (me !== id) return; const p = Math.min(1, Math.max(0, (t - t0) / 700)); dem.textContent = Math.round(was + (to - was) * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(tick) }; still ? dem.textContent = to : requestAnimationFrame(tick);
      $$('.kinh3 small').forEach((s, i) => s.textContent = count(P[a].cap[i].t.map(x => x[1]).join(' ')) + ' chữ');
      ing.forEach(l => l.classList.toggle('co', v.t.some(x => x[0] === l.dataset.k))); nx.textContent = v.n; traLoi();
      $$('.tac button').forEach(b => b.setAttribute('aria-selected', +b.dataset.v === a)); $$('.cap button').forEach(b => b.setAttribute('aria-selected', +b.dataset.v === c));
    };
    $$('.tac button').forEach(b => b.onclick = () => { a = +b.dataset.v; draw() }); $$('.cap button').forEach(b => b.onclick = () => { c = +b.dataset.v; draw() });
    $$('.chon').forEach(g => g.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const B = $$('button', g), b = B[(B.indexOf(document.activeElement) + d + B.length) % B.length]; b.focus(); b.click() }));
    ing.forEach(l => { l.addEventListener('pointerenter', () => { if (l.classList.contains('co')) { out.classList.add('soi'); $$('.them', out).forEach(s => s.classList.toggle('on', s.dataset.k === l.dataset.k)) } }); l.addEventListener('pointerleave', () => out.classList.remove('soi')) });
    draw();
    // shown once by itself: the same request grows from three words to its full length; any touch takes over
    if (!still) { let k = 0; const buoc = () => { c = ++k; draw(); if (k < 2) t = setTimeout(buoc, 3600) }; let t = setTimeout(buoc, 2600); ['pointerdown', 'keydown', 'click', 'wheel'].forEach(n => addEventListener(n, () => clearTimeout(t), { once: true, signal: tat.signal })) }
  }

  /* Exercise 5: before and after. Drag, arrow keys, or glide to one side with the two buttons. */
  $$('.keo').forEach(k => {
    const inp = $('input', k), hop = k.closest('.truoc-sau'), nut = $$('.hai [data-v]', hop); let r = 0, tay = false;
    const dat = v => { k.style.setProperty('--v', v + '%'); k.classList.toggle('it-truoc', v < 16); k.classList.toggle('it-sau', v > 84); nut.forEach(b => b.setAttribute('aria-pressed', Math.abs(v - b.dataset.v) < 1)) };
    const luot = (den, ms, xong) => { cancelAnimationFrame(r); const tu = +inp.value, t0 = performance.now(); if (still) { inp.value = den; return dat(den) } const b = t => { const u = Math.min(1, Math.max(0, (t - t0) / ms)), e = u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2, v = tu + (den - tu) * e; inp.value = v; dat(v); if (u < 1) r = requestAnimationFrame(b); else xong && xong() }; r = requestAnimationFrame(b) };
    inp.step = 'any'; dat(50);
    inp.addEventListener('keydown', e => { const d = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[e.key]; if (d) { e.preventDefault(); tay = true; cancelAnimationFrame(r); inp.value = Math.max(0, Math.min(100, +inp.value + d)); dat(+inp.value) } });
    inp.addEventListener('input', () => { tay = true; cancelAnimationFrame(r); dat(+inp.value) });
    nut.forEach(b => b.addEventListener('click', () => { tay = true; luot(+b.dataset.v, 750) }));
    $('.phong', hop)?.addEventListener('click', e => { const [s, t] = $$('img', k); moXem([[t, 'Trước. ' + t.alt], [s, 'Sau. ' + s.alt]].map(([g, c]) => ({ src: g.src, nho: g.src, alt: g.alt, chu: c })), 0, e.currentTarget) });
    if (!still) new IntersectionObserver((x, o) => { if (x[0].isIntersecting) { o.disconnect(); if (!tay) luot(74, 700, () => luot(28, 1000, () => luot(50, 700))) } }, { threshold: .5 }).observe(k);
  });

  /* Picture viewer: an arched frame, a name plate, and a shelf of small pictures. */
  const vomNut = d => `<svg viewBox="0 0 60 92" aria-hidden="true"><path d="M2 90V34Q4 14 30 2Q56 14 58 34V90Z"/><path class="tr2" d="M8 84V36Q10 20 30 10Q50 20 52 36V84Z"/><path class="mt" d="${d < 0 ? 'M35 40L23 53L35 66' : 'M25 40L37 53L25 66'}"/></svg>`,
    thoiNut = p => `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 2L58 30L30 58L2 30Z"/><path class="tr2" d="M30 9L51 30L30 51L9 30Z"/><path class="mt" d="${p}"/></svg>`,
    goc = '<svg viewBox="0 0 70 70" aria-hidden="true"><path d="M1 69V22Q1 1 22 1H69"/><path d="M8 69V26Q8 8 26 8H69"/><circle cx="19" cy="19" r="4"/><path d="M19 15C13 9 17 4 19 3C21 4 25 9 19 15M15 19C9 13 4 17 3 19C4 21 9 25 15 19M23 19C29 25 33 22 35 19C33 16 29 13 23 19M19 23C25 29 22 33 19 35C16 33 13 29 19 23"/></svg>';
  function moXem(ds, i, tu) {
    const d = document.createElement('dialog'), nhieu = ds.length > 1; d.className = 'xem-lon'; d.setAttribute('aria-label', 'Xem ảnh lớn');
    d.innerHTML = `<div class="tren"><span class="dem-anh" aria-live="polite"></span><button class="to-ra" aria-label="Phóng to thêm" aria-pressed="false">${thoiNut('M30 22V38M22 30H38')}</button><button class="dong-lai" aria-label="Đóng">${thoiNut('M24 24L36 36M36 24L24 36')}</button></div>
<div class="giua">${nhieu ? `<button class="lui" aria-label="Ảnh trước">${vomNut(-1)}</button><button class="toi-sau" aria-label="Ảnh sau">${vomNut(1)}</button>` : ''}<figure class="khung-anh"><div class="cuon"><img alt=""></div>${goc.repeat(4)}</figure></div>
<div class="bien"><p></p></div>${nhieu ? `<div class="ke-anh">${ds.map((x, n) => `<button aria-label="Ảnh ${n + 1}"><img src="${x.nho}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}`;
    const im = $('.cuon img', d), cuon = $('.cuon', d), giua = $('.giua', d), dem = $('.dem-anh', d), zo = $('.to-ra', d), ke = $$('.ke-anh button', d); let to = false, W = 0, H = 0, dat = 0;
    const vua = () => {
      if (!im.naturalWidth) return; const hep = innerWidth < 821, a = giua.clientWidth - (hep ? 28 : nhieu ? 230 : 90), b = giua.clientHeight - 36, f = Math.min(a / im.naturalWidth, b / im.naturalHeight, 1.7);
      W = im.naturalWidth * f; H = im.naturalHeight * f; cuon.style.width = W + 'px'; cuon.style.height = H + 'px';
      const k = to ? Math.max(2, hep ? 2.4 : Math.min(3, 900 / W)) : 1; if (to && im.naturalHeight > im.naturalWidth) { cuon.style.width = Math.min(a, W * k) + 'px' } im.style.width = W * k + 'px';
    };
    const phong = (on, x = .5, y = .5) => { to = on; d.classList.toggle('dang-to', on); zo.setAttribute('aria-pressed', on); zo.setAttribute('aria-label', on ? 'Thu nhỏ' : 'Phóng to thêm'); vua(); if (on) { cuon.scrollLeft = im.offsetWidth * x - cuon.clientWidth / 2; cuon.scrollTop = im.offsetHeight * y - cuon.clientHeight / 2 } };
    const show = (n, huong = 0) => {
      i = (n + ds.length) % ds.length; const x = ds[i], luot = ++dat; if (to) phong(false); im.alt = x.alt; im.src = x.src; $('.bien p', d).textContent = x.chu; dem.textContent = nhieu ? `${i + 1} / ${ds.length}` : '';
      const xong = () => { if (luot !== dat) return; vua(); if (huong && !still) im.animate([{ opacity: 0, transform: `translateX(${huong * 34}px)` }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' }) }; im.complete && im.naturalWidth ? xong() : im.onload = xong;
      ke.forEach((b, m) => m === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); const b = ke[i]; if (b) b.parentNode.scrollTo({ left: b.offsetLeft - b.parentNode.clientWidth / 2 + b.offsetWidth / 2, behavior: still || !huong ? 'auto' : 'smooth' });
    };
    const dong = () => { if (still) return d.close(); d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'forwards' }).onfinish = () => d.close() };
    $('.dong-lai', d).onclick = dong; zo.onclick = () => phong(!to); if (nhieu) { $('.lui', d).onclick = () => show(i - 1, -1); $('.toi-sau', d).onclick = () => show(i + 1, 1); ke.forEach((b, m) => b.onclick = () => m !== i && show(m, m > i ? 1 : -1)) }
    d.addEventListener('keydown', e => { if (nhieu && !to && e.key === 'ArrowRight') show(i + 1, 1); if (nhieu && !to && e.key === 'ArrowLeft') show(i - 1, -1); if (e.key === '+' || e.key === '=') phong(true); if (e.key === '-') phong(false) });
    d.addEventListener('cancel', e => { e.preventDefault(); dong() }); giua.addEventListener('click', e => { if (e.target === giua) dong() });
    // drag to move when enlarged, swipe to turn when not, tap to enlarge
    let p0 = null; cuon.addEventListener('pointerdown', e => { p0 = { x: e.clientX, y: e.clientY, l: cuon.scrollLeft, t: cuon.scrollTop, d: 0 }; if (e.pointerType === 'mouse') { e.preventDefault(); cuon.setPointerCapture(e.pointerId) } });
    cuon.addEventListener('pointermove', e => { if (!p0) return; p0.d = Math.max(p0.d, Math.hypot(e.clientX - p0.x, e.clientY - p0.y)); if (to && e.pointerType === 'mouse') { cuon.scrollLeft = p0.l - e.clientX + p0.x; cuon.scrollTop = p0.t - e.clientY + p0.y } });
    cuon.addEventListener('pointerup', e => { if (!p0) return; const x = e.clientX - p0.x, y = e.clientY - p0.y, xa = p0.d; p0 = null; if (xa < 7) { const r = im.getBoundingClientRect(); phong(!to, (e.clientX - r.x) / r.width, (e.clientY - r.y) / r.height) } else if (!to && nhieu && Math.abs(x) > 45 && Math.abs(x) > Math.abs(y)) show(i + (x < 0 ? 1 : -1), x < 0 ? 1 : -1) }); cuon.addEventListener('pointercancel', () => p0 = null);
    addEventListener('resize', vua); d.addEventListener('close', () => { removeEventListener('resize', vua); document.documentElement.style.overflow = ''; d.remove(); tu?.focus({ preventScroll: true }) });
    document.body.append(d); document.documentElement.style.overflow = 'hidden'; d.showModal(); show(i);
    if (!still) { d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 }); $('.khung-anh', d).animate([{ transform: 'translateY(26px) scale(.94)' }, { transform: 'none' }], { duration: 460, easing: 'cubic-bezier(.16,.8,.24,1)' }) }
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('.mo'); if (!b) return; const nhom = b.closest('.tuong,.cap-anh,.tin,.doi-anh,.ds,.loc ol'), all = nhom ? $$('.mo', nhom) : [b];
    moXem(all.map(m => { const g = $('img', m), nho = g.currentSrc || g.src, c = b.closest('.ke') ? '' : m.closest('figure')?.querySelector('figcaption')?.textContent.replace(/\s*Bấm để.*$/, ''); return { src: m.dataset.lon || nho, nho, alt: g.alt, chu: m.dataset.chu || c || g.alt || (m.getAttribute('aria-label') || '').replace(/^Phóng to:? ảnh/, 'Ảnh') } }), all.indexOf(b), b);
  });
}

/* nút lật bộ slide Bài 5 */
(() => { const d = document.querySelector('.bo-slide .ds'); if (!d) return; const m = [...d.children], n = document.createElement('div'); n.className = 'lat';
  n.innerHTML = '<button aria-label="Slide trước">‹</button><span aria-live="polite"></span><button aria-label="Slide sau">›</button>'; d.after(n); const [a, c] = n.querySelectorAll('button'), o = n.querySelector('span');
  const x = i => m[i].offsetLeft - m[0].offsetLeft, max = () => d.scrollWidth - d.clientWidth;
  const dang = () => { if (d.scrollLeft >= max() - 4) return m.length - 1; let k = 0; m.forEach((_, i) => { if (Math.abs(x(i) - d.scrollLeft) < Math.abs(x(k) - d.scrollLeft)) k = i; }); return k; };
  const ve = () => { const k = dang(); o.textContent = k + 1 + ' / ' + m.length; a.disabled = k === 0; c.disabled = k === m.length - 1; };
  const di = b => d.scrollTo({ left: Math.min(x(Math.max(0, Math.min(m.length - 1, dang() + b))), max()), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  a.onclick = () => di(-1); c.onclick = () => di(1); d.addEventListener('scroll', ve, { passive: true }); addEventListener('resize', ve); ve(); })();
