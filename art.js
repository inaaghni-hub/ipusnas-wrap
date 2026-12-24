// Ilustrasi pada bidang 1080 × 1920. Waktu dalam detik.
const Art = (() => {
const W=1080,H=1920, ink='#1f1037', paper='#fffbe2', lilac='#b798ff', lime='#defd40',
pink='#ff558c', red='#ff503c', plum='#6234ee', mint='#53f4ce', sun='#ffcd30', tau=Math.PI*2
const palettes=[
 ['#c7afff','#e6ceff','#ac85ff','#642dff'],
 ['#b6a1ff','#d2b6ff','#ff97cc','#ff5b58'],
 ['#d4ff40','#e7ff84','#60f488','#18ceac'],
 ['#ff97ab','#ffb3cb','#ff7966','#fc3a51'],
 ['#5de7d0','#97ffdf','#0ac4c3','#348bfc'],
 ['#ffcc39','#ffec79','#ff9944','#ff4f4d'],
 ['#1a0935','#351266','#7232d0','#ff75b3'],
 ['#ff6946','#ff9868','#ffda71','#ffe472'],
 ['#b29aff','#dfcaff','#af87ff','#6940fc']
]
let c,t,still,noise
const sin=Math.sin,cos=Math.cos,clamp=x=>Math.max(0,Math.min(x,1)),ease=x=>1-(1-clamp(x))**4
function intro(delay=0,d=.8){return still?1:ease((t-delay)/d)}
function wave(k=1,b=0){return still?0:sin(t*k+b)}
function at(x,y,a,s,fn,sy=s){c.save();c.translate(x,y);c.rotate(a*Math.PI/180);c.scale(s,sy);fn();c.restore()}
function paint(p,f,l,w=6){if(f){c.fillStyle=f;c.fill(p)}if(l){c.lineWidth=w;c.strokeStyle=l;c.stroke(p)}return p}
function path(d,f,l,w){return paint(typeof d==='string'?new Path2D(d):d,f,l,w)}
function line(d,l=ink,w=5){path(d,null,l,w)}
function oval(x,y,a,b,f,l,w){let p=new Path2D;p.ellipse(x,y,a,b,0,0,tau);return paint(p,f,l,w)}
function dot(x,y,r,f,l,w){return oval(x,y,r,r,f,l,w)}
function box(x,y,w,h,r,f,l,z){let p=new Path2D;p.roundRect(x,y,w,h,r);return paint(p,f,l,z)}
function mask(p,fn){c.save();c.clip(p);fn();c.restore()}
function grad(x,y,X,Y,...cols){const g=c.createLinearGradient(x,y,X,Y);cols.forEach((col,i)=>g.addColorStop(i/(cols.length-1),col));return g}
function sparkle(x,y,r,f=paper,a=0,l=null){
 const k=(.96+.12*wave(3,x))*intro(.28+(x%7)*.045,.5)
 at(x,y,a+wave(2,y)*8,r/100*k,()=>path('M0 -120 Q9 -9 95 0 Q9 8 0 120 Q-9 8 -95 0 Q-9 -9 0 -120Z',f,l,450/r))
}
function burst(x,y,r,n,f,l,w=6,ratio=.66){
 let p=new Path2D()
 for(let i=0;i<n*2;i++){let a=tau*i/(2*n),R=r*(i%2?ratio:1);p.lineTo(x+cos(a)*R,y+sin(a)*R)}
 p.closePath();return paint(p,f,l,w)
}
function dots(x,y,n,m,step,f,r=3){
 c.fillStyle=f;c.beginPath()
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){let X=x+i*step+(j%2)*step/2,Y=y+j*step,R=r*(1-j/m);c.moveTo(X+R,Y);c.arc(X,Y,R,0,tau)}
 c.fill()
}
function streak(d,cols,width=250){
 const p=new Path2D(d)
 cols.forEach((col,i)=>line(p,col,width*(1-i/cols.length)))
}
function trails(d,n,dx,dy,f,w=4){let p=new Path2D(d); for(let i=0;i<n;i++)at(dx*i,dy*i,0,1,()=>line(p,f,w))}
function pulse(d,f,w=10,s=75,gap=900){c.save();c.setLineDash([s,gap]);c.lineDashOffset=still?0:-t*290;line(d,f,w);c.restore()}
function signal(x,y,a,s,f=ink){
 at(x,y,a,s,()=>{
 dot(0,0,12,f)
 for(let i=0;i<3;i++){let r=39+i*28,p=new Path2D();p.arc(0,0,r,-2.37,-.77);c.globalAlpha=still?1:.77+wave(4,-i*1.3)*.23;line(p,f,13)}
 })
}
function heart(x,y,s,f,l=ink){
 at(x,y,0,s,()=>path('M0 83 C-17 63 -112 5 -93 -55 C-80 -99 -26 -105 0 -60 C27 -104 82 -99 94 -55 C112 5 19 64 0 83Z',f,l,8))
}
function jewel(x,y,a,s){
 at(x,y,a,s,()=>{
 path('M-90 -24 L-49 -64 H45 L90 -24 L0 81Z',mint,ink,8)
 path('M-90 -24 L-34 -24 L0 81Z',plum);path('M-34 -24 L0 -64 L34 -24Z',paper)
 path('M34 -24 L0 81 L90 -24Z',pink)
 line('M-90 -24 H90 M-49 -64 L-34 -24 L0 81 L34 -24 L45 -64 M-34 -24 L0 -64 L34 -24',ink,5)
 })
}
// Buku bersampul tebal dengan tiga variasi motif.
function book(x,y,a,s,f,design=0){
 at(x,y,a,s,()=>{
 path('M-117 -159 H116 V155 L88 183 H-119 Q-150 179 -150 147 V-126 Q-148 -159 -117 -159Z',ink,ink,7)
 path('M-132 90 H113 V145 L87 172 H-119 Q-142 170 -142 146Z',paper,ink,6)
 line('M-117 156 H89 M48 164 H84','#ad869d',3)
 path('M29 145 H66 L54 205 L37 190 L17 205Z',pink,ink,5)
 path('M-148 143 L-148 -129 Q-147 -162 -117 -162 H119 V133 H-117 Q-143 135 -148 149Z',f,ink,8)
 line('M-116 -160 V130',ink,5);line('M-135 -126 Q-135 -147 -119 -147 H105',paper,4)
 line('M-90 -134 H94 V106 H-90Z',ink,3)
 if(design===0){
  burst(0,-9,103,16,ink,null,0,.68);heart(0,-4,.64,paper)
  line('M-40 -25 Q-34 -44 -20 -39',pink,7)
 }else if(design===1){
  dot(0,-14,72,ink);oval(0,-14,36,72,null,f,4);oval(0,-14,72,26,null,f,4);line('M-71 -14H71M0 -85V58',f,4)
 }else{burst(0,-9,81,8,paper,ink,6,.43);dot(0,-9,23,ink)}
 })
}
function landscape(){
 const frame=box(-181,-260,362,485,19,paper,ink,5)
 mask(frame,()=>{
 box(-181,-260,362,485,0,grad(0,-260,0,125,plum,pink,'#ffb854'))
 dots(-180,-250,26,9,15,'#28134b69',4)
 dot(32,-44,99,sun,ink,6)
 for(let i=0;i<6;i++)line('M-80 '+(-67+i*16)+' h225','#ff9361',2+i*1.4)
 path('M-206 -82 H-139 C-137 -117 -95 -116 -88 -98 Q-60 -102 -57 -80 H-3 Q10 -80 9 -65 H-206Z',paper,ink,5)
 path('M195 -121 H155 Q148 -145 122 -139 Q98 -170 78 -132 Q52 -133 51 -113 H195Z',paper,ink,5)
 path('M-211 48 Q-95 -55 4 46 Q56 78 187 -46 L200 230 H-217Z',plum,ink,6)
 path('M-189 5 Q-92 -12 22 94 Q116 157 205 96 V261 H-197Z',mint,ink,6)
 path('M-201 104 Q-163 60 -93 93 Q-16 133 74 54 Q143 -8 197 11 V237 H-195Z',ink)
 path('M81 51 Q-73 114 4 146 Q77 178 -177 245 H102 Q180 167 63 143 Q-41 125 81 51',lime)
 dots(-177,136,8,10,12,plum,4)
 sparkle(-107,-183,22,paper);sparkle(-42,-150,12,paper)
 })
}
function reader(x,y,a,s){
 at(x,y,a,s,()=>{
 box(-218,-280,435,606,54,ink,ink,10)
 box(-206,-290,426,603,45,plum,ink,8)
 box(-196,-305,426,604,44,paper,ink,10)
 at(16,0,0,1,landscape)
 box(-20,253,74,14,7,ink)
 path('M100 -307 H163 V-180 L132 -204 L100 -180Z',lime,ink,6)
 line('M-210 -143 V-54',paper,4)
 })
}
function openBook(){
 path('M-387 -86 Q-122 -68 0 85 Q129 -63 380 -86 L420 88 Q127 101 0 178 Q-154 87 -407 101Z',plum,ink,10)
 path('M-355 -126 Q-114 -103 0 76 Q96 -110 358 -135 L386 67 Q142 51 0 159 Q-150 64 -383 76Z',paper,ink,8)
 for(let i=0;i<4;i++){
 at(0,-i*13,0,1,()=>line('M-373 56 Q-148 46 0 143 Q124 42 377 50',ink,4))
 }
 path('M0 122 Q-173 3 -349 3 L-311 -197 Q-137 -190 0 -12 Q113 -196 310 -202 L347 0 Q166 -1 0 122Z',paper,ink,8)
 line('M0 118 V-10',ink,7)
 for(let i=0;i<5;i++)at(0,i*20,0,1,()=>line('M-270 -134 Q-137 -100 -49 -13 M53 -18 Q139 -107 266 -139','#9b78d6',5))
 path('M141 46 L198 26 L236 192 L196 173 L166 210Z',pink,ink,7)
}
function first(){
 const d='M-370 1070 C180 1180 23 1840 627 1790 S945 1000 1529 1010'
 at(0,30*wave(1),0,1,()=>{
 streak(d,[ink,plum,lilac,pink,lime,ink],492)
 pulse(d,paper,8,98,320)
 trails('M-230 861 C219 986 246 1564 618 1510 S964 773 1400 820',6,0,-17,ink,4)
 })
 at(546,1330+wave(1.7)*20+500*(1-intro(.08)), -10+wave(1.36)*3,1.00,()=>{
 for(let j=0;j<6;j++){
 at(-80,245,(-52+j*8)*intro(.27+j*.049)+wave(1.75,j*.4)*3,1,()=>{
 path('M-87 7 Q-174 -264 -94 -531 Q70 -596 236 -466 L193 17 Q68 -9 -87 7Z',j===0?lime:paper,ink,7)
 line('M-52 -491 Q59 -522 187 -452 M-59 -456 Q59 -488 178 -418','#aa86f1',5)
 })
 }
 reader(50,10,26+14*(1-intro(.25)),1.03)
 })
 signal(899,1030,36,.95)
 sparkle(204,1011,75,lime,9,ink);sparkle(126,1101,23,paper)
 sparkle(872,1543,94,paper,-8,ink);sparkle(937,1453,34,lime,0,ink)
 sparkle(225,1698,48,paper,12);sparkle(307,1635,21,lime)
}
function total(){
 const d='M-110 1770 Q254 2022 596 1449 T1350 1251'
 streak(d,[ink,'#26cdb5',mint,paper,lime,ink],600)
 trails('M-121 1347 C260 1614 496 854 1160 907',7,0,-17,ink,4)
 pulse(d,plum,13)
 at(537,1355,-13+wave(1.4)*2,1,()=>{
 for(let i=0;i<5;i++){
 const k=intro(.12+i*.125,.66),f=[plum,pink,lime,lilac,red][i]
 at((1-k)*(i%2?-1200:1200)+[0,-42,19,64,0][i],207-i*115+wave(2,i*.5)*9,[0,4,-1,-5,1][i],1,()=>{
 path('M-335 -38 L-198 -136 H314 L335 -17 L202 81 H-333Z',ink,ink,8)
 path('M-316 -48 L-185 -143 H336 L205 -44Z',f,ink,8)
 path('M192 -40 L330 -134 V-34 L193 64Z',paper,ink,7)
 for(let j=0;j<4;j++)line('M228 '+(-39+j*19)+'l94 -69','#8d7b93',3)
 path('M-293 -45 H210 Q194 16 209 72 H-297 Q-349 65 -349 13 Q-349 -42 -293 -45Z',f,ink,8)
 line('M-304 -27 H178',paper,5)
 line('M-267 -43 V70 M-248 -43 V70 M128 -43 V70 M146 -43 V70',ink,6)
 if(i%2){for(let j=0;j<11;j++)dot(-201+j*28,17,7,ink)}
 else{line('M-192 16H-85 M-10 16H87',ink,6);burst(-47,16,30,8,ink)}
 if(i===3)path('M257 -27 L294 -52 L314 54 L290 51 L265 92Z',pink,ink,6)
 })
 }
 })
 signal(376,938+wave(2,2)*9,-14,.84);sparkle(172,1132,76,paper,0,ink);sparkle(913,1377,55,sun,0,ink);sparkle(861,1692,76,paper,10,ink);sparkle(931,1612,23,lime)
}
function author(){
 const d='M-110 1178 C325 728 703 1263 301 1453 C-86 1636 188 870 612 1182 S358 1936 164 1671 S1218 1225 1277 1821'
 at(0,24*wave(1.4),0,1,()=>{
 streak(d,[ink,red,sun,paper,ink],197)
 pulse(d,lime,10,68,290)
 })
 at(532,1392+12*wave(2),11+wave(1.4)*3, intro(.1),()=>{
 path('M-305 -252 Q-50 -324 261 -249 Q311 36 221 291 Q-63 206 -350 272 Q-276 -23 -305 -252Z',ink,ink,8)
 path('M-325 -282 Q-66 -346 241 -271 Q284 39 201 265 Q-92 188 -372 248 Q-296 0 -325 -282Z',paper,ink,9)
 path('M-372 248 L-258 130 Q-331 147 -353 106Z',lime,ink,6)
 for(let i=0;i<7;i++)at(-2*i,i*52,0,1,()=>line('M-258 -167 Q-86 -199 183 -152','#bca1ff',4))
 line('M-243 -223 L-32 -232',ink,16)
 const sc='M-232 50 C-159 -61 -128 -57 -148 -14 C-195 69 -259 -3 -123 -108 S-136 106 -92 47 Q-42 -37 -47 4 T14 -1 Q40 54 70 18'
 c.save();c.setLineDash([intro(.58,1.55)*1200+.01,1400]);line(sc,plum,14);c.restore()
 })
 const p=intro(.58,1.55)
 at(265+p*338,1419+wave(3)*10+sin(p*tau*3)*50+(1-intro(.25))*-200,31+wave(1.6)*4,.97*intro(.25),()=>{
 path('M-83 -201 L-83 -573 Q-83 -665 0 -665 Q83 -665 83 -573 V-201Z',ink,ink,8)
 box(-80,-656,142,446,66,plum,ink,7)
 line('M-43 -571 V-302',lilac,17)
 box(-83,-574,159,31,5,lime,ink,6);box(21,-573,29,183,12,lime,ink,6)
 box(-89,-273,175,68,14,lime,ink,8);line('M-88 -236H84',ink,5)
 path('M-62 -205 L-85 -140 L0 2 L85 -140 L60 -205Z',sun,ink,9)
 path('M-56 -197 L-73 -142 L-16 -46 L-34 -143 L-22 -197Z',paper)
 line('M0 -120V-6',ink,8);dot(0,-125,17,ink)
 })
 sparkle(215,1017,77,lime,10,ink);sparkle(145,941,25,paper);sparkle(870,1461,73,mint,5,ink);sparkle(742,1739,53,paper,5,ink)
}

function repeat(){
 const d='M-232 1763 C138 1975 1219 1489 914 1082 C666 751 54 1066 146 1440 C213 1710 633 1906 1265 1663'
 streak(d,[ink,plum,lilac,paper,ink],231)
 pulse(d,lime,10,81,139)
 trails('M-22 1420 C-50 1890 956 2035 1180 1873',7,-8,18,ink,4)
 at(530,1330,0,1,()=>{
 const a=(still?0:t*.34)-1.3*(1-intro(.08,1.25))
 let positions=Array.from({length:3},(_,i)=>a+i*tau/3+1.57).sort((a,b)=>sin(a)-sin(b))
 for(const theta of positions){
 const X=310*cos(theta),Y=253*sin(theta)
 book(X,Y,-8+X*.067,1.05+sin(theta)*.18,red)
 }
 })
 sparkle(151,1470,78,paper,6,ink);sparkle(926,1511,55,lime,0,ink)
 sparkle(557,1002,48,lime,12,ink);sparkle(630,956,23,paper)
}
function subjects(){
 at(551,1341+wave(1.6)*19,-17+wave(1)*4,1,()=>{
 const track='M-821 -66 Q-780 -264 0 -230 T862 -62 Q860 158 0 155 T-821 -66Z'
 streak(track,[ink,pink,red,ink],168)
 for(let i=0;i<5;i++)oval(0,-54,897+i*26,335+i*19,null,ink,4)
 at(0,0,-12+wave(1)*5,intro(.14),()=>{
 dot(0,0,312,ink,ink,9);dot(-10,-15,305,plum,ink,9)
 mask(dot(-10,-15,304),()=>{
 for(let j=-3;j<=3;j++){
 const u=j*83+wave(.86)*40
 line('M-10 -319 Q'+(u*2.35)+' -16 -10 290',lilac,5)
 }
 for(let j=-3;j<=3;j++)line('M-340 '+(j*87-47)+' q330 145 660 0',lilac,5)
 path('M-334 -179 L-230 -121 L-141 -138 L-98 -80 L-146 -5 L-71 55 L-116 127 L-121 188 L-204 159 L-237 51 L-323 -13Z M86 -324 L53 -187 L112 -146 L160 -164 L163 -105 L107 -62 L153 -5 L190 -56 L269 36 L257 129 L348 80 L341 -213Z M57 108 L139 131 L176 193 L139 260 L11 314 L22 216 L-9 167Z',mint,ink,6)
 dots(-296,16,42,18,15,'#1f10377e',4)
 })
 sparkle(19,-115,78,lime,9,ink)
 })
 const front='M877 -70 Q840 173 0 155 T-821 -66'
 streak(front,[ink,pink,red,ink],166);pulse(front,paper,10,150,210)
 })
 book(218,1099+wave(2)*22,-24+wave(1.6)*7,.73,lime,1)
 book(887,1544+wave(2,2)*23,23+wave(1.5)*9,.73,pink,2)
 heart(232,1632+wave(1.4)*20,.68,red)
 sparkle(755,986,70,paper,0,ink);sparkle(856,932,21,ink)
 sparkle(102,1412,49,paper,8,ink);sparkle(568,1747,44,lime,-5,ink)
}
function rare(){
 at(540,1370,0,1,()=>{
 for(let j=0;j<30;j++){
 at(0,0,j*12+wave(.9)*8,1,()=>{
 const h=343+101*cos(j*13)
 path('M-6 -123 L0 -'+h+' L7 -123Z',j%2?lilac:paper)
 })
 }
 })
 for(let i=0;i<90;i++){
 const x=60+((i*233)%967),y=856+((i*i*79)%889)
 dot(x,y+(still?0:wave(.8,i)*9),1.8+(i%4),paper)
 }
 at(540,1573+wave(1.9)*14,-4+wave(1)*3,intro(.08),()=>{
 for(let j=0;j<6;j++)at(0,0,-4*j,1,()=>line('M-840 96 Q-215 -152 0 94 T816 -30',lilac,5))
 openBook()
 })
 at(540,1196+wave(2)*31+205*(1-intro(.24)),wave(1.2)*6,2.87*intro(.24),()=>{
 path('M-90 -24 L-49 -64 H45 L90 -24 L0 81Z',lime,lime,10)
 jewel(0,0,0,1)
 })
 sparkle(306,1127,101,paper);sparkle(804,1105,47,lime,5);sparkle(179,1273,34,lime)
 sparkle(774,1343,66,paper,12);sparkle(530,920,29,paper)
}
function rank(){
 c.save();c.translate(0,58)
 const d='M-199 2133 C-333 903 1223 1872 704 1070'
 const d2='M-183 2306 C-317 1076 1239 2045 720 1243'
 trails('M-420 1830 C-356 810 1138 1793 643 1009',8,-14,-22,ink,5)
 streak(d2,[ink,red,pink,ink],483)
 streak(d,[ink,plum,lilac,ink,lime,paper,ink],456)
 pulse(d,paper,12,74,160)
 c.restore()
 at(686,1264+203*(1-intro(.21)),-13,.87*intro(.16),()=>{
 oval(0,6,90,28,ink);box(-10,-391,22,393,10,paper,ink,7)
 dot(0,-389,23,lime,ink,7)
 at(0,0,0,1,()=>{
 const flag=path('M13 -368 C116 -418 169 -265 310 -330 L264 -223 L301 -127 C182 -58 110 -207 13 -161Z',paper,ink,8)
 mask(flag,()=>{
 for(let i=0;i<7;i++)for(let j=0;j<8;j++)if((i+j)%2===0){
 const y=-398+j*54+Math.round(31*sin(i*.84-2+wave(2)*.16))
 box(13+i*49,y,50,54,0,ink)
 }
 })
 },1+wave(2)*.04)
 })
 book(402+wave(1.5)*47-590*(1-intro(.4,1.24)),1410+wave(1.5)*-11+339*(1-intro(.4,1.24)),18+wave(1.2)*6,1.14,lime,2)
 sparkle(308,1003,67,paper,6,ink);sparkle(205,1062,22,ink);sparkle(907,1548,69,lime,0,ink); sparkle(735,1742,49,paper)
}
function award(photo){
 const d='M-150 926 C267 936 92 1654 571 1537 S898 819 1380 934'
 streak(d,[ink,plum,lilac,pink,ink],281)
 pulse(d,paper,13)
 trails('M-191 1146 C205 1092 24 1897 571 1750 S898 1014 1380 1115',6,0,24,ink,5)
 at(540,1310+wave(1.6)*10,wave(1)*3,1.02*intro(.18),()=>{
 for(const a of [-24,24])at(0,0,a,1,()=>{
 path('M-94 104 V471 L0 398 L94 471 V104Z',lime,ink,9)
 line('M-64 223 V418 M64 223 V418',ink,5)
 })
 at(0,0,10*wave(1.6),1,()=>{
 burst(0,14,324,24,ink,ink,8,.89)
 burst(0,0,324,24,sun,ink,8,.89)
 })
 dot(0,0,266,paper,ink,8)
 dot(0,0,235,pink,ink,8)
 if(photo){
 const n=Math.min(photo.height,photo.width)
 mask(dot(0,0,232),()=>c.drawImage(photo,(photo.width-n)/2,(photo.height-n)/2,n,n,-233,-233,466,466))
 }else{
 burst(0,0,210,16,red,null,0,.6)
 at(0,37,0,.48,openBook)
 sparkle(0,-82,83,lime,0,ink)
 }
 })
 sparkle(169,1430,64,paper,10,ink);sparkle(893,1145,61,lime,-10,ink)
 sparkle(888,1633,37,paper);sparkle(212,1120,28,lime)
}
function gateway(){
 const d='M-100 535 C17 -157 804 506 1211 -139'
 streak(d,[ink,plum,pink,sun,lime,ink],293)
 pulse(d,paper,12,130,141)
 trails('M-110 619 C8 -14 884 701 1314 -153',5,0,18,ink,4)
 book(303,211+wave(1.6)*24,-20+wave(1.5)*6,.79,lime,2)
 sparkle(764,314,75,paper,7,ink);sparkle(870,245,29,lime,3,ink)
 const lower='M-160 1604 C362 1577 488 2261 1241 1577'
 streak(lower,[ink,pink,plum,lilac,ink],351);pulse(lower,paper,13)
 trails('M-174 1690 C186 1656 548 2427 1180 1901',7,0,17,ink,5)
 reader(783,1654+wave(2)*16,20+wave(1.3)*4,.54)
 signal(440,1571,-36,.92)
 sparkle(206,1632,66,lime,0,ink);sparkle(414,1754,39,paper)
}
function grain(){
 if(!noise){
 noise=document.createElement('canvas');noise.width=noise.height=360
 let nc=noise.getContext('2d'),im=nc.createImageData(360,360),seed=1989
 for(let i=0;i<im.data.length;i+=4){
 seed=(Math.imul(seed,1664525)+1013904223)>>>0
 im.data[i]=im.data[i+1]=im.data[i+2]=seed>2147483647?255:0
 im.data[i+3]=seed%27
 }
 nc.putImageData(im,0,0)
 }
 c.save();c.globalCompositeOperation='soft-light';c.fillStyle=c.createPattern(noise,'repeat');c.fillRect(0,0,W,H);c.restore()
}
function draw(ctx,id,time,photo){
 c=ctx;still=time===null;t=still?3:time
 c.save();c.lineJoin='round';c.lineCap='round'
 c.fillStyle=grad(0,280,170,1850,...palettes[id]);c.fillRect(0,0,W,H)
 ;[gateway,first,total,author,repeat,subjects,rare,rank,award][id](photo)
 grain();c.restore()
}
return {draw,ink,paper,lime}
})()



