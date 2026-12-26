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
// ===== bàn đọc báo của bài 7B: mặt bàn gỗ, tấm da, bút, hoa. Khung 900 x 650; hai tờ báo và kính lúp là HTML, đặt ở web-ma/bai-7.css =====
const banBao=(W=900,H=650)=>{const S1='#C5B5B6',D='#0F1216';let o=`<defs><linearGradient id="p7a" x2=".5" y2="1"><stop stop-color="#33232a"/><stop offset=".55" stop-color="#241a1d"/><stop offset="1" stop-color="#1B1211"/></linearGradient><linearGradient id="p7b" x2=".3" y2="1"><stop stop-color="#402533"/><stop offset="1" stop-color="#22040D"/></linearGradient><radialGradient id="p7c" cx=".5" cy=".3" r=".75"><stop stop-color="#F2EDEE" stop-opacity=".2"/><stop offset=".55" stop-color="#C5B5B6" stop-opacity=".06"/><stop offset="1" stop-color="#0F1216" stop-opacity=".5"/></radialGradient><linearGradient id="p7d" x2="0" y2="1"><stop stop-color="#F2EDEE"/><stop offset=".4" stop-color="#8d7f86"/><stop offset="1" stop-color="#22040D"/></linearGradient><filter id="p7e" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter><clipPath id="p7f"><rect x="8" y="10" width="${W-16}" height="${H-32}" rx="9"/></clipPath></defs>`;
// cạnh bàn dày phía dưới, mặt bàn ghép ván
o+=`<rect x="8" y="24" width="${W-16}" height="${H+4}" rx="10" fill="#0a0c0f"/><rect x="8" y="20" width="${W-16}" height="${H+2}" rx="10" fill="#2b1c22" stroke="${S1}" stroke-opacity=".5"/><rect x="8" y="10" width="${W-16}" height="${H-32}" rx="9" fill="url(#p7a)" stroke="${S1}" stroke-opacity=".75" stroke-width="1.4"/><g clip-path="url(#p7f)">`;
const r=hat(23);for(let y=10;y<H-22;y+=77){o+=`<path d="M8 ${y}H${W-8}" stroke="${D}" stroke-width="2.4"/><path d="M8 ${y+2}H${W-8}" stroke="${S1}" stroke-opacity=".16"/>`;for(let i=0;i<5;i++){const a=y+8+r()*60,b=r()*8;o+=`<path d="M8 ${f1(a)}C260 ${f1(a-b)} 480 ${f1(a+b)} ${W-8} ${f1(a-b*.4)}" fill="none" stroke="${S1}" stroke-opacity="${(.03+r()*.06).toFixed(2)}"/>`}}
// tấm da lót bàn có đường chỉ và góc hoa
o+=`</g><rect x="34" y="38" width="${W-68}" height="${H-88}" rx="6" transform="translate(3 6)" fill="${D}" fill-opacity=".6" filter="url(#p7e)"/><rect x="34" y="38" width="${W-68}" height="${H-88}" rx="6" fill="url(#p7b)" stroke="${S1}" stroke-opacity=".55"/><rect x="44" y="48" width="${W-88}" height="${H-108}" rx="3" fill="none" stroke="${S1}" stroke-opacity=".4" stroke-dasharray="7 4"/>`;
// bút máy
o+=`<g transform="translate(${W/2} 82) rotate(94)"><path d="M-40 7H88" stroke="${D}" stroke-opacity=".6" stroke-width="13" filter="url(#p7e)"/><path d="M-46 -5H34L44 -3.4V3.4L34 5H-46Q-50 0 -46 -5Z" fill="url(#p7d)" stroke="${S1}" stroke-opacity=".6" stroke-width=".7"/><path d="M44 -3.4L64 -5.4L88 0L64 5.4L44 3.4Z" fill="${S1}" stroke="${D}" stroke-width=".8"/><path d="M64 0H86" stroke="${D}"/><path d="M30 -5.4V5.4" stroke="#F2EDEE" stroke-width="2.4"/></g>`;
// mép bàn chạm dãy vòm nhỏ, cạnh sau bàn bắt sáng trăng
const n=Math.round((W-40)/38),b=(W-40)/n;for(let i=0;i<n;i++)o+=`<path d="${vom(22+i*b,H+4,b-4)}V${H+17}H${f1(22+i*b)}Z" fill="#22040D" stroke="${S1}" stroke-opacity=".55"/>`;
return o+`<rect x="8" y="10" width="${W-16}" height="${H-32}" rx="9" fill="url(#p7c)"/><path d="M18 11H${W-18}" stroke="#F2EDEE" stroke-opacity=".8" stroke-width="2"/>`};
// dãy năm cửa sổ sau bàn, cao HC tính từ mép bàn; trăng ở ô thứ tư (vẽ riêng khi trong phim)
const cuaBan=(W=900,HC=140,trang=1)=>{const n=5,a=W*.94/n,x0=W*.03,s=f1(-HC+8+.866*(a-12))*1,mx=x0+3*a+a*.5,my=-HC*.5;let o='';for(let i=0;i<n;i++)o+=cuaTrang('p7w'+i,x0+i*a+6,s,a-12,14,{sg:[.16,.26,.42,.62,.42][i],m:trang&&i===3?[f1(mx),f1(my),f1(a*.13)]:null,hoa4:i!==3,vien:W/130,o:[.45,.65,.85,1,.75][i]});
return{svg:o+`<path d="M${x0-8} 8H${W-x0+8}" stroke="#C5B5B6" stroke-opacity=".5"/>`,mx,my,r:a*.13,o:vom(x0+3*a+6,s,a-12)+`V14H${f1(x0+3*a+6)}Z`}};
// bóng song cửa in xuống bàn và báo: chỗ ngoài ô kính tối đi một chút, chữ vẫn đọc rõ
const bongCua=(W,H,id,a=.2)=>{const k=W/900;let d='M-900 -900H2400V2200H-900Z';for(const i of[0,1,2]){const x=60+i*262;for(const q of[0,1])d+=vom(x+q*112,300,104)+`V1300H${x+q*112}Z`;d+=`M${x+108} 98a34 34 0 1 1 -.1 0Z`}return`<defs><filter id="${id}f" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="${f1(6*k+1.5)}"/></filter><clipPath id="${id}c"><rect x="8" y="10" width="${W-16}" height="${H-32}" rx="9"/></clipPath></defs><g clip-path="url(#${id}c)"><path d="${d}" transform="translate(${f1(150*k)} ${f1(-60*k)}) scale(${k.toFixed(3)}) rotate(12) skewX(-14)" fill="#22040D" fill-opacity="${a}" fill-rule="evenodd" filter="url(#${id}f)"/></g>`};
// ảnh trên mặt báo: cùng một toà tháp, cùng một vầng trăng; tờ trái mây che, tờ phải sáng rõ
const anhBao=i=>{const r=hat(41),k=['#22040D','#402533'][i];let o=`<svg viewBox="0 0 360 84" preserveAspectRatio="xMidYMid slice"><rect width="360" height="84" fill="${i?'#a8979b':'#4d3340'}"/><circle cx="252" cy="26" r="13" fill="#F2EDEE" fill-opacity="${i?1:.7}"/>`;if(i)o+=`<circle cx="252" cy="26" r="26" fill="#F2EDEE" fill-opacity=".25"/>`;else o+=`<path d="M206 36Q226 24 244 32Q262 22 280 32Q296 30 306 40Q262 46 206 36Z" fill="#22040D" fill-opacity=".8"/>`;
let d='M0 84';for(let q=0;q<360;){const a=12+r()*22;d+=`V${f1(84-16-r()*24)}H${f1(q+a)}`;q+=a}return o+`<path d="${d}V84Z" fill="${k}"/><path d="M160 84V42H165V28H170V20L175 6L180 20V28H185V42H190V84Z" fill="${i?'#22040D':'#0F1216'}"/></svg>`};
$('#vien').innerHTML=dai(0,2640,0);

/* Bài 7B: bàn đọc báo. Kính lúp phóng to thật: bên trong là bản sao của hai tờ báo, dời ngược chiều với kính */
{const H=document.querySelector('.k7'),B=H.querySelector('.ban7'),A=s=>[...H.querySelectorAll(s)],PH=A('.phim7'),TIN=A('.tin7'),MAT=H.querySelector('.mat7'),K=H.querySelector('.kinh7'),TR=K.querySelector('.trong7'),nhe=matchMedia('(prefers-reduced-motion:reduce)').matches,NHO=.5,NGHI=[.5,.912,NHO,2];
  H.querySelector('.ve7').innerHTML=`<svg viewBox="0 0 900 650">${cuaBan().svg}${banBao()}${day(0,'M10 640C70 628 70 590 128 604S196 640 236 622',[[.05,30],[.5,22],[.95,14]],25)}</svg>`;A('.anh7').forEach((e,i)=>e.innerHTML=anhBao(i));
  {const l=document.createElement('div');l.className='ve7';l.innerHTML=`<svg viewBox="0 0 900 650">${bongCua(900,650,'p7s')}</svg>`;MAT.after(l)}
  const sao=MAT.cloneNode(true);sao.className='mat7 sao7';TR.append(sao);let lan=0,AN=[],o=[...NGHI];
  // p = [ngang, dọc, cỡ kính, độ phóng]: kính dời tới p, bản sao bên trong dời ngược lại
  const kinh=([x,y,c=1,z=1.7])=>{const w=B.clientWidth,h=B.clientHeight,a=TR.clientWidth/2,b=TR.clientHeight/2;return[`translate(${(x*w-a).toFixed(1)}px,${(y*h-b).toFixed(1)}px) scale(${c})`,`translate(${(a-x*w*z).toFixed(1)}px,${(b-y*h*z).toFixed(1)}px) scale(${z})`]};
  const dung=p=>{o=p;const k=kinh(p);K.style.transform=k[0];sao.style.width=B.clientWidth+'px';sao.style.height=B.clientHeight+'px';sao.style.transform=k[1]};
  const noi=()=>{const m=new DOMMatrix(getComputedStyle(K).transform),n=new DOMMatrix(getComputedStyle(sao).transform);return[(m.e+TR.clientWidth/2)/B.clientWidth,(m.f+TR.clientHeight/2)/B.clientHeight,m.a,n.a]};
  // mỗi từ được tô là một chỗ dừng: kính đặt giữa từ, độ phóng vừa đủ để cả cụm nằm trọn trong kính
  const duong=(i,j)=>{const b=B.getBoundingClientRect();return[...MAT.children[i].querySelectorAll('mark')].filter(x=>x.dataset.j.split(' ').includes(''+j)).map(x=>{const r=x.getBoundingClientRect();return[(r.x+r.width/2-b.x)/b.width,(r.y+r.height/2-b.y)/b.height,1,Math.min(1.7,TR.clientWidth*.87/r.width)]})};
  const di=ds=>{const D=ds.at(-1).t,E='cubic-bezier(.45,0,.25,1)',f=n=>ds.map(d=>({transform:kinh(d.p)[n],offset:d.t/D,easing:E}));AN=[K.animate(f(0),{duration:D}),sao.animate(f(1),{duration:D})]};
  // tg: lúc kính tới từng từ (ms), để từ sáng lên đúng khi kính soi tới
  const to=(j,tg)=>{for(const M of[MAT,sao])[...M.children].forEach((P,i)=>{let n=0;for(const x of P.querySelectorAll('mark')){const co=x.dataset.j.split(' ').includes(''+j);if(co)x.style.setProperty('--d',(tg?tg[i][Math.min(n++,tg[i].length-1)]:0)+'ms');x.classList.toggle('to7',co)}})};
  const chon=(j,dien=true)=>{const l=++lan,p0=noi();PH.forEach(p=>p.setAttribute('aria-pressed',+p.dataset.j===j));TIN.forEach(t=>t.classList.toggle('hien',+t.dataset.k===j));AN.forEach(a=>a.cancel());
    if(!dien||nhe){to(j);return}
    // xóa nét tô cũ ngay; kính nhấc lên (to ra), soi tờ trái rồi tờ phải, xong đặt xuống (nhỏ lại)
    const ds=[{p:p0,t:0}],tg=[[],[]];let t=0;for(const i of[0,1]){const D=duong(i,j);D.forEach((p,k)=>{t+=k?600:950;ds.push({p,t});tg[i].push(t-380);t+=D.length>1?350:800;ds.push({p,t})})}ds.push({p:NGHI,t:t+1000});
    B.classList.add('xoa7');to(-1);B.offsetWidth;B.classList.remove('xoa7');to(j,tg);di(ds)};
  PH.forEach((p,i)=>{p.addEventListener('click',()=>chon(+p.dataset.j));p.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1,ArrowDown:2,ArrowUp:-2}[e.key];if(!d)return;e.preventDefault();const n=PH[(i+d+PH.length)%PH.length];n.focus();n.click()})});
  dung(NGHI);new ResizeObserver(()=>{AN.forEach(a=>a.cancel());dung(NGHI)}).observe(B);chon(1,false)}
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
