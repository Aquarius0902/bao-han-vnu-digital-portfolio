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
// ===== trang đầu =====
const X=930,W=360,B=350,D=730;
let h=`<defs><radialGradient id="g1"><stop stop-color="#402533"/><stop offset=".5" stop-color="#22040d" stop-opacity=".75"/><stop offset="1" stop-color="#22040d" stop-opacity="0"/></radialGradient><linearGradient id="g2" x2="0" y2="1"><stop stop-color="#1b1211"/><stop offset="1" stop-color="#0F1216"/></linearGradient><linearGradient id="g4" x2="1"><stop stop-color="#0F1216"/><stop offset=".35" stop-color="#0F1216" stop-opacity=".88"/><stop offset="1" stop-color="#0F1216" stop-opacity="0"/></linearGradient><linearGradient id="gs" x1="1" x2="0" y2="1"><stop stop-color="#C5B5B6" stop-opacity=".2"/><stop offset="1" stop-color="#C5B5B6" stop-opacity="0"/></linearGradient><linearGradient id="gf" x2="0" y2="1"><stop stop-color="#C5B5B6" stop-opacity=".5"/><stop offset="1" stop-color="#C5B5B6" stop-opacity=".12"/></linearGradient>${[1,2,3,4].map(i=>{const e=i*37,c=i%2?'#1b1211':'#402533',a=37/(360+2*e);return `<linearGradient id="b${i}"><stop stop-color="#22040d"/><stop offset="${a*.25}" stop-color="${c}"/><stop offset="${a}" stop-color="#0F1216"/><stop offset="${1-a}" stop-color="#0F1216"/><stop offset="${1-a*.7}" stop-color="#22040d"/><stop offset="1" stop-color="#0F1216"/></linearGradient>`}).join('')}<linearGradient id="sp"><stop stop-color="#402533"/><stop offset=".16" stop-color="#C5B5B6" stop-opacity=".62"/><stop offset=".55" stop-color="#C5B5B6" stop-opacity=".95"/><stop offset="1" stop-color="#C5B5B6" stop-opacity=".68"/></linearGradient><linearGradient id="st"><stop stop-color="#C5B5B6" stop-opacity=".72"/><stop offset=".5" stop-color="#C5B5B6" stop-opacity=".5"/><stop offset=".86" stop-color="#C5B5B6" stop-opacity=".22"/><stop offset="1" stop-color="#22040d"/></linearGradient><linearGradient id="sl"><stop stop-color="#402533" stop-opacity=".95"/><stop offset=".5" stop-color="#C5B5B6" stop-opacity=".8"/><stop offset="1" stop-color="#C5B5B6"/></linearGradient><clipPath id="san"><path d="M0 751H1600V900H0Z"/></clipPath></defs><ellipse cx="1110" cy="400" rx="760" ry="560" fill="url(#g1)"/>`;
// kệ sách trong hốc vòm
const ke=(x0,w,s,id)=>{const x1=x0+w,d=vom(x0,s,w)+`V750H${x0}Z`;let o=`<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="url(#g2)"/><g clip-path="url(#${id})">`;for(let y=130;y<760;y+=103){let x=x0+5;while(x<x1-8){const a=7+rd()*13,q=48+rd()*34;if(rd()<.12){x+=a*1.6;continue}const k=1-Math.min(1,Math.abs(x-1110)/620),c=['#22040d','#402533','#1b1211','#171e0e','#071900','#22040d'][rd()*6|0];o+=`<rect x="${f1(x)}" y="${f1(y-q)}" width="${f1(a)}" height="${f1(q)}" fill="${c}"/><rect x="${f1(x0<1110?x+a-1:x)}" y="${f1(y-q)}" width="1.1" height="${f1(q)}" fill="#C5B5B6" opacity="${f1(k*k*1.1+.06)}"/>`;x+=a+1.3}o+=`<path d="M${x0} ${y+2}H${x1}" stroke="#0F1216" stroke-width="5"/><path d="M${x0} ${y}H${x1}" stroke="#C5B5B6" stroke-opacity=".32"/>`}
 return o+`<path d="${d}" fill="#0F1216" fill-opacity=".3"/></g>`+net(d,9,.6)+net(vom(x0-11,s,w+22)+`V750M${x0-11} ${s}V750`,3,.28)};
h+=ke(330,176,250,'k1')+ke(552,176,250,'k2')+ke(1492,176,250,'k3');
// vòm nối vòm quanh cửa
for(let i=4;i>0;i--){const e=i*37,d=vom(X-e,B,W+2*e);h+=`<path d="${d}V750H${X-e}Z" fill="url(#b${i})"/>`+net(d+`V750M${X-e} ${B}V750`,5,.72-i*.12);for(const x of[X-e,X+W+e])h+=`<path d="M${x-9} ${B+4}h18l-4 14h-10Z" fill="#1b1211" stroke="#C5B5B6" stroke-opacity="${.75-i*.12}"/><path d="M${x-8} 750l3 -22h10l3 22Z" fill="#1b1211" stroke="#C5B5B6" stroke-opacity="${.6-i*.1}"/>`}
// gân trần
for(const[a,b,c]of[[740,250,560],[740,250,1000],[1480,250,1240],[1480,250,1660],[518,250,640],[518,250,380]])h+=net(`M${a} ${b}Q${a+(c-a)*.25} ${b-190} ${c} -30`,6,.34);
h+=`<rect x="250" width="620" height="750" fill="url(#g4)"/><path d="M0 750H1600V900H0Z" fill="#0F1216"/><path d="M520 750H1600" stroke="#C5B5B6" stroke-opacity=".3"/>`;
// bóng nan cửa trên sàn
h+=`<g clip-path="url(#san)"><path d="M0 800H1600M0 850H1600" stroke="#0F1216" stroke-opacity=".6" stroke-width="2"/></g>`;
$('#sau').innerHTML=h;
// cuốn sách mở, ruột giấy cong, trăng rọi từ phải
const SACH=(()=>{const cx=1328,mat=(s,d=0,y=0)=>{const w=138+d;return `M${cx} ${646+y}C${cx+s*w*.22} ${622+y} ${cx+s*w*.62} ${626+y} ${cx+s*w*.9} ${641+y}L${cx+s*(w+9)} ${692+y}C${cx+s*w*.66} ${672+y} ${cx+s*w*.24} ${670+y} ${cx} ${697+y}Z`};let o=`<ellipse cx="${cx-14}" cy="701" rx="172" ry="5" fill="#0F1216"/><path d="M${cx-134} 638L${cx-158} 700H${cx+158}L${cx+134} 638Z" fill="#402533" stroke="#C5B5B6" stroke-opacity=".55"/>`;
 for(const s of[-1,1]){for(let i=4;i>0;i--)o+=`<path d="${mat(s,i*1.6,i*1.5)}" fill="#C5B5B6" fill-opacity="${s>0?.5:.34}" stroke="#402533" stroke-width=".7"/>`;o+=`<path d="${mat(s)}" fill="#0F1216"/><path d="${mat(s)}" fill="url(#${s>0?'sp':'st'})" stroke="#C5B5B6" stroke-width=".8"/>`;
  for(let i=0;i<6;i++){const k=i/6,e=i===5?.5:.82,y=y0=>y0+k*41,w=138;o+=`<path d="M${cx+s*w*(.14+k*.01)} ${y(642)}C${cx+s*w*.3} ${y(633)} ${cx+s*w*.56} ${y(634)} ${cx+s*w*(e+k*.05)} ${y(e>.6?645:638)}" fill="none" stroke="#402533" stroke-opacity="${s>0?.55:.7}" stroke-width="1.1"/>`}}
 return o+`<path d="M${cx} 646C${cx+34} 604 ${cx+76} 596 ${cx+108} 606C${cx+88} 616 ${cx+66} 640 ${cx+62} 676C${cx+40} 670 ${cx+16} 676 ${cx} 697Z" fill="url(#sl)" stroke="#C5B5B6" stroke-width=".8"/><path d="M${cx} 646V697" stroke="#22040d" stroke-width="2"/><path d="M${cx-3} 690C${cx-12} 712 ${cx-2} 728 ${cx-14} 752l8 -4l5 8C${cx+8} 730 ${cx} 712 ${cx+4} 690Z" fill="#22040d" stroke="#C5B5B6" stroke-opacity=".5" stroke-width=".8"/>`})();
h=nan(X,B,W,D)+net(vom(X,B,W)+`V${D}H${X}Z`,13,.85)+'';
// bàn phủ ren, sách
h+=`<path d="M1160 700H1500V900H1160Z" fill="#0F1216"/><path d="M1160 700H1500V716H1160Z" fill="#22040d"/><path d="M1150 699H1510" stroke="#C5B5B6" stroke-width="1.8" stroke-opacity=".9"/><path d="M1160 716V900M1500 716V900" stroke="#C5B5B6" stroke-opacity=".35"/>`+dai(1160,1505,716)+dai(1182,1480,756).replaceAll('<use','<use opacity=".5"')+`
${SACH}`+hoa(1470,684,19,20)+la(1452,692,30,160);
// hồng leo cửa và góc trước
h+=day(0,'M842 906C862 800 826 720 850 640S812 500 846 420S850 280 906 214S960 130 1010 92',[[.1,30],[.24,20],[.43,25],[.62,17],[.8,21],[.97,13]],27)+day(0,'M1610 640C1560 700 1590 780 1530 830S1440 880 1400 910',[[.12,24],[.42,38],[.7,30],[.95,22]],38);
$('#truoc').innerHTML=h;
// ===== đêm trời quang, ánh trăng xuyên cửa =====
(()=>{
const NET=Math.min(devicePixelRatio,innerWidth<821?1.25:2),TINH=matchMedia('(prefers-reduced-motion:reduce)').matches,VS='attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const NOI=`precision highp float;varying vec2 u;
const vec3 A=vec3(.0588,.0706,.0863),W=vec3(.251,.145,.2),D=vec3(.133,.0157,.051),L=vec3(.773,.71,.714),G=vec3(.027,.098,0.);
float n(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float v(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(n(i),n(i+vec2(1,0)),f.x),mix(n(i+vec2(0,1)),n(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*v(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return s;}
`;
// cảnh ngoài cửa: trời, mây, trăng, phố xa có tháp nhọn
const CANH=NOI+`uniform float t,I;
void main(){vec2 p=u*vec2(1.,1.92),m=vec2(.625,.735);float d=length(p-m);
 vec2 q=p*vec2(1.5,2.6);float w=fb(q*1.1+t*.012),c=fb(q+vec2(t*.028,0.)+w*1.3);float cl=smoothstep(.52,.95,c)*.7;
 vec3 o=mix(W*.62,A*.8,smoothstep(.25,1.7,p.y));o=mix(o,D*.75,.4*fb(p*1.7+9.));
 float s=exp(-d*3.1);o+=L*s*(.12+.5*cl)*I;o+=W*cl*.3;
 float R=.092,dk=smoothstep(R,R-.004,d);vec2 mp=(p-m)/R;float ma=fb(mp*1.5+3.7),cr=fb(mp*4.6+1.3);
 vec3 mo=L*(1.36-.4*smoothstep(.3,.78,ma)-.34*(cr-.5)-.16*smoothstep(.62,.7,fb(mp*7.+8.)))*(.62+.38*sqrt(max(0.,1.-dot(mp,mp))));
 vec2 sg=p*62.,si=floor(sg);float sh=n(si+5.);vec2 sp=fract(sg)-.25-.5*vec2(n(si+1.7),n(si+8.1));o+=L*step(.93,sh)*smoothstep(.09+.07*fract(sh*97.),0.,length(sp))*(.35+.45*fract(sh*53.))*(.75+.25*sin(t*(.6+fract(sh*31.))+sh*90.))*(1.-cl)*smoothstep(.55,.95,p.y)*smoothstep(R*1.2,R*2.4,d);
 o=mix(o,mo*(.35+.65*I)*.84,dk*(1.-cl*.3));o+=L*exp(-max(d-R,0.)*13.)*.17*I*(1.-dk);
 for(int j=0;j<3;j++){float f=float(j),k=6.+f*3.5,x=p.x*k+f*11.3,i=floor(x),fx=fract(x),h=n(vec2(i,f+3.));
  float H=.5-f*.115+h*.19;if(h>.68)H+=(.5-abs(fx-.5))*.52*(1.1-f*.25);else if(h<.3)H+=(.5-abs(fx-.5))*.09;
  H=H-.06-.13*exp(-pow((i+.5-f*11.3)/k-.625,2.)*22.);float e=smoothstep(H+.0025,H-.0025,p.y);vec3 b=mix(mix(W*.62,A,.35),A*.42,f*.5);b=mix(b+L*.05*s,b,.4);b+=W*.3*smoothstep(.32,0.,p.y)*(1.-f*.4);
  b=mix(b,W*.95+L*.07*I,smoothstep(H,.1,p.y)*(.62-.2*f)*(.6+.6*fb(vec2(p.x*3.+t*.015+f*4.,p.y*7.))));vec2 g=vec2(fx*7.,p.y*k*9.),gi=floor(g),gf=fract(g);float li=step(1.5,f)*step(.955,n(gi+i*7.3+f*31.))*step(.24,gf.x)*step(gf.x,.76)*step(.2,gf.y)*step(gf.y,.74)*step(p.y,H-.03)*step(.12,fx)*step(fx,.88);
  b+=mix(L,W*2.6,n(gi+3.))*li*0.;o=mix(o,b,e);}
 o+=(n(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(o,1.);}`;
// ánh trăng trong phòng, toạ độ 1600x900
const SANG=NOI+`uniform sampler2D K;uniform float t,I;
vec3 cua(vec2 w,float b){vec2 q=vec2((w.x-930.)/360.,(730.-w.y)/692.);if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return vec3(0.);return texture2D(K,q,b).rgb*smoothstep(0.,.045,q.x)*smoothstep(1.,.955,q.x)*smoothstep(0.,.02,q.y);}
const vec2 T=vec2(2760.,-2060.);
vec3 vet(vec2 P,float y,float b){float k=(y-T.y)/(P.y-T.y);return cua(vec2(T.x+(P.x-T.x)*k,y),b);}
void main(){vec2 P=vec2(u.x*1600.,(1.-u.y)*900.);vec3 s=vec3(0.);float j=.5;
 for(int i=0;i<12;i++){float y=455.+(float(i)+j)*13.,h=P.y-y;if(h<=0.)continue;s+=vet(P,y,.8+h*.0042)*smoothstep(-10.,120.,h)*exp(-h/640.);}
 s/=12.;vec3 ho=vec3(0.);for(int i=0;i<8;i++){float y=108.+(float(i)+j)*17.,h=P.y-y;if(h<=0.)continue;ho+=vet(P,y,1.2+h*.0032)*smoothstep(30.,240.,h)*exp(-h/700.);}
 s+=ho/8.*.8;float xk=T.x+(P.x-T.x)*(500.-T.y)/(P.y-T.y);
 float tia=.42+.8*v(vec2(xk*.05,t*.05))+.22*v(vec2(xk*.15,3.-t*.07)),kh=fb(P*vec2(.0045,.006)+vec2(t*.03,-t*.014));
 s*=tia*(.62+.8*kh)*(1.-.75*smoothstep(790.,900.,P.y));vec3 o=s*.8;
 float ban=smoothstep(1157.,1161.,P.x)*step(P.x,1512.)*step(701.,P.y);
 if(P.y>751.){float y=(1016.-P.y)/.36,x=(P.x+826.-.95*y)/1.12,xa=(730.-y)/380.;
  vec3 f=cua(vec2(x,y),.2+xa*1.2)*.6+cua(vec2(x+4.*xa,y+2.),1.+xa*1.7)*.4;
  float se=.72+.28*v(vec2(x*.05,y*.35))+.14*fb(vec2(x*.4,y*.1));f*=.94+.16*fb(vec2(x*.11+sin(t*.6)*.05,y*.09-t*.12));
  o+=f*se*.8*mix(1.,.6,xa);float rx=(P.x-1110.)/250.;o+=L*.05*exp(-rx*rx)*exp(-(P.y-751.)/62.)*(.7+.5*v(vec2(P.x*.09,P.y*.6)));}
 o*=1.-ban;vec3 lu=s;float bu=0.;
 for(int i=0;i<3;i++){float f=float(i),c=62.-f*17.;vec2 g=P/c+vec2(t*(.05+.03*f)+sin(t*.2+P.y*.01)*.25,-t*(.07+.04*f)+f*5.),gi=floor(g),h=vec2(n(gi+f*9.),n(gi+4.7));float r=length(fract(g)-.2-.6*h)*c;bu+=smoothstep(4.4-1.*f,.0,r)*step(.55,n(gi+8.8))*(.5+.5*sin(t*(.5+h.x)+h.y*6.));}
 o+=min(lu,.3)*bu*1.7;o+=smoothstep(430.,250.,P.y)*cua(P,1.)*(.1+.1*exp(-length(P-vec2(1155.,474.))/180.));o+=L*.05*exp(-length((P-vec2(1155.,474.))/vec2(300.,340.))*2.2);
 o*=I;o+=(n(gl_FragCoord.xy+3.)-.5)/255.;o=max(o,0.)*1.12;float z=max(o.r,max(o.g,o.b));o*=.58*(1.-exp(-z/.58))/max(z,.001);gl_FragColor=vec4(o,max(o.r,max(o.g,o.b)));}`;
const mk=(cv,o)=>{const g=cv.getContext('webgl',{antialias:false,...o});if(!g)return null;g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);return g};
const pr=(g,fs)=>{const P=g.createProgram();for(const[k,s]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,fs]]){const o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));g.attachShader(P,o)}g.bindAttribLocation(P,0,'p');g.linkProgram(P);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);const c={};return{dung(){g.useProgram(P)},u:n=>c[n]??=g.getUniformLocation(P,n)}};
const tx=(g,i,mip)=>{const T=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,T);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,mip?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);return T};
const c2=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const cv=$('.kinh canvas'),g=mk(cv,{alpha:false}),cs=$('#sang'),gs=mk(cs,{premultipliedAlpha:true});if(!g||!gs)return;
let Wd=0;function dat(){const s=NET;Wd=Math.round(cv.clientWidth*s);cv.width=Wd;cv.height=Math.round(cv.clientHeight*s)}
const pc=pr(g,CANH);
// mặt nạ cửa có kính màu
const[kc,k2]=c2(512,1024);k2.fillStyle='#000';k2.fillRect(0,0,512,1024);k2.setTransform(512/360,0,0,1024/692,-930*512/360,-38*1024/692);k2.fillStyle='#C5B5B6';k2.fill(new Path2D(vom(X,B,W)+`V${D}H${X}Z`));
{const p2=(f,c)=>{k2.save();f();k2.fillStyle=c;k2.fill();k2.lineWidth=5;k2.strokeStyle='#000';k2.stroke();k2.restore()};k2.fillStyle='#22040d';k2.beginPath();k2.arc(1110,178,90,0,7);k2.fill();const ca=new Path2D('M0 -26C-17 -40 -25 -60 -17 -76Q0 -90 17 -76C25 -60 17 -40 0 -26Z');for(let i=0;i<8;i++){k2.save();k2.translate(1110,178);k2.rotate(i*Math.PI/4);k2.fillStyle=i%2?'#a06a82':'#8a3f58';k2.fill(ca);k2.lineWidth=6;k2.stroke(ca);k2.restore()}k2.fillStyle='#C5B5B6';k2.beginPath();k2.arc(1110,178,17,0,7);k2.fill();
for(const c of[1020,1200]){k2.fillStyle='#000';k2.beginPath();k2.arc(c,318,46,0,7);k2.fill();for(let i=0;i<4;i++)p2(()=>{k2.beginPath();k2.arc(c+Math.cos(i*Math.PI/2)*19,318+Math.sin(i*Math.PI/2)*19,15,0,7)},i%2?'#8a5a70':'#5d6b4c')}
k2.strokeStyle='#000';k2.lineWidth=15;k2.stroke(new Path2D(vom(X,390,180)+vom(1110,390,180)+'M1110 390V730'));k2.lineWidth=11;let q='';for(let i=0;i<4;i++)q+=vom(X+i*90,440,90);k2.stroke(new Path2D(q+'M1020 440V730M1200 440V730'));k2.lineWidth=14;k2.stroke(new Path2D(vom(X,B,W)+`V${D}H${X}Z`));k2.lineWidth=7;k2.beginPath();k2.arc(1110,178,91,0,7);k2.stroke()}
const ps=pr(gs,SANG);tx(gs,0,1);gs.pixelStorei(gs.UNPACK_FLIP_Y_WEBGL,true);gs.texImage2D(gs.TEXTURE_2D,0,gs.RGB,gs.RGB,gs.UNSIGNED_BYTE,kc);gs.generateMipmap(gs.TEXTURE_2D);cs.width=800;cs.height=450;gs.viewport(0,0,800,450);
let on=true,kh=0;
function khung(ms){const t=40+ms/1000,I=.88+.12*Math.sin(t*.21)*Math.sin(t*.083+1.4);
 if(kh%2==0){g.viewport(0,0,cv.width,cv.height);g.uniform1f(pc.u('t'),t);g.uniform1f(pc.u('I'),I);g.drawArrays(g.TRIANGLES,0,3)}
 else{gs.uniform1f(ps.u('t'),t);gs.uniform1f(ps.u('I'),I);gs.drawArrays(gs.TRIANGLES,0,3)}kh++;
 if(on&&!TINH)requestAnimationFrame(khung);else if(TINH&&kh%2)khung(0)}
pc.dung();ps.dung();
dat();let ho;addEventListener('resize',()=>{clearTimeout(ho);ho=setTimeout(()=>{if(Math.round(cv.clientWidth*NET)!==Wd){dat();kh=0;if(TINH)khung(0)}},200)});
new IntersectionObserver(e=>{const c=on;on=e[0].isIntersecting;if(on&&!c&&!TINH){requestAnimationFrame(khung)}}).observe($('.dau'));khung(0);khung(16);VAO.then(()=>requestAnimationFrame(khung));
})();
