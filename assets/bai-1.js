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
// ===== tủ hồ sơ của bài 1: hai ngăn kéo mở, giỏ rác bên cạnh, cửa sổ có trăng. Khung 900 x 650, chỗ đặt giấy trùng số trong web-ma/bai-1.js =====
const tuTep=()=>{const VW=900,VH=650,D='#0F1216',S1='#C5B5B6',X=70,R=610,fy=548;
let o=`<defs><radialGradient id="p1a" gradientUnits="userSpaceOnUse" cx="450" cy="340" r="500"><stop offset=".6" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="p1m" maskUnits="userSpaceOnUse" x="0" y="0" width="900" height="650"><rect width="900" height="650" fill="url(#p1a)"/></mask><linearGradient id="p1b" x2="0" y2="1"><stop stop-color="#573846"/><stop offset=".5" stop-color="#402533"/><stop offset="1" stop-color="#22040D"/></linearGradient><linearGradient id="p1c" x2="1"><stop stop-color="#2b1c22"/><stop offset=".5" stop-color="#1f1518"/><stop offset="1" stop-color="#1B1211"/></linearGradient><linearGradient id="p1d" x2="0" y2="1"><stop stop-color="#C5B5B6" stop-opacity=".5"/><stop offset="1" stop-color="#402533" stop-opacity=".45"/></linearGradient><linearGradient id="p1e" x2="0" y2="1"><stop stop-color="#080a0c"/><stop offset="1" stop-color="#1B1211"/></linearGradient><linearGradient id="p1f" gradientUnits="userSpaceOnUse" x1="748" y1="300" x2="690" y2="640"><stop stop-color="#C5B5B6" stop-opacity=".2"/><stop offset="1" stop-color="#C5B5B6" stop-opacity="0"/></linearGradient><linearGradient id="p1g" x2="0" y2="1"><stop stop-color="#F2EDEE"/><stop offset="1" stop-color="#C5B5B6"/></linearGradient><filter id="p1h" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="9"/></filter></defs><g mask="url(#p1m)"><path d="M0 0H900V${fy}H0Z" fill="#171216"/>`;
// tường ốp gỗ có vòm, phào chân tường
for(let i=0;i<13;i++)o+=`<path d="${vom(4+i*70,430,58)}V${fy-20}H${4+i*70}Z" fill="#131014" stroke="${S1}" stroke-opacity=".17"/>`;o+=`<path d="M0 ${fy-14}H900M0 ${fy}H900M0 352H900" stroke="${S1}" stroke-opacity=".3"/>`;
// sàn gỗ
o+=`<path d="M0 ${fy}H900V650H0Z" fill="#141013"/>`;for(let i=-9;i<=9;i++)o+=`<path d="M${450+i*62} ${fy}L${450+i*112} 650" stroke="${S1}" stroke-opacity=".13"/>`;for(const y of[566,592,628])o+=`<path d="M0 ${y}H900" stroke="${S1}" stroke-opacity=".08"/>`;
// cửa sổ
o+='</g>'+cuaTrang('p1w',664,214,182,330,{sg:.62,m:[790,170,21],vien:9,o:.95})+`<path d="M648 334H862V346H648Z" fill="#2b1c22" stroke="${S1}" stroke-opacity=".6"/><path d="M650 335H860" stroke="#F2EDEE" stroke-opacity=".7" stroke-width="1.6"/>`+tiaTrang('p1f',[[672,150],[842,200],[560,650],[250,650]],.34,12)+`<g fill="${S1}" fill-opacity=".13">`;for(const x of[0,1])o+=`<path d="M${690+x*62} 566L${742+x*62} 566L${706+x*70} 632L${640+x*70} 632Z"/>`;o+='</g>';
// tủ: bóng, mặt hông, thân, mái có dãy vòm
o+=`<ellipse cx="370" cy="608" rx="320" ry="17" fill="${D}" fill-opacity=".9" filter="url(#p1h)"/><path d="M${R} 104L${R+34} 122V584L${R} 604Z" fill="#110d10" stroke="${S1}" stroke-opacity=".35"/><path d="M${X} 100H${R}V604H${X}Z" fill="url(#p1c)" stroke="${S1}" stroke-opacity=".6"/>`;
o+=`<path d="M${X-16} 88H${R+16}L${R+4} 104H${X-4}Z" fill="#402533" stroke="${S1}" stroke-opacity=".75"/><path d="M${X-8} 78H${R+8}V88H${X-8}Z" fill="#2b1c22" stroke="${S1}" stroke-opacity=".6"/>`;
for(let i=0;i<9;i++){const a=X+2+i*59.8;o+=`<path d="${vom(a+4,76,50)}Z" fill="#22040D" stroke="${S1}" stroke-opacity=".65"/><circle cx="${f1(a+29)}" cy="58" r="6.5" fill="none" stroke="${S1}" stroke-opacity=".5"/>`}
for(const a of[X-3,340,R+3])o+=`<path d="M${a-7} 78V38L${a} 14L${a+7} 38V78Z" fill="#402533" stroke="${S1}" stroke-opacity=".75"/><path d="M${a-10} 38H${a+10}" stroke="${S1}" stroke-opacity=".7"/>`;
o+=`<path d="M${X-10} 582H${R+10}V604H${X-10}Z" fill="#2b1c22" stroke="${S1}" stroke-opacity=".6"/><path d="M${X+14} 118V576M${R-14} 118V576" stroke="${S1}" stroke-opacity=".18"/>`;
// hai ngăn: hốc tối, lòng ngăn, mặt ngăn nhô ra, biển tên, tay nắm
[[142,262,'ThucHanh_NguyenBaoHan',330],[354,474,'Tai Lieu',150]].forEach(([y,m,t,b],i)=>{o+=`<path d="M92 ${y}H588V${m+6}H92Z" fill="url(#p1e)" stroke="${S1}" stroke-opacity=".4"/><path d="M92 ${m-34}L80 ${m}H600L588 ${m-34}Z" fill="${D}"/><path d="M92 ${m-34}L80 ${m}M588 ${m-34}L600 ${m}" stroke="${S1}" stroke-opacity=".6" stroke-width="2"/>`;
 o+=`<path d="M84 ${m+84}H596L590 ${m+100}H90Z" fill="${D}" fill-opacity=".75"/><path d="M78 ${m}H602V${m+84}H78Z" fill="url(#p1b)" stroke="${S1}" stroke-opacity=".85" stroke-width="1.4"/><path d="M88 ${m+10}H592V${m+74}H88Z" fill="none" stroke="${S1}" stroke-opacity=".28"/><path d="M78 ${m+1}H602" stroke="#F2EDEE" stroke-opacity=".75" stroke-width="2"/>`;
 o+=`<g class="bien1${i?' con':''}"><path d="M${340-b/2-14} ${m+13}H${340+b/2+14}V${m+49}H${340-b/2-14}Z" fill="url(#p1g)" stroke="${D}"/><text x="340" y="${m+40}" text-anchor="middle" font-family="'Be Vietnam Pro',sans-serif" font-size="26" fill="#22040D">${t}</text></g><path d="M308 ${m+59}Q340 ${m+78} 372 ${m+59}" fill="none" stroke="${D}" stroke-width="8"/><path d="M308 ${m+58}Q340 ${m+76} 372 ${m+58}" fill="none" stroke="${S1}" stroke-width="3.4"/>`});
// trăng từ bên phải: tủ sáng dần về phía cửa sổ, mép phải và chóp nhọn viền bạc
o+=`<defs><linearGradient id="p1n" x2="1" y2=".25"><stop stop-color="${D}" stop-opacity=".42"/><stop offset=".5" stop-color="${D}" stop-opacity="0"/><stop offset="1" stop-color="${S1}" stop-opacity=".16"/></linearGradient></defs><path d="M${X} 100H${R}V604H${X}Z" fill="url(#p1n)"/><path d="M${R} 104V604M${R+16} 88L${R+4} 104M${R+8} 78V88M${R+34} 122V584" stroke="#F2EDEE" stroke-opacity=".85" stroke-width="2"/><path d="M${X+30} 88H${R+16}" stroke="#F2EDEE" stroke-opacity=".55" stroke-width="1.5"/>`;for(const a of[X-3,340,R+3])o+=`<path d="M${a} 14L${a+7} 38V78" fill="none" stroke="#F2EDEE" stroke-opacity=".9" stroke-width="1.8"/>`;
o+=day(0,'M24 650C66 612 36 560 66 520S46 440 74 400',[[.06,26],[.46,20],[.95,13]],23);
// giỏ rác đan: lòng giỏ vẽ sau lưng giấy, thân giỏ vẽ trước
const cx=740,ry=430,rx=100,by=594,bx=70;o+=`<ellipse cx="${cx}" cy="${by+4}" rx="104" ry="15" fill="${D}" fill-opacity=".9" filter="url(#p1h)"/><ellipse cx="${cx}" cy="${ry}" rx="${rx}" ry="17" fill="#080a0c" stroke="${S1}" stroke-opacity=".8" stroke-width="3"/>`;
const than=`M${cx-rx} ${ry}Q${cx} ${ry+34} ${cx+rx} ${ry}L${cx+bx} ${by}Q${cx} ${by+22} ${cx-bx} ${by}Z`;let g=`<defs><clipPath id="p1i"><path d="${than}"/></clipPath><linearGradient id="p1k" x2="1"><stop stop-color="#1B1211"/><stop offset=".35" stop-color="#4a2f3b"/><stop offset="1" stop-color="#1B1211"/></linearGradient></defs><path d="${than}" fill="url(#p1k)"/><g clip-path="url(#p1i)" fill="none" stroke="${S1}" stroke-opacity=".42" stroke-width="1.5">`;
for(let i=-12;i<=12;i++)g+=`<path d="M${cx+i*17} 420L${cx+i*17+54} 620M${cx+i*17} 420L${cx+i*17-54} 620"/>`;
g+=`</g><path d="M${cx-rx} ${ry}Q${cx} ${ry+34} ${cx+rx} ${ry}" fill="none" stroke="#1B1211" stroke-width="13"/><path d="M${cx-rx} ${ry-4}Q${cx} ${ry+30} ${cx+rx} ${ry-4}" fill="none" stroke="${S1}" stroke-width="2.4"/><path d="M${cx-rx+2} ${ry+7}Q${cx} ${ry+41} ${cx+rx-2} ${ry+7}" fill="none" stroke="${S1}" stroke-opacity=".6"/><path d="M${cx-bx} ${by}Q${cx} ${by+22} ${cx+bx} ${by}" fill="none" stroke="${S1}" stroke-width="3"/><path d="M${cx-66} 496H${cx+66}V534H${cx-66}Z" fill="#F2EDEE" stroke="${D}"/><path d="M${cx-66} 496H${cx+66}V534H${cx-66}Z" fill="${S1}" fill-opacity=".5"/><text x="${cx}" y="524" text-anchor="middle" font-family="'Be Vietnam Pro',sans-serif" font-size="25" fill="#22040D">Thùng rác</text>`;
g+=`<path d="M${cx+20} ${ry+15}Q${cx+70} ${ry+12} ${cx+rx} ${ry-3}L${cx+bx+1} ${by-4}" fill="none" stroke="#F2EDEE" stroke-opacity=".8" stroke-width="2"/>`;return {nen:o,gio:g}};
$('#vien').innerHTML=dai(0,2640,0);

/* Bài 1: tủ hồ sơ. Mỗi phím đặt tủ về đúng lúc trước thao tác rồi cho tờ giấy làm thao tác đó */
{const H=document.querySelector('.k1'),T=H.querySelector('.tu1'),A=s=>[...H.querySelectorAll(s)],PH=A('[data-b]'),TIN=A('.tin1'),V=A('.ve1'),nhe=matchMedia('(prefers-reduced-motion:reduce)').matches,TT=tuTep(),svg=x=>`<svg viewBox="0 0 900 650">${x}</svg>`;
  V[0].innerHTML=svg(TT.nen);V[1].innerHTML=svg(TT.gio);const con=V[0].querySelector('.con'),C=Object.fromEntries(A('.to1').map(e=>[e.dataset.c,e]));
  // chỗ đặt giấy: x, y, phần khuất sau mặt ngăn, nghiêng, cỡ. Tờ giấy 214 x 150
  const CH={Ra:[108,156,44,-1.2,1],Rb:[352,160,48,1.4,1],Sa:[108,368,44,1,1],Sb:[352,372,48,-1.3,1],B:[633,338,46,-8,.84]},G='GhiChu.txt',Q='GhiChu<wbr>QuanTrong.txt',M='DiChuyen.txt',
  // tủ nhớ đang có tờ nào ở đâu (n: bản gốc, c: bản sao, m: DiChuyen.txt). CAN: chỉ chuẩn bị tờ mà thao tác cần, tờ khác để yên. SAU: tủ sau thao tác. "Tạo tệp" là làm lại từ đầu
  goc=['Ra',Q],CAN={5:()=>({}),6:t=>({...t,n:['Ra',G]}),8:t=>({...t,n:goc}),9:t=>({...t}),10:t=>({...t,n:t.c?t.n:goc,c:['Sa',Q]}),11:t=>({...t,m:['Sb',M]}),12:t=>({...t,n:t.c?t.n:goc,c:['B',Q]})},
  SAU={5:()=>({n:['Ra',G]}),6:t=>({...t,n:goc}),8:t=>({...t,c:['Sa',Q]}),9:t=>({...t,m:['Sb',M]}),10:t=>({...t,c:['B',Q]}),11:t=>({n:t.n,c:t.c}),12:t=>({...t,c:['Sa',Q]})};let tt={n:goc};
  const cat=h=>`inset(-90% -90% ${(h/1.5).toFixed(2)}% -90%)`,ngh=c=>`rotate(${c[3]}deg) scale(${c[4]})`,E='cubic-bezier(.45,0,.3,1)';let lan=0,buoc=0,AN=[];
  const ch=(e,k,o)=>{const a=e.animate(k,o);AN.push(a);return a.finished.catch(()=>{})},z=m=>new Promise(r=>setTimeout(r,m));
  const dat=(id,cho,ten)=>{const e=C[id],c=CH[cho];e.hidden=false;e.style.cssText=`left:${c[0]/9}%;top:${c[1]/6.5}%;clip-path:${cat(c[2])}`;e.firstChild.style.transform=ngh(c);if(ten!==undefined)e.querySelector('b').innerHTML=ten};
  const bay=(st)=>{for(const id in C){if(st[id])dat(id,...st[id]);else C[id].hidden=true}};
  const loe=n=>ch(H.querySelector(`.sang1[data-n=${n}]`),[{opacity:0},{opacity:1,offset:.35},{opacity:0}],{duration:900});
  const rung=()=>ch(V[1],[{transform:'none'},{transform:'rotate(1.6deg)',offset:.2},{transform:'rotate(-1.2deg)',offset:.45},{transform:'rotate(.6deg)',offset:.7},{transform:'none'}],{duration:520});
  // nhấc khỏi ngăn, bay vòng lên rồi thả xuống sau mặt ngăn kia
  const chuyen=(id,tu,den,d=1250,cao=60)=>{const k=T.clientWidth/900,a=CH[tu],b=CH[den],e=C[id],dx=(a[0]-b[0])*k,dy=(a[1]-b[1])*k,t=(x,y)=>`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`,r=e.firstChild,l=r.firstChild,roi=den==='B'?70:16;dat(id,den);
    ch(r,[{transform:ngh(a),easing:E},{transform:`translateY(${-cao*k}px) rotate(${(b[3]*2+(dx<0?9:-9)).toFixed(1)}deg) scale(1.04)`,offset:.48,easing:E},{transform:ngh(b)}],{duration:d});
    ch(l,[{transform:'perspective(700px)'},{transform:`perspective(700px) rotateX(-24deg) rotateY(${dx<0?26:-26}deg)`,offset:.45},{transform:'perspective(700px)'}],{duration:d,easing:'ease-in-out'});
    return ch(e,[{transform:t(dx,dy),clipPath:cat(a[2]),easing:'ease-out'},{transform:t(dx,dy-a[2]*k),clipPath:cat(0),offset:.2,easing:E},{transform:t(0,-(b[2]+roi)*k),clipPath:cat(0),offset:.74,easing:'ease-in'},{transform:t(0,-b[2]*k),clipPath:cat(0),offset:.74+.2*roi/(roi+b[2]),easing:'ease-out'},{transform:'none',clipPath:cat(b[2])}],{duration:d})};
  const nhac=async(id,cho,giua)=>{const k=T.clientWidth/900,h=CH[cho][2],e=C[id],F=[{transform:'none',clipPath:cat(h)},{transform:`translateY(${(-h-10)*k}px)`,clipPath:cat(0)}];await ch(e,F,{duration:300,easing:'ease-out',fill:'forwards'});await giua();return ch(e,[F[1],F[0]],{duration:320,easing:'ease-in-out',fill:'forwards'})};
  // tệp mới: tờ giấy trắng đặt vào ngăn trên, rồi tên được ghi lên. Dùng cho DiChuyen.txt
  const taoMoi=async(id,cho,ten,l,d=620,go=45)=>{const e=C[id],k=T.clientWidth/900,h=CH[cho][2],b=e.querySelector('b'),dau=ten.replace('.txt','');dat(id,cho,'');await ch(e,[{transform:`translateY(${-150*k}px) rotate(7deg)`,opacity:0,clipPath:cat(0)},{transform:`translateY(${(-h-6)*k}px)`,opacity:1,clipPath:cat(0),offset:.7,easing:'ease-in-out'},{transform:'none',opacity:1,clipPath:cat(h)}],{duration:d,easing:'ease-out'});
    for(let i=1;i<=dau.length;i++){if(l!==lan)return;b.innerHTML=`<mark>${dau.slice(0,i)}</mark>`;await z(go)}if(l===lan)b.innerHTML=ten};
  const DIEN={
    5:async()=>{const e=C.n,k=T.clientWidth/900,h=CH.Ra[2];loe('R');await ch(e,[{transform:`translateY(${-150*k}px) rotate(-7deg)`,opacity:0,clipPath:cat(0)},{transform:`translateY(${-h*k}px)`,opacity:1,clipPath:cat(0),offset:.72,easing:'ease-in-out'},{transform:'none',opacity:1,clipPath:cat(h)}],{duration:900,easing:'ease-out'})},
    6:async l=>{const b=C.n.querySelector('b'),dau='GhiChu',them='QuanTrong';b.innerHTML=G;await nhac('n','Ra',async()=>{for(let i=1;i<=them.length;i++){if(l!==lan)return;b.innerHTML=`${dau}<wbr><mark>${them.slice(0,i)}</mark>.txt`;await z(62)}await z(220)});if(l===lan){b.innerHTML=Q;loe('R')}},
    8:async(l,cu)=>{ // đã có bản sao: bản cũ nằm yên cho bản mới đè lên, hoặc chìm xuống đáy thùng rác
      if(cu){const m=C.c.cloneNode(true),c=CH[cu[0]],k=T.clientWidth/900;m.classList.add('ma1');m.style.cssText=`left:${c[0]/9}%;top:${c[1]/6.5}%;clip-path:${cat(c[2])}`;m.firstChild.style.transform=ngh(c);C.c.before(m);if(cu[0]==='B'){rung();ch(m,[{transform:'none',clipPath:cat(c[2])},{transform:`translateY(${130*k}px)`,clipPath:cat(c[2]+130)}],{duration:620,easing:'ease-in',fill:'forwards'})}}
      chuyen('c','Ra','Sa',1300,20).then(()=>A('.ma1').forEach(x=>x.remove()));await z(900);if(l===lan)loe('S')},
    9:async l=>{await taoMoi('m','Rb',M,l);if(l!==lan)return;loe('R');await z(420);if(l!==lan)return;chuyen('m','Rb','Sb',1250,50);await z(880);if(l===lan)loe('S')},
    10:async l=>{chuyen('c','Sa','B',1350,110);await z(1130);if(l===lan){rung();loe('B')}},
    11:async l=>{const e=C.m;dat('m','Sb',M);const k=T.clientWidth/900,h=CH.Sb[2];await ch(e,[{transform:'none',clipPath:cat(h)},{transform:`translateY(${(-h-26)*k}px)`,clipPath:cat(0)}],{duration:380,easing:'ease-out',fill:'forwards'});if(l!==lan)return;
      const la=e.querySelector('.la1'),v=e.firstChild,N=11;for(let i=0;i<N;i++){const s=la.cloneNode(true);s.classList.add('soi1');s.style.clipPath=`inset(0 ${(100-(i+1)*100/N).toFixed(2)}% 0 ${(i*100/N).toFixed(2)}%)`;v.append(s);const q=(i*37%N)/N,x=(i-5)*5*k;ch(s,[{transform:'none',opacity:1},{transform:`translate(${x*.4}px,${(8+q*14)*k}px) rotate(${(q-.5)*5}deg)`,opacity:1,offset:.3},{transform:`translate(${x*2}px,${(110+q*90)*k}px) rotate(${(q-.5)*34}deg)`,opacity:0}],{duration:1150+q*300,easing:'cubic-bezier(.4,0,.8,.7)',fill:'forwards'})}la.style.visibility='hidden';await z(1500);if(l===lan){don();e.hidden=true}},
    12:async l=>{rung();chuyen('c','B','Sa',1350,90);await z(980);if(l===lan)loe('S')}};
  const don=()=>{AN.forEach(a=>a.cancel());AN=[];A('.soi1,.ma1').forEach(x=>x.remove());A('.la1').forEach(x=>x.style.visibility='')};
  // bấm nhảy cóc: giấy lướt về đúng chỗ của lúc trước thao tác, rồi mới diễn. Bấm đúng thứ tự thì bỏ qua bước này
  const dung=(tu,den,l)=>{const D=[];for(const id in C){const a=tu[id],b=den[id],e=C[id];if(!a&&!b){e.hidden=true;continue}
      if(a&&b){if(a[0]!==b[0]){D.push(chuyen(id,a[0],b[0],600,24));e.querySelector('b').innerHTML=b[1]}else{dat(id,...b);if(a[1]!==b[1])D.push(ch(e.querySelector('b'),[{opacity:0},{opacity:1}],{duration:420}))}}
      else if(b){if(id==='c'){e.querySelector('b').innerHTML=b[1];D.push(chuyen('c','Ra',b[0],700,24))}else D.push(taoMoi(id,'Rb',b[1],l,380,16).then(()=>l===lan&&chuyen(id,'Rb',b[0],560,24)))} // bản sao tách ra từ bản gốc, tệp mới được tạo rồi chuyển vào
      else{dat(id,...a);const h=CH[a[0]][2],k=T.clientWidth/900;D.push(ch(e,[{transform:'none',clipPath:cat(h),opacity:1},{transform:`translateY(${(-h-12)*k}px)`,clipPath:cat(0),opacity:1,offset:.5},{transform:`translateY(${(-h-80)*k}px) rotate(5deg)`,clipPath:cat(0),opacity:0}],{duration:520,easing:'ease-in-out',fill:'forwards'}))}}return Promise.all(D)};
  // tệp đã ở sẵn chỗ mà thao tác đưa tới: không bay đi bay về, chỉ nảy nhẹ tại chỗ và ô chữ nói rõ
  const DE={Sa:'Tai Lieu đã có một bản. Bản mới chép đè lên.',B:'Bản cũ nằm trong Thùng rác. Đây là bản sao mới.'},SAN={9:'DiChuyen.txt đã ở Tai Lieu. Bấm Xóa vĩnh viễn rồi thử lại.',10:'Tệp đã ở trong Thùng rác. Bấm Khôi phục để đưa về.',12:'Tệp đã về chỗ cũ. Bấm Xóa để thử lại.'},TD=TIN.map(t=>t.querySelector('.td1')),TR=TD.map(t=>t.textContent);let chay=0;
  const nay=(id,cho,xong)=>{const h=CH[cho][2],k=T.clientWidth/900,y=Math.min(30,h);loe(cho[0]);setTimeout(xong,330);return ch(C[id],[{transform:'none',clipPath:cat(h),easing:'ease-out'},{transform:`translateY(${-y*k}px)`,clipPath:cat(h-y),offset:.45,easing:'ease-in'},{transform:'none',clipPath:cat(h)}],{duration:480})};
  const chon=async(b,dien=true)=>{if(b===chay)return;const l=++lan,san=dien&&(b===9&&!!tt.m||b===10&&tt.c?.[0]==='B'||b===12&&buoc===12&&tt.c?.[0]==='Sa');chay=dien&&!nhe?b:0;TD.forEach((t,i)=>{t.textContent=+TIN[i].dataset.k!==b?TR[i]:san?SAN[b]:dien&&b===8&&tt.c?DE[tt.c[0]]:TR[i]});H.classList.toggle('san1',san);PH.forEach(p=>p.setAttribute('aria-pressed',+p.dataset.b===b));TIN.forEach(t=>t.classList.toggle('hien',+t.dataset.k===b));don();if(san){buoc=b;H.classList.remove('dung1');bay(tt);if(!nhe){const id=b===9?'m':'c';await nay(id,tt[id][0],()=>l===lan&&b===10&&rung())}if(l===lan)chay=0;return}const tu=tt,den=CAN[b](tt),sau=SAU[b](den);tt=sau;buoc=b;if(b===5||b>7)con.style.opacity=b===5?0:1;H.classList.remove('dung1');if(dien&&!nhe&&Object.keys(C).some(i=>String(tu[i]||'')!==String(den[i]||''))){H.classList.add('dung1');await dung(tu,den,l);if(l!==lan)return;await z(170);if(l!==lan)return;H.classList.remove('dung1');don()}bay(sau);if(dien&&!nhe){if(b===11)C.m.hidden=false;await DIEN[b](l,den.c);if(b>7&&b!==11)await z(380);if(l===lan)chay=0}};
  PH.forEach((p,i)=>{p.addEventListener('click',()=>chon(+p.dataset.b));p.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1,ArrowDown:2,ArrowUp:-2}[e.key];if(!d)return;e.preventDefault();const n=PH[(i+d+PH.length)%PH.length];n.focus();n.click()})});
  H.querySelector('.chup1').addEventListener('click',e=>{const a=PH.find(p=>+p.dataset.b===buoc).dataset.anh;document.querySelector(`.tuong .mo[data-lon$="/${a}.webp"]`).click();document.querySelector('dialog')?.addEventListener('close',()=>setTimeout(()=>e.target.focus({preventScroll:true})))});
  // ô chữ giữ sẵn chiều cao của câu dài nhất, để các nút bên dưới không bị đẩy đi
  const KH=H.querySelector('.tin-1'),giu=()=>{const cu=TD.map(t=>t.textContent);KH.style.minHeight='';let m=KH.offsetHeight;const thu=(b,x)=>{TD[TIN.findIndex(t=>+t.dataset.k===b)].textContent=x;m=Math.max(m,KH.offsetHeight)};for(const b in SAN)thu(+b,SAN[b]);for(const k in DE)thu(8,DE[k]);TD.forEach((t,i)=>t.textContent=cu[i]);KH.style.minHeight=m+'px'};
  let rong=0;new ResizeObserver(()=>{if(KH.clientWidth!==rong){rong=KH.clientWidth;giu()}}).observe(KH);document.fonts?.ready.then(giu);
  chon(8,false)}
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
